"""Пуш-напоминания: «Матч через 3 часа, ваш вход — ворота 4».

Ключи VAPID создаются сервером сами при первом запуске и хранятся в базе (таблица settings) —
вручную ничего вводить не нужно. Подписки браузеров — в push_subs. Рассылку запускает /api/push/tick:
его раз в 15 минут вызывает расписание GitHub Actions (.github/workflows/reminders.yml).
Повторно одно и то же напоминание не отправляется (push_sent)."""
from __future__ import annotations

import base64
import json
from datetime import datetime, timedelta
from types import SimpleNamespace

from flask import Blueprint, jsonify

bp = Blueprint("push", __name__, url_prefix="/api/push")
_d = SimpleNamespace()
SITE = "https://kadr-cinema.onrender.com"

SCHEMA = """
CREATE TABLE IF NOT EXISTS push_subs (
    endpoint TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    p256dh TEXT NOT NULL,
    auth TEXT NOT NULL,
    created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS push_sent (key TEXT PRIMARY KEY, sent_at TEXT NOT NULL);
"""


def setup(**deps):
    _d.__dict__.update(deps)


def init(conn):
    conn.executescript(SCHEMA)


def _b64(b: bytes) -> str:
    return base64.urlsafe_b64encode(b).rstrip(b"=").decode()


def keys(conn) -> tuple[str, str]:
    """(публичный ключ для браузера, приватный ключ для отправки); создаются один раз."""
    row = conn.execute("SELECT value FROM settings WHERE key = 'vapid'").fetchone()
    if row:
        k = json.loads(row["value"])
        return k["public"], k["private"]
    from cryptography.hazmat.primitives import serialization
    from cryptography.hazmat.primitives.asymmetric import ec
    pk = ec.generate_private_key(ec.SECP256R1())
    private = _b64(pk.private_bytes(serialization.Encoding.DER, serialization.PrivateFormat.PKCS8, serialization.NoEncryption()))
    public = _b64(pk.public_key().public_bytes(serialization.Encoding.X962, serialization.PublicFormat.UncompressedPoint))
    with conn:
        conn.execute("INSERT OR IGNORE INTO settings (key, value) VALUES ('vapid', ?)", (json.dumps({"public": public, "private": private}),))
    return keys(conn)


@bp.get("/key")
def get_key():
    return jsonify(key=keys(_d.db())[0])


@bp.post("/subscribe")
def subscribe():
    user = _d.current_user()
    if not user:
        return _d.err("auth_required", 401)
    d = _d.body()
    ep = str(d.get("endpoint", ""))
    k = d.get("keys") or {}
    if not ep.startswith("https://") or not k.get("p256dh") or not k.get("auth") or len(ep) > 600:
        return _d.err("bad_subscription")
    conn = _d.db()
    with conn:
        conn.execute("DELETE FROM push_subs WHERE endpoint = ?", (ep,))
        conn.execute("INSERT INTO push_subs (endpoint, user_id, p256dh, auth, created_at) VALUES (?, ?, ?, ?, ?)",
                     (ep, user["id"], str(k["p256dh"]), str(k["auth"]), _d.now().isoformat(timespec="seconds")))
    return jsonify(ok=True)


@bp.post("/unsubscribe")
def unsubscribe():
    ep = str(_d.body().get("endpoint", ""))
    conn = _d.db()
    with conn:
        conn.execute("DELETE FROM push_subs WHERE endpoint = ?", (ep,))
    return jsonify(ok=True)


