"""Команда площадок: руководитель создаёт аккаунты админов и контролёров и прикрепляет каждого к одной площадке.

Роли:
- руководитель (owner) — email из ADMIN_EMAILS: видит всё, управляет командой;
- админ площадки (admin) — события, цены, сеансы и статистика только своей площадки;
- контролёр (controller) — сканирует на входе только билеты своей площадки.
Площадка «*» — все площадки (так переносятся контролёры, добавленные до появления команды).
"""
from __future__ import annotations

import re
import secrets
from types import SimpleNamespace

from flask import Blueprint, jsonify
from werkzeug.security import generate_password_hash

bp = Blueprint("team", __name__, url_prefix="/api/team")
_d = SimpleNamespace()

SCHEMA = """
CREATE TABLE IF NOT EXISTS team (
    email TEXT PRIMARY KEY,
    role TEXT NOT NULL,
    venue TEXT NOT NULL,
    added_at TEXT NOT NULL,
    added_by INTEGER
);
"""
ROLES = ("admin", "controller")
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")

# площадки, к которым прикрепляются сотрудники; кинотеатры — по ключу расписания ТРЦ
VENUES = {
    "kaisar": {"kind": "stadium", "city": "kzo", "name": {"kk": "Қайсар Арена", "ru": "Кайсар Арена"}},
    "theatre": {"kind": "theatre", "city": "kzo", "name": {"kk": "Н. Бекежанов атындағы драма театры", "ru": "Драмтеатр им. Н. Бекежанова"}},
    "cinema:kzo": {"kind": "cinema", "city": "kzo", "loc": "kzo", "name": {"kk": "Aray City Mall · кино", "ru": "Aray City Mall · кино"}},
    "central": {"kind": "stadium", "city": "ala", "name": {"kk": "Орталық стадион", "ru": "Центральный стадион"}},
    "arena": {"kind": "stadium", "city": "ala", "name": {"kk": "Almaty Arena", "ru": "Almaty Arena"}},
    "cinema:ala": {"kind": "cinema", "city": "ala", "loc": "ala", "name": {"kk": "MEGA Alma-Ata · кино", "ru": "MEGA Alma-Ata · кино"}},
    "cinema:alaesn": {"kind": "cinema", "city": "ala", "loc": "alaesn", "name": {"kk": "Esentai Mall · кино", "ru": "Esentai Mall · кино"}},
    "cinema:alamsk": {"kind": "cinema", "city": "ala", "loc": "alamsk", "name": {"kk": "Moskva Metropolitan · кино", "ru": "Moskva Metropolitan · кино"}},
}
ALL = {"kk": "Барлық алаңдар", "ru": "Все площадки"}


def setup(**deps):
    _d.__dict__.update(deps)


def init(conn):
    conn.executescript(SCHEMA)
    # контролёры из старой таблицы staff → команда (на все площадки), один раз
    try:
        for r in conn.execute("SELECT email, added_at, added_by FROM staff").fetchall():
            if not conn.execute("SELECT 1 FROM team WHERE email = ?", (r["email"],)).fetchone():
                conn.execute("INSERT INTO team (email, role, venue, added_at, added_by) VALUES (?, 'controller', '*', ?, ?)",
                             (r["email"], r["added_at"], r["added_by"]))
        conn.commit()
    except Exception:
        conn.rollback()


def venue_name(vid):
    return ALL if vid == "*" else VENUES.get(vid, {}).get("name", {"kk": vid, "ru": vid})


def member(row):
    """Запись команды пользователя: {'role', 'venue'} или None."""
    if not row:
        return None
    try:
        r = _d.db().execute("SELECT role, venue FROM team WHERE email = ?", (row["email"].lower(),)).fetchone()
    except Exception:
        return None
    return {"role": r["role"], "venue": r["venue"]} if r else None


def role_info(row) -> dict:
    """Для /api/me: роль, площадка и её название."""
    if not row:
        return {"role": None}
    if _d.is_admin(row):
        return {"role": "owner", "venue": "*", "venue_name": ALL}
    m = member(row)
    if not m:
        return {"role": None}
    return {"role": m["role"], "venue": m["venue"], "venue_name": venue_name(m["venue"]),
            "venue_kind": VENUES.get(m["venue"], {}).get("kind")}


def admin_venues(row) -> list | None:
    """Площадки, которыми пользователь управляет: None — все (руководитель), [] — никакими."""
    if not row:
        return []
    if _d.is_admin(row):
        return None
    m = member(row)
    if not m or m["role"] != "admin":
        return []
    return None if m["venue"] == "*" else [m["venue"]]


def check_venues(row) -> list | None:
    """Площадки, на которых пользователь может проверять билеты: None — все, [] — никакие."""
    if not row:
        return []
    if _d.is_admin(row):
        return None
    m = member(row)
    if not m:
        return []
    return None if m["venue"] == "*" else [m["venue"]]


