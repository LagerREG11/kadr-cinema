/* Выбор места прямо в 3D (Қайсар Арена) — одна непрерывная сцена:
   1) вид сверху: стадион медленно вращается, навес полупрозрачный, секторы раскрашены по цене;
      внизу — список секторов (удобно на телефоне), наверху — ЖИ-кеңесші;
   2) сектор — камера ныряет к нему; места отмечаются нажатием (до 6), занятые серые;
      внизу панель «Таңдалды: N орын · сумма» с кнопками «Орыннан көрініс» и «Сатып алу»;
   3) «Орыннан көрініс» — камера садится в кресло, можно осмотреться; карточка с ценой и покупкой.
   Модель стадиона — из stadium3d.js (Stadium3D.build). */
(() => {
  'use strict';
  const K = () => window.KADR;
  const TX = {
    kk: { demo: 'ДЕМО', title: 'Орынды 3D-де таңдаңыз', h_over: 'Секторды таңдаңыз', h_sec: 'Орынды басыңыз', h_sec_more: 'Тағы орын белгілеңіз (6-ға дейін)', change: 'Орынды ауыстыру', add_more: '+ Тағы орын қосу', to_goal: 'жақын қақпаға', stands: { W: 'Батыс трибуна', E: 'Шығыс трибуна', N: 'Солтүстік трибуна', S: 'Оңтүстік трибуна' }, h_seat: 'Айналаға қараңыз · тінтуірмен сүйреңіз', h_over_t: 'Бағаны не секторды таңдаңыз', h_seat_t: 'Айналаға қараңыз · саусақпен сүйреңіз',
      back: 'Артқа', free: 'бос: {n}', row: '{r}-қатар', seat: '{s}-орын', sector: 'Сектор', buy: 'Сатып алу', to_pitch: 'алаң ортасына', height: 'биіктігі', angle: 'көру бұрышы',
      kinds: { vip: 'VIP', center: 'Орталық', side: 'Бүйір', east: 'Шығыс', end: 'Қақпа арты', away: 'Қонақтар' }, taken: 'Бұл орын бос емес', loading: '3D стадион жүктелуде…',
      picked: 'Таңдалды: {n} орын', view: 'Орыннан көрініс', max6: 'Бір рет 6 орынға дейін', ai_ph: 'Мысалы: 2 адам, 10 мыңға дейін', ai_go: 'Табу', quick: 'Жылдам сатып алу', quick_sub: '3D-сіз: санат пен орын санын таңдаңыз — үздік бос орындарды өзіміз табамыз', q_count: 'Орын саны', q_find: 'Орын табу', q_none: 'Бұл санатта қатарынан бос орын жоқ', q_view: '3D-де көру', q_close: 'Жабу', collapse: 'Жасыру / ашу',
      ai_wait: 'Іздеп жатырмыз…', ai_said: 'Түсінгеніміз', ai_rules: 'Кілт сөздер бойынша', ai_none: 'Сұранысқа сай бос орын табылмады', seats_n: '{n} орын' },
    ru: { demo: 'ДЕМО', title: 'Выберите место в 3D', h_over: 'Выберите сектор', h_sec: 'Нажмите на место', h_sec_more: 'Отметьте ещё места (до 6)', change: 'Сменить место', add_more: '+ Добавить место', to_goal: 'до ближних ворот', stands: { W: 'Западная трибуна', E: 'Восточная трибуна', N: 'Северная трибуна', S: 'Южная трибуна' }, h_seat: 'Осмотритесь · тяните мышью', h_over_t: 'Выберите цену или сектор', h_seat_t: 'Осмотритесь · тяните пальцем',
      back: 'Назад', free: 'свободно: {n}', row: 'ряд {r}', seat: 'место {s}', sector: 'Сектор', buy: 'Купить', to_pitch: 'до центра поля', height: 'высота', angle: 'угол обзора',
      kinds: { vip: 'VIP', center: 'Центральная', side: 'Боковая', east: 'Восток', end: 'За воротами', away: 'Гостевой' }, taken: 'Это место занято', loading: 'Загружаем 3D-стадион…',
      picked: 'Выбрано: {n} мест', view: 'Вид с места', max6: 'За раз — до 6 мест', ai_ph: 'Например: 2 места до 10 тысяч', ai_go: 'Найти', quick: 'Быстрая покупка', quick_sub: 'Без 3D: выберите категорию и число мест — лучшие свободные места подберём сами', q_count: 'Сколько мест', q_find: 'Подобрать места', q_none: 'В этой категории нет свободных мест подряд', q_view: 'Посмотреть в 3D', q_close: 'Закрыть', collapse: 'Свернуть / развернуть',
      ai_wait: 'Ищем…', ai_said: 'Поняли так', ai_rules: 'По ключевым словам', ai_none: 'Свободных мест под запрос нет', seats_n: '{n} мест' },
  };
  const s = (k, v = {}) => String((TX[K().S.lang] || TX.ru)[k] ?? TX.ru[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
  const kindName = (k) => ((TX[K().S.lang] || TX.ru).kinds[k] || k);
  const KIND_COL = { vip: 0xf2c230, center: 0x5fd38d, side: 0x4aa3ff, east: 0x3fc8d8, end: 0xb37bff, away: 0xff6b6b };
  const hexCss = (h) => `#${h.toString(16).padStart(6, '0')}`;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const isSide = (sec) => sec.stand === 'W' || sec.stand === 'E';
  const PICK_COL = 0xff8a1f, TAKEN_COL = 0x2c2f36, HOVER_COL = 0xffffff, FREE_COL = 0x2fbf71;
  const standName = (st) => (((TX[K().S.lang] || TX.ru).stands || {})[st] || st);

  // пока открыт 3D, щипок пальцами масштабирует стадион, а не всю страницу
  const VP_BASE = 'width=device-width, initial-scale=1, viewport-fit=cover';
  function lockPageZoom(on) {
    const m = document.querySelector('meta[name=viewport]');
    if (m) m.setAttribute('content', on ? `${VP_BASE}, maximum-scale=1, user-scalable=no` : VP_BASE);
  }
  let ctx = null;
  function dispose() {
    if (!ctx) return;
    cancelAnimationFrame(ctx.raf);
    window.removeEventListener('resize', ctx.onResize);
    ctx.scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.map) o.material.map.dispose(); });
    ctx.renderer.dispose(); ctx.renderer.forceContextLoss();
    document.body.classList.remove('no-scroll');
    lockPageZoom(false);
    ctx = null;
  }
  // 3D-выбор открывается и по #/pick3d/<матч>, и прямо со страницы матча #/stadium/<матч>
  const is3dHash = (h) => /^#\/(pick3d|stadium)\/m\d{8}$/.test(h);
  window.addEventListener('hashchange', () => { if (!is3dHash(location.hash)) dispose(); });

  window.Pick3DPage = async function Pick3DPage(page, mid) {
    const { api, money, esc, L, fmtDay, toast } = K();
    dispose();
    const myHash = location.hash;
    page.className = 'pick3d-page';
    page.innerHTML = `<div class="p3"><canvas></canvas>
      <div class="p3-top"><button class="p3-back icon-btn" aria-label="${s('back')}"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
        <div class="p3-crumb"><b class="p3-sub"></b></div></div>
      <form class="p3-ai mini" novalidate><button class="p3-ai-toggle" type="button" aria-label="${esc(s('ai_go'))}"><svg class="ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></button><input name="q" maxlength="300" autocomplete="off" placeholder="${esc(s('ai_ph'))}"><button class="btn btn-green btn-sm" type="submit">${s('ai_go')}</button>
        <div class="p3-ai-out" hidden></div></form>
      <div class="p3-zoom"><button class="icon-btn" data-z="-1" aria-label="+">+</button><button class="icon-btn" data-z="1" aria-label="−">−</button></div>
      <div class="p3-pill" hidden></div>
      <p class="p3-hint">${s('loading')}</p>
      <div class="p3-tip" hidden></div>
      <div class="p3-secs"></div>
      <div class="p3-bar" hidden></div>
      <div class="p3-quick" hidden></div>
      <div class="p3-card" hidden></div></div>`;
    document.body.classList.add('no-scroll');
    lockPageZoom(true);
    const $ = (q) => page.querySelector(q);
    if (!window.THREE || !window.Stadium3D || !window.Stadium3D.build) { $('.p3-hint').textContent = 'WebGL / 3D недоступно'; return; }
    let d, mi;
    try { [d, mi] = await Promise.all([api('/stadium?id=kaisar'), api(`/stadium/matches/${mid}`)]); } catch (e) { $('.p3-hint').textContent = K().errMsg(e); return; }
    if (location.hash !== myHash) return;
    const m = mi.match;
    const sectors = d.sectors.filter((x) => x.kind !== 'fan');
    const sold = mi.sold || {};
    $('.p3-sub').textContent = `${m.home ? `${m.home} — ${m.away}` : L(m.title)} · ${fmtDay(m.date)} · ${m.time}`;

    // ---------- сцена ----------
    const canvas = $('canvas');
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.95;
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 2500);
    const built = window.Stadium3D.build(sectors, {}, m);
    const scene = built.scene, seatsMesh = built.seats, backsMesh = built.backs;
    scene.fog = null; // без дымки: корпус и цвета как на фото
    // навес: сверху полупрозрачный (видны трибуны под ним), внутри стадиона — почти обычный
    const roofParts = [built.roof, built.fins, built.lightRing, built.rim].filter(Boolean);
    roofParts.forEach((o) => { o.material.transparent = true; });
    let roofOp = 0.5;
    const onResize = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
    ctx = { renderer, scene, raf: 0, onResize };
    window.addEventListener('resize', onResize); onResize();

    // номер кресла в общей InstancedMesh: тот же порядок обхода, что в Stadium3D.build
    const offset = {}; let acc = 0;
    sectors.forEach((sec) => { offset[sec.id] = acc; acc += sec.rows * sec.seats; });
    const idxOf = (sec, r, k) => offset[sec.id] + (r - 1) * sec.seats + (k - 1);
    const baseCol = new Map();
    const col = new THREE.Color();
    const paint = (i, hex) => { col.set(hex); seatsMesh.setColorAt(i, col); backsMesh.setColorAt(i, col); seatsMesh.instanceColor.needsUpdate = true; backsMesh.instanceColor.needsUpdate = true; };
    const remember = (i) => { if (!baseCol.has(i)) { seatsMesh.getColorAt(i, col); baseCol.set(i, col.getHex()); } };

    // плоскость-«подложка» каждого сектора: раскраска по цене и выбор места лучом
    const P = (sec, r, k, up = 0.62) => { const p = window.Stadium3D.seatPos(sec, r, k); return new THREE.Vector3(p.x, p.y + up, p.z); };
    const OV_BASE = 0.68, OV_HOVER = 0.92; // на карте секторы раскрашены по цене заметно
    const overlays = sectors.map((sec) => {
      const a = P(sec, 1, 1), b = P(sec, 1, sec.seats), c = P(sec, sec.rows, sec.seats), e = P(sec, sec.rows, 1);
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([a, b, c, a, c, e].flatMap((v) => [v.x, v.y, v.z]), 3));
      g.computeVertexNormals();
      const mat = new THREE.MeshBasicMaterial({ color: KIND_COL[sec.kind] || 0x5fd38d, transparent: true, opacity: OV_BASE, side: THREE.DoubleSide, depthWrite: false, depthTest: false, fog: false });
      const mesh = new THREE.Mesh(g, mat); mesh.userData.sec = sec; mesh.renderOrder = 2;
      scene.add(mesh);
      return mesh;
    });
    // номера секторов на карте (вид сверху), как на схеме стадиона
    const labels = sectors.map((sec) => {
      const cv = document.createElement('canvas'); cv.width = 128; cv.height = 64;
      const g = cv.getContext('2d');
      g.font = 'bold 40px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.lineWidth = 8; g.strokeStyle = 'rgba(0,0,0,.75)'; g.strokeText(sec.id, 64, 34);
      g.fillStyle = '#ffffff'; g.fillText(sec.id, 64, 34);
      const tex = new THREE.CanvasTexture(cv);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true, toneMapped: false }));
      const c = P(sec, Math.ceil(sec.rows / 2), Math.ceil(sec.seats / 2), 3);
      sp.position.copy(c); sp.scale.set(12, 6, 1); sp.renderOrder = 6; sp.userData.sec = sec;
      scene.add(sp); return sp;
    });
    const showLabels = (on) => labels.forEach((l) => { l.visible = on; l.material.opacity = !priceKind || l.userData.sec.kind === priceKind ? 1 : 0.3; });
    // место, на которое смотрим: светящийся кубик + расходящееся кольцо
    const mark = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.5, 0.5), new THREE.MeshStandardMaterial({ color: PICK_COL, emissive: 0xff5a00, emissiveIntensity: 0.9 }));
    mark.visible = false; scene.add(mark);
    const ringM = new THREE.Mesh(new THREE.RingGeometry(0.6, 0.75, 40), new THREE.MeshBasicMaterial({ color: PICK_COL, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false }));
    ringM.rotation.x = -Math.PI / 2; ringM.visible = false; scene.add(ringM);

    // над каждым выбранным креслом — оранжевая «булавка», чтобы выбор было видно даже на телефоне
    const pinGeo = new THREE.SphereGeometry(0.42, 18, 12);
    const pinMat = new THREE.MeshBasicMaterial({ color: 0xff7a00, depthTest: false, toneMapped: false });
    const pinGroup = new THREE.Group(); scene.add(pinGroup);
    function updatePins() {
      while (pinGroup.children.length) pinGroup.remove(pinGroup.children[0]);
      if (!curSec || viewSeat) return;
      picks.forEach((id) => {
        const [r, k] = id.split('-').map(Number), p = P(curSec, r, k, 0);
        const m = new THREE.Mesh(pinGeo, pinMat); m.position.set(p.x, p.y + 0.9, p.z); m.renderOrder = 5; pinGroup.add(m);
      });
    }
    // ---------- состояние ----------
    let state = 'flying', curSec = null, viewSeat = null, taken = new Set(), picks = [], hoverSec = null, hoverSeat = null;
    const isPicked = (id) => picks.includes(id);
    // цвет кресла по его состоянию: выбрано → оранжевое, занято → серое, иначе исходное
    function refreshSeat(sec, id) {
      const [r, k] = id.split('-').map(Number), i = idxOf(sec, r, k);
      remember(i);
      if (isPicked(id)) paint(i, PICK_COL); else if (taken.has(id)) paint(i, TAKEN_COL); else if (hoverSeat === id) paint(i, HOVER_COL); else paint(i, curSec === sec ? FREE_COL : baseCol.get(i));
    }

    // весь сектор разом: зелёные свободные (при входе) или исходная мозаика (при выходе)
    function paintSector(sec, on) {
      for (let r = 1; r <= sec.rows; r++) for (let k = 1; k <= sec.seats; k++) { const i = idxOf(sec, r, k); remember(i); paint(i, on ? FREE_COL : baseCol.get(i)); }
    }
    // ---------- камера ----------
    const cam = { pos: new THREE.Vector3(0, 150, 170), tgt: new THREE.Vector3(0, 0, 0) };
    let fly = null, orbit = 0, orbitDrag = null, zoom = 1;
    const look = { yaw: 0, pitch: 0, tYaw: 0, tPitch: 0, base: null };
    const portrait = () => camera.aspect < 0.9;
    // карта: почти строго сверху; на телефоне стадион повёрнут длинной стороной вдоль экрана
    const overPose = (a) => { const k = zoom * (portrait() ? 1.35 : 1); const sx = Math.sin(a) * 16, sz = Math.cos(a) * 16; // стадион чуть выше центра: снизу панель цен
      return { pos: new THREE.Vector3(Math.sin(a) * 45 * k + sx, 235 * k, Math.cos(a) * 45 * k + sz), tgt: new THREE.Vector3(sx, 0, sz) }; };
    function flyTo(pos, tgt, dur = 1700, lift = 18, done) {
      const midP = cam.pos.clone().lerp(pos, 0.5); midP.y = Math.max(cam.pos.y, pos.y) + lift;
      fly = { p0: cam.pos.clone(), p1: pos.clone(), mid: midP, t0: cam.tgt.clone(), t1: tgt.clone(), start: performance.now(), dur, done };
    }
    const inwardOf = (sec, p) => (isSide(sec) ? new THREE.Vector3(0, 0, -Math.sign(p.z)) : new THREE.Vector3(-Math.sign(p.x), 0, 0));
    // сектор «в лоб», со стороны поля: весь сектор помещается по ширине экрана
    function sectorPose(sec) {
      const c = P(sec, Math.ceil(sec.rows / 2), Math.ceil(sec.seats / 2), 0);
      const inw = inwardOf(sec, c);
      const w = P(sec, 1, 1, 0).distanceTo(P(sec, 1, sec.seats, 0));
      const vf = THREE.MathUtils.degToRad(portrait() ? 66 : 50), hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
      const dist = Math.max((w * 0.62) / Math.tan(hf / 2), 7.5 / Math.tan(vf / 2), 12) * zoom;
      return { pos: c.clone().addScaledVector(inw, dist).add(new THREE.Vector3(0, 6.5, 0)), tgt: c.clone().add(new THREE.Vector3(0, 0.3, 0)) }; // чуть сверху — скамейки запасных не закрывают первые ряды
    }
    function seatPose(sec, r, k) {
      const p = P(sec, r, k, 0), inw = inwardOf(sec, p);
      const eye = p.clone().add(new THREE.Vector3(0, 1.15, 0)).addScaledVector(inw, 0.2);
      const lookEnd = new THREE.Vector3(isSide(sec) ? p.x * 0.35 : p.x * 0.3, 0, isSide(sec) ? p.z * 0.05 : p.z * 0.35);
      return { pos: eye, tgt: lookEnd };
    }

    // ---------- интерфейс ----------
    const pill = $('.p3-pill');
    const showPill = (sec) => { pill.hidden = !sec; if (sec) pill.innerHTML = `<i style="background:${hexCss(KIND_COL[sec.kind] || 0x5fd38d)}"></i>${esc(s('sector'))} ${esc(sec.id)} · ${esc(kindName(sec.kind))} · ${money(sec.price)}`; };
    const hint = $('.p3-hint'), tip = $('.p3-tip'), card = $('.p3-card'), bar = $('.p3-bar'), secsBox = $('.p3-secs');
    const touch = window.matchMedia && matchMedia('(pointer: coarse)').matches;
    const zoomBox = $('.p3-zoom');
    const setHint = (k) => { hint.style.visibility = k === 'h_over' ? 'hidden' : ''; zoomBox.style.display = k === 'h_seat' ? 'none' : ''; // в кресле масштаб не нужен
      { const f = $('.p3-ai'); const on = k === 'h_over'; f.style.display = on ? '' : 'none'; if (on) { f.querySelector('.p3-ai-out').hidden = true; f.classList.add('mini'); } } // ЖИ только на общем виде
      hint.textContent = s(touch && (k === 'h_over' || k === 'h_seat') ? `${k}_t` : k); hint.classList.remove('p3-in'); void hint.offsetWidth; hint.classList.add('p3-in'); };
    const freeIn = (sec) => sec.rows * sec.seats - (sold[sec.id] || 0);
    const placeTip = (x, y, dy) => { const r = page.querySelector('.p3').getBoundingClientRect(); tip.style.left = `${Math.min(x - r.left + 16, r.width - 240)}px`; tip.style.top = `${Math.max(y - r.top - dy, 70)}px`; };
    // легенда цен и список секторов (кнопки — удобно на телефоне)
    const kinds = [...new Set(sectors.map((x) => x.kind))].sort((a, b) => sectors.find((x) => x.kind === b).price - sectors.find((x) => x.kind === a).price);
    // одна строка «цена → секторы»: сначала выбираешь цену (секторы этой цены подсвечиваются в 3D),
    // под ней появляются только эти секторы — без длинной ленты и отдельной легенды
    let priceKind = null;
    const opBase = (sec) => (priceKind ? (sec.kind === priceKind ? 0.75 : 0.06) : OV_BASE);
    const resetOverlays = () => overlays.forEach((o) => { o.material.opacity = opBase(o.userData.sec); });
    function renderSecs() {
      const list = priceKind ? sectors.filter((x) => x.kind === priceKind) : [];
      secsBox.innerHTML = `<div class="p3-bottom-row"><button class="p3-quick-btn" type="button">${s('quick')}</button><div class="p3-prices">${kinds.map((k) => `<button class="p3-price-chip${k === priceKind ? ' on' : ''}" data-kind="${k}" title="${esc(kindName(k))}" style="--c:${hexCss(KIND_COL[k] || 0x5fd38d)}"><i></i>${priceKind === k ? `<span>${esc(kindName(k))}</span>` : ''}<b>${money(sectors.find((x) => x.kind === k).price)}</b></button>`).join('')}</div></div>
        ${list.length ? `<div class="p3-sec-row">${list.map((sec) => `<button class="p3-sec" data-sec="${sec.id}" style="--c:${hexCss(KIND_COL[sec.kind] || 0x5fd38d)}"><b>${esc(sec.id)}</b><small>${s('free', { n: freeIn(sec) })}</small></button>`).join('')}</div>` : ''}`;
      secsBox.querySelectorAll('[data-kind]').forEach((b) => b.addEventListener('click', () => { priceKind = priceKind === b.dataset.kind ? null : b.dataset.kind; renderSecs(); resetOverlays(); showLabels(!curSec); }));
      secsBox.querySelectorAll('[data-sec]').forEach((b) => b.addEventListener('click', () => toSector(sectors.find((x) => x.id === b.dataset.sec))));
      secsBox.querySelector('.p3-quick-btn').addEventListener('click', openQuick);
    }
    // ---------- жылдам сатып алу: без 3D — категория + число мест → сервер подбирает лучшие места рядом ----------
    const quick = $('.p3-quick');
    let qN = 2;
    function openQuick() { quick.hidden = false; renderQuick(); }
    // просто: сколько мест (− N +) и список категорий; «Сатып алу» у категории сразу подбирает лучшие места и ведёт к оплате
    function renderQuick(busy, errKind) {
      quick.innerHTML = `<div class="p3-quick-box"><div class="p3-quick-head"><b>${s('quick')}</b><button class="icon-btn p3-q-close" aria-label="${s('q_close')}">✕</button></div>
        <div class="p3-q-count"><span>${s('q_count')}</span><div class="p3-q-step"><button class="icon-btn" data-qd="-1" aria-label="−">−</button><b>${qN}</b><button class="icon-btn" data-qd="1" aria-label="+">+</button></div></div>
        <div class="p3-q-list">${kinds.map((k) => { const pr = sectors.find((x) => x.kind === k).price; return `<div class="p3-q-row" style="--c:${hexCss(KIND_COL[k] || 0x5fd38d)}"><i></i><span>${esc(kindName(k))}<small>${money(pr)} × ${qN} = ${money(pr * qN)}</small></span>
          ${errKind === k ? `<em>${s('q_none')}</em>` : `<button class="btn btn-green btn-sm" data-qbuy="${k}" ${busy ? 'disabled' : ''}>${busy === k ? '…' : s('buy')}</button>`}</div>`; }).join('')}</div></div>`;
      quick.querySelector('.p3-q-close').addEventListener('click', () => { quick.hidden = true; });
      quick.addEventListener('click', (e) => { if (e.target === quick) quick.hidden = true; }, { once: true });
      quick.querySelectorAll('[data-qd]').forEach((b) => b.addEventListener('click', () => { qN = clamp(qN + Number(b.dataset.qd), 1, 6); renderQuick(); }));
      quick.querySelectorAll('[data-qbuy]').forEach((b) => b.addEventListener('click', async () => {
        const k = b.dataset.qbuy; renderQuick(k);
        try {
          const f = await api(`/stadium/matches/${mid}/best?n=${qN}&kind=${encodeURIComponent(k)}`);
          try { sessionStorage.setItem('pick3d', JSON.stringify({ mid, sec: f.sector, seats: f.seats })); } catch (e) { /* ignore */ }
          location.hash = `#/stadium/${mid}/buy`;
        } catch (e) { renderQuick(null, k); }
      }));
    }
    renderSecs();
    const showOverUi = (on) => { secsBox.hidden = !on; };
    function showTip(sec, x, y) {
      tip.hidden = false;
      tip.innerHTML = `<b>${esc(s('sector'))} ${esc(sec.id)}</b><span class="p3-kind" style="--c:${hexCss(KIND_COL[sec.kind] || 0x5fd38d)}">${esc(kindName(sec.kind))}</span><span>${money(sec.price)}</span><small>${s('free', { n: freeIn(sec) })}</small>`;
      placeTip(x, y, 70);
    }
    const seatsLabel = () => picks.map((id) => `${s('row', { r: id.split('-')[0] })} · ${s('seat', { s: id.split('-')[1] })}`);
    function goBuy() {
      try { sessionStorage.setItem('pick3d', JSON.stringify({ mid, sec: curSec.id, seats: picks })); } catch (e) { /* ignore */ }
      location.hash = `#/stadium/${mid}/buy`;
    }
    function renderBar() {
      updatePins();
      const off = state !== 'sec' || !picks.length;
      hint.style.visibility = off ? '' : 'hidden'; // подсказка не наезжает на панель выбранных мест
      if (off) { bar.hidden = true; return; }
      bar.hidden = false;
      bar.innerHTML = `<b class="p3-bar-l">${esc(curSec.id)} · ${esc(picks.map((id) => id.replace('-', '/')).join(', '))}</b>
        <div class="p3-bar-r"><button class="icon-btn p3-view" aria-label="${esc(s('view'))}" title="${esc(s('view'))}"><svg class="ico" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button><button class="btn btn-green p3-buy">${s('buy')} · ${money(curSec.price * picks.length)}</button></div>`;
      bar.querySelector('.p3-view').addEventListener('click', () => { const [r, k] = picks[picks.length - 1].split('-').map(Number); toSeat(r, k); });
      bar.querySelector('.p3-buy').addEventListener('click', goBuy);
    }
    // карточку места можно смахнуть пальцем вниз (свернуть) и потянуть вверх (развернуть); тап по полоске — то же
    let cardMin = true, cdrag = null;
    const setCardMin = (on) => { cardMin = on; card.classList.toggle('min', on); card.style.removeProperty('--dy'); };
    card.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button:not(.p3-grip)')) return;
      cdrag = { y: e.clientY, id: e.pointerId, moved: false, onGrip: !!e.target.closest('.p3-grip') };
      card.setPointerCapture(e.pointerId); card.classList.add('drag');
    });
    card.addEventListener('pointermove', (e) => {
      if (!cdrag || e.pointerId !== cdrag.id) return;
      const dy = e.clientY - cdrag.y;
      if (Math.abs(dy) > 6) cdrag.moved = true;
      card.style.setProperty('--dy', `${cardMin ? Math.min(0, dy) * 0.4 : Math.max(0, dy)}px`);
    });
    const endCard = (e) => {
      if (!cdrag || e.pointerId !== cdrag.id) return;
      const dy = e.clientY - cdrag.y, was = cdrag; cdrag = null; card.classList.remove('drag');
      if (!was.moved) { if (was.onGrip || cardMin) setCardMin(!cardMin); else card.style.removeProperty('--dy'); return; }
      setCardMin(cardMin ? dy > -30 : dy > 50);
    };
    card.addEventListener('pointerup', endCard); card.addEventListener('pointercancel', endCard);
    function showCard() {
      const sec = curSec, [r, k] = viewSeat, inf = window.Stadium3D.info(sec, r, k);
      const sp = window.Stadium3D.seatPos(sec, r, k);
      const goal = Math.hypot(Math.abs(sp.x) - 52.5, sp.y, sp.z); // до ближних ворот (ворота на x = ±52.5)
      card.hidden = false; card.classList.remove('p3-up'); void card.offsetWidth; card.classList.add('p3-up');
      card.classList.toggle('min', cardMin);
      card.innerHTML = `<button class="p3-grip" type="button" aria-label="${s('collapse')}"></button><div class="p3-mini">${esc(sec.id)} · ${esc(picks.map((id) => id.replace('-', '/')).join(', '))}</div><div class="p3-card-l"><small class="p3-tag" style="--c:${hexCss(KIND_COL[sec.kind] || 0x5fd38d)}">${esc(kindName(sec.kind))} · ${esc(standName(sec.stand))}</small>
          <b>${esc(s('sector'))} ${esc(sec.id)}, ${s('row', { r })}, ${s('seat', { s: k })}</b>
          <small class="p3-subline">${money(sec.price)} · ${s('seats_n', { n: picks.length })}</small>
          <div class="p3-stats"><span><b>${inf.dist.toFixed(0)} м</b>${s('to_pitch')}</span><span><b>${inf.height.toFixed(1)} м</b>${s('height')}</span><span><b>${goal.toFixed(0)} м</b>${s('to_goal')}</span></div>
          ${picks.length > 1 ? `<div class="p3-chips">${picks.map((id) => `<button class="chip${id === `${r}-${k}` ? ' on' : ''}" data-seat="${id}">${esc(id.replace('-', '/'))}</button>`).join('')}</div>` : ''}</div>
        <div class="p3-card-r"><button class="btn btn-ghost-b p3-change">${s('change')}</button><button class="btn btn-green p3-buy">${s('buy')} · ${money(sec.price * picks.length)}</button>
          <button class="p3-more" type="button">${s('add_more')}</button></div>`;
      card.querySelector('.p3-change').addEventListener('click', () => { const id = `${r}-${k}`; picks = picks.filter((x) => x !== id); refreshSeat(sec, id); backToSector(); });
      card.querySelector('.p3-more').addEventListener('click', () => backToSector());
      card.querySelector('.p3-buy').addEventListener('click', goBuy);
      card.querySelectorAll('[data-seat]').forEach((b) => b.addEventListener('click', () => { const [rr, kk] = b.dataset.seat.split('-').map(Number); if (`${rr}-${kk}` !== `${r}-${k}`) toSeat(rr, kk); }));
    }

    // ---------- переходы ----------
    function clearSector() {
      const sec = curSec; if (!sec) return;
      taken = new Set(); picks = []; hoverSeat = null;
      paintSector(sec, false);
    }
    function backToSector() {
      viewSeat = null; card.hidden = true; mark.visible = false; ringM.visible = false; state = 'flying';
      const pose = sectorPose(curSec); flyTo(pose.pos, pose.tgt, 1500, 8, () => { state = 'sec'; setHint(picks.length ? 'h_sec_more' : 'h_sec'); renderBar(); });
    }
    function toOverview() {
      clearSector();
      state = 'flying'; curSec = null; viewSeat = null; card.hidden = true; bar.hidden = true; mark.visible = false; ringM.visible = false; updatePins(); showPill(null); showLabels(true);
      overlays.forEach((o) => { o.visible = true; }); resetOverlays();
      const pose = overPose(orbit);
      flyTo(pose.pos, pose.tgt, 1800, 30, () => { state = 'over'; showOverUi(true); });
      setHint('h_over');
    }
    // перелёт к сектору; промис — когда камера долетела и занятые места загружены
    function toSector(sec, keepPicks) {
      if (curSec && curSec !== sec) clearSector();
      state = 'flying'; curSec = sec; viewSeat = null; hoverSec = null; tip.hidden = true; card.hidden = true; bar.hidden = true; showOverUi(false);
      mark.visible = false; ringM.visible = false;
      if (!keepPicks) picks = [];
      paintSector(sec, true); picks.forEach((id) => refreshSeat(sec, id));
      showLabels(false); showPill(sec);
      overlays.forEach((o) => { o.visible = o.userData.sec === sec; o.material.opacity = 0; });
      const pose = sectorPose(sec);
      const arrived = new Promise((res) => flyTo(pose.pos, pose.tgt, 1900, 26, () => { state = 'sec'; setHint('h_sec'); renderBar(); res(); }));
      const loaded = api(`/stadium/matches/${mid}/sectors/${sec.id}`).then((sv) => { taken = new Set(sv.taken); taken.forEach((id) => refreshSeat(sec, id)); }).catch(() => {});
      return Promise.all([arrived, loaded]);
    }
    function togglePick(r, k) {
      const id = `${r}-${k}`;
      if (taken.has(id)) { toast(s('taken')); return; }
      if (isPicked(id)) picks = picks.filter((x) => x !== id);
      else if (picks.length >= 6) { toast(s('max6')); return; }
      else if (!picks.length) { toSeat(r, k); return; } // первое место — сразу «вид с места», как в ролике
      else picks.push(id);
      refreshSeat(curSec, id); renderBar(); setHint('h_sec_more');
    }
    function toSeat(r, k) {
      const sec = curSec, id = `${r}-${k}`;
      if (taken.has(id)) { toast(s('taken')); return; }
      if (!isPicked(id)) { picks.push(id); refreshSeat(sec, id); }
      state = 'flying'; viewSeat = [r, k]; tip.hidden = true; bar.hidden = true; card.hidden = true; updatePins();
      if (hoverSeat) { const h = hoverSeat; hoverSeat = null; refreshSeat(sec, h); }
      const p = P(sec, r, k, 0);
      mark.position.set(p.x, p.y + 0.66, p.z); mark.visible = true;
      ringM.position.set(p.x, p.y + 0.45, p.z); ringM.visible = true;
      const pose = seatPose(sec, r, k);
      look.yaw = look.tYaw = look.pitch = look.tPitch = 0; look.base = pose;
      flyTo(pose.pos, pose.tgt, 2300, 6, () => { state = 'seat'; mark.visible = false; ringM.visible = false; setHint('h_seat'); showCard(); });
    }
    $('.p3-back').addEventListener('click', () => {
      if (viewSeat) backToSector();
      else if (curSec) toOverview(); else location.hash = '#/stadium';
    });
    // масштаб: кнопки и колесо мыши (вид сверху и вид на сектор)
    const setZoom = (z) => {
      zoom = clamp(z, 0.55, 1.5);
      if (curSec && !viewSeat && (state === 'sec' || pinch)) { const pose = sectorPose(curSec); flyTo(pose.pos, pose.tgt, pinch ? 120 : 350, 0, () => { state = 'sec'; }); state = 'flying'; }
    };
    page.querySelectorAll('[data-z]').forEach((b) => b.addEventListener('click', () => setZoom(zoom + Number(b.dataset.z) * 0.15)));
    canvas.addEventListener('wheel', (e) => { e.preventDefault(); if (state === 'over' || state === 'sec') setZoom(zoom + Math.sign(e.deltaY) * 0.08); }, { passive: false });

    // ---------- ЖИ-кеңесші прямо в 3D ----------
    const aiForm = $('.p3-ai'), aiOut = $('.p3-ai-out');
    aiForm.querySelector('.p3-ai-toggle').addEventListener('click', () => { const mini = aiForm.classList.toggle('mini'); if (!mini) aiForm.q.focus(); else aiOut.hidden = true; });
    aiForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const q = aiForm.q.value.trim(); if (!q) return;
      aiOut.hidden = false; aiOut.innerHTML = `<span class="ai-dots"></span> ${s('ai_wait')}`;
      try {
        const r = await api('/ai/seats', { method: 'POST', body: { text: q, kind: 'stadium', event_id: mid, sun_sectors: [] } });
        const said = r.source === 'ai' && r.prefs.summary ? `<b>${s('ai_said')}:</b> «${esc(r.prefs.summary)}»` : `<span class="muted">${s('ai_rules')}</span>`;
        if (!r.result) { aiOut.innerHTML = `${said}<br>${s('ai_none')}`; return; }
        const sec = sectors.find((x) => x.id === r.result.sector);
        aiOut.innerHTML = `${said}<br>${esc(s('sector'))} ${esc(sec.id)} · ${esc(r.result.seats.map((x) => x.replace('-', '/')).join(', '))} · ${money(r.result.total)}`;
        await toSector(sec);
        r.result.seats.filter((id) => !taken.has(id)).forEach((id) => { if (!isPicked(id)) { picks.push(id); refreshSeat(sec, id); } });
        renderBar();
        if (picks.length) { const [rr, kk] = picks[0].split('-').map(Number); setTimeout(() => toSeat(rr, kk), 600); }
      } catch (err) { aiOut.textContent = K().errMsg(err); }
    });

    // ---------- указатель: наведение, нажатие, перетаскивание ----------
    const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
    let down = null, lastMove = null;
    const pick = (x, y, objs) => {
      const r = canvas.getBoundingClientRect();
      ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      return ray.intersectObjects(objs, false)[0] || null;
    };
    // ближайшее к точке луча кресло сектора
    function seatAt(sec, point) {
      let best = null, bd = 1e9;
      for (let r = 1; r <= sec.rows; r++) for (let k = 1; k <= sec.seats; k++) {
        const p = window.Stadium3D.seatPos(sec, r, k), dd = (p.x - point.x) ** 2 + (p.y + 0.62 - point.y) ** 2 + (p.z - point.z) ** 2;
        if (dd < bd) { bd = dd; best = [r, k]; }
      }
      return bd < 0.9 ? best : null;
    }
    const curOverlay = () => overlays.find((o) => o.userData.sec === curSec);
    function hover(x, y) {
      if (state === 'over') {
        const hit = pick(x, y, overlays);
        const sec = hit ? hit.object.userData.sec : null;
        if (sec !== hoverSec) { overlays.forEach((o) => { o.material.opacity = o.userData.sec === sec ? OV_HOVER : opBase(o.userData.sec); }); hoverSec = sec; canvas.style.cursor = sec ? 'pointer' : 'grab'; }
        if (sec) showTip(sec, x, y); else tip.hidden = true;
      } else if (state === 'sec') {
        const hit = pick(x, y, [curOverlay()]);
        const st = hit ? seatAt(curSec, hit.point) : null;
        const id = st ? `${st[0]}-${st[1]}` : null;
        const hv = id && !taken.has(id) && !isPicked(id) ? id : null;
        if (hv !== hoverSeat) { const old = hoverSeat; hoverSeat = hv; if (old) refreshSeat(curSec, old); if (hv) refreshSeat(curSec, hv); }
        canvas.style.cursor = id && !taken.has(id) ? 'pointer' : 'default';
        if (st) { tip.hidden = false; tip.innerHTML = `<b>${s('row', { r: st[0] })} · ${s('seat', { s: st[1] })}</b><span>${taken.has(id) ? s('taken') : money(curSec.price)}</span>`; placeTip(x, y, 60); } else tip.hidden = true;
      }
    }
    const touches = new Map(); let pinch = null;
    const pinchDist = () => { const [a, b] = [...touches.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
    canvas.addEventListener('pointerdown', (e) => { touches.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (touches.size === 2) { pinch = { d: pinchDist(), z: zoom }; down = null; } });
    canvas.addEventListener('pointermove', (e) => {
      if (!touches.has(e.pointerId)) return;
      touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && touches.size === 2 && (state === 'over' || (curSec && !viewSeat))) setZoom(pinch.z * (pinch.d / Math.max(20, pinchDist())));
    });
    const endTouch = (e) => { touches.delete(e.pointerId); if (touches.size < 2 && pinch) { pinch = null; down = null; } };
    canvas.addEventListener('pointerup', endTouch); canvas.addEventListener('pointercancel', endTouch);
    canvas.addEventListener('pointerdown', (e) => { if (pinch) return; down = { x: e.clientX, y: e.clientY, orbit, yaw: look.tYaw, pitch: look.tPitch, moved: false }; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', (e) => {
      lastMove = [e.clientX, e.clientY];
      if (!down) return;
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (Math.abs(dx) + Math.abs(dy) > 6) down.moved = true;
      if (down.moved && state === 'over') { orbit = down.orbit - dx * 0.006; orbitDrag = performance.now(); tip.hidden = true; }
      if (down.moved && state === 'seat') { look.tYaw = clamp(down.yaw - dx * 0.004, -1.3, 1.3); look.tPitch = clamp(down.pitch + dy * 0.003, -0.5, 0.45); }
    });
    canvas.addEventListener('pointerleave', () => { tip.hidden = true; lastMove = null; });
    canvas.addEventListener('pointerup', (e) => {
      const was = down; down = null;
      if (!was || was.moved) return;
      if (state === 'over') { const hit = pick(e.clientX, e.clientY, overlays); if (hit) toSector(hit.object.userData.sec); }
      else if (state === 'sec') { const hit = pick(e.clientX, e.clientY, [curOverlay()]); const st = hit && seatAt(curSec, hit.point); if (st) togglePick(st[0], st[1]); }
    });

    // ---------- кадр ----------
    if (portrait()) orbit = Math.PI / 2;
    const start = overPose(orbit);
    cam.pos.set(Math.sin(orbit + 0.7) * 300, 55, Math.cos(orbit + 0.7) * 300); cam.tgt.set(0, 8, 0); // вступление: стадион снаружи
    flyTo(start.pos, start.tgt, 3000, 60, () => { state = 'over'; });
    setHint('h_over');
    const dir = new THREE.Vector3();
    let lastT = performance.now();
    const frame = (now) => {
      if (!ctx) return;
      const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
      if (fly) {
        const t = clamp((now - fly.start) / fly.dur, 0, 1), kk = ease(t);
        const a = (1 - kk) * (1 - kk), b = 2 * (1 - kk) * kk, c = kk * kk;
        cam.pos.set(a * fly.p0.x + b * fly.mid.x + c * fly.p1.x, a * fly.p0.y + b * fly.mid.y + c * fly.p1.y, a * fly.p0.z + b * fly.mid.z + c * fly.p1.z);
        cam.tgt.lerpVectors(fly.t0, fly.t1, kk);
        if (t >= 1) { const done = fly.done; fly = null; if (done) done(); }
      } else if (state === 'over') {
        // медленное вращение, пока пользователь ничего не трогает
        const pose = overPose(orbit); cam.pos.lerp(pose.pos, 0.12); cam.tgt.lerp(pose.tgt, 0.12);
      } else if (state === 'seat' && look.base) {
        look.yaw += (look.tYaw - look.yaw) * 0.12; look.pitch += (look.tPitch - look.pitch) * 0.12;
        dir.subVectors(look.base.tgt, look.base.pos).normalize();
        const yaw = Math.atan2(dir.x, -dir.z) + look.yaw, pitch = Math.asin(dir.y) + look.pitch;
        cam.pos.copy(look.base.pos);
        cam.tgt.set(cam.pos.x + Math.sin(yaw) * Math.cos(pitch), cam.pos.y + Math.sin(pitch), cam.pos.z - Math.cos(yaw) * Math.cos(pitch));
      }
      // навес: сверху полупрозрачный, у сектора и в кресле — почти обычный
      const roofWant = viewSeat ? 1 : curSec ? 0.85 : (fly && !curSec && cam.pos.y < 150 ? 0.9 : 0.12);
      roofOp += (roofWant - roofOp) * 0.06;
      roofParts.forEach((o) => { o.material.opacity = roofOp; o.material.depthWrite = roofOp > 0.95; });
      // угол обзора шире, когда камера в кресле
      const wantFov = viewSeat ? (portrait() ? 80 : 68) : (portrait() ? 66 : 50);
      camera.fov += (wantFov - camera.fov) * 0.06; camera.updateProjectionMatrix();
      camera.position.copy(cam.pos); camera.lookAt(cam.tgt);
      if (mark.visible) { const ph = (now / 900) % 1; mark.scale.setScalar(1 + 0.12 * Math.sin(now / 160)); ringM.scale.setScalar(1 + ph * 1.4); ringM.material.opacity = 0.9 * (1 - ph); }
      if (lastMove && !down && !fly) hover(lastMove[0], lastMove[1]);
      renderer.render(scene, camera);
      ctx.raf = requestAnimationFrame(frame);
    };
    ctx.raf = requestAnimationFrame(frame);
  };
})();
