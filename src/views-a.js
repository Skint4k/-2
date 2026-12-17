/* ============================================================
   VIEWS A: главная, словарь, грамматика
   ============================================================ */

function accordionHTML(opts) {
  var open = accOpen[opts.key] != null ? accOpen[opts.key] : !!opts.open;
  return '<div class="accordion' + (open ? ' open' : '') + '" data-acc="' + esc(opts.key) + '"' + (opts.attrs || '') + '>' +
    '<button type="button" class="acc-head" data-action="acc-toggle" aria-expanded="' + open + '">' +
      '<span class="ico">' + (opts.icon || '📘') + '</span><span class="acc-title">' + opts.title + '</span>' +
      '<span class="acc-meta">' + (opts.meta || '') + ' <span class="acc-caret">▶</span></span>' +
    '</button>' +
    '<div class="acc-body">' + opts.body + '</div>' +
  '</div>';
}
function toggleAcc(el) {
  var acc = el.closest('.accordion');
  if (!acc) return;
  var key = acc.dataset.acc;
  var nowOpen = !acc.classList.contains('open');
  acc.classList.toggle('open', nowOpen);
  el.setAttribute('aria-expanded', String(nowOpen));
  if (key) accOpen[key] = nowOpen;
}
function progressBar(percent, cls) {
  return '<div class="bar' + (cls ? ' ' + cls : '') + '"><i style="width:' + Math.max(0, Math.min(100, percent)) + '%"></i></div>';
}

/* ============================================================
   ГЛАВНАЯ
   ============================================================ */
