"""Перенос данных из старой базы в новую при запуске сайта (например, Render PostgreSQL → Neon).

Как работает: в переменной MIGRATE_FROM_URL — адрес старой базы (Render подставляет его сам из своего
blueprint, вручную его никто не вводит). Если новая база (DATABASE_URL) пустая — нет ни одного пользователя, —
а в старой данные есть, все таблицы копируются один раз. Сделанный перенос записывается в settings
и больше не повторяется. Старая база при этом не меняется.

Источник может быть и файлом SQLite (для проверки на компьютере).
"""
from __future__ import annotations

import json
import os
import sqlite3
from datetime import datetime

import dbconn

# порядок вставки: сначала таблицы, на которые ссылаются другие
FIRST = ["users", "movies", "showtimes", "bookings", "booking_seats"]


def _open_source(src: str):
    if src.startswith("postgres"):
        return dbconn.PgConnection(dbconn._clean_url(src)), "pg"
    conn = sqlite3.connect(src)
    conn.row_factory = sqlite3.Row
    return conn, "sqlite"


def _tables(conn, kind: str) -> list[str]:
    if kind == "pg":
        rows = conn.execute("SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_type = 'BASE TABLE'").fetchall()
    else:
        rows = conn.execute("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'").fetchall()
    return [r[0] for r in rows]


def _columns(conn, kind: str, table: str) -> list[str]:
    if kind == "pg":
        rows = conn.execute("SELECT column_name FROM information_schema.columns WHERE table_schema = 'public' AND table_name = ? ORDER BY ordinal_position", (table,)).fetchall()
        return [r[0] for r in rows]
    return [r[1] for r in conn.execute(f'PRAGMA table_info("{table}")').fetchall()]


def _count(conn, table: str) -> int:
    try:
        return conn.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0]
    except Exception:
        try:
            conn.rollback()
        except Exception:
            pass
        return 0


def run(target, log=print) -> dict | None:
    """Скопировать данные в пустую базу target. Возвращает счётчики строк по таблицам или None."""
    src_url = os.environ.get("MIGRATE_FROM_URL", "").strip()
    if not src_url:
        return None
    tkind = "pg" if dbconn.IS_PG else "sqlite"
    if src_url.startswith("postgres") and tkind == "pg" and dbconn._clean_url(src_url) == dbconn.DATABASE_URL:
        return None  # это одна и та же база
    try:
        if target.execute("SELECT value FROM settings WHERE key = 'migrated_from'").fetchone():
            return None  # перенос уже был
    except Exception:
        target.rollback()
    if _count(target, "users") > 0:
        return None  # новая база не пустая — ничего не трогаем
    try:
        source, skind = _open_source(src_url)
    except Exception as e:  # старая база недоступна (например, уже удалена) — сайт работает дальше
        log(f"migrate: старая база недоступна: {type(e).__name__}")
        return None
    try:
        if _count(source, "users") == 0:
            return None
        src_tables = set(_tables(source, skind))
        dst_tables = set(_tables(target, tkind))
        tables = [t for t in FIRST if t in src_tables and t in dst_tables] + sorted((src_tables & dst_tables) - set(FIRST))
        # новая база пустая: убираем то, что сайт сам создал при запуске (демо-фильмы, сеансы, настройки),
        # в обратном порядке зависимостей
        for t in reversed(tables):
            target.execute(f"DELETE FROM {t}")
        counts = {}
        for t in tables:
            dst_cols = set(_columns(target, tkind, t))
            cols = [c for c in _columns(source, skind, t) if c in dst_cols]
            if not cols:
                continue
            rows = source.execute(f"SELECT {', '.join(cols)} FROM {t}").fetchall()
            if rows:
                ph = ", ".join("?" * len(cols))
                target.executemany(f"INSERT INTO {t} ({', '.join(cols)}) VALUES ({ph})", [tuple(r) for r in rows])
            counts[t] = len(rows)
        target.commit()
        if tkind == "pg":  # счётчики id продолжаются после перенесённых строк
            for t in tables:
                if "id" in _columns(target, "pg", t):
                    try:
                        target.execute(f"SELECT setval(pg_get_serial_sequence('{t}', 'id'), COALESCE((SELECT MAX(id) FROM {t}), 1))")
                        target.commit()
                    except Exception:
                        target.rollback()
        stamp = json.dumps({"at": datetime.utcnow().isoformat(timespec="seconds") + "Z", "rows": counts}, ensure_ascii=False)
        with target:
            target.execute("DELETE FROM settings WHERE key = 'migrated_from'")
            target.execute("INSERT INTO settings (key, value) VALUES ('migrated_from', ?)", (stamp,))
        log(f"migrate: перенесено {sum(counts.values())} строк из {len(counts)} таблиц")
        return counts
    except Exception as e:
        target.rollback()
        log(f"migrate: ошибка переноса: {type(e).__name__}: {e}")
        return None
    finally:
        source.close()
