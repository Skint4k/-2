/* ============================================================
   VIEWS B: словообразование, лексика, письменная часть
   ============================================================ */

/* ============================================================
   СЛОВООБРАЗОВАНИЕ
   ============================================================ */
function viewWordFormation(mode) {
  mode = mode || 'theory';
  var totalGaps = sum(D.wordFormation.sets, function (s) { return s.gaps.length; });
  var solved = sum(D.wordFormation.sets, function (s) { return sum(s.gaps, function (g) { return state.done['wf:' + s.id + ':' + g.num] ? 1 : 0; }); });
  var body = '';
  if (mode === 'theory') {
    body = D.wordFormation.reference.map(function (r, i) {
      return accordionHTML({
        key: 'wfr:' + i, icon: r.icon, title: r.title, open: i === 0,
        meta: '<span class="card-sub">' + r.items.length + ' пунктов</span>',
        body: '<ul style="margin-top:14px;font-size:14.5px;color:var(--ink-2)">' + r.items.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('') + '</ul>',
        attrs: ' data-ref="' + i + '"'
      });
    }).join('');
  } else if (mode === 'trainer') {
    body = D.wordFormation.sets.map(function (set, i) {
      return accordionHTML({
        key: 'wfset:' + set.id, icon: '🧱', title: set.title, open: i === 0,
        meta: '<span class="card-sub">' + set.gaps.length + ' пропусков</span>',
        body: '<div class="mt-12">' + exerciseHTML({
          exKey: 'wf:' + set.id, item: set, doneKey: function (g) { return 'wf:' + set.id + ':' + g.num; }
        }) + '</div>'
      });
    }).join('');
  } else {
    var items = D.wordFormation.quiz;
    var qsolved = sum(items, function (q) { return state.done['wfq:' + q.id] ? 1 : 0; });
    body = '<div class="row row-between mb-12"><p class="card-sub">Выбери подходящее по смыслу и части речи слово. После ответа появится объяснение.</p><span class="pill-stat" data-solved-pill="wfquiz">Верно решено: <b>' + qsolved + ' / ' + items.length + '</b></span></div>' +
      quizListHTML(items, 'wfq', function (q) { return 'wfq:' + q.id; });
  }
  return {
    nav: 'wordformation', title: 'Словообразование · 25–29',
    html:
      '<div class="page-head"><div class="page-head-text">' +
        '<span class="eyebrow">🧱 Словообразование · задания 25–29</span>' +
        '<h1 class="page-title">Суффиксы, приставки и <em>родственные слова</em></h1>' +
        '<p class="lead">В заданиях 25–29 нужно образовать от опорного слова родственное так, чтобы оно подходило по смыслу и грамматически. Здесь — справочник суффиксов и приставок, семь наборов по 5 пропусков и 20 вопросов с разбором.</p>' +
      '</div><span class="pill-stat" data-gaps-pill="wf">Решено пропусков: <b>' + solved + ' / ' + totalGaps + '</b></span></div>' +
      '<div class="segmented" role="tablist">' +
        '<button type="button" class="seg-btn' + (mode === 'theory' ? ' active' : '') + '" data-action="go" data-href="#/wordformation/theory">📘 Справочник</button>' +
        '<button type="button" class="seg-btn' + (mode === 'trainer' ? ' active' : '') + '" data-action="go" data-href="#/wordformation/trainer">✍️ Тренажёр 25–29</button>' +
        '<button type="button" class="seg-btn' + (mode === 'quiz' ? ' active' : '') + '" data-action="go" data-href="#/wordformation/quiz">❓ Вопросы с разбором</button>' +
      '</div>' +
      body
  };
}

/* ============================================================
   ЛЕКСИКА
   ============================================================ */
