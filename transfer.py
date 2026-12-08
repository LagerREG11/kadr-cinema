"""Передача билета другу: владелец указывает email зарегистрированного пользователя.

Билет (все места брони) переходит к другу с новым кодом — старый QR-код перестаёт действовать.
Нельзя передать билет, по которому уже был проход, и билет на начавшееся событие."""
from __future__ import annotations

import re
import secrets
from datetime import datetime
from types import SimpleNamespace

from flask import Blueprint, jsonify

bp = Blueprint("transfer", __name__, url_prefix="/api/tickets")
_d = SimpleNamespace()

SCHEMA = """
CREATE TABLE IF NOT EXISTS ticket_transfers (
    id INTEGER PRIMARY KEY,
    old_code TEXT NOT NULL,
    new_code TEXT NOT NULL,
    from_user INTEGER NOT NULL,
    to_user INTEGER NOT NULL,
    created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS ticket_refunds (
    id INTEGER PRIMARY KEY,
    code TEXT NOT NULL,
    kind TEXT NOT NULL,
    user_id INTEGER NOT NULL,
    event_id TEXT NOT NULL,
    amount INTEGER NOT NULL,
    exchange INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
);
"""
REFUND_HOURS = 2  # вернуть можно не позже чем за 2 часа до начала (то же правило на странице «Возврат билетов»)
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def setup(**deps):
    _d.__dict__.update(deps)


def init(conn):
    conn.executescript(SCHEMA)


def _owned(conn, code: str, user_id: int):
    """Вид билета, время начала события и таблица, если билет принадлежит пользователю."""
    import stadium
    import store
    import theatre
    b = conn.execute("SELECT showtime_id FROM bookings WHERE code = ? AND user_id = ?", (code, user_id)).fetchone()
    if b:
        show = store.find_show(conn, b["showtime_id"], include_cancelled=True)
        return "bookings", show["starts_at"] if show else None
    r = conn.execute("SELECT match_id FROM stadium_tickets WHERE code = ? AND user_id = ? LIMIT 1", (code, user_id)).fetchone()
    if r:
        m = stadium.find_match(r["match_id"])
        return "stadium_tickets", m["starts_at"] if m else None
    r = conn.execute("SELECT show_id FROM theatre_tickets WHERE code = ? AND user_id = ? LIMIT 1", (code, user_id)).fetchone()
    if r:
        s = theatre.find_show(r["show_id"])
        return "theatre_tickets", s["starts_at"] if s else None
    return None, None


@bp.post("/transfer")
def transfer():
    user = _d.current_user()
    if not user:
        return _d.err("auth_required", 401)
    d = _d.body()
    code = str(d.get("code", "")).strip().upper()
    email = str(d.get("email", "")).strip().lower()
    if not EMAIL_RE.match(email):
        return _d.err("bad_email")
    conn = _d.db()
    table, starts_at = _owned(conn, code, user["id"])
    if not table:
        return _d.err("not_found", 404)
    if not starts_at or datetime.fromisoformat(starts_at) <= _d.now():
        return _d.err("show_started", 409)
    if conn.execute("SELECT 1 FROM checkins WHERE code = ?", (code,)).fetchone():
        return _d.err("already_used", 409)
    friend = conn.execute("SELECT id, name FROM users WHERE lower(email) = ?", (email,)).fetchone()
    if not friend:
        return _d.err("friend_not_found", 404)
    if friend["id"] == user["id"]:
        return _d.err("self_transfer")
    new_code = code[0] + secrets.token_hex(3).upper()
    ts = _d.now().isoformat(timespec="seconds")
    with conn:
        conn.execute(f"UPDATE {table} SET user_id = ?, code = ? WHERE code = ?", (friend["id"], new_code, code))
        conn.execute("INSERT INTO ticket_transfers (old_code, new_code, from_user, to_user, created_at) VALUES (?, ?, ?, ?, ?)",
                     (code, new_code, user["id"], friend["id"], ts))
    first = (friend["name"] or "").split(" ")[0]
    return jsonify(ok=True, to=first)


