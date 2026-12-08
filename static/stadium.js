/* 3D Ticket: главная страница-хаб и раздел стадиона «Қайсар Арена» (матчи → секторы → места → 3D-вид → покупка). */
(() => {
  'use strict';
  const K = () => window.KADR;
  const TX = {
    kk: {
      hub_title: '{c}', hub_sub: 'Кино, футбол және театр. Билет алмас бұрын орныңыздан не көрінетінін қараңыз.', soon_city: '{c} қаласының 3D нысандары (стадион, театр т.б.) жақында қосылады',
      cinema: 'Кинотеатр', cinema_d: 'Афиша, орынды таңдау, 3D залдан көрініс', stadium: 'Қайсар Арена', stadium_d: 'Стадион: матчтар, секторлар, 3D трибунадан көрініс',
      soon: 'Жақында', soon_d: 'Жаңа 3D нысандар қосылады', open: 'Ашу',
      st_facts: '11 000 орын · алаң 105×68 м · УЕФА IV санаты', matches: 'Матчтар', demo: 'Демо-кесте: нақты матчтар емес',
      from: '{p} бастап', choose_sector: 'Секторды таңдаңыз', sector: 'Сектор', row: 'Қатар', seat: 'Орын', free: 'бос',
      v3d: '3D көрініс', buy: 'Сатып алу · {p}', pick_seats: 'Орын таңдаңыз (6-ға дейін)', approx: 'Схема шамамен: ресми секторлар жарияланбаған.',
      pay_title: 'Төлем', done: 'Билет дайын!', to_pitch: 'алаң ортасына дейін', height: 'биіктігі', angle: 'көру бұрышы', back: 'Артқа',
      vip: 'VIP', center: 'Орталық', side: 'Бүйір', east: 'Шығыс', end: 'Қақпа артында', away: 'Қонақтар', my: 'Стадион билеттері', ev_title: 'Жақын оқиғалар', venues_title: 'Орындар', today: 'Бүгін', tomorrow: 'Ертең', today_cinema: 'Бүгін кинода', ev_buy: 'Билет алу', k_football: 'Футбол', k_hockey: 'Хоккей', k_concert: 'Концерт', k_theatre: 'Театр', feats_title: '3D Ticket не істей алады', feats: '🎯~Орыннан 3D көрініс|👥~Қатар орындар табу|☀️~Күн көзге түсе ме — алдын ала|🚪~Қай қақпадан кіру — билетте|📴~Билет интернетсіз ашылады|↗~Билетті досқа беру|🔔~3 сағат бұрын еске салу', best_for: 'Қатар отыратын орындар:', best_mode: 'Таңдау', best_view: 'Ең жақсы көрініс', best_cheap: 'Арзанырақ', best_find: 'Табу', best_found: '{n} орын қатар табылды: {sec} секторы, {row}-қатар, {a}–{b} орындар', best_none: 'Қатар бос орын табылмады', sun_day: 'Күндізгі матч: күн биіктігі ~{el}°. Сарымен белгіленген секторларда күн көзге түседі.', sun_night: 'Кешкі матч — прожекторлар астында, күн кедергі жасамайды', sun_eyes: 'күн көзге түседі', sun_back: 'күн арқадан', sun_eyes_sec: 'Бұл секторда күн көзге түседі — көзілдірік пен кепка алыңыз', sun_back_sec: 'Бұл секторда күн арқадан түседі — алаң жақсы көрінеді', entrance: 'Кіреберіс', fan: 'Танцпол (тұрып)', fan_short: 'Танцпол', fan_qty: 'Билет саны:', fan_left: '{n} билет қалды', closed: 'Сахна артында — жабық', stage: 'САХНА', F: 'Танцпол', search: 'Іздеу', search_ph: 'Фильм, команда, спектакль, ТРЦ…', search_hint: 'Фильмнің, команданың, спектакльдің немесе ТРЦ атауын жазыңыз.', search_none: 'Ештеңе табылмады', loading: 'Жүктелуде…', step_sector: 'Сектор', step_seat: 'Орын', field: 'АЛАҢ', pick_hint: 'Орынды басыңыз (6-ға дейін). Таңдалған орынды басып, 3D-де көріңіз.', taken_w: 'Бос емес', chosen_w: 'Таңдалды', none_w: 'Орын таңдалмады', compare: 'Орындарды салыстыру:', lodge: 'Ложа', west: 'Батыс', upper: 'Жоғарғы ярус (C)', lower: 'Төменгі ярус (B)', premium: 'Премиум (A)', A: 'Премиум, төменгі ярус', B: 'Төменгі ярус', C: 'Жоғарғы ярус', arena_d: 'Мұз аренасы: хоккей, A/B/C секторлары, 3D орыннан көрініс', arena_note: 'Секторлар арена картасы бойынша; орын саны шамамен.', stage_ice: 'МҰЗ АЛАҢЫ', main_entrance: 'Басты кіреберіс', central_d: 'Стадион: «Қайрат» матчтары, 60 сектор, 3D трибунадан көрініс', oval_note: 'Секторлар стадионның ресми картасы бойынша; орын саны шамамен.',
      W: 'Батыс трибуна', E: 'Шығыс трибуна', N: 'Солтүстік трибуна', S: 'Оңтүстік трибуна',
    },
    ru: {
      hub_title: '{c}', hub_sub: 'Кино, футбол и театр. Перед покупкой посмотрите, что видно с вашего места.', soon_city: '3D-объекты города {c} (стадион, театр и др.) появятся скоро',
      cinema: 'Кинотеатр', cinema_d: 'Афиша, выбор места, вид из зала в 3D', stadium: 'Қайсар Арена', stadium_d: 'Стадион: матчи, секторы, вид с трибуны в 3D',
      soon: 'Скоро', soon_d: 'Добавим новые 3D-объекты', open: 'Открыть',
      st_facts: '11 000 мест · поле 105×68 м · УЕФА IV категория', matches: 'Матчи', demo: 'Демо-расписание: не реальные матчи',
      from: 'от {p}', choose_sector: 'Выберите сектор', sector: 'Сектор', row: 'Ряд', seat: 'Место', free: 'свободно',
      v3d: 'Вид в 3D', buy: 'Купить · {p}', pick_seats: 'Выберите места (до 6)', approx: 'Схема приблизительная: официальные секторы не опубликованы.',
      pay_title: 'Оплата', done: 'Билет готов!', to_pitch: 'до центра поля', height: 'высота', angle: 'угол обзора', back: 'Назад',
      vip: 'VIP', center: 'Центр', side: 'Боковой', east: 'Восток', end: 'За воротами', away: 'Гостевой', my: 'Билеты на стадион', ev_title: 'Ближайшие события', venues_title: 'Площадки', today: 'Сегодня', tomorrow: 'Завтра', today_cinema: 'Сегодня в кино', ev_buy: 'Купить билет', k_football: 'Футбол', k_hockey: 'Хоккей', k_concert: 'Концерт', k_theatre: 'Театр', feats_title: 'Что умеет 3D Ticket', feats: '🎯~Вид с места в 3D|👥~Места рядом для компании|☀️~Солнце в глаза — заранее|🚪~Ворота на билете|📴~Билет без интернета|↗~Передать билет другу|🔔~Напоминание за 3 часа', best_for: 'Места рядом для:', best_mode: 'Режим', best_view: 'Лучший вид', best_cheap: 'Подешевле', best_find: 'Найти', best_found: 'Нашли {n} мест рядом: сектор {sec}, ряд {row}, места {a}–{b}', best_none: 'Свободных мест рядом не нашлось', sun_day: 'Дневной матч: солнце на высоте ~{el}°. В секторах с жёлтой рамкой солнце светит в глаза.', sun_night: 'Вечерний матч — под прожекторами, солнце не мешает', sun_eyes: 'солнце в глаза', sun_back: 'солнце за спиной', sun_eyes_sec: 'В этом секторе солнце светит в глаза — возьмите очки и кепку', sun_back_sec: 'В этом секторе солнце за спиной — поле видно отлично', entrance: 'Вход', fan: 'Танцпол (стоя)', fan_short: 'Танцпол', fan_qty: 'Количество билетов:', fan_left: 'осталось {n} билетов', closed: 'За сценой — закрыто', stage: 'СЦЕНА', F: 'Танцпол', search: 'Поиск', search_ph: 'Фильм, команда, спектакль, ТРЦ…', search_hint: 'Введите название фильма, команды, спектакля или ТРЦ.', search_none: 'Ничего не найдено', loading: 'Загрузка…', step_sector: 'Сектор', step_seat: 'Место', field: 'ПОЛЕ', pick_hint: 'Нажмите на место (до 6). Нажмите на выбранное место, чтобы посмотреть в 3D.', taken_w: 'Занято', chosen_w: 'Выбрано', none_w: 'Места не выбраны', compare: 'Сравнить места:', lodge: 'Ложа', west: 'Запад', upper: 'Верхний ярус (C)', lower: 'Нижний ярус (B)', premium: 'Премиум (A)', A: 'Премиум, нижний ярус', B: 'Нижний ярус', C: 'Верхний ярус', arena_d: 'Ледовая арена: хоккей, секторы A/B/C, вид с места в 3D', arena_note: 'Секторы — по карте арены; число мест приблизительное.', stage_ice: 'ЛЁД', main_entrance: 'Главный вход', central_d: 'Стадион: матчи «Кайрата», 60 секторов, вид с трибуны в 3D', oval_note: 'Секторы — по официальной карте стадиона; число мест приблизительное.',
      W: 'Западная трибуна', E: 'Восточная трибуна', N: 'Северная трибуна', S: 'Южная трибуна',
    },
  };
  const s = (k, v = {}) => ((TX[K().S.lang] || TX.ru)[k] || TX.ru[k] || k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
  let data = null;
  const CAL_I = '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>', PIN_I = '<svg class="ico" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>', FILM_I = '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>';
  const cache = {};
  const curCity = () => { const S = K().S; return S.city || (S.cat && S.cat.default_city) || 'kzo'; };
  const load = async (q) => {
    const key = q || `city=${curCity()}`;
    return (cache[key] = cache[key] || await K().api(`/stadium?${key}`));
  };
  const STADIUM_BY_PREFIX = { m: 'kaisar', c: 'central', h: 'arena', x: 'arena', y: 'central' };
  const evTitle = (m) => (m.type === 'concert' ? K().L(m.title) : `${m.home} — ${m.away}`);
  window.evTitle = evTitle;
  // фото стадиона для карточки и шапки
  const STADIUM_IMG = { kaisar: '/img/venue-stadium.jpg', central: '/img/venue-central.jpg', arena: '/img/venue-arena.jpg' };
  const module3d = (d) => ({ oval: window.Oval3D, arena: window.Arena3D }[d.stadium.shape] || window.Stadium3D);

  // ТРЦ с кинотеатром по городам; фото — собственное пользователя или свободные с Wikimedia Commons
  const MALLS = {
    kzo: [
      { id: 'aray', loc: 'kzo', name: 'Aray City Mall', img: '/img/mall-aray.jpg', pos: 'center 40%',
        addr: { kk: 'Қызылорда, Назарбаев даңғылы, 13А', ru: 'Кызылорда, пр. Назарбаева, 13А' } },
    ],
    ala: [
      { id: 'mega-ala', loc: 'ala', name: 'MEGA Alma-Ata', img: '/img/mall-mega.jpg', pos: 'center 55%', credit: 'Фото: Anton Yefimov, CC BY 3.0',
        addr: { kk: 'Алматы, Розыбакиев көшесі, 247А', ru: 'Алматы, ул. Розыбакиева, 247А' } },
      { id: 'esentai', loc: 'alaesn', name: 'Esentai Mall', img: '/img/mall-esentai.jpg', pos: 'left center', credit: 'Фото: Xcite, CC0',
        addr: { kk: 'Алматы, әл-Фараби даңғылы, 77/8', ru: 'Алматы, пр. аль-Фараби, 77/8' } },
      { id: 'moskva', loc: 'alamsk', name: 'Moskva Metropolitan', img: '/img/mall-moskva.jpg', pos: 'center 30%', credit: 'Фото: Wetowp5029, CC BY 4.0',
        addr: { kk: 'Алматы, 8-шағынаудан, 37/1', ru: 'Алматы, 8-й микрорайон, 37/1' } },
    ],
  };
  window.MALLS = MALLS;

  // ---------- ЖИ-кеңесші: просьба своими словами → Claude понимает → сервер подбирает свободные места ----------
  const AI_TX = {
    kk: { title: 'Орынды сөзбен іздеу', hint: 'Қандай орын керек екенін жай жазыңыз', ph: 'Мысалы: 2 адамға, күн түспейтін, 10 000 ₸-ге дейін', go: 'Табу', wait: 'Іздеп жатырмыз…',
      understood: 'ЖИ түсінгені', rules: 'Кілт сөздер бойынша (ЖИ кілті қосылмаған)', found: 'Табылды', none: 'Сұранысқа сай бос орын табылмады', over: 'Бюджетке сай орын жоқ — ең жақыны:',
      people: '{n} адам', upto: '≤ {p} / орын', nosun: 'күн түспейтін', cheap: 'арзанырақ', best: 'ең жақсы көрініс', gate: 'кіруге жақын', sector: 'Сектор {s}', row: '{r}-қатар', seats: '{a}–{b} орын', one: '{a}-орын' },
    ru: { title: 'Поиск мест словами', hint: 'Просто напишите, какие места нужны', ph: 'Например: 2 места, без солнца в глаза, до 10 000 ₸', go: 'Найти', wait: 'Ищем…',
      understood: 'ИИ понял так', rules: 'По ключевым словам (ключ ИИ не подключён)', found: 'Нашёл', none: 'Свободных мест под запрос не нашлось', over: 'В бюджет мест нет — ближайшие:',
      people: '{n} чел.', upto: '≤ {p} за место', nosun: 'без солнца в глаза', cheap: 'подешевле', best: 'лучший вид', gate: 'ближе ко входу', sector: 'Сектор {s}', row: 'ряд {r}', seats: 'места {a}–{b}', one: 'место {a}' },
  };
  const aiS = (k, v = {}) => ((AI_TX[K().S.lang] || AI_TX.ru)[k] || k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
  const AI_STATE = {};
  function aiOut(st) {
    const { esc, money } = K();
    if (!st) return '';
    if (st.loading) return `<p class="ai-wait"><span class="ai-dots"></span> ${aiS('wait')}</p>`;
    if (st.error) return `<p class="ai-err">${esc(st.error)}</p>`;
    const d = st.data, p = d.prefs, r = d.result;
    const chips = [aiS('people', { n: p.count }), p.max_price ? aiS('upto', { p: money(p.max_price) }) : '', p.avoid_sun ? aiS('nosun') : '', aiS(p.mode === 'cheap' ? 'cheap' : 'best'), p.near_gate ? aiS('gate') : '']
      .filter(Boolean).map((c) => `<span class="ai-chip">${esc(c)}</span>`).join('');
    const head = d.source === 'ai' && p.summary ? `<p class="ai-said"><b>${aiS('understood')}:</b> «${esc(p.summary)}»</p>` : d.source === 'rules' ? `<p class="ai-said muted">${aiS('rules')}</p>` : '';
    let res = `<p class="ai-none">${aiS('none')}</p>`;
    if (r) {
      const row = r.seats[0].split('-')[0], a = r.seats[0].split('-')[1], b = r.seats[r.seats.length - 1].split('-')[1];
      res = `<p class="ai-res">${d.over_budget ? aiS('over') + ' ' : `${aiS('found')}: `}<b>${[r.sector ? aiS('sector', { s: r.sector }) : '', aiS('row', { r: row }), r.seats.length > 1 ? aiS('seats', { a, b }) : aiS('one', { a })].filter(Boolean).join(' · ')}</b> · ${money(r.total)}</p>`;
    }
    return head + `<div class="ai-chips">${chips}</div>` + res;
  }
  window.aiBoxHtml = (eventId) => {
    const { esc } = K(), st = AI_STATE[eventId];
    return `<form class="ai-box" data-ai novalidate><div class="ai-head"><b>${aiS('title')}</b><small>${aiS('hint')}</small></div>
      <div class="ai-row"><input name="q" maxlength="300" autocomplete="off" placeholder="${esc(aiS('ph'))}" value="${esc((st && st.q) || '')}"><button class="btn btn-green btn-sm" type="submit">${aiS('go')}</button></div>
      <div class="ai-out" ${st ? '' : 'hidden'}>${aiOut(st)}</div></form>`;
  };
  // opts: { kind: 'stadium'|'theatre', eventId, sunSectors: () => [...], apply: async (result) => {} }
  window.aiBind = (page, opts) => {
    const f = page.querySelector('[data-ai]'); if (!f) return;
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const q = f.q.value.trim(); if (!q) return;
      const out = f.querySelector('.ai-out');
      AI_STATE[opts.eventId] = { q, loading: true }; out.hidden = false; out.innerHTML = aiOut(AI_STATE[opts.eventId]);
      try {
        const data = await K().api('/ai/seats', { method: 'POST', body: { text: q, kind: opts.kind, event_id: opts.eventId, sun_sectors: opts.sunSectors ? opts.sunSectors() : [] } });
        AI_STATE[opts.eventId] = { q, data };
        if (data.result) await opts.apply(data.result);
      } catch (err) { AI_STATE[opts.eventId] = { q, error: K().errMsg(err) }; }
      const f2 = page.querySelector('[data-ai]');
      if (f2) { const o = f2.querySelector('.ai-out'); o.hidden = false; o.innerHTML = aiOut(AI_STATE[opts.eventId]); }
    });
  };
  // ключ расписания ТРЦ → ТРЦ (для названий сеансов в билетах и админке)
  window.MALL_BY_LOC = Object.fromEntries(Object.entries(MALLS).flatMap(([city, list]) => list.map((m) => [m.loc, { ...m, city }])));
  // выбранный ТРЦ текущего города (по умолчанию — первый)
  window.currentMall = () => {
    const S = K().S, city = S.city || (S.cat && S.cat.default_city) || 'kzo';
    const list = MALLS[city] || [];
    let id = null; try { id = localStorage.getItem('mall'); } catch (e) { /* ignore */ }
    return list.find((m) => m.id === id) || list[0] || null;
  };
  const fmtDay = (iso) => K().fmtDay(iso);

  // ---------- Главная 3D Ticket ----------
  window.HubPage = function HubPage(page) {
    page.className = 'wide';
    const { S, cityName } = K();
    const city = S.city || (S.cat && S.cat.default_city) || 'kzo';
    const c = cityName(city) || 'Қызылорда';
    const local = city === 'kzo'; // стадион и театр пока есть только в Кызылорде
    page.innerHTML = `
      <section class="hub-hero"><svg class="hub-sky" viewBox="0 0 640 170" aria-hidden="true" preserveAspectRatio="xMidYMax meet">
          <defs><linearGradient id="skyfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset="1" stop-color="#ffffff" stop-opacity=".25"/></linearGradient></defs>
          <g fill="rgba(255,255,255,.05)" stroke="url(#skyfade)" stroke-width="1.4" stroke-linejoin="round">
            <rect x="8" y="70" width="34" height="96"/><rect x="48" y="40" width="26" height="126"/><path d="M61 40V22"/><rect x="80" y="88" width="30" height="78"/>
            <path d="M124 166c0-30 40-50 92-50s92 20 92 50"/><path d="M140 150c6-16 38-26 76-26s70 10 76 26"/>
            <path d="M132 120V64M300 120V64"/><rect x="124" y="56" width="16" height="8" rx="2"/><rect x="292" y="56" width="16" height="8" rx="2"/>
            <rect x="326" y="96" width="92" height="70"/><path d="M322 96h100l-6-12h-88z"/>
            <path d="M338 166v-28a8 8 0 0 1 16 0v28M364 166v-28a8 8 0 0 1 16 0v28M390 166v-28a8 8 0 0 1 16 0v28"/>
            <rect x="432" y="74" width="96" height="92"/><path d="M432 98h96M432 122h96M432 146h96M456 74v92M480 74v92M504 74v92"/>
            <rect x="540" y="104" width="62" height="40" rx="3"/><path d="M552 166v-22M590 166v-22"/><path d="M612 166V58l14 10v98"/>
            <path d="M0 166h640"/>
          </g>
          <g fill="#ffffff" opacity=".55">
            <circle cx="20" cy="84" r="1.6"/><circle cx="30" cy="100" r="1.6"/><circle cx="20" cy="118" r="1.6"/><circle cx="60" cy="58" r="1.6"/><circle cx="60" cy="80" r="1.6"/><circle cx="66" cy="104" r="1.6"/><circle cx="94" cy="104" r="1.6"/><circle cx="96" cy="126" r="1.6"/>
            <circle cx="132" cy="60" r="2.2"/><circle cx="300" cy="60" r="2.2"/><circle cx="571" cy="124" r="2"/>
          </g>
        </svg><h1>${s('hub_title', { c })}</h1><p class="muted">${s('hub_sub', { c })}</p>
        <form class="search-box hub-search" action="#/search"><svg class="ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
        <input name="q" type="search" placeholder="${s('search_ph')}" aria-label="${s('search')}" autocomplete="off"></form></section>
      <section class="hub-events" id="hubEvents"><div class="hub-sec-head"><h2>${s('ev_title')}</h2></div><div class="ev-strip"><div class="ev-card ev-skel"></div><div class="ev-card ev-skel"></div><div class="ev-card ev-skel"></div></div></section>
      <div class="hub-sec-head"><h2>${s('venues_title')}</h2></div>
      <div class="hub-grid">
        ${(MALLS[city] || []).map((m) => `<a class="hub-card hc-photo" href="#/cinema" data-mall="${m.id}" style="--img:url('${m.img}'); --pos: ${m.pos || 'center'}">
          <span class="hc-tag">${s('cinema')}</span><b>${K().esc(m.name)}</b>
          <small class="hc-addr"><svg class="ico" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>${K().esc(K().L(m.addr))}</small>
          <small>${s('cinema_d')}</small><span class="btn btn-green btn-sm">${s('open')}</span>${m.credit ? `<span class="hc-credit">${K().esc(m.credit)}</span>` : ''}</a>`).join('')}
        ${city === 'ala' ? `<a class="hub-card hc-photo" href="#/stadium" style="--img:url('/img/venue-central.jpg'); --pos: center 40%"><b>${K().S.lang === 'kk' ? 'Орталық стадион' : 'Центральный стадион'}</b>
          <small class="hc-addr"><svg class="ico" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>${K().S.lang === 'kk' ? 'Алматы, Сәтбаев көшесі, 29/3' : 'Алматы, ул. Сатпаева, 29/3'}</small>
          <small>${s('central_d')}</small><span class="btn btn-green btn-sm">${s('open')}</span></a>
        <a class="hub-card hc-photo" href="#/arena" style="--img:url('/img/venue-arena.jpg'); --pos: center 60%"><b>Almaty Arena</b>
          <small class="hc-addr"><svg class="ico" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>${K().S.lang === 'kk' ? 'Алматы, Нұркент шағынауданы, 7' : 'Алматы, мкр. Нуркент, 7'}</small>
          <small>${s('arena_d')}</small><span class="btn btn-green btn-sm">${s('open')}</span></a>` : ''}
        ${local ? `<a class="hub-card hc-photo" href="#/stadium" style="--img:url('/img/venue-stadium.jpg')"><b>${s('stadium')}</b><small>${s('stadium_d')}</small><span class="btn btn-green btn-sm">${s('open')}</span></a>
        <a class="hub-card hc-photo" href="#/theatre" style="--img:url('/img/venue-theatre.jpg'); --pos: center 78%"><b>${window.TheatreTX ? window.TheatreTX('hub') : 'Театр'}</b><small>${window.TheatreTX ? window.TheatreTX('hub_d') : ''}</small><span class="btn btn-green btn-sm">${s('open')}</span><span class="hc-credit">Фото: SAKRI, CC BY-SA 4.0</span></a>
` : ''}
      </div>`;
    page.querySelectorAll('[data-mall]').forEach((a) => a.addEventListener('click', () => { try { localStorage.setItem('mall', a.dataset.mall); } catch (e) { /* ignore */ } }));
    page.querySelector('.hub-search').addEventListener('submit', (e) => { e.preventDefault(); location.hash = `#/search?q=${encodeURIComponent(e.target.q.value)}`; });
    fillEvents(page, city);
  };

  // «Ближайшие события» на главной: матчи, концерты, спектакли и фильмы сегодня — по выбранному городу
  async function fillEvents(page, city) {
    const { api, esc, L, money, fmtDay, S } = K();
    const box = page.querySelector('#hubEvents');
    if (!box) return;
    const venues = { kzo: ['kaisar'], ala: ['central', 'arena'] }[city] || [];
    const safe = (p) => p.catch(() => null);
    const [stadiums, th] = await Promise.all([
      Promise.all(venues.map((id) => safe(load(`id=${id}`)))),
      city === 'kzo' ? safe(api('/theatre')) : Promise.resolve(null),
    ]);
    if (!document.body.contains(box)) return;
    const today = new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10);
    const tomorrow = new Date(Date.now() + 29 * 3600e3).toISOString().slice(0, 10);
    const dayLabel = (d) => (d === today ? s('today') : d === tomorrow ? s('tomorrow') : fmtDay(d));
    const items = [];
    stadiums.filter(Boolean).forEach((d) => {
      const minP = Math.min(...d.sectors.map((x) => x.price));
      d.matches.forEach((m) => items.push({
        at: m.starts_at, date: m.date, time: m.time, ico: m.type === 'concert' ? s('k_concert') : d.stadium.id === 'arena' ? s('k_hockey') : s('k_football'),
        kind: m.type === 'concert' ? 'concert' : d.stadium.id === 'arena' ? 'hockey' : 'football',
        title: evTitle(m), place: L(d.stadium.name), price: minP, href: `#/stadium/${m.id}`, img: STADIUM_IMG[d.stadium.id],
      }));
    });
    if (th) {
      const minP = Math.min(...th.rows.map((r) => r.price));
      th.shows.forEach((x) => items.push({ at: x.starts_at, date: x.date, time: x.time, ico: s('k_theatre'), kind: 'theatre', title: L(x.play.title), place: L(th.theatre.name), price: minP, href: `#/theatre/${x.id}`, img: '/img/venue-theatre.jpg' }));
    }
    items.sort((a, b) => a.at.localeCompare(b.at));
    const nowLocal = new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 16); // уже начавшиеся не показываем
    const events = items.filter((x) => x.at.replace(' ', 'T').slice(0, 16) >= nowLocal).slice(0, 10);
    // фильмы, которые идут сейчас (в городах с кинотеатром)
    const films = (MALLS[city] ? (S.cat ? S.cat.movies : []) : []).filter((m) => !m.release || m.release <= today).slice(0, 4);
    // каждое событие — бумажный билет на стене: картинка, перфорация, корешок с датой и ценой, номер, штамп вида
    const MON = S.lang === 'kk' ? ['ҚАҢ', 'АҚП', 'НАУ', 'СӘУ', 'МАМ', 'МАУ', 'ШІЛ', 'ТАМ', 'ҚЫР', 'ҚАЗ', 'ҚАР', 'ЖЕЛ'] : ['ЯНВ', 'ФЕВ', 'МАР', 'АПР', 'МАЙ', 'ИЮН', 'ИЮЛ', 'АВГ', 'СЕН', 'ОКТ', 'НОЯ', 'ДЕК'];
    const serial = (str) => { let h = 7; for (const ch of str) h = (h * 31 + ch.charCodeAt(0)) % 99991; return String(h).padStart(5, '0'); };
    const tilt = (i) => [-1.6, 1.1, -0.7, 1.5, -1.2, 0.6][i % 6];
    const ticket = (o, i) => `<a class="ev-card tk tk-${o.kind}" href="${o.href}" style="--r:${tilt(i)}deg">
        <span class="ev-img"${o.img ? ` style="--img:url('${esc(o.img)}')"` : ''}>${o.art || ''}<em class="tk-stamp">${esc(o.ico)}</em></span>
        <span class="ev-body"><b>${esc(o.title)}</b><small>${esc(o.place)}</small></span>
        <span class="tk-stub"><span class="tk-date">${o.date ? `<b>${Number(o.date.slice(8, 10))}</b><i>${MON[Number(o.date.slice(5, 7)) - 1]}</i>` : `<b class="tk-today">${esc(s('today'))}</b>`}</span>
          <span class="tk-meta"><small>${esc(o.time || '')}</small><strong>${esc(o.price)}</strong></span><code class="tk-no">№ ${serial(o.href)}</code></span></a>`;
    const filmItems = films.map((m) => ({ kind: 'film', href: `#/movie/${m.id}`, img: m.poster_url || '', art: m.poster_url ? '' : K().poster(m, 'xs'), ico: s('cinema'), title: L(m.title), place: L(m.genre) || '', date: '', time: '', price: s('ev_buy') }));
    const evItems = events.map((e) => ({ ...e, price: s('from', { p: money(e.price) }) }));
    const evCards = evItems.length ? 'x' : '';
    const filmCards = filmItems.length ? 'x' : '';
    if (!evCards && !filmCards) { box.hidden = true; return; }
    // фильмы — сразу после двух ближайших событий, чтобы их было видно без прокрутки
    const all = [...evItems.slice(0, 2), ...filmItems, ...evItems.slice(2)];
    box.querySelector('.ev-strip').innerHTML = all.map(ticket).join('');
  }


  // ---------- Стадион: матчи ----------
  window.StadiumPage = async function StadiumPage(page, q) {
    const { esc, money, L } = K();
    page.className = 'wide';
    const d = await load(q);
    const minP = Math.min(...d.sectors.map((x) => x.price));
    page.innerHTML = `
      <a class="back" href="#/">‹ 3D Ticket</a>
      <section class="st-hero st-hero-photo" style="--img:url('${STADIUM_IMG[d.stadium.id]}')"><div><h1>${esc(L(d.stadium.name))}</h1><p>${esc(L(d.stadium.city))}</p><p class="small">${esc(L(d.stadium.facts))}</p></div></section>
      <h3>${s('matches')}</h3><p class="small muted">${s('demo')}</p>
      <div class="st-matches">${d.matches.map((m) => `<a class="st-match" href="#/stadium/${m.id}">
        <small>${fmtDay(m.date)} · ${m.time}</small><b>${esc(evTitle(m))}</b><span class="muted small">${esc(L(m.tournament))}</span>
        <span class="st-from">${s('from', { p: money(minP) })}</span></a>`).join('')}</div>`;
  };

  // ---------- Стадион: секторы, места, 3D, покупка ----------
  const SECT_COL = { fan: '#b14fd8', vip: '#3b5bdb', center: '#ffffff', side: '#4fb37a', east: '#38a169', end: '#2f855a', away: '#8a94a6', lodge: '#d9741c', west: '#c9a227', premium: '#d23a46', lower: '#2f7fd8', upper: '#2f9e5b' };
  function sectorMap(d, sold, sel) {
    // вид сверху: поле в центре, секторы по периметру
    const W = 360, H = 260, cx = W / 2, cy = H / 2, pw = 150, ph = 98;
    const out = [];
    d.sectors.forEach((sec) => {
      const side = sec.stand === 'W' || sec.stand === 'E';
      const span = side ? 230 : 150, w = span / sec.count, depth = 40;
      let x, y, ww, hh;
      if (side) { ww = w - 3; hh = depth; x = cx - span / 2 + sec.index * w; y = sec.stand === 'W' ? cy - ph / 2 - 10 - depth : cy + ph / 2 + 10; if (sec.stand === 'E') x = cx + span / 2 - (sec.index + 1) * w; }
      else { ww = depth; hh = w - 3; y = cy - span / 2 + sec.index * w; x = sec.stand === 'N' ? cx + pw / 2 + 10 : cx - pw / 2 - 10 - depth; if (sec.stand === 'S') y = cy + span / 2 - (sec.index + 1) * w; }
      const free = sec.rows * sec.seats - (sold[sec.id] || 0);
      out.push(`<g class="sec${sel === sec.id ? ' on' : ''}" data-sec="${sec.id}" role="button" tabindex="0" aria-label="${s('sector')} ${sec.id}">
        <rect x="${x}" y="${y}" width="${ww}" height="${hh}" rx="5" fill="${SECT_COL[sec.kind]}"/>
        <text x="${x + ww / 2}" y="${y + hh / 2 + 4}" text-anchor="middle">${sec.id}</text><title>${sec.id} · ${free} ${s('free')}</title></g>`);
    });
    return `<svg class="st-map" viewBox="0 0 ${W} ${H}">
      <rect x="${cx - pw / 2}" y="${cy - ph / 2}" width="${pw}" height="${ph}" rx="4" fill="#2f8a3c"/>
      <rect x="${cx - pw / 2 + 4}" y="${cy - ph / 2 + 4}" width="${pw - 8}" height="${ph - 8}" fill="none" stroke="#e8f5e9" stroke-width="1.2"/>
      <line x1="${cx}" y1="${cy - ph / 2 + 4}" x2="${cx}" y2="${cy + ph / 2 - 4}" stroke="#e8f5e9" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="12" fill="none" stroke="#e8f5e9" stroke-width="1.2"/>${out.join('')}</svg>`;
  }

  function ovalMap(d, sold, sel) {
    const W = 380, H = 300, cx = W / 2, cy = H / 2, k = 1.05, Lh = 42.2 * k;
    // контур «стадиона» в пикселях: угол a (0° — север/вправо, 90° — восток/вниз)
    const pt = (a, R) => {
      const dx = Math.cos(a * Math.PI / 180), dz = Math.sin(a * Math.PI / 180);
      let lo = 0, hi = R + Lh + 5;
      for (let i = 0; i < 24; i++) { const t = (lo + hi) / 2, x = dx * t, z = dz * t, ex = Math.max(Math.abs(x) - Lh, 0); if (ex * ex + z * z <= R * R) lo = t; else hi = t; }
      return [cx + dx * lo, cy + dz * lo];
    };
    const band = (sec) => (sec.tier ? [96, 122] : [66, 92]);
    const out = d.sectors.map((sec) => {
      const [r0, r1] = band(sec), N = 6, pts = [];
      for (let i = 0; i <= N; i++) pts.push(pt(sec.a0 + ((sec.a1 - sec.a0) * i) / N + 0.4, r0));
      for (let i = N; i >= 0; i--) pts.push(pt(sec.a0 + ((sec.a1 - sec.a0) * i) / N - 0.4 * (i === 0 ? -1 : 1), r1));
      const mid = pt((sec.a0 + sec.a1) / 2, (r0 + r1) / 2);
      const free = sec.rows * sec.seats - (sold[sec.id] || 0);
      if (d.closed && d.closed.has(sec.id)) return `<g class="sec off"><path d="M${pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join('L')}Z" fill="#3a3a40"/><title>${sec.id} · ${s('closed')}</title></g>`;
      return `<g class="sec${sel === sec.id ? ' on' : ''}" data-sec="${sec.id}" role="button" tabindex="0" aria-label="${s('sector')} ${sec.id}">
        <path d="M${pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join('L')}Z" fill="${SECT_COL[sec.kind]}"/>
        <text x="${mid[0].toFixed(1)}" y="${(mid[1] + 3.5).toFixed(1)}" text-anchor="middle">${sec.id}</text><title>${sec.id} · ${free} ${s('free')}</title></g>`;
    });
    const track = (R) => { const a = []; for (let i = 0; i <= 72; i++) a.push(pt(i * 5, R)); return `M${a.map((p) => p.map((v) => v.toFixed(1)).join(',')).join('L')}Z`; };
    return `<svg class="st-map st-oval" viewBox="0 0 ${W} ${H}">
      <path d="${track(58)}" fill="#2a5fc4"/><path d="${track(46)}" fill="#2f8a3c"/>
      ${d.concert ? `<g class="sec${sel === 'FAN' ? ' on' : ''}" data-sec="FAN" role="button" tabindex="0" aria-label="${s('fan')}"><rect x="${cx - 70}" y="${cy - 38}" width="118" height="76" rx="6" fill="${SECT_COL.fan}"/><text x="${cx - 11}" y="${cy + 4}" text-anchor="middle">${s('fan_short')}</text></g>
        <rect x="${cx + 52}" y="${cy - 34}" width="22" height="68" rx="3" fill="#121318" stroke="#ff3d9a"/><text class="st-stand" x="${cx + 63}" y="${cy + 3}" text-anchor="middle" transform="rotate(90 ${cx + 63} ${cy})">${s('stage')}</text>` : ''}
      ${d.concert ? '' : `<rect x="${cx - 55}" y="${cy - 36}" width="110" height="72" fill="none" stroke="#e8f5e9" stroke-width="1.2"/>
      <line x1="${cx}" y1="${cy - 36}" x2="${cx}" y2="${cy + 36}" stroke="#e8f5e9" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="9" fill="none" stroke="#e8f5e9" stroke-width="1.2"/>`}
      <text class="st-stand" x="${cx}" y="12" text-anchor="middle">${s('W')}</text><text class="st-stand" x="${cx}" y="${H - 4}" text-anchor="middle">${s('E')}</text>
      ${out.join('')}</svg>`;
  }

  function arenaMap(d, sold, sel) {
    const W = 380, H = 300, cx = W / 2, cy = H / 2 + 6, k = 2.4;
    const HX = 33 * k, HZ = 18 * k, RR = 11 * k;
    const pt = (a, off) => {
      const dx = Math.cos(a * Math.PI / 180), dz = Math.sin(a * Math.PI / 180);
      const hx = HX + off, hz = HZ + off, r = RR + off;
      let lo = 0, hi = hx + hz + 10;
      for (let i = 0; i < 24; i++) { const t = (lo + hi) / 2, ex = Math.max(Math.abs(dx * t) - (hx - r), 0), ez = Math.max(Math.abs(dz * t) - (hz - r), 0); if (ex * ex + ez * ez <= r * r) lo = t; else hi = t; }
      return [cx + dx * lo, cy + dz * lo];
    };
    const band = (sec) => (sec.tier ? [44, 70] : [6, 36]);
    const path = (pts) => `M${pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join('L')}Z`;
    const out = d.sectors.map((sec) => {
      const [r0, r1] = band(sec), N = 8, pts = [], g = 0.6;
      for (let i = 0; i <= N; i++) pts.push(pt(sec.a0 + g + ((sec.a1 - sec.a0 - 2 * g) * i) / N, r0));
      for (let i = N; i >= 0; i--) pts.push(pt(sec.a0 + g + ((sec.a1 - sec.a0 - 2 * g) * i) / N, r1));
      const mid = pt((sec.a0 + sec.a1) / 2, (r0 + r1) / 2);
      const free = sec.rows * sec.seats - (sold[sec.id] || 0);
      if (d.closed && d.closed.has(sec.id)) return `<g class="sec off"><path d="${path(pts)}" fill="#3a3a40"/><title>${sec.id} · ${s('closed')}</title></g>`;
      return `<g class="sec${sel === sec.id ? ' on' : ''}" data-sec="${sec.id}" role="button" tabindex="0" aria-label="${s('sector')} ${sec.id}">
        <path d="${path(pts)}" fill="${SECT_COL[sec.kind]}"/><text x="${mid[0].toFixed(1)}" y="${(mid[1] + 3).toFixed(1)}" text-anchor="middle">${sec.id}</text><title>${sec.id} · ${free} ${s('free')}</title></g>`;
    });
    const rink = (off) => { const a = []; for (let i = 0; i <= 90; i++) a.push(pt(i * 4, off)); return path(a); };
    const ice = (() => { const a = []; const kx = 30 * k, kz = 15 * k, kr = 8.5 * k; for (let i = 0; i <= 90; i++) { const ang = i * 4 * Math.PI / 180, dx = Math.cos(ang), dz = Math.sin(ang); let lo = 0, hi = kx + kz; for (let j = 0; j < 22; j++) { const t = (lo + hi) / 2, ex = Math.max(Math.abs(dx * t) - (kx - kr), 0), ez = Math.max(Math.abs(dz * t) - (kz - kr), 0); if (ex * ex + ez * ez <= kr * kr) lo = t; else hi = t; } a.push([cx + dx * lo, cy + dz * lo]); } return path(a); })();
    return `<svg class="st-map st-oval" viewBox="0 0 ${W} ${H}">
      <path d="${rink(-1)}" fill="#22252c"/><path d="${ice}" fill="#eef4f8"/>
      ${d.concert ? `<g class="sec${sel === 'FAN' ? ' on' : ''}" data-sec="FAN" role="button" tabindex="0" aria-label="${s('fan')}"><path d="${ice}" fill="${SECT_COL.fan}"/><text x="${cx - 14}" y="${cy + 4}" text-anchor="middle">${s('fan_short')}</text></g>
        <rect x="${cx + 44}" y="${cy - 30}" width="24" height="60" rx="3" fill="#121318" stroke="#ff3d9a"/><text class="st-stand" x="${cx + 56}" y="${cy + 3}" text-anchor="middle" transform="rotate(90 ${cx + 56} ${cy})">${s('stage')}</text>` : ''}
      ${d.concert ? '' : `<line x1="${cx}" y1="${cy - 36}" x2="${cx}" y2="${cy + 36}" stroke="#c8202c" stroke-width="1.6"/>
      <line x1="${cx - 21}" y1="${cy - 36}" x2="${cx - 21}" y2="${cy + 36}" stroke="#1f56b5" stroke-width="1.4"/><line x1="${cx + 21}" y1="${cy - 36}" x2="${cx + 21}" y2="${cy + 36}" stroke="#1f56b5" stroke-width="1.4"/>
      <circle cx="${cx}" cy="${cy}" r="10" fill="none" stroke="#1f56b5" stroke-width="1.2"/>`}
      <text class="st-stand" x="${cx}" y="12" text-anchor="middle">▼ ${s('main_entrance')}</text>
      ${out.join('')}</svg>`;
  }

  window.StadiumMatchPage = async function StadiumMatchPage(page, mid, buy) {
    const { api, esc, money, L, toast, errMsg, S } = K();
    page.className = 'mid';
    const d = await load(`id=${STADIUM_BY_PREFIX[mid[0]] || 'kaisar'}`);
    const M3 = module3d(d);
    let info = await api(`/stadium/matches/${mid}`);
    const lay = info.layout || { concert: false, closed: [], extra: [] };
    const closed = new Set(lay.closed);
    const allSecs = d.sectors.concat(lay.extra);
    const dd = { ...d, sectors: d.sectors, closed, concert: lay.concert };
    let secId = null, taken = new Set(), picked = [], step = 1, secGate = null, bestN = 4, bestMode = 'best';
    // солнце во время матча (только открытые стадионы, днём): куда смотрят зрители сектора
    const sunInfo = (() => {
      if (d.stadium.shape === 'arena' || !window.Stadium3D || !window.Stadium3D.sunAt) return null;
      const geo = d.stadium.id === 'central' ? { lat: 43.24, lon: 76.92 } : { lat: 44.85, lon: 65.51 };
      const sun = window.Stadium3D.sunAt(info.match.date, info.match.time, geo);
      if (sun.el <= 0) return { el: sun.el, night: true };
      // горизонтальное направление на солнце в системе координат 3D-сцены стадиона
      const h = d.stadium.id === 'central' ? { x: -Math.cos(sun.az), z: -Math.sin(sun.az) } : { x: -Math.sin(sun.az), z: Math.cos(sun.az) };
      const face = (sec) => {
        if (d.stadium.id === 'central') {
          const a = ((sec.a0 + sec.a1) / 2) * Math.PI / 180, x = Math.cos(a) * 60, z = Math.sin(a) * 50, L = 42.2;
          const fx = Math.abs(x) <= L ? 0 : -(x - Math.sign(x) * L), fz = -z, n = Math.hypot(fx, fz) || 1;
          return { x: fx / n, z: fz / n };
        }
        return { W: { x: 0, z: 1 }, E: { x: 0, z: -1 }, N: { x: -1, z: 0 }, S: { x: 1, z: 0 } }[sec.stand];
      };
      const kind = (sec) => {
        const f = face(sec); if (!f) return '';
        const dp = f.x * h.x + f.z * h.z;
        if (dp > 0.35 && sun.el < 40) return 'eyes';
        if (dp < -0.35) return 'back';
        return '';
      };
      return { el: sun.el, night: false, kind };
    })();
    let zoom = (() => { try { return Number(localStorage.getItem('stZoom')) || 0; } catch (e) { return 0; } })();
    const label = (id) => `${s('row')} ${id.split('-')[0]} · ${s('seat')} ${id.split('-')[1]}`;
    const seatGrid = (sec) => {
      // дальний ряд сверху, первый ряд — у поля (снизу)
      const rows = Array.from({ length: sec.rows }, (_, ri) => {
        const r = sec.rows - ri;
        const cells = Array.from({ length: sec.seats }, (_, k) => {
          const id = `${r}-${k + 1}`, tk = taken.has(id), on = picked.includes(id);
          return `<button class="tseat${tk ? ' tk' : ''}${on ? ' on' : ''}" style="--c:${SECT_COL[sec.kind]}" data-seat="${id}" ${tk ? 'disabled' : ''}
            aria-label="${s('row')} ${r}, ${s('seat')} ${k + 1}" title="${s('row')} ${r} · ${s('seat')} ${k + 1} · ${money(sec.price)}">${k + 1}</button>`;
        }).join('');
        return `<div class="trow"><span class="trl">${r}</span><div class="tblock">${cells}</div><span class="trl">${r}</span></div>`;
      }).join('');
      return `<div class="th-scroll"><div class="th-hall" style="--sz:${Math.round(20 * (zoom || 1))}px">${rows}
        <div class="th-stage st-field">${d.stadium.shape === 'arena' ? s('stage_ice') : s('field')}</div></div></div>`;
    };
    const draw = async () => {
      const sec = secId && allSecs.find((x) => x.id === secId);
      const total = sec ? sec.price * picked.length : 0;
      page.innerHTML = `
        <a class="back" href="${d.stadium.id === 'arena' ? '#/arena' : '#/stadium'}">‹ ${s('back')}</a>
        <h1>${esc(evTitle(info.match))}</h1>
        <p class="muted">${fmtDay(info.match.date)} · ${info.match.time} · ${esc(L(d.stadium.name))}</p>
        <ol class="th-steps"><li class="${!sec ? 'on' : 'ok'}"><span>1</span>${s('step_sector')}</li><li class="${sec && step < 3 ? 'on' : step >= 3 ? 'ok' : ''}"><span>2</span>${s('step_seat')}</li><li class="${step === 3 ? 'on' : ''}"><span>3</span>${s('pay_title')}</li></ol>
        ${sunInfo ? `<p class="sun-note">${sunInfo.night ? s('sun_night') : s('sun_day', { el: Math.round(sunInfo.el) })}</p>` : ''}
        ${window.aiBoxHtml(mid)}
        <div class="best-panel"><span>${s('best_for')}</span>${[1, 2, 3, 4, 5, 6].map((n) => `<button class="chip${bestN === n ? ' on' : ''}" data-bn="${n}">${n}</button>`).join('')}
          <select class="best-mode" aria-label="${s('best_mode')}"><option value="best" ${bestMode === 'best' ? 'selected' : ''}>${s('best_view')}</option><option value="cheap" ${bestMode === 'cheap' ? 'selected' : ''}>${s('best_cheap')}</option></select>
          <button class="btn btn-green btn-sm" data-best>${s('best_find')}</button></div>
        <h3>${s('choose_sector')}</h3>
        ${d.stadium.shape === 'oval' ? ovalMap(dd, info.sold, secId) : d.stadium.shape === 'arena' ? arenaMap(dd, info.sold, secId) : sectorMap(d, info.sold, secId)}
        <div class="st-legend">${[...new Set(allSecs.filter((x) => !closed.has(x.id)).map((x) => x.kind))].map((k) => `<span><i style="background:${SECT_COL[k]}"></i>${s(k)} · ${money(allSecs.find((x) => x.kind === k).price)}</span>`).join('')}${lay.concert ? `<span><i style="background:#3a3a40"></i>${s('closed')}</span>` : ''}</div>
        <p class="small muted">${({ oval: s('oval_note'), arena: s('arena_note') })[d.stadium.shape] || s('approx')}</p>
        ${sec ? `<section class="card th-map st-seats"><h3>${s('sector')} ${sec.id} · ${s(sec.stand)} · ${money(sec.price)}</h3>
          ${secGate ? `<p class="t-gate"><svg class="ico" viewBox="0 0 24 24"><path d="M6 21V4h10v17M3 21h18"/><circle cx="13" cy="12.5" r=".9"/></svg>${s('entrance')}: ${esc(L(secGate))}</p>` : ''}
          ${sunInfo && !sunInfo.night && sunInfo.kind(sec) ? `<p class="sun-note">${sunInfo.kind(sec) === 'eyes' ? s('sun_eyes_sec') : s('sun_back_sec')}</p>` : ''}
          <p class="small muted">${s('pick_hint')}</p>
          <div class="th-zoom"><button class="icon-btn" data-z="-1" aria-label="−">−</button><button class="icon-btn" data-z="1" aria-label="+">+</button></div>
          ${sec.kind === 'fan' ? `<div class="fan-qty"><span>${s('fan_qty')}</span><button class="icon-btn" data-q="-1" aria-label="−">−</button><b>${picked.length || 0}</b><button class="icon-btn" data-q="1" aria-label="+">+</button>
            <small class="muted">${s('fan_left', { n: sec.seats - taken.size })}</small></div>` : seatGrid(sec)}
          <div class="st-legend"><span><i style="background:${SECT_COL[sec.kind]}"></i>${s('free')}</span><span><i class="lg-tk"></i>${s('taken_w')}</span><span><i class="lg-on"></i>${s('chosen_w')}</span></div>
        </section>
        <div class="th-bar">
          <div class="th-chips">${picked.length ? picked.map((id) => `<button class="chip" data-chip="${id}">${sec.kind === 'fan' ? `${s('fan_short')} · №${id.split('-')[1]}` : `${sec.id} · ${label(id)}`} · 3D</button>`).join('') : `<span class="muted small">${s('none_w')}</span>`}</div>
          <div class="th-actions"><button class="btn btn-ghost-b btn-sm" id="st3d" ${picked.length ? '' : 'disabled'}>${s('v3d')}</button>
          <button class="btn btn-green btn-sm" id="stBuy" ${picked.length ? '' : 'disabled'}>${s('buy', { p: money(total) })}</button></div>
        </div>` : ''}
        <div id="stPay"></div>`;
      // отметить на схеме сектора с солнцем в глаза / за спиной
      if (sunInfo && !sunInfo.night) {
        page.querySelectorAll('.st-map [data-sec]').forEach((g) => {
          const sc = allSecs.find((x) => x.id === g.dataset.sec); const k = sc && sc.kind !== 'fan' && sunInfo.kind(sc);
          if (k) g.classList.add(k === 'eyes' ? 'sun-eyes' : 'sun-back');
        });
        const lg = page.querySelector('.st-legend');
        if (lg) lg.insertAdjacentHTML('beforeend', `<span><i class="lg-sun"></i>${s('sun_eyes')}</span><span><i class="lg-shade"></i>${s('sun_back')}</span>`);
      }
      page.querySelectorAll('[data-bn]').forEach((b) => b.addEventListener('click', () => { bestN = Number(b.dataset.bn); redraw(); }));
      const bm = page.querySelector('.best-mode'); if (bm) bm.addEventListener('change', () => { bestMode = bm.value; });
      window.aiBind(page, {
        kind: 'stadium', eventId: mid,
        sunSectors: () => (sunInfo && !sunInfo.night ? allSecs.filter((x) => x.kind !== 'fan' && sunInfo.kind(x) === 'eyes').map((x) => x.id) : []),
        apply: async (r) => {
          secId = r.sector; step = 2;
          const sv = await api(`/stadium/matches/${mid}/sectors/${secId}`);
          taken = new Set(sv.taken); secGate = sv.gate; picked = r.seats;
          await draw(); fit();
          const el = page.querySelector('.st-seats'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        },
      });
      const bf = page.querySelector('[data-best]');
      if (bf) bf.addEventListener('click', async () => {
        try {
          const avoid = sunInfo && !sunInfo.night ? allSecs.filter((x) => x.kind !== 'fan' && sunInfo.kind(x) === 'eyes').map((x) => x.id).join(',') : '';
          const r = await api(`/stadium/matches/${mid}/best?n=${bestN}&mode=${bestMode}&avoid=${encodeURIComponent(avoid)}`);
          secId = r.sector; step = 2;
          const sv = await api(`/stadium/matches/${mid}/sectors/${secId}`);
          taken = new Set(sv.taken); secGate = sv.gate; picked = r.seats;
          await draw(); fit();
          page.querySelector('.st-seats').scrollIntoView({ behavior: 'smooth', block: 'start' });
          toast(s('best_found', { n: r.seats.length, sec: r.sector, row: r.seats[0].split('-')[0], a: r.seats[0].split('-')[1], b: r.seats[r.seats.length - 1].split('-')[1] }));
        } catch (e) { toast(e.code === 'no_seats' ? s('best_none') : errMsg(e)); }
      });
      page.querySelectorAll('[data-sec]').forEach((g) => g.addEventListener('click', async () => {
        secId = g.dataset.sec; picked = []; step = 2;
        const sv = await api(`/stadium/matches/${mid}/sectors/${secId}`);
        taken = new Set(sv.taken); secGate = sv.gate;
        await draw(); fit();
        page.querySelector('.st-seats').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }));
      page.querySelectorAll('[data-seat]').forEach((b) => b.addEventListener('click', () => {
        const id = b.dataset.seat;
        if (picked.includes(id)) picked = picked.filter((x) => x !== id);
        else if (picked.length < 6) picked.push(id); else { toast(s('pick_seats')); return; }
        step = 2; redraw();
      }));
      page.querySelectorAll('[data-chip]').forEach((b) => b.addEventListener('click', () => open3D(sec, b.dataset.chip)));
      page.querySelectorAll('[data-q]').forEach((b) => b.addEventListener('click', () => {
        // стоячие билеты: берём первые свободные номера
        const want = Math.max(0, Math.min(6, picked.length + Number(b.dataset.q)));
        const out = [];
        for (let k = 1; k <= sec.seats && out.length < want; k++) if (!taken.has(`1-${k}`)) out.push(`1-${k}`);
        picked = out; redraw();
      }));
      page.querySelectorAll('[data-z]').forEach((b) => b.addEventListener('click', () => {
        zoom = Math.min(1.8, Math.max(0.6, (zoom || 1) + Number(b.dataset.z) * 0.15));
        try { localStorage.setItem('stZoom', String(zoom)); } catch (e) { /* ignore */ }
        redraw();
      }));
      const b3 = page.querySelector('#st3d'); if (b3) b3.addEventListener('click', () => open3D(sec, picked[picked.length - 1]));
      const bb = page.querySelector('#stBuy'); if (bb) bb.addEventListener('click', () => { step = 3; redraw(); payForm(sec); });
    };
    const redraw = () => {
      const y = window.scrollY, sc = page.querySelector('.th-scroll'), sl = sc ? sc.scrollLeft : 0;
      draw(); window.scrollTo(0, y);
      const sc2 = page.querySelector('.th-scroll'); if (sc2) sc2.scrollLeft = sl;
    };
    // без сохранённого масштаба — вписать сектор в ширину экрана
    const fit = () => {
      let saved = 0; try { saved = Number(localStorage.getItem('stZoom')) || 0; } catch (e) { /* ignore */ }
      const sc = page.querySelector('.th-scroll');
      if (!saved && sc && sc.scrollWidth > sc.clientWidth) { zoom = Math.max(0.6, Math.floor((sc.clientWidth / sc.scrollWidth) * 100) / 100); redraw(); }
      const sc2 = page.querySelector('.th-scroll'); if (sc2) sc2.scrollLeft = (sc2.scrollWidth - sc2.clientWidth) / 2;
    };
    const open3D = (sec, id) => {
      const [r, k] = id.split('-').map(Number);
      step = Math.max(step, 2);
      const inf = M3.info(sec, r, k);
      const view = document.createElement('section');
      view.className = 'view';
      view.innerHTML = `<canvas></canvas><button class="view-close icon-btn" aria-label="${s('back')}"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
        <div class="sheet"><button class="handle-btn" aria-expanded="true" aria-label="${K().t('sheet_hide')}"><span class="handle"></span></button>
        <div class="sheet-mini"><div class="mini-txt"><b>${sec.kind === 'fan' ? `${s('fan_short')} · №${k}` : `${sec.id} · ${s('row')} ${r} · ${s('seat')} ${k}`}</b><span>${inf.dist.toFixed(0)} м · ${money(sec.price)}</span></div>
          <button class="icon-btn mini-open" aria-label="${K().t('sheet_show')}"><svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg></button></div>
        <div class="sheet-body"><div class="sheet-head"><div><span class="kicker">${s(sec.stand)}</span><h2>${sec.kind === 'fan' ? `${s('fan_short')} · №${k}` : `${s('sector')} ${sec.id} · ${s('row')} ${r} · ${s('seat')} ${k}`}</h2><span class="sub">${s(sec.kind)} · ${money(sec.price)}</span></div></div>
        <div class="stats"><div class="stat"><b>${inf.dist.toFixed(0)} м</b><span>${s('to_pitch')}</span></div><div class="stat"><b>${inf.height.toFixed(1)} м</b><span>${s('height')}</span></div><div class="stat"><b>${inf.angle}°</b><span>${s('angle')}</span></div></div>
        ${picked.length > 1 ? `<div class="cmp"><small class="muted">${s('compare')}</small><div class="th-chips">${picked.map((p) => `<button class="chip${p === id ? ' on' : ''}" data-cmp="${p}">${label(p)}</button>`).join('')}</div></div>` : ''}</div></div>`;
      document.body.append(view); document.body.classList.add('no-scroll');
      const close = () => { M3.close(); view.remove(); document.body.classList.remove('no-scroll'); };
      view.querySelector('.view-close').addEventListener('click', () => { close(); redraw(); });
      view.querySelectorAll('[data-cmp]').forEach((b) => b.addEventListener('click', () => { if (b.dataset.cmp !== id) { close(); open3D(sec, b.dataset.cmp); } }));
      // карточку можно свернуть (полоска / свайп вниз) и вернуть обратно (нажатие / свайп вверх)
      const sheet = view.querySelector('.sheet'), hb = view.querySelector('.handle-btn');
      const setMin = (min) => {
        sheet.classList.toggle('min', min);
        hb.setAttribute('aria-expanded', String(!min));
        hb.setAttribute('aria-label', K().t(min ? 'sheet_show' : 'sheet_hide'));
        try { localStorage.setItem('stSheetMin', min ? '1' : '0'); } catch (e) { /* приватный режим */ }
      };
      let sw = null;
      sheet.addEventListener('pointerdown', (e) => { if (e.target.closest('[data-cmp]')) return; sw = { y: e.clientY, moved: false }; });
      sheet.addEventListener('pointermove', (e) => { if (sw && Math.abs(e.clientY - sw.y) > 8) sw.moved = true; });
      sheet.addEventListener('pointerup', (e) => {
        if (!sw) return;
        const dy = e.clientY - sw.y;
        if (dy > 30) setMin(true);
        else if (dy < -30) setMin(false);
        else if (!sw.moved && (e.target.closest('.handle-btn, .mini-open') || sheet.classList.contains('min'))) setMin(!sheet.classList.contains('min'));
        sw = null;
      });
      sheet.addEventListener('pointercancel', () => { sw = null; });
      try { if (localStorage.getItem('stSheetMin') === '1') setMin(true); } catch (e) { /* ignore */ }
      if (!M3.available()) { view.querySelector('.sheet').classList.add('open'); return; }
      M3.open(view.querySelector('canvas'), { sectors: d.sectors, concert: lay.concert, taken: { [sec.id]: [...taken] }, sector: sec, row: r, seat: k, match: info.match,
        onArrive: () => view.querySelector('.sheet').classList.add('open') });
    };
    const payForm = (sec) => {
      if (!S.user) { toast(K().t('login_to_pay')); location.hash = `#/login?next=${encodeURIComponent(location.hash)}`; return; }
      const box = page.querySelector('#stPay');
      box.innerHTML = `<form class="card" novalidate><h3>${s('pay_title')} · ${money(sec.price * picked.length)}</h3>
        <label class="field"><span>${K().t('card_number')}</span><input name="num" inputmode="numeric" placeholder="0000 0000 0000 0000" maxlength="23"></label>
        <div class="field-row"><label class="field"><span>${K().t('card_exp')}</span><input name="exp" placeholder="12/29" maxlength="5"></label>
        <label class="field"><span>CVC</span><input name="cvc" type="password" maxlength="4"></label></div>
        <label class="field"><span>${K().t('card_holder')}</span><input name="holder"></label>
        <button type="button" class="demo-card" data-demo><code>4242 4242 4242 4242</code><span>${K().t('demo_ok')}</span></button>
        <p class="form-err" role="alert"></p><button class="btn btn-green btn-block" type="submit">${s('buy', { p: money(sec.price * picked.length) })}</button></form>`;
      const f = box.querySelector('form');
      f.querySelector('[data-demo]').addEventListener('click', () => { f.num.value = '4242 4242 4242 4242'; f.exp.value = '12/30'; f.cvc.value = '123'; f.holder.value = S.user.name.toUpperCase(); });
      f.addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
          const { ticket } = await api('/stadium/book', { method: 'POST', body: { match_id: mid, sector: sec.id, seats: picked, card: { number: f.num.value, exp: f.exp.value, cvc: f.cvc.value, holder: f.holder.value } } });
          box.innerHTML = `<div class="ticket big"><div class="success"><span class="check">✓</span><h2>${s('done')}</h2></div>
            <p><b>${esc(evTitle(ticket.match))}</b><br><span class="muted">${fmtDay(ticket.match.date)} · ${ticket.match.time}</span></p>
            ${ticket.gate ? `<p class="t-gate"><svg class="ico" viewBox="0 0 24 24"><path d="M6 21V4h10v17M3 21h18"/><circle cx="13" cy="12.5" r=".9"/></svg>${esc(L(ticket.gate))}</p>` : ''}
            <p>${s('sector')} ${ticket.sector}: ${ticket.seats.map((p) => `${s('row')} ${p.split('-')[0]}, ${s('seat')} ${p.split('-')[1]}`).join('; ')}</p>
            <div class="t-foot"><div><small class="muted">${K().t('booking_code')}</small><b class="code">${ticket.code}</b></div><div class="t-sum"><b>${money(ticket.total)}</b></div></div><div class="t-qr"><div id="stqr"></div><button type="button" class="btn btn-ghost-b btn-sm t-print" data-print>⬇ ${window.KADR ? window.KADR.t('download_pdf') : 'PDF'}</button></div></div>`;
          if (window.QRCode) new QRCode(box.querySelector('#stqr'), { text: `KAISAR:${ticket.code}`, width: 160, height: 160 });
          info = await api(`/stadium/matches/${mid}`); picked.forEach((p) => taken.add(p)); picked = [];
        } catch (err) { f.querySelector('.form-err').textContent = errMsg(err); }
      });
      box.scrollIntoView({ behavior: 'smooth' });
    };
    // Қайсар Арена: место выбирают сразу в 3D (pick3d.js); здесь — только покупка выбранных мест
    if (d.stadium.id === 'kaisar' && !lay.concert && window.Pick3DPage) {
      if (!buy) return window.Pick3DPage(page, mid);
      let pk = null;
      try { pk = JSON.parse(sessionStorage.getItem('pick3d') || 'null'); } catch (e) { /* ignore */ }
      if (!pk || pk.mid !== mid || !pk.sec) { location.hash = `#/stadium/${mid}`; return; }
      const sv = await api(`/stadium/matches/${mid}/sectors/${pk.sec}`);
      secId = pk.sec; taken = new Set(sv.taken); secGate = sv.gate; step = 3;
      picked = (pk.seats || [pk.seat]).filter((x) => x && !taken.has(x));
      const sec = allSecs.find((x) => x.id === secId);
      if (!sec || !picked.length) { toast(s('taken_w')); location.hash = `#/stadium/${mid}`; return; }
      page.innerHTML = `
        <a class="back" href="#/stadium/${mid}">‹ ${S.lang === 'kk' ? '3D-ге оралу' : 'Назад в 3D'}</a>
        <h1>${esc(evTitle(info.match))}</h1>
        <p class="muted">${fmtDay(info.match.date)} · ${info.match.time} · ${esc(L(d.stadium.name))}</p>
        <section class="card buy-sum"><h3>${s('sector')} ${sec.id} · ${s(sec.stand)} · ${s(sec.kind)}</h3>
          <div class="th-chips">${picked.map((id) => `<span class="chip on">${s('row')} ${id.split('-')[0]} · ${s('seat')} ${id.split('-')[1]}</span>`).join('')}</div>
          ${secGate ? `<p class="t-gate"><svg class="ico" viewBox="0 0 24 24"><path d="M6 21V4h10v17M3 21h18"/><circle cx="13" cy="12.5" r=".9"/></svg>${s('entrance')}: ${esc(L(secGate))}</p>` : ''}
          <p class="buy-total">${picked.length} × ${money(sec.price)} = <b>${money(sec.price * picked.length)}</b></p></section>
        <div id="stPay"></div>`;
      payForm(sec);
      return;
    }
    await draw();
  };

  // ---------- Поиск по всему сайту: фильмы, матчи, спектакли, ТРЦ, площадки ----------
  window.SearchPage = async function SearchPage(page, q) {
    const { api, esc, L, fmtDay, S, cityName } = K();
    page.className = 'mid';
    const q0 = (q && q.get('q')) || '';
    page.innerHTML = `
      <a class="back" href="#/">‹ 3D Ticket</a>
      <h1>${s('search')}</h1>
      <label class="search-box"><svg class="ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
        <input id="sq" type="search" value="${esc(q0)}" placeholder="${s('search_ph')}" autocomplete="off" aria-label="${s('search')}"></label>
      <div id="sres" class="sres"><p class="muted">${s('loading')}</p></div>`;
    const safe = (p) => p.catch(() => null);
    const [kai, cen, are, th] = await Promise.all([safe(load('id=kaisar')), safe(load('id=central')), safe(load('id=arena')), safe(api('/theatre'))]);
    const items = [];
    (S.cat ? S.cat.movies : []).forEach((m) => items.push({ ico: FILM_I, title: L(m.title), sub: `${s('cinema')} · ${L(m.genre) || ''}`, href: `#/movie/${m.id}`, text: `${L(m.title)} ${m.title.kk || ''} ${m.title.ru || ''} ${(m.tmdb && m.tmdb.query) || ''} ${L(m.genre) || ''}` }));
    [kai, cen, are].filter(Boolean).forEach((d) => d.matches.forEach((m) => items.push({
      ico: CAL_I, title: evTitle(m), sub: `${fmtDay(m.date)} · ${m.time} · ${L(d.stadium.name)} · ${cityName(d.stadium.city_id)}`,
      href: `#/stadium/${m.id}`, text: `${m.type === 'concert' ? `${m.title.kk} ${m.title.ru} концерт` : `${m.home} ${m.away}`} ${d.stadium.name.kk} ${d.stadium.name.ru} ${cityName(d.stadium.city_id)} футбол хоккей матч`,
    })));
    if (th) th.shows.forEach((x) => items.push({ ico: CAL_I, title: L(x.play.title), sub: `${fmtDay(x.date)} · ${x.time} · ${L(x.play.author)} · ${L(th.theatre.name)}`,
      href: `#/theatre/${x.id}`, text: `${x.play.title.kk} ${x.play.title.ru} ${x.play.author.kk} ${x.play.author.ru} ${L(x.play.genre)} театр спектакль` }));
    Object.entries(MALLS).forEach(([city, list]) => list.forEach((m) => items.push({ pri: 0, ico: PIN_I, title: m.name, sub: `${s('cinema')} · ${L(m.addr)}`, href: '#/cinema', mall: m.id, city,
      text: `${m.name} ${m.addr.kk} ${m.addr.ru} ТРЦ кино кинотеатр` })));
    [[kai, '#/stadium'], [cen, '#/stadium'], [are, '#/arena']].filter(([d]) => d).forEach(([d, href]) => items.push({ pri: 0, ico: PIN_I, title: L(d.stadium.name), sub: L(d.stadium.city), href, city: d.stadium.city_id,
      text: `${d.stadium.name.kk} ${d.stadium.name.ru} ${d.stadium.city.kk} ${d.stadium.city.ru} стадион арена` }));
    if (th) items.push({ pri: 0, ico: PIN_I, title: L(th.theatre.name), sub: L(th.theatre.address), href: '#/theatre', city: 'kzo', text: `${th.theatre.full.kk} ${th.theatre.full.ru} театр` });
    const norm = (x) => String(x || '').toLowerCase().replace(/ё/g, 'е');
    // латиница и кириллица (рус/каз) → одна упрощённая латинская форма: «kaisar» найдёт «Қайсар», «dyuna» — «Дюна»
    const TR = { а: 'a', ә: 'a', б: 'b', в: 'v', г: 'g', ғ: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'i', і: 'i', к: 'k', қ: 'k', л: 'l', м: 'm', н: 'n', ң: 'n',
      о: 'o', ө: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ұ: 'u', ү: 'u', ф: 'f', х: 'h', һ: 'h', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sh', ъ: '', ы: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya' };
    const key = (x) => [...norm(x)].map((ch) => TR[ch] ?? ch).join('')
      .replace(/kh/g, 'h').replace(/q/g, 'k').replace(/[yj]/g, (c) => (c === 'j' ? 'zh' : 'i')).replace(/w/g, 'v').replace(/x/g, 'ks').replace(/c(?!h)/g, 'k')
      .replace(/[^a-z0-9\s]/g, '').replace(/(.)\1+/g, '$1');
    const box = page.querySelector('#sres'), input = page.querySelector('#sq');
    const render = () => {
      const words = norm(input.value).split(/\s+/).filter(Boolean);
      if (!words.length) { box.innerHTML = `<p class="muted">${s('search_hint')}</p>`; return; }
      const found = items.filter((it) => { const t = norm(it.text + ' ' + it.title), tk = key(t); return words.every((w) => t.includes(w) || (key(w) && tk.includes(key(w)))); }).sort((a, b) => (a.pri ?? 1) - (b.pri ?? 1)).slice(0, 40);
      box.innerHTML = found.length ? found.map((it, i) => `<a class="sres-item" href="${it.href}" data-i="${i}"><span class="sres-ico">${it.ico}</span><span><b>${esc(it.title)}</b><small>${esc(it.sub)}</small></span></a>`).join('')
        : `<p class="muted">${s('search_none')}</p>`;
      box.querySelectorAll('[data-i]').forEach((a) => a.addEventListener('click', () => {
        const it = found[Number(a.dataset.i)];
        try { if (it.mall) localStorage.setItem('mall', it.mall); } catch (e) { /* ignore */ }
        // выбрать город площадки, чтобы открылась нужная
        if (it.city && it.city !== (S.city || (S.cat && S.cat.default_city))) { S.city = it.city; S.sched = {}; try { localStorage.setItem('kadr-city', JSON.stringify(it.city)); } catch (e) { /* ignore */ } }
      }));
    };
    input.addEventListener('input', () => { history.replaceState(null, '', `#/search?q=${encodeURIComponent(input.value)}`); render(); });
    render(); input.focus();
  };
  window.StadiumTX = s;
})();