function lexisTable(id) {
  var tb = null;
  D.grammar.tables.forEach(function (t) { if (t.id === id) tb = t; });
  return tb ? tableHTML(tb) : '';
}
function viewLexis(mode) {
  mode = mode || 'trainer';
  var totalGaps = sum(D.lexis.sets, function (s) { return s.gaps.length; });
  var solved = sum(D.lexis.sets, function (s) { return sum(s.gaps, function (g) { return state.done['lx:' + s.id + ':' + g.num] ? 1 : 0; }); });
  var body = '';
  if (mode === 'trainer') {
    body = '<div class="callout mb-12"><span class="ico">🎯</span><span><b>Как решать 30–36:</b> прочитай всё предложение, определи нужное значение, затем проверь сочетаемость. Выбери вариант из списка и нажми «Проверить» — под каждым пропуском будет объяснение, почему подходит именно это слово.</span></div>' +
      D.lexis.sets.map(function (set, i) {
        return accordionHTML({
          key: 'lxset:' + set.id, icon: '🎯', title: set.title, open: i === 0,
          meta: '<span class="card-sub">' + set.gaps.length + ' пропусков</span>',
          body: '<div class="mt-12">' + exerciseHTML({
            exKey: 'lx:' + set.id, item: set, doneKey: function (g) { return 'lx:' + set.id + ':' + g.num; }
          }) + '</div>'
        });
      }).join('');
  } else if (mode === 'partners') {
    body = '<div class="callout mb-12"><span class="ico">🔗</span><span>Слова нужно учить вместе с предлогом и типичным окружением: <b>make a decision</b>, <b>do harm</b>, <b>depend on</b>. Две таблицы ниже — самые частые ловушки заданий 30–36.</span></div>' +
      accordionHTML({ key: 'lxgr:syn', icon: '🎯', title: 'Слова-ловушки: say/tell, offer/suggest, do/make и другие', open: true, body: '<div class="mt-12">' + lexisTable('synonyms') + '</div>' }) +
      accordionHTML({ key: 'lxgr:prep', icon: '🔗', title: 'Предлоги и устойчивые сочетания', open: false, body: '<div class="mt-12">' + lexisTable('prepositions') + '</div>' });
  } else {
    var items = D.lexis.quiz;
    var qsolved = sum(items, function (q) { return state.done['lxq:' + q.id] ? 1 : 0; });
    body = '<div class="row row-between mb-12"><p class="card-sub">Выбери слово, которое подходит по смыслу и сочетаемости. В каждом вопросе — разбор на русском.</p><span class="pill-stat" data-solved-pill="lxquiz">Верно решено: <b>' + qsolved + ' / ' + items.length + '</b></span></div>' +
      quizListHTML(items, 'lxq', function (q) { return 'lxq:' + q.id; });
  }
  return {
    nav: 'lexis', title: 'Лексика · 30–36',
    html:
      '<div class="page-head"><div class="page-head-text">' +
        '<span class="eyebrow">🎯 Лексика · задания 30–36</span>' +
        '<h1 class="page-title">Слова в <em>контексте</em></h1>' +
        '<p class="lead">Задания 30–36 проверяют не перевод, а сочетаемость: какое слово естественно стоит рядом с другими. Шесть наборов по 7 пропусков с вариантами A–D, разбором каждой ловушки и отдельный блок вопросов.</p>' +
      '</div><span class="pill-stat" data-gaps-pill="wf">Решено пропусков: <b>' + solved + ' / ' + totalGaps + '</b></span></div>' +
      '<div class="segmented" role="tablist">' +
        '<button type="button" class="seg-btn' + (mode === 'trainer' ? ' active' : '') + '" data-action="go" data-href="#/lexis/trainer">✍️ Тренажёр 30–36</button>' +
        '<button type="button" class="seg-btn' + (mode === 'partners' ? ' active' : '') + '" data-action="go" data-href="#/lexis/partners">🔗 Слова-ловушки и предлоги</button>' +
        '<button type="button" class="seg-btn' + (mode === 'quiz' ? ' active' : '') + '" data-action="go" data-href="#/lexis/quiz">❓ Вопросы с разбором</button>' +
      '</div>' +
      body
  };
}

/* ============================================================
   ПИСЬМЕННАЯ ЧАСТЬ: ОБЩЕЕ
   ============================================================ */
function criteriaCards(list) {
  return '<div class="grid grid-3">' + list.map(function (c) {
    return '<div class="card card-pad"><div class="row row-between mb-8"><span class="tag tag-w">' + c.code + ' · ' + c.max + ' ' + plural(c.max, 'балл', 'балла', 'баллов') + '</span></div>' +
      '<div style="font-weight:700;font-size:15px">' + esc(c.name) + '</div><p class="card-sub mt-8">' + esc(c.desc) + '</p></div>';
  }).join('') + '</div>';
}
function insertIntoDraft(key, text, mode) {
  var ta = document.querySelector('.textarea[data-draft="' + key + '"]');
  if (!ta) {
    var cur0 = state.drafts[key] || '';
    state.drafts[key] = cur0 + (!cur0 ? '' : (/\n\s*$/.test(cur0) ? '' : '\n\n')) + text;
    persist();
    return false;
  }
  if (mode === 'end') {
    var cur = ta.value;
    var sep = !cur ? '' : (/\n\s*$/.test(cur) ? '' : '\n\n');
    ta.value = cur + sep + text;
    state.drafts[key] = ta.value;
    persistSoon();
    updateCounterFor(ta);
    ta.focus();
    ta.scrollTop = ta.scrollHeight;
    return true;
  }
  var val = ta.value;
  var start = typeof ta.selectionStart === 'number' ? ta.selectionStart : val.length;
  var end = typeof ta.selectionEnd === 'number' ? ta.selectionEnd : val.length;
  var before = val.slice(0, start), after = val.slice(end);
  var ins = text;
  if (before && !/\s$/.test(before) && !/^[,.;:!?]/.test(ins)) ins = ' ' + ins;
  if (after && !/^\s/.test(after) && !/\s$/.test(ins)) ins = ins + ' ';
  ta.value = before + ins + after;
  var pos = (before + ins).length;
  state.drafts[key] = ta.value;
  persistSoon();
  updateCounterFor(ta);
  ta.focus();
  try { ta.setSelectionRange(pos, pos); } catch (e) { /* ignore */ }
  return true;
}
function clicheChipsHTML(groups, kind) {
  return groups.map(function (g, gi) {
    return '<div class="mt-12" data-phrase-group="' + gi + '"' + (kind ? ' data-kind="' + kind + '"' : '') + '>' +
      '<div class="card-sub mb-8" style="font-weight:700;color:var(--ink-2)">' + esc(g.group || g.name) + '</div>' +
      '<div class="cliche-list">' + g.items.map(function (it) {
        return '<button type="button" class="cliche" data-action="insert-cliche" data-text="' + esc(it) + '">' + esc(it) + '</button>';
      }).join('') + '</div></div>';
  }).join('');
}

