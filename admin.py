"""API админ-панели: фильмы, сеансы, цены, продажи и выручка.

Доступ только у пользователей, чей email указан в переменной окружения ADMIN_EMAILS.
"""
from __future__ import annotations

import json
import re
from datetime import date, datetime, timedelta
from functools import wraps
from types import SimpleNamespace

from flask import Blueprint, g, jsonify, request

import catalog as C
import store
import team

bp = Blueprint("admin", __name__, url_prefix="/api/admin")

# функции сервера (db, current_user, …) передаются через setup(), чтобы не было циклического импорта
_d = SimpleNamespace()


def setup(**deps):
    _d.__dict__.update(deps)


def db():
    return _d.db()


def now():
    return _d.now()


def err(*a, **kw):
    return _d.err(*a, **kw)


def _body():
    return _d.body()

HEX_RE = re.compile(r"^#[0-9a-fA-F]{6}$")
YT_RE = re.compile(r"(?:youtube\.com/(?:watch\?(?:.*&)?v=|embed/|shorts/)|youtu\.be/)([A-Za-z0-9_-]{11})")
YT_ID_RE = re.compile(r"^[A-Za-z0-9_-]{11}$")


def admin_required(fn):
    @wraps(fn)
    def wrapper(*a, **kw):
        user = _d.current_user()
        if not user:
            return err("auth_required", 401)
        if not _d.is_admin(user):
            return err("forbidden", 403)
        return fn(*a, **kw)
    return wrapper


def venue_admin_required(fn):
    """Руководитель или админ площадки; g.scope — его площадки (None — все)."""
    @wraps(fn)
    def wrapper(*a, **kw):
        user = _d.current_user()
        if not user:
            return err("auth_required", 401)
        scope = team.admin_venues(user)
        if scope == []:
            return err("forbidden", 403)
        g.scope = scope
        return fn(*a, **kw)
    return wrapper


def _cinema_ok(city) -> bool:
    """Админ кинотеатра работает только с расписанием своего ТРЦ."""
    return team.can(g.scope, f"cinema:{city}")


# ---------- Обзор: продажи и выручка ----------
@bp.get("/stats")
@admin_required
def stats():
    conn = db()
    since = (now() - timedelta(days=30)).isoformat(timespec="seconds")
    titles = {m["id"]: m["title"] for m in store.movies(conn, include_inactive=True)}

    total = conn.execute("SELECT COALESCE(SUM(total),0), COUNT(*) FROM bookings").fetchone()
    tickets = conn.execute("SELECT COUNT(*) FROM booking_seats").fetchone()[0]
    today = now().date().isoformat()
    today_row = conn.execute("SELECT COALESCE(SUM(total),0), COUNT(*) FROM bookings WHERE substr(created_at,1,10) = ?", (today,)).fetchone()

    by_movie = {}
    for r in conn.execute(
        "SELECT s.movie_id AS mid, COUNT(bs.seat) AS tickets, COALESCE(SUM(bs.price),0) AS revenue "
        "FROM booking_seats bs JOIN showtimes s ON s.id = bs.showtime_id GROUP BY s.movie_id ORDER BY revenue DESC"
    ):
        by_movie[r["mid"]] = {"movie_id": r["mid"], "title": titles.get(r["mid"]), "tickets": r["tickets"], "revenue": r["revenue"]}

    by_day = [
        {"day": r["d"], "revenue": r["revenue"], "bookings": r["n"]}
        for r in conn.execute(
            "SELECT substr(created_at,1,10) AS d, SUM(total) AS revenue, COUNT(*) AS n FROM bookings "
            "WHERE created_at >= ? GROUP BY d ORDER BY d", (since,)
        )
    ]

    recent = []
    for r in conn.execute(
        "SELECT b.id, b.code, b.total, b.created_at, b.showtime_id, u.name, u.email FROM bookings b "
        "JOIN users u ON u.id = b.user_id ORDER BY b.id DESC LIMIT 30"
    ):
        show = store.find_show(conn, r["showtime_id"], include_cancelled=True)
        seats = [x[0] for x in conn.execute("SELECT seat FROM booking_seats WHERE booking_id = ? ORDER BY seat", (r["id"],))]
        recent.append({
            "code": r["code"], "total": r["total"], "created_at": r["created_at"],
            "customer": r["name"], "email": r["email"], "seats": seats,
            "show": show, "title": titles.get(show["movie_id"]) if show else None,
            "city": show["city"] if show else None,
        })

    return jsonify(
        revenue=total[0], bookings=total[1], tickets=tickets,
        today_revenue=today_row[0], today_bookings=today_row[1],
        by_movie=list(by_movie.values()), by_day=by_day, recent=recent,
    )