def _upcoming(conn, now: datetime, horizon: datetime) -> list[dict]:
    """Билеты на события, которые начнутся в ближайшие 3 часа: кому, что, когда, через какой вход."""
    import stadium
    import store
    import theatre
    out = []
    for b in conn.execute("SELECT code, user_id, showtime_id FROM bookings"):
        sh = store.find_show(conn, b["showtime_id"])
        if sh and now < datetime.fromisoformat(sh["starts_at"]) <= horizon:
            mv = store.movie(conn, sh["movie_id"])
            out.append({"key": b["code"], "user": b["user_id"], "title": mv["title"] if mv else {"kk": "Кино", "ru": "Кино"},
                        "starts": sh["starts_at"], "gate": {"kk": f"Зал {sh['hall']}", "ru": f"Зал {sh['hall']}"}, "url": f"/#/ticket/{b['code']}"})
    seen = set()
    for r in conn.execute("SELECT code, user_id, match_id, sector FROM stadium_tickets"):
        if r["code"] in seen:
            continue
        seen.add(r["code"])
        m = stadium.find_match(r["match_id"])
        if m and now < datetime.fromisoformat(m["starts_at"]) <= horizon:
            sid = m["stadium"]
            title = m["title"] if m.get("type") == "concert" else {"kk": f"{m['home']} — {m['away']}", "ru": f"{m['home']} — {m['away']}"}
            out.append({"key": r["code"], "user": r["user_id"], "title": title, "starts": m["starts_at"],
                        "gate": stadium.gate_for(sid, r["sector"]), "url": "/#/tickets"})
    for r in conn.execute("SELECT code, user_id, show_id, seat FROM theatre_tickets"):
        if r["code"] in seen:
            continue
        seen.add(r["code"])
        s = theatre.find_show(r["show_id"])
        if s and now < datetime.fromisoformat(s["starts_at"]) <= horizon:
            out.append({"key": r["code"], "user": r["user_id"], "title": s["play"]["title"], "starts": s["starts_at"],
                        "gate": theatre.gate_for(r["seat"]), "url": "/#/tickets"})
    return out


@bp.route("/tick", methods=["GET", "POST"])
def tick():
    """Разослать напоминания за ~3 часа до начала. Безопасно вызывать сколько угодно раз."""
    from pywebpush import WebPushException, webpush
    conn = _d.db()
    now = _d.now()
    public, private = keys(conn)
    sent = 0
    for ev in _upcoming(conn, now, now + timedelta(hours=3)):
        key = f"{ev['key']}:3h"
        if conn.execute("SELECT 1 FROM push_sent WHERE key = ?", (key,)).fetchone():
            continue
        subs = conn.execute("SELECT endpoint, p256dh, auth FROM push_subs WHERE user_id = ?", (ev["user"],)).fetchall()
        if not subs:
            continue
        lang = "kk"
        mins = max(1, int((datetime.fromisoformat(ev["starts"]) - now).total_seconds() // 60))
        when = f"{mins // 60} сағ {mins % 60:02d} мин" if mins >= 60 else f"{mins} мин"
        when_ru = f"{mins // 60} ч {mins % 60:02d} мин" if mins >= 60 else f"{mins} мин"
        payload = json.dumps({
            "title": f"⏰ {ev['title'].get(lang) or ev['title'].get('ru')}",
            "body": f"{when} қалды · {ev['gate'].get('kk', '')}\nЧерез {when_ru} · {ev['gate'].get('ru', '')}",
            "url": ev["url"],
        }, ensure_ascii=False)
        for sub in subs:
            try:
                webpush({"endpoint": sub["endpoint"], "keys": {"p256dh": sub["p256dh"], "auth": sub["auth"]}}, payload,
                        vapid_private_key=private, vapid_claims={"sub": SITE}, timeout=10)
                sent += 1
            except WebPushException as e:
                if e.response is not None and e.response.status_code in (404, 410):  # подписка больше не действует
                    with conn:
                        conn.execute("DELETE FROM push_subs WHERE endpoint = ?", (sub["endpoint"],))
            except Exception:  # сеть и т.п. — попробуем в следующий раз
                continue
        with conn:
            conn.execute("INSERT OR IGNORE INTO push_sent (key, sent_at) VALUES (?, ?)", (key, now.isoformat(timespec="seconds")))
    return jsonify(ok=True, sent=sent)
