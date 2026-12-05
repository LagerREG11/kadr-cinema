"""ЖИ-кеңесші: зритель пишет просьбу своими словами (казахский или русский) — «2 адамға, күн түспейтін,
10 000 ₸-ге дейін, қақпаға жақын» — Claude разбирает её в строгий JSON (сколько мест, бюджет, солнце,
лучший вид или дешевле, ближе ко входу), а места подбирает уже сервер, своим алгоритмом лучших мест,
поэтому в ответе всегда реально свободные места.

Ключ: переменная окружения ANTHROPIC_API_KEY (задаётся на хостинге, в коде его нет). Без ключа работает
простой разбор по ключевым словам, и ответ помечается source="rules", чтобы не выдавать его за ЖИ.
"""
from __future__ import annotations

import json
import os
import re
from types import SimpleNamespace

from flask import Blueprint, current_app, jsonify

bp = Blueprint("ai", __name__, url_prefix="/api/ai")
_d = SimpleNamespace()

MODEL = "claude-opus-5-5"
SCHEMA = {
    "type": "object",
    "properties": {
        "count": {"type": "integer", "description": "Сколько мест рядом нужно (1–6). Если не сказано — 2."},
        "max_price": {"type": ["integer", "null"], "description": "Наибольшая цена ОДНОГО места в тенге, если назван бюджет. Если назван общий бюджет на всех — раздели на count."},
        "avoid_sun": {"type": "boolean", "description": "Просят, чтобы солнце не светило в глаза / тень."},
        "mode": {"type": "string", "enum": ["best", "cheap"], "description": "best — лучший вид; cheap — подешевле, экономно, студентам."},
        "near_gate": {"type": "boolean", "description": "Просят быть ближе ко входу/выходу/воротам."},
        "summary": {"type": "string", "description": "Одна короткая фраза на языке пользователя: как ты понял просьбу."},
    },
    "required": ["count", "max_price", "avoid_sun", "mode", "near_gate", "summary"],
    "additionalProperties": False,
}
SYSTEM = (
    "Ты — помощник сайта продажи билетов 3D Ticket (Казахстан). Пользователь пишет на казахском или русском, "
    "что ему нужно от мест на матче, концерте или спектакле. Верни только JSON по схеме. Числа в тенге "
    "(«10 мың», «10к», «10 000 ₸» = 10000). Поле summary пиши на том же языке, что и пользователь, коротко."
)


def setup(**deps):
    _d.__dict__.update(deps)


def _client():
    if not os.environ.get("ANTHROPIC_API_KEY", "").strip():
        return None
    try:
        import anthropic
    except ImportError:
        return None
    return anthropic.Anthropic(timeout=20.0, max_retries=1)


def parse_with_claude(text: str) -> dict | None:
    """Разбор просьбы через Claude (структурированный вывод). None — если ключа нет или запрос не удался."""
    client = _client()
    if client is None:
        return None
    import anthropic
    try:
        resp = client.beta.messages.create(
            model=MODEL,
            max_tokens=2048,
            system=SYSTEM,
            messages=[{"role": "user", "content": text}],
            output_config={"effort": "low", "format": {"type": "json_schema", "schema": SCHEMA}},
            betas=["server-side-fallback-2026-07-01"],
            fallbacks="default",
        )
    except (anthropic.APIStatusError, anthropic.APIConnectionError) as e:
        current_app.logger.warning("ai: Claude недоступен: %s", type(e).__name__)
        return None
    if resp.stop_reason in ("refusal", "max_tokens"):
        return None
    raw = next((b.text for b in resp.content if b.type == "text"), None)
    try:
        return json.loads(raw) if raw else None
    except json.JSONDecodeError:
        return None


NUM = re.compile(r"(\d[\d\s]{0,8})\s*(к|k|мың|мын|тыс)?", re.I)


def parse_rules(text: str) -> dict:
    """Запасной разбор по ключевым словам (без ЖИ)."""
    t = text.lower()
    count = 2
    words = {"бір": 1, "екі": 2, "үш": 3, "төрт": 4, "бес": 5, "алты": 6, "один": 1, "одна": 1, "два": 2, "две": 2, "три": 3, "четыре": 4, "пять": 5, "шесть": 6}
    m = re.search(r"(\d)\s*(адам|кісі|чел|человек|орын|мест|билет)", t)
    w = re.search(r"\b(" + "|".join(words) + r")\w*\s*(адам|кісі|чел|человек|орын|мест|билет)", t)
    if m:
        count = int(m.group(1))
    elif w:
        count = words[w.group(1)]
    elif re.search(r"жалғыз|өзім|одному|одной", t):
        count = 1
    price = None
    for g in NUM.finditer(t):
        v = int(re.sub(r"\D", "", g.group(1)) or 0)
        if g.group(2):
            v *= 1000
        if v >= 500:
            price = v
    return {
        "count": max(1, min(6, count)),
        "max_price": price,
        "avoid_sun": bool(re.search(r"күн|солнц|көлеңке|тень", t)),
        "mode": "cheap" if re.search(r"арзан|дешев|эконом|студент", t) else "best",
        "near_gate": bool(re.search(r"қақпа|кіру|шығу|вход|выход|ворот", t)),
        "summary": "",
    }


def _clean(p: dict) -> dict:
    try:
        count = max(1, min(6, int(p.get("count") or 2)))
    except (TypeError, ValueError):
        count = 2
    mp = p.get("max_price")
    try:
        mp = int(mp) if mp not in (None, "") else None
    except (TypeError, ValueError):
        mp = None
    return {"count": count, "max_price": mp if mp and mp > 0 else None, "avoid_sun": bool(p.get("avoid_sun")),
            "mode": "cheap" if p.get("mode") == "cheap" else "best", "near_gate": bool(p.get("near_gate")),
            "summary": str(p.get("summary") or "")[:200]}


def _best(kind: str, event_id: str, n: int, mode: str, avoid: str = "", cap: int | None = None):
    """Вызов существующего поиска лучших мест (тот же код, что у кнопки «Найти»)."""
    import stadium
    import theatre
    qs = {"n": n, "mode": mode}
    if avoid:
        qs["avoid"] = avoid
    if cap:
        qs["max"] = cap
    with current_app.test_request_context(query_string=qs):
        rv = stadium.best_seats(event_id) if kind == "stadium" else theatre.best_seats(event_id)
    resp, status = (rv if isinstance(rv, tuple) else (rv, 200))
    return resp.get_json() if status == 200 else None


@bp.post("/seats")
def seats():
    d = _d.body()
    text = str(d.get("text", "")).strip()[:300]
    kind = d.get("kind")
    event_id = str(d.get("event_id", ""))
    if not text or kind not in ("stadium", "theatre") or not re.fullmatch(r"[a-z]\d{8}(-\d{4})?", event_id):
        return _d.err("bad_request")
    parsed = parse_with_claude(text)
    source = "ai" if parsed else "rules"
    p = _clean(parsed or parse_rules(text))
    sun = [s for s in (d.get("sun_sectors") or []) if isinstance(s, str) and re.fullmatch(r"[A-Z]{1,3}\d{0,2}", s)]
    avoid = ",".join(sun) if p["avoid_sun"] and kind == "stadium" else ""
    # лучшие места в пределах бюджета (если в бюджет ничего не входит — поиск вернёт ближайшие и пометит over_budget)
    hit = _best(kind, event_id, p["count"], p["mode"], avoid, p["max_price"])
    over = bool(hit and p["max_price"] and hit["price"] > p["max_price"])
    return jsonify(source=source, prefs=p, result=hit, over_budget=over)