# ---------- Фильмы ----------
def _text(d, key, lo=1, hi=120):
    v = d.get(key) or {}
    kk, ru = str(v.get("kk", "")).strip(), str(v.get("ru", "")).strip()
    if not (lo <= len(ru) <= hi):
        raise ValueError(f"bad_{key}")
    return {"kk": kk[:hi] or ru, "ru": ru}


def _clean_movie(d: dict) -> dict:
    title = _text(d, "title")
    genre = _text(d, "genre", 1, 60)
    about = _text(d, "about", 1, 1200)
    age = int(d.get("age", 0))
    if age not in C.AGES:
        raise ValueError("bad_age")
    duration = int(d.get("duration", 0))
    if not 30 <= duration <= 300:
        raise ValueError("bad_duration")
    langs = [l for l in (d.get("langs") or []) if l in C.LANGS]
    if not langs:
        raise ValueError("bad_langs")
    release = d.get("release") or None
    if release:
        date.fromisoformat(release)  # ValueError, если неверно
    colors = d.get("colors") or ["#3a4a6b", "#0c0f1a"]
    if len(colors) != 2 or not all(HEX_RE.match(str(c)) for c in colors):
        raise ValueError("bad_colors")
    motif = d.get("motif") if d.get("motif") in C.MOTIFS else "sun"

    trailer = str(d.get("trailer") or "").strip()
    if trailer:
        m = YT_RE.search(trailer)
        trailer = m.group(1) if m else trailer
        if not YT_ID_RE.match(trailer):
            raise ValueError("bad_trailer")
    poster_url = str(d.get("poster_url") or "").strip()
    if poster_url and (not poster_url.startswith("https://") or len(poster_url) > 500):
        raise ValueError("bad_poster_url")
    tmdb = d.get("tmdb") or {}
    tmdb_q = str(tmdb.get("query", "")).strip()[:120]
    tmdb_y = tmdb.get("year")
    tmdb_y = int(tmdb_y) if str(tmdb_y or "").isdigit() else None

    return {
        "title": title, "genre": genre, "about": about, "age": age, "duration": duration, "langs": langs,
        "release": release, "colors": colors, "motif": motif, "trailer": trailer or None,
        "poster_url": poster_url or None, "tmdb": {"query": tmdb_q, "year": tmdb_y} if tmdb_q else None,
    }


@bp.get("/movies")
@venue_admin_required
def list_movies():
    return jsonify(movies=store.movies(db(), include_inactive=True))


@bp.post("/movies")
@admin_required
def create_movie():
    try:
        data = _clean_movie(_body())
    except (ValueError, TypeError) as e:
        return err(str(e) if str(e).startswith("bad_") else "bad_movie")
    mid = store.save_movie(db(), data)
    return jsonify(movie=store.movie(db(), mid)), 201


@bp.put("/movies/<int:movie_id>")
@admin_required
def update_movie(movie_id):
    old = store.movie(db(), movie_id)
    if not old:
        return err("not_found", 404)
    body = _body()
    try:
        data = _clean_movie(body)
    except (ValueError, TypeError) as e:
        return err(str(e) if str(e).startswith("bad_") else "bad_movie")
    active = bool(body.get("active", old["active"]))
    store.save_movie(db(), data, movie_id, active)
    return jsonify(movie=store.movie(db(), movie_id))


# ---------- Сеансы ----------
def _admin_day(value) -> date:
    day = date.fromisoformat(str(value))
    today = now().date()
    if not today - timedelta(days=30) <= day <= today + timedelta(days=C.PRESALE_HORIZON):
        raise ValueError("bad_date")
    return day


