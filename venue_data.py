"""Данные площадок, которые задаёт администратор: свои события (матчи, концерты, спектакли),
скрытые демо-события и цены по зонам. Используется stadium.py, theatre.py и admin.py."""
from __future__ import annotations

SCHEMA = """
CREATE TABLE IF NOT EXISTS venue_events (
    id TEXT PRIMARY KEY,
    venue TEXT NOT NULL,
    type TEXT NOT NULL,
    day TEXT NOT NULL,
    time TEXT NOT NULL,
    home TEXT,
    away TEXT,
    title_kk TEXT,
    title_ru TEXT,
    play_id TEXT,
    created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS venue_hidden (event_id TEXT PRIMARY KEY);
CREATE TABLE IF NOT EXISTS venue_prices (
    venue TEXT NOT NULL,
    kind TEXT NOT NULL,
    price INTEGER NOT NULL,
    PRIMARY KEY (venue, kind)
);
"""


def init(conn):
    conn.executescript(SCHEMA)


def custom_events(conn, venue: str) -> list:
    return list(conn.execute("SELECT * FROM venue_events WHERE venue = ? ORDER BY day, time", (venue,)))


def hidden_ids(conn) -> set:
    return {r[0] for r in conn.execute("SELECT event_id FROM venue_hidden")}


def prices(conn, venue: str) -> dict:
    return {r[0]: r[1] for r in conn.execute("SELECT kind, price FROM venue_prices WHERE venue = ?", (venue,))}