function viewHome() {
  var od = overallDone(), pct = totalAll ? Math.round(od / totalAll * 100) : 0;
  var kw = knownWordsTotal();
  var acc = state.stats.total ? Math.round(state.stats.correct / state.stats.total * 100) : 0;

  var modules = [
    { id: 'vocab', icon: '📚', title: 'Словарь по темам', desc: '8 тем кодификатора: слова, фразовые глаголы и коллокации с транскрипцией, переводом и примерами. Карточки и мини-тесты.', route: '#/vocab', done: doneIn('vocab'), total: totals.vocab, unit: 'слов и тем' },
    { id: 'grammar', icon: '⏳', title: 'Грамматика: задания 19–24', desc: 'Шпаргалки по временам, пассиву, условным предложениям и модальным глаголам. Тренажёр словоформ с разбором каждой ошибки.', route: '#/grammar/trainer', done: doneIn('grammar'), total: totals.grammar, unit: 'заданий' },
    { id: 'wf', icon: '🧱', title: 'Словообразование: 25–29', desc: 'Суффиксы, приставки и частые преобразования. Шесть наборов по 5 пропусков и вопросы с объяснениями на русском.', route: '#/wordformation/trainer', done: doneIn('wf'), total: totals.wf, unit: 'заданий' },
    { id: 'lexis', icon: '🎯', title: 'Лексика: задания 30–36', desc: 'Слова-ловушки (say/tell, offer/suggest, do/make) и тренажёр выбора слова по контексту.', route: '#/lexis/trainer', done: doneIn('lexis'), total: totals.lexis, unit: 'заданий' },
    { id: 'writing', icon: '✉️', title: 'Письмо и эссе: 37–38', desc: 'Шаблоны всех абзацев, клише для статистики, разбор типичных ошибок и конструктор со счётчиком слов.', route: '#/writing/letter', done: doneIn('writing'), total: totals.writing, unit: 'заданий' },
    { id: 'speaking', icon: '🎙️', title: 'Устная часть: 1–4', desc: 'Тексты для чтения с подсветкой сложных слов, тренажёр вопросов, карточки интервью и монолог по проекту с таймерами.', route: '#/speaking/1', done: doneIn('speaking'), total: totals.speaking, unit: 'заданий' },
    { id: 'mock', icon: '🧪', title: 'Пробный тренажёр', desc: 'Три мини-варианта: грамматика, словообразование, лексика с автопроверкой, письмо, эссе и устная часть по чек-листам.', route: '#/mock', done: doneIn('mock'), total: totals.mock, unit: 'заданий' }
  ];

  var moduleCards = modules.map(function (m) {
    var p = m.total ? Math.round(m.done / m.total * 100) : 0;
    return '<button type="button" class="module-card" data-action="go" data-href="' + m.route + '">' +
      '<div class="module-top"><span class="module-ico">' + m.icon + '</span><span class="pill-stat">' + m.done + ' / ' + m.total + '</span></div>' +
      '<h3>' + m.title + '</h3><p>' + m.desc + '</p>' +
      progressBar(p) +
      '<div class="module-foot"><span>' + p + '% · ' + m.unit + '</span><span>Открыть →</span></div>' +
    '</button>';
  }).join('');

  var structure = [
    ['Аудирование', 'Задания 1–9', '12'],
    ['Чтение', 'Задания 10–18', '12'],
    ['Грамматика и лексика', 'Задания 19–36', '18'],
    ['Письменная речь', 'Задания 37–38', '20'],
    ['Говорение', 'Задания 1–4', '20']
  ];

  var again = state.lastRoute && state.lastRoute !== '#/home'
    ? '<a class="btn btn-ghost btn-lg" href="' + esc(state.lastRoute) + '">↩ Продолжить: ' + esc(routeLabel(state.lastRoute)) + '</a>' : '';

  return {
    nav: 'home', title: 'Главная',
    html:
      '<section class="hero">' +
        '<span class="eyebrow">🎯 Подготовка к ЕГЭ · английский язык · уровень B2</span>' +
        '<h1>Готовься к ЕГЭ <em>системно</em>, а не за ночь до экзамена</h1>' +
        '<p class="lead">Словарь по 8 темам кодификатора, тренажёры грамматики и лексики с разбором каждой ошибки, шаблоны письма и эссе со счётчиком слов и устная часть с таймерами ФИПИ. Весь прогресс сохраняется в браузере.</p>' +
        '<div class="hero-actions">' +
          '<a class="btn btn-primary btn-lg" href="#/mock">🧪 Начать с пробного тренажёра</a>' +
          '<a class="btn btn-ghost btn-lg" href="#/vocab">📚 Открыть словарь</a>' +
          again +
        '</div>' +
        '<div class="hero-stats">' +
          '<span class="pill-stat">📖 <b>' + wordTotal + '</b> слов и выражений</span>' +
          '<span class="pill-stat">✍️ <b>' + totals.grammar + ' + ' + totals.wf + ' + ' + totals.lexis + '</b> заданий 19–36</span>' +
          '<span class="pill-stat">🎓 <b>82</b> первичных балла на ЕГЭ</span>' +
        '</div>' +
      '</section>' +

      '<section>' +
        '<div class="row row-between mb-12"><h2 style="font-size:22px">Твой прогресс</h2><span class="card-sub">сохраняется автоматически</span></div>' +
        '<div class="stat-grid">' +
          '<div class="stat"><div class="stat-num">' + pct + '<small>%</small></div><div class="stat-label">Общий прогресс</div>' + progressBar(pct) + '</div>' +
          '<div class="stat"><div class="stat-num">' + kw + '<small> / ' + wordTotal + '</small></div><div class="stat-label">Слов выучено</div>' + progressBar(wordTotal ? kw / wordTotal * 100 : 0) + '</div>' +
          '<div class="stat"><div class="stat-num">' + od + '<small> / ' + totalAll + '</small></div><div class="stat-label">Заданий решено</div>' + progressBar(pct) + '</div>' +
          '<div class="stat"><div class="stat-num">' + acc + '<small>%</small></div><div class="stat-label">Точность ответов (' + state.stats.correct + ' из ' + state.stats.total + ')</div>' + progressBar(acc) + '</div>' +
        '</div>' +
      '</section>' +

      '<section>' +
        '<div class="row row-between mb-12"><h2 style="font-size:22px">Разделы подготовки</h2><span class="card-sub">все разделы работают офлайн</span></div>' +
        '<div class="grid grid-3">' + moduleCards + '</div>' +
      '</section>' +

      '<section class="grid grid-2">' +
        '<div class="card card-pad">' +
          '<div class="card-title"><span class="ico">🗺️</span>Структура ЕГЭ и баллы</div>' +
          '<p class="card-sub mb-12">Максимальный первичный балл за всю работу — 82. Письменная часть длится 190 минут, устная — 17 минут.</p>' +
          '<div class="table-wrap"><table class="tbl" style="min-width:0"><thead><tr><th>Раздел</th><th>Задания</th><th>Макс. балл</th></tr></thead><tbody>' +
            structure.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td><b>' + r[2] + '</b></td></tr>'; }).join('') +
          '</tbody></table></div>' +
          '<div class="callout mt-12"><span class="ico">💡</span><span>В этом тренажёре подробно разобраны задания <b>19–36</b> (грамматика и лексика), <b>37–38</b> (письмо и эссе) и вся <b>устная часть</b>.</span></div>' +
        '</div>' +
        '<div class="card card-pad">' +
          '<div class="card-title"><span class="ico">🧭</span>С чего начать</div>' +
          '<ol style="font-size:14.5px;color:var(--ink-2);padding-left:1.2em">' +
            '<li class="mt-8"><b>Пройди пробный тренажёр</b> — он покажет, какие темы провисают.</li>' +
            '<li class="mt-8"><b>Учи слова по темам</b> в режиме карточек: отмечай «Знаю» или «Повторить», а затем закрепляй мини-тестом.</li>' +
            '<li class="mt-8"><b>Разбери грамматику</b> по шпаргалкам и отработай задания 19–29: после проверки под каждым пропуском есть объяснение.</li>' +
            '<li class="mt-8"><b>Пиши письмо и эссе</b> прямо здесь: счётчик слов следит за объёмом, клише вставляются в текст одним нажатием.</li>' +
            '<li class="mt-8"><b>Говори вслух по таймеру</b>: 1,5 минуты на подготовку и ответ — как на реальном экзамене.</li>' +
          '</ol>' +
        '</div>' +
      '</section>'
  };
}

