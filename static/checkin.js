/* Страница контролёра: сканирование QR-кода билета камерой телефона, ручной ввод кода, результат крупно. */
(() => {
  'use strict';
  const K = () => window.KADR;
  const TX = {
    kk: {
      title: 'Кіреберісті бақылау', hint: 'Камераны билеттің QR-кодына бағыттаңыз', start: 'Камераны қосу', stop: 'Тоқтату',
      manual: 'Кодты қолмен енгізу', check: 'Тексеру', today: 'Бүгін өткізілді: {n}', no_cam: 'Камера қолжетімсіз — кодты қолмен енгізіңіз',
      ok: 'КІРУГЕ БОЛАДЫ', used: 'БИЛЕТ ҚОЛДАНЫЛҒАН', wrong_day: 'БҮГІНГІ ЕМЕС', invalid: 'БИЛЕТ ТАБЫЛМАДЫ',
      used_at: 'Бұрын өткен уақыты: {t}', event_day: 'Оқиға күні: {d}', seats: 'Орындар', people: '{n} адам', forbidden: 'Бұл бет тек бақылаушылар мен әкімшілерге арналған',
      login: 'Кіру', other_venue: 'БАСҚА АЛАҢНЫҢ БИЛЕТІ', venue: 'Алаң: {v}', ticket_for: 'Бұл билет: {v}',
    },
    ru: {
      title: 'Контроль на входе', hint: 'Наведите камеру на QR-код билета', start: 'Включить камеру', stop: 'Остановить',
      manual: 'Ввести код вручную', check: 'Проверить', today: 'Сегодня прошло: {n}', no_cam: 'Камера недоступна — введите код вручную',
      ok: 'ПРОХОД РАЗРЕШЁН', used: 'БИЛЕТ УЖЕ ИСПОЛЬЗОВАН', wrong_day: 'НЕ СЕГОДНЯ', invalid: 'БИЛЕТ НЕ НАЙДЕН',
      used_at: 'Проходил в: {t}', event_day: 'Дата события: {d}', seats: 'Места', people: '{n} чел.', forbidden: 'Страница только для контролёров и администраторов',
      login: 'Войти', other_venue: 'БИЛЕТ ДРУГОЙ ПЛОЩАДКИ', venue: 'Площадка: {v}', ticket_for: 'Этот билет: {v}',
    },
  };
  const s = (k, v = {}) => ((TX[K().S.lang] || TX.ru)[k] || TX.ru[k] || k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
  const ICON = { ok: '✓', used: '✕', wrong_day: '!', invalid: '✕', other_venue: '✕' };
  let stream = null, timer = 0;

  const loadJsQR = () => new Promise((res, rej) => {
    if (window.jsQR) return res(window.jsQR);
    const sc = document.createElement('script');
    sc.src = 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js';
    sc.onload = () => res(window.jsQR); sc.onerror = rej;
    document.head.append(sc);
  });
  const beep = (good) => {
    try {
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = good ? 880 : 220; o.connect(g); g.connect(ac.destination); g.gain.value = 0.15;
      o.start(); o.stop(ac.currentTime + (good ? 0.15 : 0.45));
    } catch (e) { /* без звука */ }
    if (navigator.vibrate) navigator.vibrate(good ? 80 : [120, 80, 120]);
  };
  const stopCam = () => { clearInterval(timer); timer = 0; if (stream) stream.getTracks().forEach((t) => t.stop()); stream = null; };
  window.addEventListener('hashchange', () => { if (!location.hash.startsWith('#/check')) stopCam(); });

  window.CheckinPage = async function CheckinPage(page) {
    const { api, esc, L, fmtDay, S } = K();
    page.className = 'mid';
    if (!S.user) { page.innerHTML = `<h1>${s('title')}</h1><div class="card center"><a class="btn btn-green" href="#/login">${s('login')}</a></div>`; return; }
    if (!S.user.is_staff) { page.innerHTML = `<h1>${s('title')}</h1><p class="empty">${s('forbidden')}</p>`; return; }
    page.innerHTML = `
      <h1>${s('title')}</h1>
      <p class="ck-venue" id="ckVenue"></p>
      <p class="muted small" id="ckToday"></p>
      <div class="ck-cam"><video id="ckVideo" playsinline muted></video><div class="ck-frame"></div><p class="ck-hint">${s('hint')}</p></div>
      <div class="ck-btns"><button class="btn btn-green" id="ckStart">${s('start')}</button><button class="btn btn-ghost-b" id="ckStop" hidden>${s('stop')}</button></div>
      <div id="ckResult" class="ck-result" hidden></div>
      <form class="card aform" id="ckForm" novalidate><label class="field"><span>${s('manual')}</span><input name="code" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="text" placeholder="HC70FC0"></label>
        <button class="btn btn-ghost-b" type="submit">${s('check')}</button></form>`;
    const video = page.querySelector('#ckVideo'), box = page.querySelector('#ckResult');
    const refreshToday = async () => { try { const r = await api('/checkin/stats'); page.querySelector('#ckToday').textContent = s('today', { n: r.today }); if (r.venue_name) page.querySelector('#ckVenue').textContent = s('venue', { v: L(r.venue_name) }); } catch (e) { /* ignore */ } };
    let last = '', lastAt = 0, busy = false;
    const show = (r) => {
      const t = r.ticket;
      box.className = `ck-result ck-${r.status}`; box.hidden = false;
      box.innerHTML = `<div class="ck-big">${ICON[r.status]} ${s(r.status)}</div>
        ${t ? `<b>${esc(L(t.title))}</b><p>${fmtDay(t.date)} · ${t.time} · ${esc(L(t.place) || '')}</p>
          <p>${t.sector ? `${esc(t.sector)} · ` : ''}${s('seats')}: ${t.seats.map((x) => esc(x.replace('-', '/'))).join(', ')} · ${s('people', { n: t.seats.length })}</p>
          ${t.gate ? `<p class="t-gate"><svg class="ico" viewBox="0 0 24 24"><path d="M6 21V4h10v17M3 21h18"/><circle cx="13" cy="12.5" r=".9"/></svg>${esc(L(t.gate))}</p>` : ''}
          ${r.status === 'used' ? `<p>${s('used_at', { t: esc((r.checked_at || '').replace('T', ' ').slice(0, 16)) })}</p>` : ''}
          ${r.status === 'wrong_day' ? `<p>${s('event_day', { d: fmtDay(t.date) })}</p>` : ''}
          ${r.status === 'other_venue' && t.venue_name ? `<p><b>${s('ticket_for', { v: esc(L(t.venue_name)) })}</b></p>` : ''}
          <small class="muted">${esc(t.code)}</small>` : ''}`;
      beep(r.status === 'ok');
      refreshToday();
    };
    const check = async (raw) => {
      if (busy) return;
      const key = String(raw).trim().toUpperCase();
      if (!key || (key === last && Date.now() - lastAt < 4000)) return;
      last = key; lastAt = Date.now(); busy = true;
      try { show(await api('/checkin', { method: 'POST', body: { qr: key } })); } catch (e) { box.hidden = false; box.className = 'ck-result ck-invalid'; box.textContent = K().errMsg(e); }
      busy = false;
    };
    page.querySelector('#ckForm').addEventListener('submit', (e) => { e.preventDefault(); last = ''; check(e.target.code.value); });
    page.querySelector('#ckStop').addEventListener('click', () => { stopCam(); page.querySelector('#ckStop').hidden = true; page.querySelector('#ckStart').hidden = false; });
    page.querySelector('#ckStart').addEventListener('click', async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
        video.srcObject = stream; await video.play();
        page.querySelector('#ckStart').hidden = true; page.querySelector('#ckStop').hidden = false;
        // BarcodeDetector (Android Chrome) или jsQR (iPhone и остальные)
        const det = 'BarcodeDetector' in window ? new window.BarcodeDetector({ formats: ['qr_code'] }) : null;
        const jsQR = det ? null : await loadJsQR();
        const cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
        timer = setInterval(async () => {
          if (!video.videoWidth || busy) return;
          try {
            if (det) { const codes = await det.detect(video); if (codes[0]) check(codes[0].rawValue); return; }
            cv.width = video.videoWidth; cv.height = video.videoHeight; cx.drawImage(video, 0, 0);
            const img = cx.getImageData(0, 0, cv.width, cv.height);
            const code = jsQR(img.data, img.width, img.height, { inversionAttempts: 'dontInvert' });
            if (code && code.data) check(code.data);
          } catch (e) { /* кадр пропущен */ }
        }, 300);
      } catch (e) { box.hidden = false; box.className = 'ck-result ck-wrong_day'; box.textContent = s('no_cam'); }
    });
    refreshToday();
  };
})();