def _clean_prices(p: dict) -> dict:
    out = {}
    for k in ("adult", "child", "student", "vip"):
        v = p.get(k)
        if v in (None, "") and k == "child":
            out[k] = None
            continue
        v = int(v)
        if not 0 <= v <= 100000:
            raise ValueError("bad_price")
        out[k] = v
    return out


@bp.get("/shows")
@venue_admin_required
def list_shows():
    try:
        day = _admin_day(request.args.get("date", now().date().isoformat()))
    except ValueError:
        return err("bad_date")
    city = request.args.get("city", C.DEFAULT_CITY)
    if city not in C.LOCATION_IDS:
        return err("bad_city")
    if not _cinema_ok(city):
        return err("forbidden", 403)
    conn = db()
    shows = store.shows_for_day(conn, day, city, include_cancelled=True)
    for s in shows:
        s["sold"] = store.sold_count(conn, s["id"])
        s["past"] = datetime.fromisoformat(s["starts_at"]) <= now()
    return jsonify(date=day.isoformat(), shows=shows)


@bp.post("/shows")
@venue_admin_required
def create_show():
    d = _body()
    conn = db()
    try:
        day = _admin_day(d.get("date"))
        city = d.get("city") if d.get("city") in C.LOCATION_IDS else None
        if not city:
            raise ValueError("bad_city")
        if not _cinema_ok(city):
            return err("forbidden", 403)
        hh, mm = map(int, str(d.get("time", "")).split(":"))
        start = datetime.combine(day, datetime.min.time()).replace(hour=hh, minute=mm)
        if mm % 5:
            raise ValueError("bad_time")
        hall = int(d.get("hall"))
        if hall not in C.HALLS:
            raise ValueError("bad_hall")
        movie = store.movie(conn, int(d.get("movie_id")))
        if not movie or not movie["active"]:
            raise ValueError("bad_movie")
        lang = d.get("lang") if d.get("lang") in movie["langs"] else movie["langs"][0]
    except (ValueError, TypeError) as e:
        return err(str(e) if str(e).startswith("bad_") else "bad_show")
    if start <= now():
        return err("bad_time")
    clash = store.overlaps(conn, city, day, hall, start, movie["duration"])
    if clash:
        return err("overlap", 409, show=clash)
    try:
        prices = _clean_prices(d["prices"]) if d.get("prices") else C.prices_for(start.time(), hall, movie, store.price_cfg(conn))
    except (ValueError, TypeError):
        return err("bad_price")
    show_id = store.add_show(conn, city, day, start, hall, movie["id"], lang, prices)
    return jsonify(show=store.find_show(conn, show_id)), 201


@bp.patch("/shows/<show_id>")
@venue_admin_required
def update_show(show_id):
    conn = db()
    show = store.find_show(conn, show_id, include_cancelled=True)
    if not show:
        return err("not_found", 404)
    if not _cinema_ok(show["city"]):
        return err("forbidden", 403)
    d = _body()
    with conn:
        if "cancelled" in d:
            cancel = bool(d["cancelled"])
            if cancel and store.sold_count(conn, show_id):
                return err("has_tickets", 409)
            if not cancel:
                m = store.movie(conn, show["movie_id"])
                clash = store.overlaps(conn, show["city"], date.fromisoformat(show["date"]), show["hall"],
                                       datetime.fromisoformat(show["starts_at"]), m["duration"] if m else 120, ignore_id=show_id)
                if clash:
                    return err("overlap", 409, show=clash)
            conn.execute("UPDATE showtimes SET cancelled = ? WHERE id = ?", (int(cancel), show_id))
        if "prices" in d:
            try:
                prices = _clean_prices(d["prices"] or {})
            except (ValueError, TypeError):
                return err("bad_price")
            conn.execute("UPDATE showtimes SET prices = ? WHERE id = ?", (json.dumps(prices), show_id))
    return jsonify(show=store.find_show(conn, show_id, include_cancelled=True))