function routeLabel(hash) {
  var h = hash || '';
  if (h.indexOf('#/vocab') === 0) return 'Словарь';
  if (h.indexOf('#/grammar') === 0) return 'Грамматика';
  if (h.indexOf('#/wordformation') === 0) return 'Словообразование';
  if (h.indexOf('#/lexis') === 0) return 'Лексика';
  if (h.indexOf('#/writing/essay') === 0) return 'Эссе';
  if (h.indexOf('#/writing') === 0) return 'Письмо';
  if (h.indexOf('#/speaking') === 0) return 'Устная часть';
  if (h.indexOf('#/mock') === 0) return 'Пробный тренажёр';
  return 'Обучение';
}

/* ============================================================
   СЛОВАРЬ
   ============================================================ */
var WORD_TYPES = { w: 'слово', p: 'фразовый глагол', c: 'коллокация' };
var WORD_TYPE_SHORT = { w: 'слово', p: 'phrasal verb', c: 'collocation' };

function vocabListHTML() {
  return '<div class="topic-grid">' + D.vocab.map(function (t) {
    var known = knownWordsIn(t);
    var p = Math.round(known / t.words.length * 100);
    return '<a class="topic-card" href="#/vocab/' + t.id + '" data-topic="' + t.id + '" style="text-decoration:none;color:inherit">' +
      '<span class="topic-ico">' + t.icon + '</span>' +
      '<h3>' + esc(t.title) + '</h3>' +
      '<p>' + esc(t.subtitle) + '</p>' +
      progressBar(p) +
      '<div class="topic-foot"><span>' + known + ' из ' + t.words.length + ' выучено</span><span>' + p + '%</span></div>' +
    '</a>';
  }).join('') + '</div>';
}

function viewVocabList() {
  var kw = knownWordsTotal(), p = Math.round(kw / wordTotal * 100);
  return {
    nav: 'vocab', title: 'Словарь по темам',
    html:
      '<div class="page-head"><div class="page-head-text">' +
        '<span class="eyebrow">📚 Словарь · кодификатор ФИПИ</span>' +
        '<h1 class="page-title">Слова по <em>всем темам</em> ЕГЭ</h1>' +
        '<p class="lead">8 тем кодификатора, ' + wordTotal + ' слов, фразовых глаголов и устойчивых сочетаний. Для каждой единицы — транскрипция, перевод и пример в контексте экзамена. Внутри темы: список, карточки «Знаю / Повторить» и мини-тест.</p>' +
      '</div></div>' +
      '<div class="card card-pad card-soft" style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between">' +
        '<div><div class="card-sub">Выучено слов во всех темах</div><div style="font-family:var(--serif);font-size:26px;font-weight:700">' + kw + ' <span style="font-size:15px;color:var(--muted)">из ' + wordTotal + '</span></div></div>' +
        '<div style="flex:1;min-width:200px">' + progressBar(p) + '<div class="card-sub mt-8">' + p + '% словаря отмечено как «Знаю»</div></div>' +
      '</div>' +
      '<div class="callout"><span class="ico">🃏</span><span><b>Как учить:</b> открой тему → режим «Карточки» → отвечай «Знаю» или «Повторить». Слова со статусом «Повторить» можно прогонять отдельно, а мини-тест в конце закрепит результат.</span></div>' +
      vocabListHTML()
  };
}

function wordItemHTML(t, w, i) {
  var st = wordStatus(t.id, i);
  return '<div class="word-item' + (st === 'known' ? ' known' : '') + '" data-word="' + esc(t.id + ':' + i) + '">' +
    '<div class="word-main">' +
      '<div class="word-head"><span class="word-en">' + esc(w[0]) + '</span><span class="word-ipa">' + esc(w[1]) + '</span><span class="tag tag-' + w[5] + '">' + WORD_TYPE_SHORT[w[5]] + '</span>' + (st === 'review' ? '<span class="tag tag-c">повторить</span>' : '') + '</div>' +
      '<div class="word-ru">' + esc(w[2]) + '</div>' +
      '<div class="word-ex"><b>' + esc(w[3]) + '</b></div>' +
      '<div class="word-ex-ru">' + esc(w[4]) + '</div>' +
    '</div>' +
    '<div class="word-side">' +
      '<button type="button" class="star-btn" data-action="word-toggle" data-topic="' + esc(t.id) + '" data-idx="' + i + '" title="' + (st === 'known' ? 'Убрать из выученных' : 'Отметить как выученное') + '" aria-label="' + (st === 'known' ? 'Убрать из выученных' : 'Отметить как выученное') + '">' + (st === 'known' ? '★' : '☆') + '</button>' +
    '</div>' +
  '</div>';
}

