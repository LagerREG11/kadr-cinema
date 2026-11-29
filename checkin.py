"""Контроль на входе: сканирование QR-кода билета контролёром.

Билет любого вида (кино, стадион/арена, театр) ищется по коду из QR. В день события вход отмечается
один раз; повторный скан показывает «уже использован». Доступ — у администраторов и у сотрудников
из переменной окружения STAFF_EMAILS (через запятую)."""
from __future__ import annotations

import os
import re
from types import SimpleNamespace

from flask import Blueprint, jsonify

bp = Blueprint("checkin", __name__, url_prefix="/api/checkin")
_d = SimpleNamespace()

SCHEMA = """
CREATE TABLE IF NOT EXISTS staff (
    email TEXT PRIMARY KEY,
    added_at TEXT NOT NULL,
    added_by INTEGER
);
CREATE TABLE IF NOT EXISTS checkins (
    code TEXT PRIMARY KEY,
    kind TEXT NOT NULL,
    checked_at TEXT NOT NULL,
    checked_by INTEGER
);
"""
CODE_RE = re.compile(r"^[A-Z0-9]{4,12}$")


def setup(**deps):
    _d.__dict__.update(deps)


def init(conn):
    conn.executescript(SCHEMA)


def staff_emails() -> set:
    return {e.strip().lower() for e in os.environ.get("STAFF_EMAILS", "").split(",") if e.strip()}


def is_staff(row) -> bool:
    """Админ, email из STAFF_EMAILS или контролёр, добавленный в админ-панели (таблица staff)."""
    if not row:
        return False
    email = row["email"].lower()
    if _d.is_admin(row) or email in staff_emails():
        return True
    try:
        return bool(_d.db().execute("SELECT 1 FROM staff WHERE email = ?", (email,)).fetchone())
    except Exception:
        return False


def parse_code(raw: str) -> str | None:
    """«3DT:CODE:show», «KAISAR:CODE», «BEKEZHANOV:CODE» или просто код."""
    raw = (raw or "").strip().upper()
    parts = raw.split(":")
    code = parts[1] if len(parts) >= 2 and parts[0] in ("3DT", "KADR", "KAISAR", "BEKEZHANOV") else parts[0]
    return code if CODE_RE.match(code) else None


def find_ticket(code: str) -> dict | None:
    """Билет по коду: вид, событие, места, вход, дата."""
    import stadium
    import store
    import theatre
    conn = _d.db()
    b = conn.execute("SELECT * FROM bookings WHERE code = ?", (code,)).fetchone()
    if b:
        show = store.find_show(conn, b["showtime_id"], include_cancelled=True)
        movie = store.movie(conn, show["movie_id"]) if show else None
        seats = [r["seat"] for r in conn.execute("SELECT seat FROM booking_seats WHERE booking_id = ? ORDER BY seat", (b["id"],))]
        return {"kind": "cinema", "title": movie["title"] if movie else {"kk": "Кино", "ru": "Кино"},
                "date": show["date"] if show else None, "time": show["starts_at"][11:16] if show else "",
                "place": {"kk": f"Зал {show['hall']}", "ru": f"Зал {show['hall']}"} if show else None,
                "seats": seats, "seat_kind": "cinema", "gate": None}
    rows = conn.execute("SELECT match_id, sector, seat FROM stadium_tickets WHERE code = ? ORDER BY id", (code,)).fetchall()
    if rows:
        mid = rows[0]["match_id"]
        m = stadium.find_match(mid)
        sid = next((k for k, v in stadium.STADIUMS.items() if v["info"]["prefix"] == mid[:1]),
                   next((k for k, v in stadium.CONCERT.items() if v["prefix"] == mid[:1]), "kaisar"))
        if m:
            title = m["title"] if m.get("type") == "concert" else {"kk": f"{m['home']} — {m['away']}", "ru": f"{m['home']} — {m['away']}"}
        else:
            title = stadium.STADIUMS[sid]["info"]["name"]
        return {"kind": "stadium", "title": title, "date": m["date"] if m else f"{mid[1:5]}-{mid[5:7]}-{mid[7:9]}",
                "time": m["time"] if m else "", "place": stadium.STADIUMS[sid]["info"]["name"], "sector": rows[0]["sector"],
                "seats": [r["seat"] for r in rows], "seat_kind": "stadium", "gate": stadium.gate_for(sid, rows[0]["sector"])}
    rows = conn.execute("SELECT show_id, seat FROM theatre_tickets WHERE code = ? ORDER BY id", (code,)).fetchall()
    if rows:
        sid = rows[0]["show_id"]
        s = theatre.find_show(sid)
        return {"kind": "theatre", "title": s["play"]["title"] if s else theatre.THEATRE["name"],
                "date": s["date"] if s else f"{sid[1:5]}-{sid[5:7]}-{sid[7:9]}", "time": s["time"] if s else "",
                "place": theatre.THEATRE["name"], "seats": [r["seat"] for r in rows], "seat_kind": "theatre",
                "gate": theatre.gate_for(rows[0]["seat"])}
    return None


@bp.post("")
def check():
    user = _d.current_user()
    if not user:
        return _d.err("auth_required", 401)
    if not is_staff(user):
        return _d.err("forbidden", 403)
    d = _d.body()
    code = parse_code(str(d.get("qr", "")))
    if not code:
        return jsonify(status="invalid")
    t = find_ticket(code)
    if not t:
        return jsonify(status="invalid", code=code)
    t["code"] = code
    today = _d.now().date().isoformat()
    conn = _d.db()
    used = conn.execute("SELECT checked_at FROM checkins WHERE code = ?", (code,)).fetchone()
    if used:
        return jsonify(status="used", ticket=t, checked_at=used["checked_at"])
    if t["date"] != today:
        return jsonify(status="wrong_day", ticket=t)
    ts = _d.now().isoformat(timespec="seconds")
    try:
        with conn:
            conn.execute("INSERT INTO checkins (code, kind, checked_at, checked_by) VALUES (?, ?, ?, ?)", (code, t["kind"], ts, user["id"]))
    except _d.IntegrityError:  # два контролёра отсканировали одновременно
        return jsonify(status="used", ticket=t, checked_at=ts)
    return jsonify(status="ok", ticket=t, checked_at=ts)


@bp.get("/stats")
def stats():
    user = _d.current_user()
    if not is_staff(user):
        return _d.err("forbidden", 403)
    today = _d.now().date().isoformat()
    n = _d.db().execute("SELECT COUNT(*) FROM checkins WHERE checked_at LIKE ?", (today + "%",)).fetchone()[0]
    return jsonify(today=n)