/* ---------- задание 37: проверка письма ---------- */
function letterChecks(text, task) {
  var w = countWords(text);
  var paras = text.split(/\n\s*\n/).filter(function (p) { return p.trim().length > 0; });
  var qmarks = (text.match(/\?/g) || []).length;
  return [
    { ok: /^\s*(dear|hi|hello)\b/i.test(text), label: 'Обращение в начале письма', hint: 'Начни с Dear Emma, (с запятой) или Hi Emma,' },
    { ok: /(thanks|thank you|glad to (get|receive|hear)|nice to hear|great to hear|happy to (get|hear|receive)|was good to hear)/i.test(text), label: 'Благодарность / положительные эмоции', hint: 'Поблагодари за письмо: Thanks for your email. It was great to hear from you.' },
    { ok: qmarks >= 3, label: 'Три вопроса другу (минимум 3 вопросительных знака)', hint: 'В задании 37 нужно задать ровно 3 вопроса по указанной теме.' },
    { ok: /(ask you|questions about|a few questions|some questions|have questions|ask a question)/i.test(text), label: 'Фраза-мостик к вопросам', hint: 'Используй I’d like to ask you some questions about… / I have a few questions about…' },
    { ok: /(write back|write soon|take care|best wishes|yours|looking forward to (your|hearing)|hope to hear)/i.test(text), label: 'Завершающая фраза и подпись', hint: 'Write back soon! / Take care, / Best wishes, — с новой строки, затем имя.' },
    { ok: w >= 90 && w <= 154, label: 'Объём в допустимых границах (90–154 слова)', hint: 'Норма — 100–140 слов. Меньше 90 слов — 0 баллов, больше 154 — эксперт читает только первые 140.' },
    { ok: paras.length >= 3, label: 'Деление на абзацы', hint: 'Раздели текст на абзацы пустой строкой: обращение, ответы, вопросы, подпись.' }
  ];
}
function renderLetterCheck() {
  var out = document.getElementById('letterCheckOut');
  if (!out) return;
  var task = D.writing.letter.tasks.filter(function (t) { return t.id === ui.letterTaskId; })[0];
  var key = 'letter:' + ui.letterTaskId;
  var text = state.drafts[key] || '';
  if (!text.trim()) { out.innerHTML = '<div class="callout warn"><span class="ico">✍️</span><span>Сначала напиши письмо в поле выше — проверка появится здесь.</span></div>'; return; }
  var checks = letterChecks(text, task);
  var okCount = checks.filter(function (c) { return c.ok; }).length;
  var all = okCount === checks.length;
  if (all) markDone('letter:' + ui.letterTaskId);
  out.innerHTML = '<div class="card card-pad">' +
    '<div class="row row-between mb-12"><div class="card-title" style="margin:0"><span class="ico">📋</span>Автопроверка письма</div>' +
    '<span class="tag ' + (all ? 'tag-ok' : 'tag-c') + '">' + okCount + ' из ' + checks.length + '</span></div>' +
    checks.map(function (c) {
      return '<div class="ex-fb-item ' + (c.ok ? 'ok' : '') + '" style="margin-top:8px"><span class="ex-fb-ico">' + (c.ok ? '✓' : '○') + '</span><div class="ex-fb-body"><b>' + c.label + '</b>' + (c.ok ? '' : '<div class="why">' + c.hint + '</div>') + '</div></div>';
    }).join('') +
    '<div class="counter-msg mt-12">Автопроверка не заменяет эксперта: она смотрит структуру, объём и ключевые элементы. Лексику и грамматику проверь по чек-листу ниже.</div>' +
    '<div class="row mt-12"><button type="button" class="btn btn-ghost btn-sm" data-action="toggle-done" data-key="letter:' + esc(ui.letterTaskId) + '">' + (state.done['letter:' + ui.letterTaskId] ? '✓ Задание отмечено' : 'Отметить задание выполненным') + '</button></div>' +
  '</div>';
}

/* ============================================================
   ЗАДАНИЕ 37 — ЭКРАН
   ============================================================ */