@bp.post("/shows/clear")
@venue_admin_required
def clear_hall():
    """Отменить все будущие сеансы зала за день, на которые не продано ни одного билета."""
    d = _body()
    try:
        day = _admin_day(d.get("date"))
        city = d.get("city")
        if city not in C.LOCATION_IDS:
            raise ValueError
        hall = int(d.get("hall"))
        if hall not in C.HALLS:
            raise ValueError
    except (ValueError, TypeError):
        return err("bad_date")
    if not _cinema_ok(city):
        return err("forbidden", 403)
    conn = db()
    n = 0
    with conn:
        for s in store.shows_for_day(conn, day, city):
            if s["hall"] == hall and datetime.fromisoformat(s["starts_at"]) > now() and not store.sold_count(conn, s["id"]):
                conn.execute("UPDATE showtimes SET cancelled = 1 WHERE id = ?", (s["id"],))
                n += 1
    return jsonify(cancelled=n)


# ---------- Цены ----------
@bp.get("/prices")
@admin_required
def get_prices():
    return jsonify(prices=store.price_cfg(db()), labels=list(C.DEFAULT_PRICES))


@bp.put("/prices")
@admin_required
def put_prices():
    d = _body()
    try:
        cfg = {k: int(d["prices"][k]) for k in C.DEFAULT_PRICES}
        if any(not 0 <= v <= 100000 for v in cfg.values()):
            raise ValueError
    except (KeyError, ValueError, TypeError):
        return err("bad_price")
    conn = db()
    store.save_price_cfg(conn, cfg)
    updated = 0
    if d.get("apply_future"):
        # пересчитать цены у будущих сеансов (уже купленные билеты не меняются)
        movies = {m["id"]: m for m in store.movies(conn, include_inactive=True)}
        with conn:
            for r in conn.execute("SELECT id, movie_id, hall, starts_at FROM showtimes WHERE starts_at > ? AND cancelled = 0",
                                  (now().isoformat(timespec="minutes"),)).fetchall():
                m = movies.get(r["movie_id"])
                if not m:
                    continue
                p = C.prices_for(datetime.fromisoformat(r["starts_at"]).time(), r["hall"], m, cfg)
                conn.execute("UPDATE showtimes SET prices = ? WHERE id = ?", (json.dumps(p), r["id"]))
                updated += 1
    return jsonify(prices=cfg, updated=updated)



# ---------- Площадки: стадионы, арена, театр ----------
VENUES = ("kaisar", "central", "arena", "theatre")
TIME_RE = re.compile(r"^([01]\d|2[0-3]):[0-5]\d$")


def _venue_mods():
    import stadium
    import theatre
    import venue_data
    return stadium, theatre, venue_data


def _venue_kinds(vid):
    """Зоны площадки с базовой и текущей ценой."""
    stadium, theatre, vd = _venue_mods()
    over = vd.prices(db(), vid)
    if vid == "theatre":
        base = {z: v["price"] for z, v in theatre.ZONES.items()}
    else:
        base = {}
        for sc in stadium.STADIUMS[vid]["sectors"]:
            base.setdefault(sc["kind"], sc["price"])
        if vid in stadium.CONCERT:
            base["fan"] = stadium.CONCERT[vid]["fan_price"]
    return [{"kind": k, "base": v, "price": over.get(k, v)} for k, v in base.items()]


def _sold(eid):
    table, col = ("theatre_tickets", "show_id") if eid.startswith("t") else ("stadium_tickets", "match_id")
    return db().execute(f"SELECT COUNT(*) FROM {table} WHERE {col} = ?", (eid,)).fetchone()[0]


def _venue_events(vid):
    stadium, theatre, vd = _venue_mods()
    today = now().date()
    hidden = vd.hidden_ids(db())
    if vid == "theatre":
        evs = [{"id": x["id"], "date": x["date"], "time": x["time"], "type": "play", "title": x["play"]["title"],
                "custom": bool(x.get("custom"))} for x in theatre.shows(today, include_hidden=True)]
    else:
        evs = []
        for m in stadium.matches(today, vid, include_hidden=True) + stadium.concerts(today, vid, include_hidden=True):
            title = m["title"] if m.get("type") == "concert" else {"kk": f"{m['home']} — {m['away']}", "ru": f"{m['home']} — {m['away']}"}
            evs.append({"id": m["id"], "date": m["date"], "time": m["time"], "type": m.get("type", "match"), "title": title,
                        "custom": bool(m.get("custom"))})
    for e in evs:
        e["hidden"] = e["id"] in hidden
        e["sold"] = _sold(e["id"])
    return sorted(evs, key=lambda e: (e["date"], e["time"]))