@bp.post("/refund")
def refund():
    """Возврат билета владельцем: не позже чем за REFUND_HOURS до начала и если по билету не было прохода.
    Места освобождаются сразу. exchange=true — тот же возврат, но человека ведём выбрать другое место."""
    from datetime import timedelta
    user = _d.current_user()
    if not user:
        return _d.err("auth_required", 401)
    d = _d.body()
    code = str(d.get("code", "")).strip().upper()
    exchange = bool(d.get("exchange"))
    conn = _d.db()
    table, starts_at = _owned(conn, code, user["id"])
    if not table:
        return _d.err("not_found", 404)
    if conn.execute("SELECT 1 FROM checkins WHERE code = ?", (code,)).fetchone():
        return _d.err("already_used", 409)
    if not starts_at or datetime.fromisoformat(starts_at) - timedelta(hours=REFUND_HOURS) <= _d.now():
        return _d.err("refund_too_late", 409, hours=REFUND_HOURS)
    with conn:
        if table == "bookings":
            b = conn.execute("SELECT id, showtime_id, total, paid, gift_used, gift_code FROM bookings WHERE code = ?", (code,)).fetchone()
            if not b:  # параллельный возврат уже удалил заказ
                return _d.err("not_found", 404)
            # на карту возвращается только оплаченное картой; подарочный сертификат пополняется обратно
            amount = b["paid"] if b["paid"] is not None else b["total"]
            kind, event_id, href = "cinema", b["showtime_id"], f"#/session/{b['showtime_id']}"
            if b["gift_used"] and b["gift_code"]:
                conn.execute("UPDATE gift_cards SET balance = balance + ? WHERE code = ?", (b["gift_used"], b["gift_code"]))
            # бонусы по заказу — обратной записью: списанные возвращаются, начисленные снимаются, но баланс не уходит в минус
            net = int(conn.execute("SELECT COALESCE(SUM(delta), 0) FROM bonus_ledger WHERE booking_id = ?", (b["id"],)).fetchone()[0] or 0)
            if net > 0:
                bal = int(conn.execute("SELECT COALESCE(SUM(delta), 0) FROM bonus_ledger WHERE user_id = ?", (user["id"],)).fetchone()[0] or 0)
                net = min(net, max(bal, 0))
            if net:
                conn.execute("INSERT INTO bonus_ledger (user_id, delta, reason, booking_id, created_at) VALUES (?, ?, 'refund', NULL, ?)",
                             (user["id"], -net, _d.now().isoformat(timespec="seconds")))
            conn.execute("DELETE FROM booking_seats WHERE booking_id = ?", (b["id"],))
            conn.execute("DELETE FROM bookings WHERE id = ?", (b["id"],))
        elif table == "stadium_tickets":
            r = conn.execute("SELECT match_id, SUM(price) AS total FROM stadium_tickets WHERE code = ? GROUP BY match_id", (code,)).fetchone()
            if not r:
                return _d.err("not_found", 404)
            kind, event_id, amount, href = "stadium", r["match_id"], r["total"], f"#/stadium/{r['match_id']}"
            conn.execute("DELETE FROM stadium_tickets WHERE code = ?", (code,))
        else:
            r = conn.execute("SELECT show_id, SUM(price) AS total FROM theatre_tickets WHERE code = ? GROUP BY show_id", (code,)).fetchone()
            if not r:
                return _d.err("not_found", 404)
            kind, event_id, amount, href = "theatre", r["show_id"], r["total"], f"#/theatre/{r['show_id']}"
            conn.execute("DELETE FROM theatre_tickets WHERE code = ?", (code,))
        conn.execute("INSERT INTO ticket_refunds (code, kind, user_id, event_id, amount, exchange, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
                     (code, kind, user["id"], event_id, int(amount or 0), int(exchange), _d.now().isoformat(timespec="seconds")))
    return jsonify(ok=True, amount=int(amount or 0), kind=kind, href=href)