function viewWritingLetter(mode) {
  mode = mode || 'constructor';
  var L = D.writing.letter;
  var task = L.tasks.filter(function (t) { return t.id === ui.letterTaskId; })[0] || L.tasks[0];
  var tabs = '<div class="segmented" role="tablist">' +
    '<button type="button" class="seg-btn' + (mode === 'constructor' ? ' active' : '') + '" data-action="go" data-href="#/writing/letter">✍️ Конструктор</button>' +
    '<button type="button" class="seg-btn' + (mode === 'template' ? ' active' : '') + '" data-action="go" data-href="#/writing/letter/template">📘 Шаблон и правила</button>' +
    '<button type="button" class="seg-btn' + (mode === 'samples' ? ' active' : '') + '" data-action="go" data-href="#/writing/letter/samples">📄 Примеры с разбором</button>' +
  '</div>';
  var head = '<div class="page-head"><div class="page-head-text">' +
      '<span class="eyebrow">✉️ Письменная часть · задание 37</span>' +
      '<h1 class="page-title">Электронное письмо <em>другу</em></h1>' +
      '<p class="lead">' + L.meta.points + ' · объём ' + L.meta.volume + ' · ' + L.meta.time + '. Ответь на 3 вопроса друга, задай 3 своих вопроса по теме и не забудь про вежливость и оформление.</p>' +
    '</div><div class="row">' +
      '<span class="pill-stat">✉️ <b>' + L.tasks.length + '</b> задания</span>' +
      '<span class="pill-stat">🎯 <b>6</b> баллов</span>' +
    '</div></div>' + tabs;

  if (mode === 'template') {
    var structureRows = L.structure.map(function (s) {
      return '<tr><td>' + esc(s.part) + '</td><td>' + esc(s.hint) + '</td><td>' + esc(s.words) + '</td></tr>';
    }).join('');
    var mistakes = L.mistakes.map(function (m) {
      return '<div class="mistake-item"><div><span class="mistake-wrong">' + esc(m.wrong) + '</span> → <span class="mistake-right">' + esc(m.right) + '</span></div><div class="mistake-why">' + esc(m.why) + '</div></div>';
    }).join('');
    return {
      nav: 'writing', navSub: 'letter', title: 'Письмо · шаблон и правила',
      html: head +
        '<div class="card card-pad"><div class="card-title"><span class="ico">🧩</span>Структура письма</div>' +
          '<div class="table-wrap"><table class="tbl"><thead><tr><th>Часть</th><th>Что писать</th><th>Объём</th></tr></thead><tbody>' + structureRows + '</tbody></table></div>' +
        '</div>' +
        '<div class="card card-pad"><div class="card-title"><span class="ico">✅</span>Правила оформления</div>' +
          '<ol style="font-size:14.5px;color:var(--ink-2);padding-left:1.2em">' + L.rules.map(function (r) { return '<li class="mt-8">' + esc(r) + '</li>'; }).join('') + '</ol>' +
        '</div>' +
        '<div><h2 style="font-size:20px;margin-bottom:12px">Критерии оценивания ФИПИ</h2>' + criteriaCards(L.criteria) + '</div>' +
        '<div><h2 style="font-size:20px;margin-bottom:12px">Типичные ошибки</h2>' + mistakes + '</div>' +
        '<div class="card card-pad"><div class="card-title"><span class="ico">💬</span>Связки и клише по частям письма</div>' + clicheChipsHTML(L.phrases) +
          '<div class="counter-msg mt-12">Нажми на фразу, чтобы скопировать её. В конструкторе клише вставляются прямо в текст письма.</div></div>'
    };
  }

  if (mode === 'samples') {
    var accs = L.tasks.map(function (t, i) {
      return accordionHTML({
        key: 'ltask:' + t.id, icon: '📄', title: t.title, open: i === 0,
        body: '<div class="mt-14"><div class="card-sub mb-8" style="font-weight:700;color:var(--ink-2)">Формулировка задания</div>' +
          '<div class="ex-instruction" style="white-space:pre-wrap;font-size:14px">' + esc(t.prompt) + '</div>' +
          '<div class="card-sub mb-8 mt-12" style="font-weight:700;color:var(--ink-2)">Образец ответа</div>' +
          '<div class="sample-box">' + esc(t.sample) + '</div>' +
          '<div class="sample-notes">' + esc(t.sampleNotes) + '</div>' +
          '<div class="row mt-12"><button type="button" class="btn btn-soft btn-sm" data-action="letter-use-task" data-task="' + t.id + '">✍️ Написать своё письмо по этому заданию</button></div></div>'
      });
    }).join('');
    return {
      nav: 'writing', navSub: 'letter', title: 'Письмо · примеры',
      html: head +
        '<div class="callout"><span class="ico">📄</span><span>Три задания 37 в формате ЕГЭ и образцы на 6 баллов. Обрати внимание на объём: в образцах он специально указан в конце — 120–123 слова, то есть середина нормы 100–140.</span></div>' +
        '<div>' + accs + '</div>'
    };
  }

  /* конструктор */
  var cards = L.tasks.map(function (t) {
    return '<button type="button" class="chip' + (t.id === task.id ? ' active' : '') + '" data-action="letter-task" data-task="' + t.id + '">' + esc(t.title.replace(/^Письмо \d+\.\s*/, '')) + '</button>';
  }).join('');
  var editorKey = 'letter:' + task.id;
  var answerList = task.toAnswer.map(function (a, i) {
    return '<li class="mt-8"><b>' + esc(a) + '</b></li>';
  }).join('');
  var cfg = { title: '✍️ Твоё письмо · ' + task.title, lo: 100, hi: 140, min: 90, max: 154, placeholder: 'Dear Emma,\n\nThanks for your email…', areaClass: 'letter-area' };
  var done = state.done['letter:' + task.id];
  return {
    nav: 'writing', navSub: 'letter', title: 'Письмо · конструктор',
    after: function () { renderLetterCheck(); },
    html: head +
      '<div class="row" style="gap:6px"><span class="card-sub" style="font-weight:600">Задание:</span>' + cards + '</div>' +
      '<div class="card card-pad"><div class="card-title"><span class="ico">📩</span>' + esc(task.title) + '</div>' +
        '<div class="ex-instruction" style="white-space:pre-wrap;font-size:14px">' + esc(task.prompt) + '</div>' +
        '<div class="grid grid-2 mt-16">' +
          '<div class="card card-pad card-soft"><div class="card-sub mb-8" style="font-weight:700;color:var(--ink-2)">Ответь на 3 вопроса друга</div><ol style="font-size:14px;color:var(--ink-2);padding-left:1.15em">' + answerList + '</ol></div>' +
          '<div class="card card-pad card-soft"><div class="card-sub mb-8" style="font-weight:700;color:var(--ink-2)">Задай 3 вопроса по теме</div><p style="font-size:14px;color:var(--ink-2)">' + esc(task.toAsk) + '</p>' +
            '<div class="card-sub mt-12" style="font-weight:700;color:var(--ink-2)">Полезные фразы</div><ul style="font-size:13.5px;color:var(--muted);padding-left:1.15em">' + task.useful.map(function (u) { return '<li>' + esc(u) + '</li>'; }).join('') + '</ul></div>' +
        '</div>' +
      '</div>' +
      '<div class="card card-pad"><div class="card-title"><span class="ico">💬</span>Клише — нажми, чтобы вставить в письмо</div>' + clicheChipsHTML(L.phrases, 'letter') + '</div>' +
      editorHTML(editorKey, cfg) +
      '<div class="row">' +
        '<button type="button" class="btn btn-primary" data-action="letter-check">🔍 Проверить письмо</button>' +
        '<button type="button" class="btn btn-soft" data-action="insert-wordcount">+ Подсчёт слов</button>' +
        '<button type="button" class="btn btn-ghost" data-action="toggle-done" data-key="letter:' + esc(task.id) + '">' + (done ? '✓ Выполнено' : 'Отметить выполненным') + '</button>' +
        '<button type="button" class="btn btn-ghost" data-action="clear-draft" data-key="' + esc(editorKey) + '">Очистить</button>' +
        '<a class="btn btn-ghost" href="#/writing/letter/template">📘 Шаблон и правила</a>' +
      '</div>' +
      '<div id="letterCheckOut"></div>' +
      '<div class="callout"><span class="ico">💡</span><span><b>Совет:</b> черновик сохраняется автоматически. Счётчик считает слова по правилам ЕГЭ: <i>I’m</i> — одно слово, <i>25%</i> — одно слово, <i>well-bred</i> — одно слово.</span></div>'
  };
}