def event_venue(eid: str) -> str | None:
    """Площадка события по его id: t… — театр, m/c/h/x/y… — стадионы и арена."""
    stadium, _t, _vd = _venue_mods()
    if eid.startswith("t"):
        return "theatre"
    for vid, s in stadium.STADIUMS.items():
        if s["info"]["prefix"] == eid[:1]:
            return vid
    for vid, c in stadium.CONCERT.items():
        if c["prefix"] == eid[:1]:
            return vid
    return None


@bp.get("/venues")
@venue_admin_required
def venues_list():
    stadium, theatre, _vd = _venue_mods()
    out = []
    for vid in VENUES:
        if not team.can(g.scope, vid):
            continue
        name = theatre.THEATRE["name"] if vid == "theatre" else stadium.STADIUMS[vid]["info"]["name"]
        types = ["play"] if vid == "theatre" else (["match", "concert"] if vid in stadium.CONCERT else ["match"])
        out.append({"id": vid, "name": name, "types": types, "kinds": _venue_kinds(vid), "events": _venue_events(vid)})
    plays = [{"id": p["id"], "title": p["title"]} for p in theatre.PLAYS]
    return jsonify(venues=out, plays=plays)


@bp.post("/venues/<vid>/events")
@venue_admin_required
def venue_add_event(vid):
    stadium, theatre, _vd = _venue_mods()
    if vid not in VENUES:
        return err("not_found", 404)
    if not team.can(g.scope, vid):
        return err("forbidden", 403)
    d = _body()
    kind = d.get("type")
    try:
        day = date.fromisoformat(str(d.get("date", "")))
    except ValueError:
        return err("bad_date")
    t = str(d.get("time", ""))
    if not TIME_RE.match(t):
        return err("bad_time")
    if day < now().date() or day > now().date() + timedelta(days=365):
        return err("bad_date")
    row = {"home": None, "away": None, "title_kk": None, "title_ru": None, "play_id": None}
    if vid == "theatre":
        if kind != "play" or d.get("play_id") not in theatre.PLAYS_BY_ID:
            return err("bad_event")
        row["play_id"] = d["play_id"]
        eid = f"t{day:%Y%m%d}-{t.replace(':', '')}"
        exists = any(x["id"] == eid for x in theatre.shows(now().date(), include_hidden=True))
    else:
        if kind == "match":
            row["home"] = str(d.get("home", "")).strip()[:40]
            row["away"] = str(d.get("away", "")).strip()[:40]
            row["title_kk"] = (str(d.get("title_kk", "")).strip() or None) and str(d["title_kk"]).strip()[:60]
            row["title_ru"] = (str(d.get("title_ru", "")).strip() or None) and str(d["title_ru"]).strip()[:60]
            if not row["home"] or not row["away"]:
                return err("bad_event")
            prefix = stadium.STADIUMS[vid]["info"]["prefix"]
        elif kind == "concert" and vid in stadium.CONCERT:
            row["title_kk"] = str(d.get("title_kk", "")).strip()[:60]
            row["title_ru"] = str(d.get("title_ru", "")).strip()[:60] or row["title_kk"]
            if not row["title_kk"]:
                return err("bad_event")
            prefix = stadium.CONCERT[vid]["prefix"]
        else:
            return err("bad_event")
        eid = f"{prefix}{day:%Y%m%d}-{t.replace(':', '')}"
        exists = any(m["id"] == eid for m in stadium.matches(now().date(), vid, True) + stadium.concerts(now().date(), vid, True))
    if exists:
        return err("event_exists", 409)
    conn = db()
    with conn:
        conn.execute("INSERT INTO venue_events (id, venue, type, day, time, home, away, title_kk, title_ru, play_id, created_at) "
                     "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                     (eid, vid, kind, day.isoformat(), t, row["home"], row["away"], row["title_kk"], row["title_ru"], row["play_id"],
                      now().isoformat(timespec="seconds")))
    return jsonify(id=eid, events=_venue_events(vid)), 201


