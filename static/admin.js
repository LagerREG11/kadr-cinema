/* Админ-панель 3D Ticket: продажи и выручка, фильмы, сеансы, цены. Доступна только администраторам. */
(() => {
  'use strict';
  const K = () => window.KADR;

  const TX = {
    kk: {
      title: 'Админ-панель', city: 'Қала', tab_team: 'Команда', tab_vstats: 'Алаң статистикасы', r_owner: 'Басшы', r_admin: 'Админ', r_controller: 'Бақылаушы', tm_title: 'Алаң командасы', tm_how: 'Админ тек өз алаңын басқарады: оқиғалар, бағалар, сеанстар және статистика. Бақылаушы кіреберісте тек өз алаңының билеттерін сканерлейді. Жаңа аккаунтқа уақытша құпиясөз беріледі — оны қызметкерге беріңіз, ол профилінде өзгертеді.', tm_add: 'Қызметкер қосу', tm_name: 'Аты-жөні', tm_role: 'Рөлі', tm_create: 'Аккаунт жасау', tm_list: 'Қызметкерлер', tm_none: 'Әзірге қызметкерлер жоқ', tm_all: 'Барлық алаңдар', tm_reset: 'Жаңа құпиясөз', tm_remove: 'Командадан шығару', tm_confirm: '{e} командадан шығарылсын ба? Аккаунт қарапайым сатып алушы болып қалады.', tm_pass_title: 'Уақытша құпиясөз — қазір көшіріп алыңыз, ол қайта көрсетілмейді', tm_login: 'Кіру', tm_password: 'Құпиясөз', tm_copy: 'Көшіру', tm_copied: 'Көшірілді', tm_pass_note: 'Қызметкер {u} мекенжайында кіріп, Профиль → «Құпиясөзді өзгерту» арқылы өзінікін қояды.', tm_existing: 'Бұл email-мен аккаунт бар еді — ол командаға қосылды, құпиясөзі өзгерген жоқ.', tm_saved: 'Сақталды', tm_wait: 'Тіркелмеген', vs_orders: 'Тапсырыстар', vs_checked: 'Бүгін кірді', vs_days: 'Соңғы 14 күн түсімі', vs_events: 'Оқиғалар бойынша', vs_event: 'Оқиға', e_bad_role: 'Рөлді таңдаңыз', e_bad_venue: 'Алаңды таңдаңыз', e_bad_name: 'Аты-жөнін жазыңыз (кемінде 2 әріп)', e_is_owner: 'Бұл — басшының email-і', e_forbidden: 'Бұл алаңға рұқсат жоқ', tab_venues: 'Алаңдар', tab_staff: 'Бақылаушылар', st_title: 'Кіреберіс бақылаушылары', st_how: 'Бақылаушының email-ін қосыңыз. Ол сайтта осы email-мен өзі тіркеліп (құпиясөзді өзі ойлап табады), «Бақылау» бөліміне кіреді — QR сканерге ғана рұқсат беріледі, админ-панельге емес.', st_status: 'Күйі', st_added: 'Қосылған', st_ready: 'Тіркелген, жұмыс істей алады', st_wait: 'Әлі тіркелмеген', st_none: 'Бақылаушылар жоқ', st_add: 'Бақылаушы қосу', st_email: 'Бақылаушының email-і', st_added_ok: 'Бақылаушы қосылды', e_bad_email: 'Email қате', venue: 'Алаң', v_events: 'Оқиғалар', v_title: 'Атауы', v_type: 'Түрі', v_own: 'өзіңіздікі', v_hidden: 'Жасырылған', v_on_sale: 'Сатылымда', v_restore: 'Қайтару', v_delete: 'Өшіру', v_hide: 'Жасыру', v_add: 'Оқиға қосу', v_add_btn: 'Қосу', v_home: 'Үй командасы', v_away: 'Қонақ команда', v_base: 'бастапқы', v_done: 'Дайын', v_added: 'Оқиға қосылды', v_prices_saved: 'Бағалар сақталды', t_match: 'Матч', t_concert: 'Концерт', t_play: 'Спектакль', z_front: '1–5 қатар', z_parter: '6–10 қатар', z_amfi: '11–16 қатар', z_amfi_back: '17–22 қатар', e_has_tickets: 'Билеттер сатылған — өшіруге болмайды', e_event_exists: 'Бұл уақытта оқиға бар', e_bad_event: 'Өрістерді толтырыңыз', e_bad_date: 'Күн қате', e_bad_time: 'Уақыт қате', tab_stats: 'Шолу', tab_movies: 'Фильмдер', tab_shows: 'Сеанстар', tab_prices: 'Бағалар',
      revenue: 'Барлық түсім', today: 'Бүгінгі түсім', tickets: 'Сатылған билет', bookings: 'Тапсырыстар',
      by_movie: 'Фильмдер бойынша', by_day: 'Күндер бойынша (30 күн)', recent: 'Соңғы сатылымдар', nothing: 'Әзірге сатылым жоқ',
      movie: 'Фильм', revenue_s: 'Түсім', day: 'Күн', code: 'Код', customer: 'Сатып алушы', show: 'Сеанс', seats: 'Орындар', sum: 'Сома', when: 'Уақыты',
      new_movie: '+ Жаңа фильм', edit: 'Өзгерту', hidden: 'Жасырылған', visible: 'Көрінеді', save: 'Сақтау', cancel_btn: 'Болдырмау',
      f_title: 'Атауы', f_genre: 'Жанры', f_about: 'Сипаттамасы', f_age: 'Жас шегі', f_duration: 'Ұзақтығы (мин)', f_langs: 'Тілдері',
      f_release: 'Премьера күні (алдын ала сату үшін, бос қалдыруға болады)', f_trailer: 'Трейлер (YouTube сілтемесі)', f_poster: 'Постер сілтемесі (https://…, міндетті емес)',
      f_tmdb: 'TMDB іздеу (түпнұсқа атауы)', f_year: 'Жылы', f_colors: 'Обложка түстері', f_motif: 'Обложка суреті', f_active: 'Сайтта көрсету',
      poster_note: 'Постерді тек рұқсаты барын қойыңыз (дистрибьютордан немесе TMDB арқылы).',
      saved: 'Сақталды', date: 'Күні', hall: 'Зал', all_halls: 'Барлық зал', time: 'Уақыт', lang: 'Тіл', prices: 'Бағалар', sold: 'Сатылды', status: 'Күйі',
      st_active: 'Белсенді', st_cancelled: 'Болдырылмады', st_past: 'Өтті', src_admin: 'қолмен', do_cancel: 'Болдырмау', do_restore: 'Қайтару',
      add_show: 'Сеанс қосу', auto_prices: 'Бағалар — бағалар кестесі бойынша автоматты', add: 'Қосу', clear_hall: 'Залды босату',
      clear_confirm: '{h} залындағы осы күнгі билеті сатылмаған барлық сеанс болдырылмайды. Жалғастыру керек пе?',
      cleared: 'Болдырылмады: {n} сеанс', show_added: 'Сеанс қосылды', edit_prices: 'Баға', no_shows: 'Сеанс жоқ',
      p_morning: 'Таңғы (12:00 дейін)', p_day: 'Күндізгі (12:00–17:00)', p_evening: 'Кешкі (17:00–21:00)', p_night: 'Түнгі (21:00 кейін)',
      p_imax_extra: 'IMAX үстемесі', p_child_discount: 'Балалар жеңілдігі', p_student_discount: 'Студенттік жеңілдік', p_vip_day: 'VIP күндіз', p_vip_evening: 'VIP кешке',
      apply_future: 'Болашақ сеанстардың бағаларын да қайта есептеу (сатылған билеттер өзгермейді)', prices_saved: 'Бағалар сақталды, жаңартылды: {n} сеанс',
      adult: 'Ересек', child: 'Бала', student: 'Студ.', vip: 'VIP',
      e_overlap: 'Бұл уақытта залда басқа сеанс бар ({t}). Алдымен оны болдырмаңыз немесе «Залды босату» басыңыз.',
      e_has_tickets: 'Билет сатылған сеансты болдыруға болмайды', e_bad_time: 'Уақыт қате (5 минутқа бөлінуі керек, болашақта)',
      e_bad_title: 'Атауын жазыңыз (орысша міндетті)', e_bad_genre: 'Жанрын жазыңыз', e_bad_about: 'Сипаттамасын жазыңыз', e_bad_trailer: 'YouTube сілтемесі қате',
      e_bad_poster_url: 'Постер сілтемесі https:// басталуы керек', e_bad_langs: 'Кемінде бір тіл таңдаңыз', e_bad_duration: 'Ұзақтығы 30–300 минут', e_bad_price: 'Баға қате',
      db_note: 'Дерекқор: Neon PostgreSQL (тегін, мерзімі шектелмеген). Ескі Render дерекқоры — резерв, шамамен 26.12.2026 дейін.',
    },
    ru: {
      title: 'Админ-панель', city: 'Город', tab_team: 'Команда', tab_vstats: 'Статистика площадки', r_owner: 'Руководитель', r_admin: 'Админ', r_controller: 'Контролёр', tm_title: 'Команда площадок', tm_how: 'Админ управляет только своей площадкой: события, цены, сеансы и статистика. Контролёр на входе сканирует только билеты своей площадки. Новому аккаунту выдаётся временный пароль — передайте его сотруднику, он сменит его в профиле.', tm_add: 'Добавить сотрудника', tm_name: 'Имя и фамилия', tm_role: 'Роль', tm_create: 'Создать аккаунт', tm_list: 'Сотрудники', tm_none: 'Сотрудников пока нет', tm_all: 'Все площадки', tm_reset: 'Новый пароль', tm_remove: 'Убрать из команды', tm_confirm: 'Убрать {e} из команды? Аккаунт останется обычным покупателем.', tm_pass_title: 'Временный пароль — скопируйте сейчас, больше он не покажется', tm_login: 'Логин', tm_password: 'Пароль', tm_copy: 'Копировать', tm_copied: 'Скопировано', tm_pass_note: 'Сотрудник входит на {u} и в Профиле → «Сменить пароль» ставит свой.', tm_existing: 'Аккаунт с таким email уже был — он добавлен в команду, пароль не менялся.', tm_saved: 'Сохранено', tm_wait: 'Не зарегистрирован', vs_orders: 'Заказы', vs_checked: 'Прошли сегодня', vs_days: 'Выручка за 14 дней', vs_events: 'По событиям', vs_event: 'Событие', e_bad_role: 'Выберите роль', e_bad_venue: 'Выберите площадку', e_bad_name: 'Укажите имя (минимум 2 буквы)', e_is_owner: 'Это email руководителя', e_forbidden: 'Нет доступа к этой площадке', tab_venues: 'Площадки', tab_staff: 'Контролёры', st_title: 'Контролёры на входе', st_how: 'Добавьте email контролёра. Он сам регистрируется на сайте с этим email (пароль придумывает сам) и открывает раздел «Контроль» — у него будет доступ только к сканеру QR, не к админ-панели.', st_status: 'Статус', st_added: 'Добавлен', st_ready: 'Зарегистрирован, может работать', st_wait: 'Ещё не зарегистрировался', st_none: 'Контролёров пока нет', st_add: 'Добавить контролёра', st_email: 'Email контролёра', st_added_ok: 'Контролёр добавлен', e_bad_email: 'Неверный email', venue: 'Площадка', v_events: 'События', v_title: 'Название', v_type: 'Тип', v_own: 'своё', v_hidden: 'Скрыто', v_on_sale: 'В продаже', v_restore: 'Вернуть', v_delete: 'Удалить', v_hide: 'Скрыть', v_add: 'Добавить событие', v_add_btn: 'Добавить', v_home: 'Хозяева', v_away: 'Гости', v_base: 'базовая', v_done: 'Готово', v_added: 'Событие добавлено', v_prices_saved: 'Цены сохранены', t_match: 'Матч', t_concert: 'Концерт', t_play: 'Спектакль', z_front: 'ряды 1–5', z_parter: 'ряды 6–10', z_amfi: 'ряды 11–16', z_amfi_back: 'ряды 17–22', e_has_tickets: 'Есть проданные билеты — удалить нельзя', e_event_exists: 'На это время уже есть событие', e_bad_event: 'Заполните поля', e_bad_date: 'Неверная дата', e_bad_time: 'Неверное время', tab_stats: 'Обзор', tab_movies: 'Фильмы', tab_shows: 'Сеансы', tab_prices: 'Цены',
      revenue: 'Выручка всего', today: 'Выручка сегодня', tickets: 'Продано билетов', bookings: 'Заказов',
      by_movie: 'По фильмам', by_day: 'По дням (30 дней)', recent: 'Последние продажи', nothing: 'Продаж пока нет',
      movie: 'Фильм', revenue_s: 'Выручка', day: 'День', code: 'Код', customer: 'Покупатель', show: 'Сеанс', seats: 'Места', sum: 'Сумма', when: 'Когда',
      new_movie: '+ Новый фильм', edit: 'Изменить', hidden: 'Скрыт', visible: 'На сайте', save: 'Сохранить', cancel_btn: 'Отмена',
      f_title: 'Название', f_genre: 'Жанр', f_about: 'Описание', f_age: 'Возраст', f_duration: 'Длительность (мин)', f_langs: 'Языки',
      f_release: 'Дата премьеры (для предпродажи, можно оставить пустой)', f_trailer: 'Трейлер (ссылка YouTube)', f_poster: 'Ссылка на постер (https://…, необязательно)',
      f_tmdb: 'Поиск TMDB (оригинальное название)', f_year: 'Год', f_colors: 'Цвета обложки', f_motif: 'Рисунок обложки', f_active: 'Показывать на сайте',
      poster_note: 'Ставьте только постеры, на которые есть право (от дистрибьютора или через TMDB).',
      saved: 'Сохранено', date: 'Дата', hall: 'Зал', all_halls: 'Все залы', time: 'Время', lang: 'Язык', prices: 'Цены', sold: 'Продано', status: 'Статус',
      st_active: 'Активен', st_cancelled: 'Отменён', st_past: 'Прошёл', src_admin: 'вручную', do_cancel: 'Отменить', do_restore: 'Вернуть',
      add_show: 'Добавить сеанс', auto_prices: 'Цены — автоматически по таблице цен', add: 'Добавить', clear_hall: 'Освободить зал',
      clear_confirm: 'Будут отменены все сеансы зала «{h}» на этот день, на которые не продано ни одного билета. Продолжить?',
      cleared: 'Отменено сеансов: {n}', show_added: 'Сеанс добавлен', edit_prices: 'Цена', no_shows: 'Сеансов нет',
      p_morning: 'Утро (до 12:00)', p_day: 'День (12:00–17:00)', p_evening: 'Вечер (17:00–21:00)', p_night: 'Ночь (после 21:00)',
      p_imax_extra: 'Наценка IMAX', p_child_discount: 'Скидка детский', p_student_discount: 'Скидка студенческий', p_vip_day: 'VIP днём', p_vip_evening: 'VIP вечером',
      apply_future: 'Пересчитать цены и у будущих сеансов (купленные билеты не меняются)', prices_saved: 'Цены сохранены, обновлено сеансов: {n}',
      adult: 'Взр.', child: 'Дет.', student: 'Студ.', vip: 'VIP',
      e_overlap: 'В это время в зале уже идёт сеанс ({t}). Сначала отмените его или нажмите «Освободить зал».',
      e_has_tickets: 'Нельзя отменить сеанс, на который проданы билеты', e_bad_time: 'Неверное время (кратно 5 минутам и в будущем)',
      e_bad_title: 'Укажите название (на русском обязательно)', e_bad_genre: 'Укажите жанр', e_bad_about: 'Укажите описание', e_bad_trailer: 'Неверная ссылка YouTube',
      e_bad_poster_url: 'Ссылка на постер должна начинаться с https://', e_bad_langs: 'Выберите хотя бы один язык', e_bad_duration: 'Длительность 30–300 минут', e_bad_price: 'Неверная цена',
      db_note: 'База данных: Neon PostgreSQL (бесплатно, без срока). Старая база Render — резервная копия, примерно до 26.12.2026.',
    },
  };
  const a = (key, vars = {}) => {
    const lang = K().S.lang;
    const s = (TX[lang] && TX[lang][key]) || TX.ru[key] || key;
    return s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
  };
  const aerr = (e) => {
    const k = 'e_' + (e.code || '');
    if (e.code === 'overlap' && e.data && e.data.show) return a('e_overlap', { t: e.data.show.time });
    return TX.ru[k] ? a(k) : K().errMsg(e);
  };

  let tab = 'stats';
  let showDate = null;
  let showHall = '';
  let showCity = null;

  window.AdminPage = async function AdminPage(page) {
    const { esc, L, S } = K();
    const u = S.user;
    const owner = u.role === 'owner' || u.is_admin;
    // руководитель видит всё; админ площадки — статистику и управление только своей площадкой
    const tabs = owner ? ['stats', 'vstats', 'movies', 'shows', 'prices', 'venues', 'team']
      : ['vstats', u.venue_kind === 'cinema' ? 'shows' : 'venues'];
    if (!tabs.includes(tab)) tab = tabs[0];
    page.className = 'wide admin';
    page.innerHTML = `
      <h1>${a('title')}${owner ? '' : ` · <span class="a-venue">${esc(L(u.venue_name))}</span>`}</h1>
      <p class="a-role"><span class="pill pill-on">${a(owner ? 'r_owner' : 'r_admin')}</span></p>
      ${owner ? `<p class="note admin-note">${a('db_note')}</p>` : ''}
      <div class="tabs" role="tablist">
        ${tabs.map((k) => `<button role="tab" data-atab="${k}" aria-selected="${k === tab}">${esc(a('tab_' + k))}</button>`).join('')}
      </div>
      <div id="aBody"><div class="skeleton"></div></div>`;
    page.querySelectorAll('[data-atab]').forEach((b) => b.addEventListener('click', () => { tab = b.dataset.atab; AdminPage(page); }));
    const body = page.querySelector('#aBody');
    const ok = K().fresh();
    try {
      if (tab === 'stats') await renderStats(body, ok);
      else if (tab === 'movies') await renderMovies(body, ok);
      else if (tab === 'shows') await renderShows(body, ok);
      else if (tab === 'venues') await renderVenues(body, ok);
      else if (tab === 'team') await renderTeam(body, ok);
      else if (tab === 'vstats') await renderVStats(body, ok);
      else await renderPrices(body, ok);
    } catch (e) {
      if (ok()) body.innerHTML = `<p class="empty">${esc(aerr(e))}</p>`;
    }
  };


  // ---------- Площадки: стадионы, арена, театр ----------
  let venueSel = 'kaisar';
  async function renderVenues(body, ok) {
    const { api, esc, L, money, toast, fmtDay } = K();
    const { venues, plays } = await api('/admin/venues');
    if (!ok()) return;
    const v = venues.find((x) => x.id === venueSel) || venues[0];
    const kindName = (k) => (window.StadiumTX ? window.StadiumTX(k) : k);
    const zoneName = { front: a('z_front'), parter: a('z_parter'), amfi: a('z_amfi'), amfi_back: a('z_amfi_back') };
    const typeName = { match: a('t_match'), concert: a('t_concert'), play: a('t_play') };
    body.innerHTML = `
      <div class="arow aform"><label class="field"><span>${a('venue')}</span><select id="vSel">${venues.map((x) => `<option value="${x.id}" ${x.id === v.id ? 'selected' : ''}>${esc(L(x.name))}</option>`).join('')}</select></label></div>
      <section class="card"><h3>${a('v_events')}</h3>
        ${v.events.length ? `<div class="tscroll"><table class="atable"><thead><tr><th>${a('day')}</th><th>${a('time')}</th><th>${a('v_title')}</th><th>${a('v_type')}</th><th class="num">${a('sold')}</th><th>${a('status')}</th><th></th></tr></thead><tbody>
        ${v.events.map((e) => `<tr class="${e.hidden ? 'muted' : ''}"><td>${fmtDay(e.date)}</td><td>${e.time}</td><td>${esc(L(e.title))}${e.custom ? ` <span class="tag">${a('v_own')}</span>` : ''}</td>
          <td>${typeName[e.type] || e.type}</td><td class="num">${e.sold}</td><td>${e.hidden ? a('v_hidden') : a('v_on_sale')}</td>
          <td>${e.hidden ? `<button class="btn btn-ghost-b btn-sm" data-restore="${e.id}">${a('v_restore')}</button>`
            : `<button class="btn btn-ghost-b btn-sm" data-del="${e.id}" ${e.sold ? 'disabled title="' + a('e_has_tickets') + '"' : ''}>${e.custom ? a('v_delete') : a('v_hide')}</button>`}</td></tr>`).join('')}
        </tbody></table></div>` : `<p class="empty">${a('nothing')}</p>`}
      </section>
      <form class="card aform" id="vAdd" novalidate><h3>${a('v_add')}</h3>
        <div class="pgrid">
          <label class="field"><span>${a('v_type')}</span><select name="type">${v.types.map((t) => `<option value="${t}">${typeName[t]}</option>`).join('')}</select></label>
          <label class="field"><span>${a('day')}</span><input type="date" name="date" required></label>
          <label class="field"><span>${a('time')}</span><input type="time" name="time" value="19:00" required></label>
          <label class="field" data-for="match"><span>${a('v_home')}</span><input name="home" maxlength="40"></label>
          <label class="field" data-for="match"><span>${a('v_away')}</span><input name="away" maxlength="40"></label>
          <label class="field" data-for="concert"><span>${a('v_title')} (ҚАЗ)</span><input name="title_kk" maxlength="60"></label>
          <label class="field" data-for="concert"><span>${a('v_title')} (РУС)</span><input name="title_ru" maxlength="60"></label>
          <label class="field" data-for="play"><span>${a('t_play')}</span><select name="play_id">${plays.map((p) => `<option value="${p.id}">${esc(L(p.title))}</option>`).join('')}</select></label>
        </div>
        <p class="form-err" role="alert"></p>
        <button class="btn btn-green" type="submit">${a('v_add_btn')}</button>
      </form>
      <form class="card aform" id="vPrices" novalidate><h3>${a('tab_prices')}</h3>
        <div class="pgrid">${v.kinds.map((k) => `<label class="field"><span>${esc(zoneName[k.kind] || kindName(k.kind))} <small class="muted">(${a('v_base')} ${money(k.base)})</small></span><input type="number" min="0" step="500" name="${k.kind}" value="${k.price}"></label>`).join('')}</div>
        <p class="form-err" role="alert"></p>
        <button class="btn btn-green" type="submit">${a('save')}</button>
      </form>`;
    const rerender = () => renderVenues(body, ok);
    body.querySelector('#vSel').addEventListener('change', (e) => { venueSel = e.target.value; rerender(); });
    body.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', async () => {
      try { await api(`/admin/venues/events/${b.dataset.del}`, { method: 'DELETE', body: {} }); toast(a('v_done')); rerender(); } catch (err) { toast(aerr(err)); }
    }));
    body.querySelectorAll('[data-restore]').forEach((b) => b.addEventListener('click', async () => {
      try { await api(`/admin/venues/events/${b.dataset.restore}/restore`, { method: 'POST', body: {} }); toast(a('v_done')); rerender(); } catch (err) { toast(aerr(err)); }
    }));
    const add = body.querySelector('#vAdd');
    const sync = () => add.querySelectorAll('[data-for]').forEach((el) => { el.hidden = el.dataset.for !== add.elements.type.value; });
    add.elements.type.addEventListener('change', sync); sync();
    add.elements.date.min = new Date().toISOString().slice(0, 10);
    add.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = add.elements;
      const payload = { type: f.type.value, date: f.date.value, time: f.time.value, home: f.home.value, away: f.away.value, title_kk: f.title_kk.value, title_ru: f.title_ru.value, play_id: f.play_id.value };
      try { await api(`/admin/venues/${v.id}/events`, { method: 'POST', body: payload }); toast(a('v_added')); rerender(); } catch (err) { add.querySelector('.form-err').textContent = aerr(err); }
    });
    const pf = body.querySelector('#vPrices');
    pf.addEventListener('submit', async (e) => {
      e.preventDefault();
      const prices = Object.fromEntries(v.kinds.map((k) => [k.kind, Number(pf.elements[k.kind].value)]));
      try { await api(`/admin/venues/${v.id}/prices`, { method: 'PUT', body: { prices } }); toast(a('v_prices_saved')); rerender(); } catch (err) { pf.querySelector('.form-err').textContent = aerr(err); }
    });
  }



  // ---------- Команда: руководитель создаёт админов и контролёров площадок ----------
  let lastPass = null;
  async function renderTeam(body, ok) {
    const { api, esc, L, toast, S } = K();
    const { team, venues } = await api('/team');
    if (!ok()) return;
    const cityName = (id) => L((S.cat.cities.find((c) => c.id === id) || {}).name) || id;
    const cities = [...new Set(venues.map((v) => v.city))];
    const vOpts = (sel) => (sel === '*' ? `<option value="*" selected>${a('tm_all')}</option>` : '')
      + cities.map((c) => `<optgroup label="${esc(cityName(c))}">${venues.filter((v) => v.city === c).map((v) => `<option value="${v.id}" ${v.id === sel ? 'selected' : ''}>${esc(L(v.name))}</option>`).join('')}</optgroup>`).join('');
    const rOpts = (sel) => ['admin', 'controller'].map((r) => `<option value="${r}" ${r === sel ? 'selected' : ''}>${a('r_' + r)}</option>`).join('');
    const login = `${location.origin}/#/login`;
    body.innerHTML = `
      <section class="card"><h3>👥 ${a('tm_title')}</h3><p class="muted small">${a('tm_how')}</p></section>
      ${lastPass ? `<section class="card tm-pass" role="status"><b>🔑 ${a('tm_pass_title')}</b>
        <p>${a('tm_login')}: <code>${esc(lastPass.email)}</code></p>
        <p>${a('tm_password')}: <code class="tm-pw">${esc(lastPass.password)}</code> <button class="btn btn-ghost-b btn-sm" id="tmCopy">${a('tm_copy')}</button></p>
        <p class="muted small">${a('tm_pass_note', { u: esc(login) })}</p></section>` : ''}
      <form class="card aform" id="tmAdd" novalidate autocomplete="off"><h3>${a('tm_add')}</h3>
        <div class="pgrid">
          <label class="field"><span>${a('tm_name')}</span><input name="name" maxlength="60" autocomplete="off"></label>
          <label class="field"><span>Email</span><input name="email" type="email" maxlength="120" autocomplete="off" required></label>
          <label class="field"><span>${a('tm_role')}</span><select name="role">${rOpts('controller')}</select></label>
          <label class="field"><span>${a('venue')}</span><select name="venue">${vOpts(venues[0].id)}</select></label>
        </div>
        <p class="form-err" role="alert"></p><button class="btn btn-green" type="submit">${a('tm_create')}</button></form>
      <section class="card"><h3>${a('tm_list')} · ${team.length}</h3>
        ${team.length ? `<div class="tscroll"><table class="atable tm-t"><thead><tr><th>${a('tm_name')}</th><th>${a('tm_role')}</th><th>${a('venue')}</th><th></th></tr></thead><tbody>
        ${team.map((x) => `<tr><td><b>${esc(x.name || '—')}</b><br><small class="muted">${esc(x.email)}${x.registered ? '' : ' · ⏳ ' + a('tm_wait')}</small></td>
          <td><select data-role="${esc(x.email)}">${rOpts(x.role)}</select></td>
          <td><select data-venue="${esc(x.email)}">${vOpts(x.venue)}</select></td>
          <td class="acts">${x.registered ? `<button class="btn btn-ghost-b btn-sm" data-reset="${esc(x.email)}">${a('tm_reset')}</button>` : ''}
            <button class="btn btn-ghost-b btn-sm" data-rm="${esc(x.email)}">${a('tm_remove')}</button></td></tr>`).join('')}
        </tbody></table></div>` : `<p class="empty">${a('tm_none')}</p>`}</section>`;
    lastPass = null;
    const rerender = () => renderTeam(body, ok);
    const cp = body.querySelector('#tmCopy');
    if (cp) cp.addEventListener('click', () => { navigator.clipboard.writeText(body.querySelector('.tm-pw').textContent).then(() => toast(a('tm_copied'))).catch(() => {}); });
    body.querySelector('#tmAdd').addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = e.target;
      try {
        const r = await api('/team', { method: 'POST', body: { name: f.name.value, email: f.email.value, role: f.role.value, venue: f.venue.value } });
        if (r.password) lastPass = { email: f.email.value.trim().toLowerCase(), password: r.password };
        else toast(a('tm_existing'));
        rerender();
      } catch (err) { f.querySelector('.form-err').textContent = aerr(err); }
    });
    const upd = async (email, patch) => {
      try { await api(`/team/${encodeURIComponent(email)}`, { method: 'PATCH', body: patch }); toast(a('tm_saved')); } catch (err) { toast(aerr(err)); rerender(); }
    };
    body.querySelectorAll('[data-role]').forEach((s) => s.addEventListener('change', () => upd(s.dataset.role, { role: s.value })));
    body.querySelectorAll('[data-venue]').forEach((s) => s.addEventListener('change', () => upd(s.dataset.venue, { venue: s.value })));
    body.querySelectorAll('[data-reset]').forEach((b) => b.addEventListener('click', async () => {
      try { const r = await api(`/team/${encodeURIComponent(b.dataset.reset)}/reset`, { method: 'POST', body: {} }); lastPass = { email: b.dataset.reset, password: r.password }; rerender(); } catch (err) { toast(aerr(err)); }
    }));
    body.querySelectorAll('[data-rm]').forEach((b) => b.addEventListener('click', async () => {
      if (!confirm(a('tm_confirm', { e: b.dataset.rm }))) return;
      try { await api(`/team/${encodeURIComponent(b.dataset.rm)}`, { method: 'DELETE', body: {} }); toast(a('v_done')); rerender(); } catch (err) { toast(aerr(err)); }
    }));
  }

  // ---------- Статистика одной площадки ----------
  let vstatVenue = null;
  async function renderVStats(body, ok) {
    const { api, money, esc, L, fmtDay } = K();
    const s = await api('/admin/venue-stats' + (vstatVenue ? `?venue=${encodeURIComponent(vstatVenue)}` : ''));
    if (!ok()) return;
    vstatVenue = s.venue;
    const tile = (label, val) => `<div class="kpi"><span>${esc(label)}</span><b>${val}</b></div>`;
    // последние 14 дней, включая дни без продаж
    const byDay = Object.fromEntries(s.by_day.map((d) => [d.day, d]));
    const days = Array.from({ length: 14 }, (_, i) => new Date(Date.now() + 5 * 3600e3 - (13 - i) * 864e5).toISOString().slice(0, 10))
      .map((d) => byDay[d] || { day: d, revenue: 0, tickets: 0 });
    const max = Math.max(1, ...days.map((d) => d.revenue));
    body.innerHTML = `
      ${s.venues.length > 1 ? `<div class="arow aform"><label class="field"><span>${a('venue')}</span><select id="vsSel">${s.venues.map((v) => `<option value="${v.id}" ${v.id === s.venue ? 'selected' : ''}>${esc(L(v.name))}</option>`).join('')}</select></label></div>`
        : `<h2 class="vs-name">${esc(L(s.venue_name))}</h2>`}
      <div class="kpis vs-kpis">${tile(a('revenue'), money(s.revenue))}${tile(a('today'), money(s.today_revenue))}${tile(a('tickets'), s.tickets)}${tile(a('vs_orders'), s.orders)}${tile(a('vs_checked'), s.checked_today)}</div>
      <section class="card"><h3>${a('vs_days')}</h3><div class="vs-bars">${days.map((d) => `<div class="vs-bar" title="${fmtDay(d.day)} · ${money(d.revenue)} · ${d.tickets}">
        <i style="height:${Math.max(d.revenue ? 4 : 1, Math.round(d.revenue / max * 100))}%"></i><small>${d.day.slice(8)}</small></div>`).join('')}</div></section>
      <section class="card"><h3>${a('vs_events')}</h3>${s.events.length ? `<div class="tscroll"><table class="atable"><thead><tr><th>${a('day')}</th><th>${a('vs_event')}</th><th class="num">${a('tickets')}</th><th class="num">${a('revenue_s')}</th></tr></thead><tbody>
        ${s.events.map((e) => `<tr><td>${e.date ? fmtDay(e.date) : '—'} ${esc(e.time || '')}</td><td>${esc(L(e.title))}${e.extra ? ` <small class="muted">${esc(e.extra)}</small>` : ''}</td><td class="num">${e.tickets}</td><td class="num">${money(e.revenue)}</td></tr>`).join('')}
        </tbody></table></div>` : `<p class="muted">${a('nothing')}</p>`}</section>
      <section class="card"><h3>${a('recent')}</h3>${s.recent.length ? `<div class="tscroll"><table class="atable"><thead><tr><th>${a('code')}</th><th>${a('when')}</th><th>${a('customer')}</th><th>${a('vs_event')}</th><th class="num">${a('seats')}</th><th class="num">${a('sum')}</th></tr></thead><tbody>
        ${s.recent.map((o) => `<tr><td><code>${esc(o.code)}</code></td><td>${esc(o.created_at.slice(5, 16).replace('T', ' '))}</td><td>${esc(o.customer)}</td>
          <td>${esc(L(o.title))}${o.date ? ` <small class="muted">${fmtDay(o.date)}</small>` : ''}</td><td class="num">${o.seats}</td><td class="num">${money(o.total)}</td></tr>`).join('')}
        </tbody></table></div>` : `<p class="muted">${a('nothing')}</p>`}</section>`;
    const sel = body.querySelector('#vsSel');
    if (sel) sel.addEventListener('change', () => { vstatVenue = sel.value; renderVStats(body, ok); });
  }

  // ---------- Контролёры (старый список, заменён «Командой») ----------
  async function renderStaff(body, ok) {
    const { api, esc, toast, fmtDay } = K();
    const { staff } = await api('/admin/staff');
    if (!ok()) return;
    body.innerHTML = `
      <section class="card"><h3>${a('st_title')}</h3><p class="muted small">${a('st_how')}</p>
        ${staff.length ? `<div class="tscroll"><table class="atable"><thead><tr><th>Email</th><th>${a('st_status')}</th><th>${a('st_added')}</th><th></th></tr></thead><tbody>
        ${staff.map((x) => `<tr><td>${esc(x.email)}</td><td>${x.registered ? `✅ ${a('st_ready')}${x.name ? ' · ' + esc(x.name) : ''}` : `⏳ ${a('st_wait')}`}</td><td>${fmtDay(x.added_at.slice(0, 10))}</td>
          <td><button class="btn btn-ghost-b btn-sm" data-rm="${esc(x.email)}">${a('v_delete')}</button></td></tr>`).join('')}
        </tbody></table></div>` : `<p class="empty">${a('st_none')}</p>`}
      </section>
      <form class="card aform" id="stAdd" novalidate><h3>${a('st_add')}</h3>
        <label class="field"><span>${a('st_email')}</span><input name="email" type="email" autocomplete="off" required></label>
        <p class="form-err" role="alert"></p><button class="btn btn-green" type="submit">${a('v_add_btn')}</button></form>`;
    const rerender = () => renderStaff(body, ok);
    body.querySelectorAll('[data-rm]').forEach((b) => b.addEventListener('click', async () => {
      try { await api(`/admin/staff/${encodeURIComponent(b.dataset.rm)}`, { method: 'DELETE', body: {} }); toast(a('v_done')); rerender(); } catch (err) { toast(aerr(err)); }
    }));
    body.querySelector('#stAdd').addEventListener('submit', async (e) => {
      e.preventDefault();
      try { await api('/admin/staff', { method: 'POST', body: { email: e.target.email.value } }); toast(a('st_added_ok')); rerender(); } catch (err) { e.target.querySelector('.form-err').textContent = aerr(err); }
    });
  }

  // ---------- Обзор ----------
  async function renderStats(body, ok) {
    const { api, money, esc, L, fmtDay, S } = K();
    const cityLabel = (id) => L((S.cat.cities.find((c) => c.id === id) || {}).name) || id || '';
    const s = await api('/admin/stats');
    if (!ok()) return;
    const tile = (label, val) => `<div class="kpi"><span>${esc(label)}</span><b>${val}</b></div>`;
    body.innerHTML = `
      <div class="kpis">
        ${tile(a('revenue'), money(s.revenue))}${tile(a('today'), money(s.today_revenue))}
        ${tile(a('tickets'), s.tickets)}${tile(a('bookings'), s.bookings)}
      </div>
      <div class="a-grid">
        <section class="card"><h3>${a('by_movie')}</h3>${s.by_movie.length ? `<table class="atable"><thead><tr><th>${a('movie')}</th><th class="num">${a('tickets')}</th><th class="num">${a('revenue_s')}</th></tr></thead><tbody>
          ${s.by_movie.map((r) => `<tr><td>${esc(L(r.title) || '#' + r.movie_id)}</td><td class="num">${r.tickets}</td><td class="num">${money(r.revenue)}</td></tr>`).join('')}</tbody></table>` : `<p class="muted">${a('nothing')}</p>`}</section>
        <section class="card"><h3>${a('by_day')}</h3>${s.by_day.length ? `<table class="atable"><thead><tr><th>${a('day')}</th><th class="num">${a('bookings')}</th><th class="num">${a('revenue_s')}</th></tr></thead><tbody>
          ${s.by_day.slice().reverse().map((r) => `<tr><td>${fmtDay(r.day)}</td><td class="num">${r.bookings}</td><td class="num">${money(r.revenue)}</td></tr>`).join('')}</tbody></table>` : `<p class="muted">${a('nothing')}</p>`}</section>
      </div>
      <section class="card"><h3>${a('recent')}</h3>${s.recent.length ? `<div class="tscroll"><table class="atable"><thead><tr>
          <th>${a('code')}</th><th>${a('when')}</th><th>${a('customer')}</th><th>${a('movie')}</th><th>${a('show')}</th><th>${a('seats')}</th><th class="num">${a('sum')}</th></tr></thead><tbody>
        ${s.recent.map((r) => `<tr><td><code>${esc(r.code)}</code></td><td>${esc(r.created_at.slice(5, 16).replace('T', ' '))}</td>
          <td>${esc(r.customer)}<br><small class="muted">${esc(r.email)}</small></td><td>${esc(L(r.title) || '—')}</td>
          <td>${r.show ? `${esc(cityLabel(r.show.city))} · ${fmtDay(r.show.date)}, ${r.show.time} · ${r.show.hall}` : '—'}</td><td>${r.seats.map(esc).join(', ')}</td><td class="num">${money(r.total)}</td></tr>`).join('')}
      </tbody></table></div>` : `<p class="muted">${a('nothing')}</p>`}</section>`;
  }

  // ---------- Фильмы ----------
  async function renderMovies(body, ok) {
    const { api, esc, L, poster } = K();
    const { movies } = await api('/admin/movies');
    if (!ok()) return;
    body.innerHTML = `
      <button class="btn btn-green" id="newMovie">${a('new_movie')}</button>
      <div id="movieForm"></div>
      <div class="amovies">${movies.map((m) => `
        <div class="amovie${m.active ? '' : ' off'}">
          ${poster(m, 'xs')}
          <div class="am-info"><b>${esc(L(m.title))}</b><small class="muted">${esc(L(m.genre))} · ${m.age}+ · ${m.duration} мин${m.release ? ' · ' + m.release : ''}</small>
            <span class="pill ${m.active ? 'pill-on' : ''}">${m.active ? a('visible') : a('hidden')}</span></div>
          <button class="btn btn-ghost-b btn-sm" data-edit="${m.id}">${a('edit')}</button>
        </div>`).join('')}</div>`;
    body.querySelector('#newMovie').addEventListener('click', () => movieForm(body, null));
    body.querySelectorAll('[data-edit]').forEach((b) => b.addEventListener('click', () => movieForm(body, movies.find((m) => m.id === Number(b.dataset.edit)))));
  }

  function movieForm(body, m) {
    const { api, esc, toast, reloadCatalog } = K();
    const v = m || { title: { kk: '', ru: '' }, genre: { kk: '', ru: '' }, about: { kk: '', ru: '' }, age: 12, duration: 120, langs: ['RUS'], colors: ['#3a4a6b', '#0c0f1a'], motif: 'sun', active: true };
    const box = body.querySelector('#movieForm');
    const two = (key, label, area) => `<div class="f2"><span class="flabel">${label}</span>
      ${['ru', 'kk'].map((l) => area
        ? `<label class="field"><span>${l === 'ru' ? 'Русский' : 'Қазақша'}</span><textarea name="${key}_${l}" rows="3" maxlength="1200">${esc((v[key] || {})[l] || '')}</textarea></label>`
        : `<label class="field"><span>${l === 'ru' ? 'Русский' : 'Қазақша'}</span><input name="${key}_${l}" maxlength="120" value="${esc((v[key] || {})[l] || '')}"></label>`).join('')}</div>`;
    box.innerHTML = `<form class="card aform" novalidate>
      <h3>${m ? esc(m.title.ru) : a('new_movie').replace('+ ', '')}</h3>
      ${two('title', a('f_title'))}${two('genre', a('f_genre'))}${two('about', a('f_about'), true)}
      <div class="frow">
        <label class="field"><span>${a('f_age')}</span><select name="age">${[0, 6, 12, 14, 16, 18, 21].map((x) => `<option ${x === v.age ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
        <label class="field"><span>${a('f_duration')}</span><input name="duration" type="number" min="30" max="300" value="${v.duration}"></label>
        <label class="field"><span>${a('f_release')}</span><input name="release" type="date" value="${esc(v.release || '')}"></label>
      </div>
      <div class="field"><span>${a('f_langs')}</span><div class="checks">${['KAZ', 'RUS', 'ENG'].map((l) => `<label><input type="checkbox" name="langs" value="${l}" ${v.langs.includes(l) ? 'checked' : ''}> ${l}</label>`).join('')}</div></div>
      <label class="field"><span>${a('f_trailer')}</span><input name="trailer" placeholder="https://www.youtube.com/watch?v=…" value="${v.trailer ? 'https://www.youtube.com/watch?v=' + esc(v.trailer) : ''}"></label>
      <div class="frow">
        <label class="field"><span>${a('f_tmdb')}</span><input name="tmdb_q" placeholder="Avengers: Doomsday" value="${esc((v.tmdb || {}).query || '')}"></label>
        <label class="field"><span>${a('f_year')}</span><input name="tmdb_y" type="number" min="1900" max="2100" value="${esc((v.tmdb || {}).year || '')}"></label>
      </div>
      <label class="field"><span>${a('f_poster')}</span><input name="poster_url" placeholder="https://…" value="${esc(v.poster_url || '')}"></label>
      <p class="hint">${a('poster_note')}</p>
      <div class="frow">
        <div class="field"><span>${a('f_colors')}</span><div class="checks"><input type="color" name="c1" value="${v.colors[0]}"><input type="color" name="c2" value="${v.colors[1]}"></div></div>
        <label class="field"><span>${a('f_motif')}</span><select name="motif">${['sun', 'rails', 'planet', 'dune', 'confetti', 'city', 'cloud', 'mask'].map((x) => `<option ${x === v.motif ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
        <label class="checks act"><input type="checkbox" name="active" ${v.active ? 'checked' : ''}> ${a('f_active')}</label>
      </div>
      <p class="form-err" role="alert"></p>
      <div class="actions-row"><button class="btn btn-green" type="submit">${a('save')}</button><button class="btn btn-ghost-b" type="button" data-x>${a('cancel_btn')}</button></div>
    </form>`;
    const form = box.querySelector('form');
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    form.querySelector('[data-x]').addEventListener('click', () => { box.innerHTML = ''; });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = form.elements;
      const payload = {
        title: { ru: f.title_ru.value, kk: f.title_kk.value },
        genre: { ru: f.genre_ru.value, kk: f.genre_kk.value },
        about: { ru: f.about_ru.value, kk: f.about_kk.value },
        age: Number(f.age.value), duration: Number(f.duration.value), release: f.release.value || null,
        langs: [...form.querySelectorAll('[name=langs]:checked')].map((x) => x.value),
        trailer: f.trailer.value, poster_url: f.poster_url.value,
        tmdb: { query: f.tmdb_q.value, year: f.tmdb_y.value },
        colors: [f.c1.value, f.c2.value], motif: f.motif.value, active: f.active.checked,
      };
      const btn = form.querySelector('[type=submit]');
      btn.disabled = true;
      try {
        await api(m ? `/admin/movies/${m.id}` : '/admin/movies', { method: m ? 'PUT' : 'POST', body: payload });
        toast(a('saved'));
        await reloadCatalog();
        window.AdminPage(document.getElementById('page'));
      } catch (err) {
        form.querySelector('.form-err').textContent = aerr(err);
        btn.disabled = false;
      }
    });
  }

  // ---------- Сеансы ----------
  async function renderShows(body, ok) {
    const { api, esc, L, money, S, langLabel, toast } = K();
    if (!showDate) showDate = S.cat.days[0];
    if (!showCity) showCity = S.city || S.cat.default_city;
    const lockedCity = S.user.role === 'admin' && S.user.venue_kind === 'cinema' ? S.user.venue.split(':')[1] : null;
    if (lockedCity) showCity = lockedCity; // админ кинотеатра — только расписание своего ТРЦ
    const [{ shows }, { movies }] = await Promise.all([api(`/admin/shows?date=${showDate}&city=${showCity}`), api('/admin/movies')]);
    if (!ok()) return;
    const byId = Object.fromEntries(movies.map((m) => [m.id, m]));
    const halls = S.cat.halls;
    const list = shows.filter((s) => !showHall || String(s.hall) === showHall);
    const active = movies.filter((m) => m.active);
    body.innerHTML = `
      <div class="frow toolbar">
        ${lockedCity ? `<label class="field"><span>${a('venue')}</span><input value="${esc(L(S.user.venue_name))}" disabled></label>`
          : `<label class="field"><span>${a('city')}</span><select id="sCity">${S.cat.cities.map((c) => `<option value="${c.id}" ${c.id === showCity ? 'selected' : ''}>${esc(L(c.name))}</option>`).join('')}</select></label>`}
        <label class="field"><span>${a('date')}</span><input type="date" id="sDate" value="${showDate}"></label>
        <label class="field"><span>${a('hall')}</span><select id="sHall"><option value="">${a('all_halls')}</option>${Object.entries(halls).map(([k, h]) => `<option value="${k}" ${k === showHall ? 'selected' : ''}>${esc(h.name)} · ${h.format}</option>`).join('')}</select></label>
        ${showHall ? `<button class="btn btn-ghost-b btn-sm" id="clearHall">${a('clear_hall')}</button>` : ''}
      </div>
      <form class="card aform addshow" novalidate>
        <h3>${a('add_show')}</h3>
        <div class="frow">
          <label class="field"><span>${a('time')}</span><input name="time" type="time" step="300" required value="12:00"></label>
          <label class="field"><span>${a('hall')}</span><select name="hall">${Object.entries(halls).map(([k, h]) => `<option value="${k}" ${k === showHall ? 'selected' : ''}>${esc(h.name)} · ${h.format}</option>`).join('')}</select></label>
          <label class="field grow"><span>${a('movie')}</span><select name="movie">${active.map((m) => `<option value="${m.id}">${esc(L(m.title))}</option>`).join('')}</select></label>
          <label class="field"><span>${a('lang')}</span><select name="lang"></select></label>
          <button class="btn btn-green" type="submit">${a('add')}</button>
        </div>
        <p class="hint">${a('auto_prices')}</p>
        <p class="form-err" role="alert"></p>
      </form>
      ${list.length ? `<div class="tscroll"><table class="atable shows-t"><thead><tr><th>${a('time')}</th><th>${a('hall')}</th><th>${a('movie')}</th><th>${a('lang')}</th><th>${a('prices')}</th><th class="num">${a('sold')}</th><th>${a('status')}</th><th></th></tr></thead><tbody>
        ${list.map((s) => {
          const m = byId[s.movie_id];
          const st = s.cancelled ? a('st_cancelled') : s.past ? a('st_past') : a('st_active');
          return `<tr class="${s.cancelled ? 'off' : ''}">
            <td><b>${s.time}</b>${s.source === 'admin' ? ` <small class="muted">${a('src_admin')}</small>` : ''}</td>
            <td>${esc(halls[s.hall].name)}</td><td>${esc(m ? L(m.title) : '#' + s.movie_id)}</td><td>${langLabel(s.lang)}</td>
            <td class="pr"><small>${a('adult')} ${money(s.prices.adult)} · ${a('child')} ${money(s.prices.child)} · ${a('student')} ${money(s.prices.student)} · VIP ${money(s.prices.vip)}</small></td>
            <td class="num">${s.sold}</td><td><span class="pill ${s.cancelled ? '' : 'pill-on'}">${st}</span></td>
            <td class="acts">${s.past ? '' : `<button class="btn btn-ghost-b btn-sm" data-price="${s.id}">${a('edit_prices')}</button>
              <button class="btn btn-ghost-b btn-sm" data-toggle="${s.id}" data-c="${s.cancelled ? 0 : 1}">${s.cancelled ? a('do_restore') : a('do_cancel')}</button>`}</td></tr>`;
        }).join('')}</tbody></table></div>` : `<p class="empty">${a('no_shows')}</p>`}`;

    const rerender = () => window.AdminPage(document.getElementById('page'));
    const sc = body.querySelector('#sCity');
    if (sc) sc.addEventListener('change', (e) => { showCity = e.target.value; rerender(); });
    body.querySelector('#sDate').addEventListener('change', (e) => { if (e.target.value) { showDate = e.target.value; rerender(); } });
    body.querySelector('#sHall').addEventListener('change', (e) => { showHall = e.target.value; rerender(); });
    const ch = body.querySelector('#clearHall');
    if (ch) ch.addEventListener('click', async () => {
      if (!confirm(a('clear_confirm', { h: halls[showHall].name }))) return;
      try { const r = await api('/admin/shows/clear', { method: 'POST', body: { date: showDate, hall: Number(showHall), city: showCity } }); toast(a('cleared', { n: r.cancelled })); K().S.sched = {}; rerender(); } catch (e) { toast(aerr(e)); }
    });

    const form = body.querySelector('.addshow');
    const fillLangs = () => {
      const m = byId[Number(form.elements.movie.value)];
      form.elements.lang.innerHTML = (m ? m.langs : []).map((l) => `<option value="${l}">${langLabel(l)}</option>`).join('');
    };
    form.elements.movie.addEventListener('change', fillLangs);
    fillLangs();
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = form.elements;
      try {
        await api('/admin/shows', { method: 'POST', body: { city: showCity, date: showDate, time: f.time.value, hall: Number(f.hall.value), movie_id: Number(f.movie.value), lang: f.lang.value } });
        toast(a('show_added'));
        K().S.sched = {};
        rerender();
      } catch (err) { form.querySelector('.form-err').textContent = aerr(err); }
    });

    body.querySelectorAll('[data-toggle]').forEach((b) => b.addEventListener('click', async () => {
      try { await api(`/admin/shows/${b.dataset.toggle}`, { method: 'PATCH', body: { cancelled: b.dataset.c === '1' } }); K().S.sched = {}; rerender(); } catch (e) { toast(aerr(e)); }
    }));
    body.querySelectorAll('[data-price]').forEach((b) => b.addEventListener('click', () => {
      const s = shows.find((x) => x.id === b.dataset.price);
      const cell = b.closest('tr').querySelector('.pr');
      cell.innerHTML = `<form class="pform">${['adult', 'child', 'student', 'vip'].map((k) => `<label>${a(k)}<input type="number" min="0" step="50" name="${k}" value="${s.prices[k] ?? ''}" ${k === 'child' ? 'placeholder="—"' : ''}></label>`).join('')}
        <button class="btn btn-green btn-sm">${a('save')}</button></form>`;
      cell.querySelector('form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const f = e.target.elements;
        try {
          await api(`/admin/shows/${s.id}`, { method: 'PATCH', body: { prices: { adult: f.adult.value, child: f.child.value, student: f.student.value, vip: f.vip.value } } });
          K().S.sched = {}; toast(a('saved')); rerender();
        } catch (err) { toast(aerr(err)); }
      });
    }));
  }

  // ---------- Цены ----------
  async function renderPrices(body, ok) {
    const { api, toast } = K();
    const { prices, labels } = await api('/admin/prices');
    if (!ok()) return;
    body.innerHTML = `<form class="card aform" novalidate>
      <div class="pgrid">${labels.map((k) => `<label class="field"><span>${a('p_' + k)}</span><input type="number" min="0" step="50" name="${k}" value="${prices[k]}"></label>`).join('')}</div>
      <label class="checks"><input type="checkbox" name="apply" checked> ${a('apply_future')}</label>
      <p class="form-err" role="alert"></p>
      <button class="btn btn-green" type="submit">${a('save')}</button>
    </form>`;
    const form = body.querySelector('form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const cfg = Object.fromEntries(labels.map((k) => [k, Number(form.elements[k].value)]));
      try {
        const r = await api('/admin/prices', { method: 'PUT', body: { prices: cfg, apply_future: form.elements.apply.checked } });
        K().S.sched = {};
        toast(a('prices_saved', { n: r.updated }));
      } catch (err) { form.querySelector('.form-err').textContent = aerr(err); }
    });
  }
})();