def can(scope, vid) -> bool:
    return scope is None or vid in scope


# ---------- API руководителя ----------
def _owner():
    user = _d.current_user()
    if not user:
        return None, _d.err("auth_required", 401)
    if not _d.is_admin(user):
        return None, _d.err("forbidden", 403)
    return user, None


def _list():
    rows = _d.db().execute(
        "SELECT t.email, t.role, t.venue, t.added_at, u.name, u.id AS uid FROM team t "
        "LEFT JOIN users u ON lower(u.email) = t.email ORDER BY t.venue, t.role, t.email").fetchall()
    return [{"email": r["email"], "role": r["role"], "venue": r["venue"], "venue_name": venue_name(r["venue"]),
             "added_at": r["added_at"], "name": r["name"], "registered": r["uid"] is not None} for r in rows]


def _venues_json():
    return [{"id": k, "kind": v["kind"], "city": v["city"], "name": v["name"]} for k, v in VENUES.items()]


def temp_password() -> str:
    """Временный пароль: 10 символов, буквы и цифры (без похожих 0/O, 1/l)."""
    alpha = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ"
    digits = "23456789"
    chars = [secrets.choice(alpha) for _ in range(7)] + [secrets.choice(digits) for _ in range(3)]
    secrets.SystemRandom().shuffle(chars)
    return "".join(chars)


@bp.get("")
def team_list():
    _user, e = _owner()
    if e:
        return e
    return jsonify(team=_list(), venues=_venues_json())


@bp.post("")
def team_add():
    """Создать аккаунт сотрудника (если такого пользователя нет) и прикрепить к площадке.
    Для нового аккаунта сервер придумывает временный пароль и возвращает его один раз."""
    user, e = _owner()
    if e:
        return e
    d = _d.body()
    email = str(d.get("email", "")).strip().lower()
    name = str(d.get("name", "")).strip()
    role = d.get("role")
    venue = d.get("venue")
    if not EMAIL_RE.match(email) or len(email) > 120:
        return _d.err("bad_email")
    if role not in ROLES:
        return _d.err("bad_role")
    if venue not in VENUES:
        return _d.err("bad_venue")
    if _d.is_admin({"email": email}):
        return _d.err("is_owner", 409)
    conn = _d.db()
    ts = _d.now().isoformat(timespec="seconds")
    password = None
    exists = conn.execute("SELECT 1 FROM users WHERE email = ?", (email,)).fetchone()
    if not exists and not 2 <= len(name) <= 60:
        return _d.err("bad_name")
    with conn:
        if not exists:
            password = temp_password()
            conn.execute("INSERT INTO users (name, email, phone, password_hash, created_at) VALUES (?, ?, NULL, ?, ?)",
                         (name, email, generate_password_hash(password), ts))
        conn.execute("DELETE FROM team WHERE email = ?", (email,))
        conn.execute("INSERT INTO team (email, role, venue, added_at, added_by) VALUES (?, ?, ?, ?, ?)",
                     (email, role, venue, ts, user["id"]))
    return jsonify(team=_list(), created=password is not None, password=password), 201


@bp.patch("/<path:email>")
def team_update(email):
    _user, e = _owner()
    if e:
        return e
    d = _d.body()
    email = email.strip().lower()
    conn = _d.db()
    row = conn.execute("SELECT role, venue FROM team WHERE email = ?", (email,)).fetchone()
    if not row:
        return _d.err("not_found", 404)
    role = d.get("role", row["role"])
    venue = d.get("venue", row["venue"])
    if role not in ROLES:
        return _d.err("bad_role")
    if venue not in VENUES and venue != "*":
        return _d.err("bad_venue")
    with conn:
        conn.execute("UPDATE team SET role = ?, venue = ? WHERE email = ?", (role, venue, email))
    return jsonify(team=_list())


@bp.post("/<path:email>/reset")
def team_reset(email):
    """Новый временный пароль сотруднику (если он забыл свой)."""
    _user, e = _owner()
    if e:
        return e
    email = email.strip().lower()
    conn = _d.db()
    if not conn.execute("SELECT 1 FROM team WHERE email = ?", (email,)).fetchone():
        return _d.err("not_found", 404)
    if not conn.execute("SELECT 1 FROM users WHERE email = ?", (email,)).fetchone():
        return _d.err("not_registered", 404)
    password = temp_password()
    with conn:
        conn.execute("UPDATE users SET password_hash = ? WHERE email = ?", (generate_password_hash(password), email))
    return jsonify(password=password)


@bp.delete("/<path:email>")
def team_remove(email):
    """Убрать из команды (аккаунт остаётся обычным покупателем, его билеты не трогаются)."""
    _user, e = _owner()
    if e:
        return e
    email = email.strip().lower()
    conn = _d.db()
    with conn:
        conn.execute("DELETE FROM team WHERE email = ?", (email,))
        conn.execute("DELETE FROM staff WHERE email = ?", (email,))
    return jsonify(team=_list())