@bp.delete("/venues/events/<eid>")
@venue_admin_required
def venue_remove_event(eid):
    """Своё событие удаляется, демо-событие скрывается. С проданными билетами — нельзя."""
    if not team.can(g.scope, event_venue(eid)):
        return err("forbidden", 403)
    if _sold(eid):
        return err("has_tickets", 409)
    conn = db()
    with conn:
        if conn.execute("SELECT 1 FROM venue_events WHERE id = ?", (eid,)).fetchone():
            conn.execute("DELETE FROM venue_events WHERE id = ?", (eid,))
        else:
            conn.execute("INSERT OR IGNORE INTO venue_hidden (event_id) VALUES (?)", (eid,))
    return jsonify(ok=True)


@bp.post("/venues/events/<eid>/restore")
@venue_admin_required
def venue_restore_event(eid):
    if not team.can(g.scope, event_venue(eid)):
        return err("forbidden", 403)
    conn = db()
    with conn:
        conn.execute("DELETE FROM venue_hidden WHERE event_id = ?", (eid,))
    return jsonify(ok=True)


@bp.put("/venues/<vid>/prices")
@venue_admin_required
def venue_prices(vid):
    if vid not in VENUES:
        return err("not_found", 404)
    if not team.can(g.scope, vid):
        return err("forbidden", 403)
    d = _body().get("prices") or {}
    kinds = {k["kind"]: k["base"] for k in _venue_kinds(vid)}
    try:
        vals = {k: int(v) for k, v in d.items() if k in kinds}
    except (TypeError, ValueError):
        return err("bad_price")
    if any(not 0 <= v <= 500000 for v in vals.values()):
        return err("bad_price")
    conn = db()
    with conn:
        for k, v in vals.items():
            if v == kinds[k]:
                conn.execute("DELETE FROM venue_prices WHERE venue = ? AND kind = ?", (vid, k))
            else:
                conn.execute("DELETE FROM venue_prices WHERE venue = ? AND kind = ?", (vid, k))
                conn.execute("INSERT INTO venue_prices (venue, kind, price) VALUES (?, ?, ?)", (vid, k, v))
    return jsonify(kinds=_venue_kinds(vid))



# ---------- Контролёры (доступ к сканеру QR на входе) ----------
STAFF_EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def _staff_list():
    rows = db().execute("SELECT s.email, s.added_at, u.name FROM staff s LEFT JOIN users u ON lower(u.email) = s.email ORDER BY s.added_at").fetchall()
    return [{"email": r["email"], "added_at": r["added_at"], "registered": r["name"] is not None, "name": r["name"]} for r in rows]


@bp.get("/staff")
@admin_required
def staff_list():
    return jsonify(staff=_staff_list())


@bp.post("/staff")
@admin_required
def staff_add():
    email = str(_body().get("email", "")).strip().lower()
    if not STAFF_EMAIL_RE.match(email) or len(email) > 120:
        return err("bad_email")
    conn = db()
    with conn:
        conn.execute("DELETE FROM staff WHERE email = ?", (email,))
        conn.execute("INSERT INTO staff (email, added_at, added_by) VALUES (?, ?, ?)", (email, now().isoformat(timespec="seconds"), _d.current_user()["id"]))
    return jsonify(staff=_staff_list()), 201


@bp.delete("/staff/<path:email>")
@admin_required
def staff_remove(email):
    conn = db()
    with conn:
        conn.execute("DELETE FROM staff WHERE email = ?", (email.strip().lower(),))
    return jsonify(staff=_staff_list())


# ---------- Статистика площадки (руководитель — любая, админ — только своя) ----------
def _venue_sales(vid):
    """Проданные места площадки: (код заказа, событие, цена, время, покупатель)."""
    stadium, _t, _vd = _venue_mods()
    conn = db()
    v = team.VENUES[vid]
    if v["kind"] == "cinema":
        return conn.execute(
            "SELECT b.code, bs.showtime_id AS eid, bs.price, b.created_at, u.name FROM booking_seats bs "
            "JOIN bookings b ON b.id = bs.booking_id JOIN users u ON u.id = b.user_id WHERE bs.showtime_id LIKE ?",
            (v["loc"] + "-%",)).fetchall()
    if v["kind"] == "theatre":
        return conn.execute("SELECT t.code, t.show_id AS eid, t.price, t.created_at, u.name FROM theatre_tickets t "
                            "JOIN users u ON u.id = t.user_id").fetchall()
    prefixes = [stadium.STADIUMS[vid]["info"]["prefix"]] + ([stadium.CONCERT[vid]["prefix"]] if vid in stadium.CONCERT else [])
    ph = ", ".join("?" * len(prefixes))
    return conn.execute(f"SELECT t.code, t.match_id AS eid, t.price, t.created_at, u.name FROM stadium_tickets t "
                        f"JOIN users u ON u.id = t.user_id WHERE substr(t.match_id, 1, 1) IN ({ph})", prefixes).fetchall()