/* ============================================================
   ЗАДАНИЕ 38 — ЭКРАН
   ============================================================ */
var PIE_COLORS = ['#2f5bff', '#0d9468', '#c27803', '#8a6bff', '#d13b3b', '#0e8ea8'];

function pieSVG(data) {
  var total = sum(data, function (d) { return d.value; }) || 1;
  var size = 190, r = 70, cx = size / 2, cy = size / 2, circ = 2 * Math.PI * r;
  var offset = 0;
  var segs = data.map(function (d, i) {
    var frac = d.value / total;
    var dash = frac * circ;
    var seg = '<circle r="' + r + '" cx="' + cx + '" cy="' + cy + '" fill="none" stroke="' + PIE_COLORS[i % PIE_COLORS.length] + '" stroke-width="30" stroke-dasharray="' + dash.toFixed(2) + ' ' + (circ - dash).toFixed(2) + '" stroke-dashoffset="' + (-offset).toFixed(2) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')"></circle>';
    offset += dash;
    return seg;
  }).join('');
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="Круговая диаграмма результатов опроса">' +
    '<circle r="' + r + '" cx="' + cx + '" cy="' + cy + '" fill="none" stroke="var(--surface-3)" stroke-width="30"></circle>' + segs +
    '<text x="' + cx + '" y="' + cy + '" text-anchor="middle" dominant-baseline="central" style="font: 700 13px var(--font); fill: var(--muted)">' + esc('опрос') + '</text></svg>';
}
function dataViewHTML(task) {
  if (task.kind === 'pie') {
    return '<div class="card card-pad card-soft"><div class="card-sub mb-8" style="font-weight:700;color:var(--ink-2)">Диаграмма · ' + esc(task.topic) + '</div>' +
      '<div class="chart-wrap">' + pieSVG(task.data) +
        '<div class="legend">' + task.data.map(function (d, i) {
          return '<div class="legend-item"><span class="legend-dot" style="background:' + PIE_COLORS[i % PIE_COLORS.length] + '"></span><span>' + esc(d.label) + '</span><b>' + d.value + '%</b></div>';
        }).join('') + '</div>' +
      '</div></div>';
  }
  return '<div class="card card-pad card-soft"><div class="card-sub mb-8" style="font-weight:700;color:var(--ink-2)">Таблица · ' + esc(task.topic) + '</div>' +
    '<table class="stat-table">' + task.data.map(function (d) {
      return '<tr><td><div>' + esc(d.label) + '</div><div class="stat-bar"><i style="width:' + Math.min(100, d.value) + '%"></i></div></td><td>' + d.value + '%</td></tr>';
    }).join('') + '</table></div>';
}