function vocabFilteredWords(topicId) {
  var t = findTopic(topicId);
  if (!t) return [];
  var q = ui.wordQuery.trim().toLowerCase();
  var f = ui.vocabFilter;
  var out = [];
  t.words.forEach(function (w, i) {
    var st = wordStatus(t.id, i);
    if (f === 'known' && st !== 'known') return;
    if (f === 'review' && st !== 'review') return;
    if (f === 'unknown' && st === 'known') return;
    if (q) {
      var hay = (w[0] + ' ' + w[2] + ' ' + w[3] + ' ' + w[4]).toLowerCase();
      if (hay.indexOf(q) === -1) return;
    }
    out.push(i);
  });
  return out;
}
function renderVocabWords(topicId) {
  var t = findTopic(topicId);
  var list = document.getElementById('vocabList');
  if (!t || !list) return;
  var idxs = vocabFilteredWords(topicId);
  list.innerHTML = idxs.length
    ? idxs.map(function (i) { return wordItemHTML(t, t.words[i], i); }).join('')
    : '<div class="empty card card-pad"><span class="ico">🔍</span>Ничего не найдено. Измени фильтр или поисковый запрос.</div>';
  var info = document.getElementById('vocabShown');
  if (info) info.textContent = 'Показано: ' + idxs.length + ' из ' + t.words.length;
}
function updateVocabChips(topicId) {
  var t = findTopic(topicId);
  if (!t) return;
  var counts = { all: t.words.length, unknown: 0, review: 0, known: 0 };
  t.words.forEach(function (_, i) {
    var st = wordStatus(t.id, i);
    if (st === 'known') counts.known++; else { counts.unknown++; if (st === 'review') counts.review++; }
  });
  $$('[data-vfilter]').forEach(function (c) {
    c.classList.toggle('active', c.dataset.vfilter === ui.vocabFilter);
    var cnt = $('.cnt', c);
    if (cnt) cnt.textContent = counts[c.dataset.vfilter];
  });
}

var lastVocabTopic = null;
function viewVocabTopic(topicId, mode) {
  var t = findTopic(topicId);
  if (!t) return null;
  mode = mode || 'list';
  if (lastVocabTopic !== topicId) { lastVocabTopic = topicId; ui.vocabFilter = 'all'; ui.wordQuery = ''; }
  var known = knownWordsIn(t);
  var p = Math.round(known / t.words.length * 100);

  var body = '';
  if (mode === 'list') {
    body =
      '<div class="row" style="gap:10px">' +
        '<div class="searchbox" style="min-width:200px"><input class="input" id="vocabSearch" type="search" placeholder="Поиск по слову или переводу…" value="' + esc(ui.wordQuery) + '" aria-label="Поиск по словарю темы"></div>' +
        '<div class="row" style="gap:6px">' +
          '<button type="button" class="chip" data-vfilter="all">Все <span class="cnt"></span></button>' +
          '<button type="button" class="chip" data-vfilter="unknown">Не выучено <span class="cnt"></span></button>' +
          '<button type="button" class="chip" data-vfilter="review">Повторить <span class="cnt"></span></button>' +
          '<button type="button" class="chip" data-vfilter="known">Знаю <span class="cnt"></span></button>' +
        '</div>' +
      '</div>' +
      '<div class="row row-between"><span class="card-sub" id="vocabShown"></span><button type="button" class="btn btn-ghost btn-sm" data-action="vocab-reset">Сбросить статусы темы</button></div>' +
      '<div class="stack" id="vocabList" style="gap:10px"></div>';
  } else if (mode === 'cards') {
    body = '<div id="flashRoot"></div>';
  } else {
    body = '<div id="vtestRoot"></div>';
  }

  return {
    nav: 'vocab', title: t.title,
    after: function () {
      if (mode === 'list') {
        updateVocabChips(topicId);
        renderVocabWords(topicId);
        var inp = document.getElementById('vocabSearch');
        if (inp) inp.addEventListener('input', function () { ui.wordQuery = inp.value; renderVocabWords(topicId); });
      } else if (mode === 'cards') {
        if (flash && flash.topicId === topicId) renderFlash(); else flashStart(topicId, 'unknown');
      } else {
        if (vocabTest && vocabTest.topicId === topicId) renderVocabTest(); else vocabTestStart(topicId);
      }
    },
    html:
      '<div class="row"><a class="btn btn-ghost btn-sm" href="#/vocab">← Все темы</a></div>' +
      '<div class="page-head"><div class="page-head-text">' +
        '<span class="eyebrow">' + t.icon + ' Тема кодификатора</span>' +
        '<h1 class="page-title">' + esc(t.title) + '</h1>' +
        '<p class="lead">' + esc(t.subtitle) + ' · ' + t.words.length + ' единиц с транскрипцией, переводом и примером.</p>' +
      '</div>' +
      '<div style="min-width:190px;flex:0 1 240px"><div class="row row-between" style="font-size:13px;color:var(--muted);margin-bottom:5px"><span>Выучено</span><b style="color:var(--ink)" id="topicKnownLabel">' + known + ' / ' + t.words.length + '</b></div><div class="bar"><i id="topicKnownBar" style="width:' + p + '%"></i></div></div>' +
      '</div>' +
      '<div class="segmented" role="tablist" aria-label="Режим работы с темой">' +
        '<button type="button" class="seg-btn' + (mode === 'list' ? ' active' : '') + '" data-action="go" data-href="#/vocab/' + t.id + '">📋 Список</button>' +
        '<button type="button" class="seg-btn' + (mode === 'cards' ? ' active' : '') + '" data-action="go" data-href="#/vocab/' + t.id + '/cards">🃏 Карточки</button>' +
        '<button type="button" class="seg-btn' + (mode === 'test' ? ' active' : '') + '" data-action="go" data-href="#/vocab/' + t.id + '/test">✏️ Мини-тест</button>' +
      '</div>' +
      body
  };
}