def _event_info(vid, eid, conn):
    """Название и дата события для таблиц статистики."""
    stadium, theatre, _vd = _venue_mods()
    kind = team.VENUES[vid]["kind"]
    blank = {"title": {"kk": eid, "ru": eid}, "date": None, "time": ""}
    if kind == "cinema":
        show = store.find_show(conn, eid, include_cancelled=True)
        if not show:
            return blank
        m = store.movie(conn, show["movie_id"])
        return {"title": m["title"] if m else {"kk": "Кино", "ru": "Кино"}, "date": show["date"], "time": show["starts_at"][11:16],
                "extra": f"Зал {show['hall']}"}
    if kind == "theatre":
        x = theatre.find_show(eid)
        return {"title": x["play"]["title"], "date": x["date"], "time": x["time"]} if x else blank
    m = stadium.find_match(eid)
    if not m:
        return blank
    title = m["title"] if m.get("type") == "concert" else {"kk": f"{m['home']} — {m['away']}", "ru": f"{m['home']} — {m['away']}"}
    return {"title": title, "date": m["date"], "time": m["time"]}


@bp.get("/venue-stats")
@venue_admin_required
def venue_stats():
    vid = request.args.get("venue") or (g.scope[0] if g.scope else "kaisar")
    if vid not in team.VENUES:
        return err("not_found", 404)
    if not team.can(g.scope, vid):
        return err("forbidden", 403)
    conn = db()
    rows = _venue_sales(vid)
    today = now().date().isoformat()
    since = (now().date() - timedelta(days=13)).isoformat()
    by_event, by_day, orders = {}, {}, {}
    for r in rows:
        e = by_event.setdefault(r["eid"], {"id": r["eid"], "tickets": 0, "revenue": 0})
        e["tickets"] += 1
        e["revenue"] += r["price"]
        d = r["created_at"][:10]
        if d >= since:
            by_day.setdefault(d, {"day": d, "revenue": 0, "tickets": 0})
            by_day[d]["revenue"] += r["price"]
            by_day[d]["tickets"] += 1
        o = orders.setdefault(r["code"], {"code": r["code"], "eid": r["eid"], "seats": 0, "total": 0, "created_at": r["created_at"], "customer": r["name"]})
        o["seats"] += 1
        o["total"] += r["price"]
    for e in by_event.values():
        e.update(_event_info(vid, e["id"], conn))
    events = sorted(by_event.values(), key=lambda e: (e.get("date") or "", e.get("time") or ""), reverse=True)[:40]
    recent = sorted(orders.values(), key=lambda o: o["created_at"], reverse=True)[:20]
    for o in recent:
        o["title"] = by_event[o["eid"]]["title"]
        o["date"] = by_event[o["eid"]].get("date")
    checked = conn.execute("SELECT COUNT(*) FROM checkins WHERE venue = ? AND checked_at LIKE ?", (vid, today + "%")).fetchone()[0]
    checked_all = conn.execute("SELECT COUNT(*) FROM checkins WHERE venue = ?", (vid,)).fetchone()[0]
    venues = [{"id": k, "name": v["name"], "kind": v["kind"]} for k, v in team.VENUES.items() if team.can(g.scope, k)]
    return jsonify(
        venue=vid, venue_name=team.venue_name(vid), kind=team.VENUES[vid]["kind"], loc=team.VENUES[vid].get("loc"), venues=venues,
        revenue=sum(r["price"] for r in rows), tickets=len(rows), orders=len(orders),
        today_revenue=sum(r["price"] for r in rows if r["created_at"][:10] == today),
        today_tickets=sum(1 for r in rows if r["created_at"][:10] == today),
        checked_today=checked, checked_total=checked_all,
        by_day=sorted(by_day.values(), key=lambda x: x["day"]), events=events, recent=recent,
    )