/* ---------- проверка эссе ---------- */
function essayChecks(text) {
  var w = countWords(text);
  var paras = text.split(/\n\s*\n/).filter(function (p) { return p.trim().length > 0; });
  var badStarts = paras.filter(function (p) { return /^\s*(and|but|because)\b/i.test(p); });
  var contractions = text.match(/\b(i['’]m|i['’]ve|i['’]d|i['’]ll|don['’]t|doesn['’]t|didn['’]t|isn['’]t|aren['’]t|wasn['’]t|weren['’]t|can['’]t|couldn['’]t|won['’]t|wouldn['’]t|shouldn['’]t|haven['’]t|hasn['’]t|hadn['’]t|it['’]s|that['’]s|there['’]s|they['’]re|we['’]re|you['’]re|he['’]s|she['’]s)\b/gi);
  var check = [
    { ok: w >= 180 && w <= 275, label: 'Объём 180–275 слов (норма 200–250)', hint: 'Сейчас ' + w + ' ' + plural(w, 'слово', 'слова', 'слов') + '. Менее 180 слов — 0 баллов, более 275 — проверяют только первые 250.' },
    { ok: paras.length >= 5, label: 'Пять абзацев по пунктам плана', hint: 'Найдено абзацев: ' + paras.length + '. Каждый пункт плана — отдельный абзац, разделяй пустой строкой.' },
    { ok: /\d/.test(text), label: 'В тексте есть цифры', hint: 'Обязательно процитируй 2–3 факта с цифрами из таблицы или диаграммы.' },
    { ok: /(table|chart|diagram|graph|pie chart|survey)/i.test(text) && /(i have found|according to|shows the results|presents the results|illustrates)/i.test(text), label: 'Указан источник данных (таблица/диаграмма)', hint: 'Во вступлении: I have found some data on this issue in the table, which shows…' },
    { ok: /(twice|three times|four times|half as|compared|in contrast|whereas|while|higher than|lower than|more than|less than|as high as|as popular as|principal difference|both)/i.test(text), label: 'Есть сравнение показателей', hint: 'Сравни 2–3 показателя: … is twice as high as … / more than three times higher than …' },
    { ok: /(explained by|can be inferred|reasonable to assume|probably because|this is because|which shows that|suggests that|this difference)/i.test(text), label: 'К сравнению добавлен комментарий', hint: 'После сравнения объясни причину: This difference can be explained by the fact that…' },
    { ok: /(problem|issue|difficulty)/i.test(text) && /(solution|solve|solved|should|organise|introduce|way of solving)/i.test(text), label: 'Проблема и способ её решения', hint: 'Четвёртый абзац: One of the main problems… is… A possible solution… is…' },
    { ok: /(in conclusion|to conclude|to sum up|in summary)/i.test(text) && /(i believe|i think|i am convinced|i strongly believe|in my opinion|personally, i|from my point of view)/i.test(text), label: 'Заключение с личным мнением', hint: 'In conclusion, I believe that… + объясни почему.' },
    { ok: !(contractions && contractions.length), label: 'Нет стяжённых форм (I’m, don’t, it’s)', hint: contractions ? 'Найдено: ' + contractions.slice(0, 4).join(', ') + '. В эссе стиль нейтральный — пиши полные формы.' : '' },
    { ok: badStarts.length === 0, label: 'Абзацы не начинаются с And / But / Because', hint: badStarts.length ? 'Замени на In addition, Moreover, However, This is because…' : '' }
  ];
  return check;
}
function renderEssayCheck() {
  var out = document.getElementById('essayCheckOut');
  if (!out) return;
  var key = 'essay:' + ui.essayTaskId;
  var text = state.drafts[key] || '';
  if (!text.trim()) { out.innerHTML = '<div class="callout warn"><span class="ico">✍️</span><span>Напиши эссе в поле выше, затем нажми «Проверить эссе».</span></div>'; return; }
  var checks = essayChecks(text);
  var okCount = checks.filter(function (c) { return c.ok; }).length;
  var all = okCount === checks.length;
  if (all) markDone('essay:' + ui.essayTaskId);
  out.innerHTML = '<div class="card card-pad">' +
    '<div class="row row-between mb-12"><div class="card-title" style="margin:0"><span class="ico">📋</span>Автопроверка эссе</div><span class="tag ' + (all ? 'tag-ok' : 'tag-c') + '">' + okCount + ' из ' + checks.length + '</span></div>' +
    checks.map(function (c) {
      return '<div class="ex-fb-item ' + (c.ok ? 'ok' : '') + '" style="margin-top:8px"><span class="ex-fb-ico">' + (c.ok ? '✓' : '○') + '</span><div class="ex-fb-body"><b>' + c.label + '</b>' + (c.ok ? '' : '<div class="why">' + c.hint + '</div>') + '</div></div>';
    }).join('') +
    '<div class="counter-msg mt-12">Автопроверка смотрит структуру, объём, цифры, связки и отсутствие стяжённых форм. Лексику и грамматику оценит эксперт: перед сдачей перечитай текст и проверь ошибки по чек-листу.</div>' +
    '<div class="row mt-12"><button type="button" class="btn btn-ghost btn-sm" data-action="toggle-done" data-key="essay:' + esc(ui.essayTaskId) + '">' + (state.done['essay:' + ui.essayTaskId] ? '✓ Задание отмечено' : 'Отметить задание выполненным') + '</button></div>' +
  '</div>';
}

function viewWritingEssay(mode) {
  mode = mode || 'template';
  var E = D.writing.essay;
  var task = E.tasks.filter(function (t) { return t.id === ui.essayTaskId; })[0] || E.tasks[0];
  var tabs = '<div class="segmented" role="tablist">' +
    '<button type="button" class="seg-btn' + (mode === 'template' ? ' active' : '') + '" data-action="go" data-href="#/writing/essay">🧩 План и клише</button>' +
    '<button type="button" class="seg-btn' + (mode === 'tasks' ? ' active' : '') + '" data-action="go" data-href="#/writing/essay/tasks">📊 Задания и образцы</button>' +
    '<button type="button" class="seg-btn' + (mode === 'constructor' ? ' active' : '') + '" data-action="go" data-href="#/writing/essay/constructor">✍️ Конструктор</button>' +
    '<button type="button" class="seg-btn' + (mode === 'mistakes' ? ' active' : '') + '" data-action="go" data-href="#/writing/essay/mistakes">⚠️ Ошибки и чек-лист</button>' +
  '</div>';
  var head = '<div class="page-head"><div class="page-head-text">' +
      '<span class="eyebrow">📝 Письменная часть · задание 38</span>' +
      '<h1 class="page-title">Эссе по <em>таблице или диаграмме</em></h1>' +
      '<p class="lead">' + E.meta.points + ' · объём ' + E.meta.volume + ' · ' + E.meta.time + '. Строго 5 абзацев по плану: вступление, 2–3 факта с цифрами, 1–2 сравнения с комментариями, проблема и решение, заключение с личным мнением.</p>' +
    '</div><div class="row">' +
      '<span class="pill-stat">📝 <b>14</b> баллов</span>' +
      '<span class="pill-stat">📊 <b>2</b> задания</span>' +
    '</div></div>' + tabs;

  if (mode === 'template') {
    var steps = E.plan.map(function (s) {
      return '<div class="step"><div class="step-num">' + s.n + '</div><div>' +
        '<h4>' + esc(s.title) + '</h4>' +
        '<div class="plan-line">' + esc(s.plan) + '</div>' +
        '<p>' + esc(s.what) + '</p>' +
        '<div class="phrases">' + s.phrases.map(function (p) { return '<span>' + esc(p) + '</span>'; }).join('') + '</div>' +
        '<div class="example">' + esc(s.example) + '</div>' +
        '<div class="step-meta"><span class="tag">' + esc(s.words) + '</span><button type="button" class="btn btn-ghost btn-sm" data-action="essay-copy-step" data-step="' + s.n + '">✍️ Вставить в конструктор</button></div>' +
      '</div></div>';
    }).join('');
    return {
      nav: 'writing', navSub: 'essay', title: 'Эссе · план и клише',
      html: head +
        '<div class="callout"><span class="ico">🧭</span><span><b>Главное правило:</b> каждый пункт плана — отдельный абзац, в первом предложении абзаца — его главная мысль. В 38.1 и 38.2 план одинаковый; на экзамене выбираешь одно задание.</span></div>' +
        '<div>' + steps + '</div>' +
        '<div class="card card-pad"><div class="card-title"><span class="ico">📊</span>' + esc(E.stats.title) + '</div>' + clicheChipsHTML(E.stats.groups, 'essay') +
          '<div class="counter-msg mt-12">Нажми на клише, чтобы скопировать. В конструкторе эссе фразы вставляются в текст в позицию курсора.</div></div>' +
        '<div><h2 style="font-size:20px;margin-bottom:12px">Критерии оценивания ФИПИ</h2>' + criteriaCards(E.criteria) + '</div>'
    };
  }

  if (mode === 'tasks') {
    var accs = E.tasks.map(function (t, i) {
      return accordionHTML({
        key: 'etask:' + t.id, icon: t.kind === 'pie' ? '🥧' : '📋', title: t.title, open: i === 0,
        body: '<div class="mt-14">' +
          '<div class="card-sub mb-8" style="font-weight:700;color:var(--ink-2)">Задание в формате ЕГЭ</div>' +
          '<div class="ex-instruction" style="font-size:14px">' +
            '<b>Imagine that you are doing a project on ' + esc(t.topic) + '.</b> You have found some data on this issue — the results of the survey in ' + (t.kind === 'pie' ? 'a pie chart' : 'a table') + '.<br>' +
            'Comment on the data in the ' + (t.kind === 'pie' ? 'pie chart' : 'table') + ' and give your opinion on the subject of the project.<br><br>' +
            'The survey question: <b>«' + esc(t.question) + '»</b><br>Respondents: <b>' + esc(t.audience) + '</b>.' +
          '</div>' +
          '<div class="mt-12">' + dataViewHTML(t) + '</div>' +
          '<div class="card-sub mb-8 mt-16" style="font-weight:700;color:var(--ink-2)">План ответа (5 пунктов)</div>' +
          '<ol style="font-size:14px;color:var(--ink-2);padding-left:1.2em">' + t.plan.map(function (p) { return '<li class="mt-8">' + esc(p) + '</li>'; }).join('') + '</ol>' +
          '<div class="card-sub mb-8 mt-16" style="font-weight:700;color:var(--ink-2)">Образец эссе (высокий балл)</div>' +
          '<div class="sample-box">' + esc(t.sample) + '</div>' +
          '<div class="sample-notes">' + esc(t.notes) + '</div>' +
          '<div class="row mt-12"><button type="button" class="btn btn-soft btn-sm" data-action="essay-use-task" data-task="' + t.id + '">✍️ Написать эссе по этому заданию</button></div>' +
        '</div>'
      });
    }).join('');
    return {
      nav: 'writing', navSub: 'essay', title: 'Эссе · задания и образцы',
      html: head +
        '<div class="callout"><span class="ico">📊</span><span>Два задания: <b>38.1</b> — таблица, <b>38.2</b> — круговая диаграмма. На реальном экзамене ты выбираешь <b>одно</b> из двух и указываешь его номер в бланке.</span></div>' +
        '<div>' + accs + '</div>'
    };
  }

  if (mode === 'mistakes') {
    var mistakes = E.mistakes.map(function (m, i) {
      return '<div class="mistake-item"><div class="row row-between" style="gap:8px"><b>' + (i + 1) + '. ' + esc(m.title) + '</b><span class="tag tag-bad">минус баллы</span></div>' +
        '<div class="mistake-why" style="margin-top:6px"><b style="color:var(--ink-2)">Почему снижают:</b> ' + esc(m.why) + '</div>' +
        '<div class="mistake-why"><b style="color:var(--accent-2)">Как исправить:</b> ' + esc(m.fix) + '</div></div>';
    }).join('');
    var checkItems = E.checklist.map(function (item, i) {
      var key = 'essaycheck:' + task.id + ':' + i;
      var on = !!state.checklist[key];
      return '<label class="check-item' + (on ? ' checked' : '') + '" data-check-wrap="' + key + '"><input type="checkbox" data-action="checklist-toggle" data-check="' + key + '"' + (on ? ' checked' : '') + '><span>' + esc(item) + '</span></label>';
    }).join('');
    return {
      nav: 'writing', navSub: 'essay', title: 'Эссе · ошибки и чек-лист',
      html: head +
        '<div><h2 style="font-size:20px;margin-bottom:12px">Типичные ошибки, за которые снижают баллы</h2>' + mistakes + '</div>' +
        '<div class="card card-pad"><div class="card-title"><span class="ico">✅</span>Чек-лист перед сдачей</div>' +
          '<div class="row" style="gap:6px;margin-bottom:12px"><span class="card-sub" style="font-weight:600">Задание:</span>' +
            E.tasks.map(function (t) { return '<button type="button" class="chip' + (t.id === task.id ? ' active' : '') + '" data-action="essay-task" data-task="' + t.id + '">' + (t.kind === 'pie' ? '38.2 · диаграмма' : '38.1 · таблица') + '</button>'; }).join('') +
          '</div>' +
          '<div class="stack" style="gap:8px" id="essayChecklist">' + checkItems + '</div>' +
        '</div>' +
        '<div class="card card-pad"><div class="card-title"><span class="ico">🎯</span>Мини-тест: язык описания статистики</div>' +
          '<p class="card-sub mb-12">Проверь, правильно ли ты строишь фразы для описания данных и сравнений.</p>' +
          statsQuizHTML(E.statsQuiz, 'esq') +
        '</div>'
    };
  }

  /* конструктор эссе */
  var cards = E.tasks.map(function (t) {
    return '<button type="button" class="chip' + (t.id === task.id ? ' active' : '') + '" data-action="essay-task" data-task="' + t.id + '">' + esc(t.title.replace(/^Задание\s+/, '')) + '</button>';
  }).join('');
  var editorKey = 'essay:' + task.id;
  var cfg = { title: '✍️ Твоё эссе · ' + task.title, lo: 200, hi: 250, min: 180, max: 275, placeholder: 'Nowadays, …\n\nAccording to the table, …\n\nIt is clear that …\n\nOne of the main problems …\n\nIn conclusion, I believe that …', areaClass: 'essay-area' };
  var done = state.done['essay:' + task.id];
  var phraseGroups = E.stats.groups;
  return {
    nav: 'writing', navSub: 'essay', title: 'Эссе · конструктор',
    after: function () { renderEssayCheck(); },
    html: head +
      '<div class="row" style="gap:6px"><span class="card-sub" style="font-weight:600">Задание:</span>' + cards + '</div>' +
      '<div class="card card-pad"><div class="card-title"><span class="ico">' + (task.kind === 'pie' ? '🥧' : '📋') + '</span>' + esc(task.title) + '</div>' +
        '<p class="card-sub mb-12"><b>Тема проекта:</b> ' + esc(task.topic) + ' · <b>Вопрос опроса:</b> «' + esc(task.question) + '» · <b>Аудитория:</b> ' + esc(task.audience) + '</p>' +
        '<div class="grid grid-2">' +
          '<div>' + dataViewHTML(task) + '</div>' +
          '<div class="card card-pad card-soft"><div class="card-sub mb-8" style="font-weight:700;color:var(--ink-2)">План — 5 абзацев</div>' +
            '<ol style="font-size:13.5px;color:var(--ink-2);padding-left:1.15em">' + task.plan.map(function (p) { return '<li class="mt-8">' + esc(p) + '</li>'; }).join('') + '</ol></div>' +
        '</div>' +
      '</div>' +
      '<div class="card card-pad"><div class="card-title"><span class="ico">📊</span>Клише для статистики — нажми, чтобы вставить в эссе</div>' + clicheChipsHTML(phraseGroups, 'essay') + '</div>' +
      editorHTML(editorKey, cfg) +
      '<div class="row">' +
        '<button type="button" class="btn btn-primary" data-action="essay-check">🔍 Проверить эссе</button>' +
        '<button type="button" class="btn btn-soft" data-action="insert-wordcount">+ Подсчёт слов</button>' +
        '<button type="button" class="btn btn-ghost" data-action="toggle-done" data-key="essay:' + esc(task.id) + '">' + (done ? '✓ Выполнено' : 'Отметить выполненным') + '</button>' +
        '<button type="button" class="btn btn-ghost" data-action="clear-draft" data-key="' + esc(editorKey) + '">Очистить</button>' +
        '<a class="btn btn-ghost" href="#/writing/essay/tasks">📊 Задание целиком</a>' +
      '</div>' +
      '<div id="essayCheckOut"></div>' +
      '<div class="callout"><span class="ico">💡</span><span><b>Напоминание:</b> числительные в задании 38 пишутся цифрами, стиль — нейтральный (без I’m и don’t), а каждый пункт плана начинается с новой строки с пустой строкой между абзацами. Черновик сохраняется автоматически.</span></div>'
  };
}