/* ---------- карточки ---------- */
function flashStart(topicId, mode) {
  var t = findTopic(topicId);
  if (!t) return;
  mode = mode || 'unknown';
  var queue = [];
  t.words.forEach(function (_, i) {
    if (mode === 'review') { if (wordStatus(t.id, i) === 'review') queue.push(i); }
    else if (mode === 'all') queue.push(i);
    else { if (wordStatus(t.id, i) !== 'known') queue.push(i); }
  });
  if (!queue.length && mode === 'review') queue = t.words.map(function (_, i) { return i; });
  if (!queue.length) queue = t.words.map(function (_, i) { return i; });
  flash = { topicId: topicId, mode: mode, queue: shuffle(queue.slice()), pos: 0, flipped: false, done: false, known: 0, review: 0, stale: false };
  renderFlash();
}
function renderFlash() {
  var root = document.getElementById('flashRoot');
  if (!root || !flash) return;
  var t = findTopic(flash.topicId);
  var total = flash.queue.length;
  if (flash.done || flash.pos >= total) {
    var again = flash.review > 0
      ? '<button type="button" class="btn btn-primary" data-action="flash-review">Повторить слова «Повторить» (' + flash.review + ')</button>' : '';
    root.innerHTML = '<div class="card card-pad flash-done">' +
      '<div style="font-size:34px">🎉</div>' +
      '<div class="big">Колода пройдена!</div>' +
      '<p class="card-sub" style="margin:8px auto 0;max-width:44ch">Знаю — <b>' + flash.known + '</b>, повторить — <b>' + flash.review + '</b>. Слова, отмеченные «Знаю», уже засчитаны в прогресс темы.</p>' +
      '<div class="flash-controls mt-20">' + again +
        '<button type="button" class="btn btn-ghost" data-action="flash-all">Пройти всю колоду</button>' +
        '<button type="button" class="btn btn-ghost" data-action="go" data-href="#/vocab/' + t.id + '/test">✏️ Закрепить мини-тестом</button>' +
      '</div></div>';
    return;
  }
  var i = flash.queue[flash.pos], w = t.words[i];
  var st = wordStatus(t.id, i);
  root.innerHTML =
    '<div class="flash-wrap">' +
      '<div class="flash-progress">Карточка ' + (flash.pos + 1) + ' из ' + total + ' · знаю: ' + flash.known + ' · повторить: ' + flash.review + (st === 'known' ? ' · уже выучено ✓' : '') + '</div>' +
      '<div class="flash-stage"><div class="flash-card' + (flash.flipped ? ' flipped' : '') + '" id="flashCard" role="button" tabindex="0" aria-label="Нажми, чтобы перевернуть карточку">' +
        '<div class="flash-face front">' +
          '<span class="tag tag-' + w[5] + '">' + WORD_TYPE_SHORT[w[5]] + '</span>' +
          '<div class="flash-word">' + esc(w[0]) + '</div>' +
          '<div class="flash-ipa">' + esc(w[1]) + '</div>' +
          '<div class="flash-hint">Нажми или пробел, чтобы увидеть перевод</div>' +
        '</div>' +
        '<div class="flash-face back">' +
          '<div class="flash-ru">' + esc(w[2]) + '</div>' +
          '<div class="flash-ex">' + esc(w[3]) + '</div>' +
          '<div class="flash-ex-ru">' + esc(w[4]) + '</div>' +
        '</div>' +
      '</div></div>' +
      '<div class="flash-controls">' +
        (flash.flipped
          ? '<button type="button" class="btn btn-danger-soft btn-lg" data-action="flash-answer" data-val="review">↺ Повторить</button>' +
            '<button type="button" class="btn btn-green btn-lg" data-action="flash-answer" data-val="known">✓ Знаю</button>'
          : '<button type="button" class="btn btn-ghost btn-lg" data-action="flash-flip">Показать перевод</button>') +
      '</div>' +
      '<div class="row" style="gap:6px">' +
        '<button type="button" class="chip' + (flash.mode === 'unknown' ? ' active' : '') + '" data-action="flash-mode" data-mode="unknown">Не выученные</button>' +
        '<button type="button" class="chip' + (flash.mode === 'review' ? ' active' : '') + '" data-action="flash-mode" data-mode="review">Только «Повторить»</button>' +
        '<button type="button" class="chip' + (flash.mode === 'all' ? ' active' : '') + '" data-action="flash-mode" data-mode="all">Вся тема</button>' +
      '</div>' +
      '<div class="card-sub" style="text-align:center;max-width:52ch">Клавиши: <b>Пробел</b> — перевернуть, <b>←</b> — повторить, <b>→</b> — знаю.</div>' +
    '</div>';
}
function flashFlip() {
  if (!flash || flash.done) return;
  flash.flipped = !flash.flipped;
  renderFlash();
}
function flashAnswer(val) {
  if (!flash || flash.done) return;
  var i = flash.queue[flash.pos];
  if (val === 'known') { flash.known++; setWordStatus(flash.topicId, i, 'known'); }
  else { flash.review++; setWordStatus(flash.topicId, i, 'review'); }
  flash.pos++;
  flash.flipped = false;
  if (flash.pos >= flash.queue.length) flash.done = true;
  renderFlash();
  updateChrome();
}
function flashSetMode(mode) {
  if (!flash) return;
  flashStart(flash.topicId, mode);
}

/* ---------- мини-тест ---------- */
function vocabTestStart(topicId) {
  var t = findTopic(topicId);
  if (!t) return;
  var pool = shuffle(t.words.map(function (_, i) { return i; }));
  var chosen = pool.slice(0, Math.min(10, pool.length));
  var allRu = t.words.map(function (w) { return w[2]; });
  var allEn = t.words.map(function (w) { return w[0]; });
  var questions = chosen.map(function (i, qi) {
    var w = t.words[i];
    var type = qi % 2 === 0 ? 'en-ru' : 'ru-en';
    var correct = type === 'en-ru' ? w[2] : w[0];
    var poolAll = type === 'en-ru' ? allRu : allEn;
    var distractors = [];
    var guard = 0;
    while (distractors.length < 3 && guard++ < 200) {
      var cand = poolAll[Math.floor(Math.random() * poolAll.length)];
      if (cand === correct || distractors.indexOf(cand) !== -1) continue;
      distractors.push(cand);
    }
    var options = shuffle([correct].concat(distractors));
    return {
      wordIdx: i, type: type, word: w, prompt: type === 'en-ru' ? w[0] : w[2],
      sub: type === 'en-ru' ? w[1] : 'выбери английское слово',
      options: options, answer: options.indexOf(correct),
      explain: '<b>' + esc(w[0]) + '</b> ' + esc(w[1]) + ' — ' + esc(w[2]) + '. Пример: <i>' + esc(w[3]) + '</i>'
    };
  });
  vocabTest = { topicId: topicId, questions: questions, idx: 0, chosen: null, score: 0, done: false, stale: false };
  renderVocabTest();
}
function renderVocabTest() {
  var root = document.getElementById('vtestRoot');
  if (!root || !vocabTest) return;
  var t = findTopic(vocabTest.topicId);
  if (vocabTest.done) {
    var total = vocabTest.questions.length, sc = vocabTest.score, pct = Math.round(sc / total * 100);
    var msg = pct >= 80 ? 'Отличный результат — тему можно считать закреплённой.' : pct >= 50 ? 'Неплохо, но часть слов стоит повторить в карточках.' : 'Пройди карточки ещё раз и вернись к тесту — получится лучше.';
    root.innerHTML = '<div class="card card-pad flash-done">' +
      '<div style="font-size:34px">' + (pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '📖') + '</div>' +
      '<div class="big">' + sc + ' из ' + total + '</div>' +
      '<p class="card-sub" style="margin:8px auto 0;max-width:46ch">' + msg + '</p>' +
      '<div class="flash-controls mt-20">' +
        '<button type="button" class="btn btn-primary" data-action="vtest-restart">↻ Пройти ещё раз</button>' +
        '<button type="button" class="btn btn-ghost" data-action="go" data-href="#/vocab/' + t.id + '/cards">🃏 К карточкам</button>' +
        '<button type="button" class="btn btn-ghost" data-action="go" data-href="#/vocab/' + t.id + '">📋 К списку слов</button>' +
      '</div></div>';
    return;
  }
  var q = vocabTest.questions[vocabTest.idx];
  var answered = vocabTest.chosen != null;
  var opts = q.options.map(function (o, i) {
    var cls = 'opt';
    if (answered) {
      if (i === q.answer) cls += ' correct';
      else if (i === vocabTest.chosen) cls += ' wrong';
      else cls += ' dim';
    }
    return '<button type="button" class="' + cls + '" data-action="vtest-choose" data-opt="' + i + '"' + (answered ? ' disabled' : '') + '><span class="bullet">' + 'ABCD'[i] + '</span><span>' + esc(o) + '</span></button>';
  }).join('');
  var correct = answered && vocabTest.chosen === q.answer;
  root.innerHTML = '<div class="q-card">' +
    '<div class="q-head"><span class="q-num">Вопрос ' + (vocabTest.idx + 1) + ' из ' + vocabTest.questions.length + '</span><span class="pill-stat" style="margin-left:auto">Верно: <b>' + vocabTest.score + '</b></span></div>' +
    '<div class="q-text" style="font-size:22px;font-family:var(--serif)">' + esc(q.prompt) + '</div>' +
    '<div class="card-sub" style="margin-top:2px">' + esc(q.sub) + ' · ' + (q.type === 'en-ru' ? 'выбери перевод' : 'выбери слово') + '</div>' +
    '<div class="options">' + opts + '</div>' +
    (answered ? '<div class="explain ' + (correct ? 'ok' : 'bad') + '"><b>' + (correct ? 'Верно! ' : 'Правильный ответ — ' + esc(q.options[q.answer]) + '. ') + '</b>' + q.explain + '</div>' +
      '<div class="row mt-12"><button type="button" class="btn btn-primary" data-action="vtest-next">' + (vocabTest.idx + 1 >= vocabTest.questions.length ? 'Показать результат' : 'Следующий вопрос →') + '</button>' +
      (correct ? '' : '<button type="button" class="btn btn-ghost" data-action="vtest-mark-review">↺ Добавить слово в «Повторить»</button>') + '</div>' : '') +
  '</div>' +
  '<div class="card-sub mt-12">Слова, отмеченные в карточках как «Знаю», уже учтены в прогрессе. Тест тренирует узнавание: половина вопросов — перевод с английского, половина — с русского.</div>';
}
function vocabTestChoose(opt) {
  if (!vocabTest || vocabTest.chosen != null || vocabTest.done) return;
  vocabTest.chosen = opt;
  var q = vocabTest.questions[vocabTest.idx];
  if (opt === q.answer) vocabTest.score++;
  recordAnswer(opt === q.answer ? 1 : 0, 1);
  renderVocabTest();
}
function vocabTestNext() {
  if (!vocabTest) return;
  if (vocabTest.idx + 1 >= vocabTest.questions.length) {
    vocabTest.done = true;
    markDone('test:' + vocabTest.topicId);
    persistSoon();
  } else {
    vocabTest.idx++;
    vocabTest.chosen = null;
  }
  renderVocabTest();
}

/* ============================================================
   ГРАММАТИКА
   ============================================================ */
function tableHTML(tb) {
  var rows = tb.rows.map(function (r) {
    return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>';
  }).join('');
  return '<div class="table-wrap" data-table="' + tb.id + '"><table class="tbl"><thead><tr>' +
    tb.cols.map(function (c) { return '<th>' + c + '</th>'; }).join('') +
    '</tr></thead><tbody>' + rows + '</tbody></table></div>' +
    '<div class="callout mt-12"><span class="ico">💡</span><span><b>Совет:</b> ' + tb.tip + '</span></div>';
}
function viewGrammarTables() {
  var accs = D.grammar.tables.map(function (tb, i) {
    return accordionHTML({
      key: 'gt:' + tb.id, icon: tb.icon, title: tb.title, open: i === 0,
      meta: '<span class="card-sub">' + tb.rows.length + ' строк</span>',
      body: '<p style="font-size:14px;color:var(--ink-2);margin:14px 0 12px">' + tb.intro + '</p>' + tableHTML(tb)
    });
  }).join('');
  return {
    nav: 'grammar', navSub: 'tables', title: 'Грамматика · шпаргалки',
    html:
      '<div class="page-head"><div class="page-head-text">' +
        '<span class="eyebrow">⏳ Грамматика · задания 19–24</span>' +
        '<h1 class="page-title">Шпаргалки по <em>грамматике</em></h1>' +
        '<p class="lead">Десять таблиц-конспектов: все времена, пассивный залог, условные предложения, герундий и инфинитив, модальные глаголы, косвенная речь, степени сравнения и артикли, словообразование, слова-ловушки и предлоги. Каждая таблица — с маркерами и примером.</p>' +
      '</div></div>' +
      '<div class="segmented" role="tablist">' +
        '<button type="button" class="seg-btn active" data-action="go" data-href="#/grammar/tables">📘 Шпаргалки</button>' +
        '<button type="button" class="seg-btn" data-action="go" data-href="#/grammar/trainer">✍️ Тренажёр 19–24</button>' +
        '<button type="button" class="seg-btn" data-action="go" data-href="#/grammar/quiz">❓ Вопросы с разбором</button>' +
      '</div>' +
      '<div>' + accs + '</div>' +
      '<div class="callout good"><span class="ico">🎯</span><span>Разобрался с правилом? Переходи в <a href="#/grammar/trainer">тренажёр заданий 19–24</a> — там 36 пропусков с проверкой и объяснением на русском.</span></div>'
  };
}
function viewGrammarTrainer() {
  var totalGaps = sum(D.grammar.transformationSets, function (s) { return s.gaps.length; });
  var solved = sum(D.grammar.transformationSets, function (s) { return sum(s.gaps, function (g) { return state.done['g:' + s.id + ':' + g.num] ? 1 : 0; }); });
  var accs = D.grammar.transformationSets.map(function (set, i) {
    return accordionHTML({
      key: 'gset:' + set.id, icon: '✍️', title: set.title, open: i === 0,
      meta: '<span class="card-sub">' + set.gaps.length + ' пропусков</span>',
      body: '<div class="mt-12" data-exwrap="g:' + set.id + '">' + exerciseHTML({
        exKey: 'g:' + set.id, item: set, doneKey: function (g) { return 'g:' + set.id + ':' + g.num; }
      }) + '</div>'
    });
  }).join('');
  return {
    nav: 'grammar', navSub: 'trainer', title: 'Грамматика · тренажёр 19–24',
    html:
      '<div class="page-head"><div class="page-head-text">' +
        '<span class="eyebrow">✍️ Тренажёр · задания 19–24</span>' +
        '<h1 class="page-title">Словоформы в <em>контексте</em></h1>' +
        '<p class="lead">Шесть наборов по 6 пропусков — как в реальных заданиях 19–24. Введи нужную форму слова в пропуск и нажми «Проверить»: правильные ответы подсветятся зелёным, а под каждым пропуском появится объяснение, почему нужна именно эта форма.</p>' +
      '</div>' +
      '<span class="pill-stat" data-gaps-pill="grammar">Решено пропусков: <b>' + solved + ' / ' + totalGaps + '</b></span></div>' +
      '<div class="segmented" role="tablist">' +
        '<button type="button" class="seg-btn" data-action="go" data-href="#/grammar/tables">📘 Шпаргалки</button>' +
        '<button type="button" class="seg-btn active" data-action="go" data-href="#/grammar/trainer">✍️ Тренажёр 19–24</button>' +
        '<button type="button" class="seg-btn" data-action="go" data-href="#/grammar/quiz">❓ Вопросы с разбором</button>' +
      '</div>' +
      '<div class="callout"><span class="ico">⌨️</span><span><b>Совет:</b> вводи ответ строчными буквами без точки в конце. Формы «did not know» и «didn’t know» засчитываются обе. После проверки нажми «Попробовать ещё раз» — неверные ответы очистятся, а верные останутся.</span></div>' +
      '<div>' + accs + '</div>'
  };
}
function viewGrammarQuiz() {
  var items = D.grammar.rulesQuiz;
  var solved = sum(items, function (q) { return state.done['gq:' + q.id] ? 1 : 0; });
  return {
    nav: 'grammar', navSub: 'quiz', title: 'Грамматика · вопросы с разбором',
    html:
      '<div class="page-head"><div class="page-head-text">' +
        '<span class="eyebrow">❓ Грамматика · 24 вопроса</span>' +
        '<h1 class="page-title">Выбери форму и <em>пойми почему</em></h1>' +
        '<p class="lead">Короткие вопросы на все ключевые темы: времена, пассив, условные предложения, герундий и инфинитив, косвенная речь, модальные глаголы. После выбора варианта сразу видно, верно ли, и объяснение на русском.</p>' +
      '</div><span class="pill-stat" data-solved-pill="gquiz">Верно решено: <b>' + solved + ' / ' + items.length + '</b></span></div>' +
      '<div class="segmented" role="tablist">' +
        '<button type="button" class="seg-btn" data-action="go" data-href="#/grammar/tables">📘 Шпаргалки</button>' +
        '<button type="button" class="seg-btn" data-action="go" data-href="#/grammar/trainer">✍️ Тренажёр 19–24</button>' +
        '<button type="button" class="seg-btn active" data-action="go" data-href="#/grammar/quiz">❓ Вопросы с разбором</button>' +
      '</div>' +
      '<div id="gquizList">' + quizListHTML(items, 'g', function (q) { return 'gq:' + q.id; }) + '</div>'
  };
}
