/* ============================================================
   VIEWS C: устная часть, пробный тренажёр, роутер, события
   ============================================================ */

/* ============================================================
   УСТНАЯ ЧАСТЬ
   ============================================================ */
function parseReadingText(text, textId) {
  return esc(text).replace(/\[\[([^\]|]+)\|([^\]|]+)\|([^\]]+)\]\]/g, function (m, word, ipa, ru) {
    return '<span class="hl-word" data-action="hl-toggle" data-ipa="' + ipa + '" data-ru="' + ru + '" data-text="' + esc(textId) + '" tabindex="0" role="button" title="Нажми, чтобы увидеть транскрипцию и перевод">' + word + '</span>';
  });
}
function toggleHl(el) {
  var next = el.nextElementSibling;
  if (next && next.classList.contains('hl-tooltip')) {
    next.parentNode.removeChild(next);
    el.classList.remove('open');
    return;
  }
  var s = document.createElement('span');
  s.className = 'hl-tooltip';
  s.innerHTML = '<i>' + esc(el.dataset.ipa) + '</i> ' + esc(el.dataset.ru);
  el.parentNode.insertBefore(s, el.nextSibling);
  el.classList.add('open');
  if (el.dataset.text) markDone('rt:' + el.dataset.text);
}
var SPEAKING_SHORT = { 1: 'Чтение', 2: 'Вопросы', 3: 'Интервью', 4: 'Монолог' };
function speakingTabs(active) {
  var tasks = D.speaking.meta.tasks;
  return '<div class="segmented" role="tablist">' + tasks.map(function (t) {
    return '<button type="button" class="seg-btn' + (t.n === active ? ' active' : '') + '" data-action="go" data-href="#/speaking/' + t.n + '">' + t.n + ' · ' + SPEAKING_SHORT[t.n] + '</button>';
  }).join('') + '</div>';
}
function speakingHead(active) {
  var t = D.speaking.meta.tasks.filter(function (x) { return x.n === active; })[0];
  return '<div class="page-head"><div class="page-head-text">' +
      '<span class="eyebrow">🎙️ Устная часть · ' + D.speaking.meta.time + '</span>' +
      '<h1 class="page-title">Задание ' + t.n + '. <em>' + esc(t.title) + '</em></h1>' +
      '<p class="lead">' + esc(t.points) + ' · ' + esc(t.timing) + '. ' + esc(SPEAKING_GOALS[t.n]) + '</p>' +
    '</div><span class="pill-stat">Максимум за устную часть: <b>20</b></span></div>' + speakingTabs(active);
}
var SPEAKING_GOALS = {
  1: 'Осмысленное чтение вслух: паузы, интонация, правильное произношение сложных слов и окончаний.',
  2: 'Задать 4 прямых вопроса по рекламному объявлению и опорным словам — по 20 секунд на вопрос.',
  3: 'Ответить на 5 вопросов интервьюера: каждый ответ — 2–3 связных предложения, 40 секунд на реплику.',
  4: 'Монолог из 12–15 фраз: описать два фото, найти сходство и различие, выбрать лучший вариант и объяснить почему.'
};
function tipsListHTML(tips) {
  return '<ul style="font-size:14.5px;color:var(--ink-2);padding-left:1.2em;margin-top:12px">' + tips.map(function (t) { return '<li class="mt-8">' + esc(t) + '</li>'; }).join('') + '</ul>';
}

function viewSpeaking1() {
  var S = D.speaking.reading;
  var accs = S.texts.map(function (t, i) {
    var timerKey = 'sp-read-' + t.id;
    return accordionHTML({
      key: 'rtacc:' + t.id, icon: '📖', title: t.title, open: i === 0,
      meta: '<span class="card-sub">' + esc(t.subtitle) + '</span>',
      body:
        '<div class="mt-12">' + timerHTML({
          key: timerKey, title: 'Таймер задания 1', phases: [90, 120], labels: ['Подготовка 1,5 мин', 'Чтение вслух 2 мин'],
          doneKey: 'rt:' + t.id, note: 'Нажми на выделенное слово в тексте — увидишь транскрипцию и перевод.'
        }) + '</div>' +
        '<div class="reading-text mt-16">' + parseReadingText(t.text, t.id) + '</div>' +
        '<div class="row mt-12">' +
          '<button type="button" class="btn btn-ghost btn-sm" data-action="toggle-done" data-key="rt:' + t.id + '" data-offlabel="✓ Отметить прочитанным">' + (state.done['rt:' + t.id] ? '✓ Прочитано' : '✓ Отметить прочитанным') + '</button>' +
          '<span class="card-sub">В тексте ' + countWords(t.text.replace(/\[\[([^\]|]+)\|[^\]]+\]\]/g, '$1')) + ' слов — как в реальном задании 1.</span>' +
        '</div>'
    });
  }).join('');
  return {
    nav: 'speaking', title: 'Устная часть · задание 1',
    html: speakingHead(1) +
      '<div class="card card-pad"><div class="card-title"><span class="ico">💡</span>Как готовиться и читать</div>' + tipsListHTML(S.tips) + '</div>' +
      '<div class="callout"><span class="ico">⏱️</span><span><b>Таймер двухфазный:</b> 1,5 минуты на подготовку, затем 1,5–2 минуты на чтение. Включи его и читай вслух — это единственный способ натренировать темп и паузы.</span></div>' +
      '<div>' + accs + '</div>'
  };
}

function viewSpeaking2() {
  var Q = D.speaking.questions;
  var formulas = '<div class="table-wrap"><table class="tbl"><thead><tr><th>Опора в задании</th><th>Формула вопроса</th><th>Пример</th></tr></thead><tbody>' +
    Q.formulas.map(function (f, i) {
      return '<tr data-formula="' + i + '"><td>' + esc(f.theme) + '</td><td>' + esc(f.formula) + '</td><td style="color:var(--muted);font-style:italic;white-space:normal">' + esc(f.example) + '</td></tr>';
    }).join('') + '</tbody></table></div>';
  var tasks = Q.tasks.map(function (task, ti) {
    var points = task.points.map(function (p) {
      var rid = 'qreveal-' + task.id + '-' + p.key;
      return '<div class="card card-pad card-soft" style="padding:16px">' +
        '<div class="row row-between"><div><span class="tag tag-w">Опора</span> <b style="font-size:15px">' + esc(p.prompt) + '</b></div>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-action="mini-timer" data-minitimer="' + task.id + '-' + p.key + '" data-sec="20" data-label="⏱ 20 сек">⏱ 20 сек</button></div>' +
        '<div class="row mt-12">' +
          '<button type="button" class="btn btn-soft btn-sm" data-action="reveal" data-target="' + rid + '">Показать пример вопроса</button>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-action="toggle-done" data-key="qt:' + task.id + ':' + p.key + '" data-offlabel="✓ Вопрос задан">' + (state.done['qt:' + task.id + ':' + p.key] ? '✓ Вопрос задан' : 'Вопрос задан') + '</button>' +
        '</div>' +
        '<div id="' + rid + '" hidden class="mt-12">' +
          '<div class="explain ok"><b>Правильный вариант:</b> ' + esc(p.answer) + (p.alt && p.alt.length ? '<br><span style="color:var(--muted)">Так тоже верно:</span> ' + p.alt.map(esc).join(' · ') : '') + '</div>' +
          '<div class="explain bad mt-8"><b>Типичная ошибка:</b> «' + esc(p.wrong) + '»<br>' + esc(p.why) + '</div>' +
        '</div>' +
      '</div>';
    }).join('');
    return accordionHTML({
      key: 'qtacc:' + task.id, icon: '📣', title: task.title, open: ti === 0,
      meta: '<span class="card-sub">4 вопроса</span>',
      body: '<p style="font-size:14px;color:var(--ink-2);margin:14px 0 12px">' + esc(task.situation) + '</p>' +
        '<div class="stack" style="gap:10px">' + points + '</div>' +
        '<div class="mt-12"><button type="button" class="btn btn-ghost btn-sm" data-action="toggle-done" data-key="qt:' + task.id + '" data-offlabel="✓ Ситуация отработана">' + (state.done['qt:' + task.id] ? '✓ Ситуация отработана' : 'Ситуация отработана') + '</button></div>'
    });
  }).join('');
  return {
    nav: 'speaking', title: 'Устная часть · задание 2',
    html: speakingHead(2) +
      '<div class="card card-pad"><div class="card-title"><span class="ico">💡</span>Как задавать вопросы</div>' + tipsListHTML(Q.tips) + '</div>' +
      '<div class="card card-pad"><div class="card-title"><span class="ico">🧩</span>10 универсальных формул</div><p class="card-sub mb-12">Опора в задании — существительное. Подставь её в подходящую формулу и получишь прямой вопрос.</p>' + formulas + '</div>' +
      '<div class="callout warn"><span class="ico">⚠️</span><span><b>Порядок слов — главное:</b> вопросительное слово → вспомогательный глагол → подлежащее → смысловой глагол. «How much it costs?» и «Where the camp is located?» — не вопросы, балл не засчитывается.</span></div>' +
      '<div>' + tasks + '</div>'
  };
}

function viewSpeaking3() {
  var I = D.speaking.interview;
  var cards = I.cards.map(function (card, ci) {
    var qs = card.questions.map(function (q, qi) {
      var rid = 'ivreveal-' + card.id + '-' + qi;
      return '<div class="card card-pad card-soft" style="padding:16px">' +
        '<div class="row row-between" style="align-items:flex-start"><div class="q-text" style="font-size:15.5px;flex:1;min-width:200px">' + (qi + 1) + '. ' + esc(q.q) + '</div>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-action="mini-timer" data-minitimer="' + card.id + '-' + qi + '" data-sec="40" data-label="⏱ 40 сек">⏱ 40 сек</button></div>' +
        '<div class="row mt-12">' +
          '<button type="button" class="btn btn-soft btn-sm" data-action="reveal" data-target="' + rid + '">Показать пример ответа</button>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-action="toggle-done" data-key="iv:' + card.id + ':' + qi + '" data-offlabel="✓ Ответил(а)">' + (state.done['iv:' + card.id + ':' + qi] ? '✓ Ответил(а)' : 'Ответил(а)') + '</button>' +
        '</div>' +
        '<div id="' + rid + '" hidden class="mt-12"><div class="explain ok"><b>Пример ответа (2–3 предложения):</b> ' + esc(q.sample) + '</div></div>' +
      '</div>';
    }).join('');
    return accordionHTML({
      key: 'ivacc:' + card.id, icon: '🎤', title: card.title, open: ci === 0,
      meta: '<span class="card-sub">5 вопросов</span>',
      body: '<p style="font-size:14px;color:var(--ink-2);margin:14px 0 12px">' + esc(card.intro) + '</p>' +
        '<div class="stack" style="gap:10px">' + qs + '</div>' +
        '<div class="mt-12"><button type="button" class="btn btn-ghost btn-sm" data-action="toggle-done" data-key="iv:' + card.id + '" data-offlabel="✓ Карточка отработана">' + (state.done['iv:' + card.id] ? '✓ Карточка отработана' : 'Карточка отработана') + '</button></div>'
    });
  }).join('');
  return {
    nav: 'speaking', title: 'Устная часть · задание 3',
    html: speakingHead(3) +
      '<div class="callout good"><span class="ico">🧠</span><span><b>Формула ответа:</b> ' + esc(I.formula) + '. Односложные ответы (Yes, I do. / No, I don’t.) оцениваются в 0 баллов за реплику.</span></div>' +
      '<div class="card card-pad"><div class="card-title"><span class="ico">💡</span>Как отвечать на интервью</div>' + tipsListHTML(I.tips) + '</div>' +
      '<div>' + cards + '</div>'
  };
}

function viewSpeaking4() {
  var P = D.speaking.project;
  var planSteps = '<div class="grid grid-2" style="gap:12px">' + P.plan.map(function (s) {
    return '<div class="card card-pad card-soft"><div class="row" style="gap:10px;align-items:flex-start"><span class="step-num" style="width:32px;height:32px;font-size:15px;flex:0 0 32px">' + s.n + '</span><div><b style="font-size:14.5px">' + esc(s.title) + '</b>' +
      '<div class="phrases" style="display:flex;flex-wrap:wrap;gap:5px;margin-top:8px">' + s.phrases.map(function (p) { return '<span style="font-size:12px;padding:3px 8px;border-radius:7px;background:var(--surface);border:1px solid var(--line);color:var(--ink-2)">' + esc(p) + '</span>'; }).join('') + '</div></div></div></div>';
  }).join('') + '</div>';

  var templates = P.templates.map(function (t, i) {
    var timerKey = 'sp-proj-' + t.id;
    var full = [t.opening, t.photo1, t.photo2, t.common, t.different, t.prefer].join('\n\n');
    return accordionHTML({
      key: 'ptacc:' + t.id, icon: '🗣️', title: t.title, open: i === 0,
      meta: '<span class="card-sub">12–15 фраз</span>',
      body: '<div class="mt-12">' + timerHTML({
          key: timerKey, title: 'Таймер задания 4', phases: [150, 180], labels: ['Подготовка 2,5 мин', 'Ответ 3 мин'], doneKey: 'pt:' + t.id
        }) + '</div>' +
        '<div class="step" style="margin-top:14px;box-shadow:none"><div class="step-num">1</div><div><h4>Вступление и описание фото</h4><div class="example">' + esc(t.opening) + '</div><p style="margin-top:8px">' + esc(t.photo1) + '</p><p style="margin-top:6px">' + esc(t.photo2) + '</p></div></div>' +
        '<div class="step" style="box-shadow:none"><div class="step-num">2</div><div><h4>Сходство</h4><div class="example">' + esc(t.common) + '</div></div></div>' +
        '<div class="step" style="box-shadow:none"><div class="step-num">3</div><div><h4>Различие</h4><div class="example">' + esc(t.different) + '</div></div></div>' +
        '<div class="step" style="box-shadow:none"><div class="step-num">4</div><div><h4>Предпочтение и объяснение</h4><div class="example">' + esc(t.prefer) + '</div></div></div>' +
        '<div class="row mt-12"><button type="button" class="btn btn-ghost btn-sm" data-action="toggle-done" data-key="pt:' + t.id + '" data-offlabel="✓ Монолог отработан">' + (state.done['pt:' + t.id] ? '✓ Монолог отработан' : 'Монолог отработан') + '</button>' +
        '<span class="card-sub">Потренируйся по таймеру: подготовка 2,5 минуты, ответ 3 минуты.</span></div>'
    });
  }).join('');

  return {
    nav: 'speaking', title: 'Устная часть · задание 4',
    html: speakingHead(4) +
      '<div class="card card-pad"><div class="card-title"><span class="ico">🧭</span>Каркас монолога: 5 пунктов плана</div>' + planSteps + '</div>' +
      '<div class="card card-pad"><div class="card-title"><span class="ico">💡</span>Как подготовиться за 2,5 минуты</div>' + tipsListHTML(P.tips) + '</div>' +
      '<div class="card card-pad"><div class="card-title"><span class="ico">💬</span>Клише по частям монолога</div>' +
        P.phrases.map(function (g) {
          return '<div class="mt-12"><div class="card-sub mb-8" style="font-weight:700;color:var(--ink-2)">' + esc(g.group) + '</div><div class="cliche-list">' +
            g.items.map(function (it) { return '<button type="button" class="cliche" data-action="copy-text" data-text="' + esc(it) + '">' + esc(it) + '</button>'; }).join('') + '</div></div>';
        }).join('') +
        '<div class="counter-msg mt-12" data-proj-phrases>Нажми на фразу, чтобы скопировать её в буфер обмена.</div></div>' +
      '<div class="callout"><span class="ico">⏱️</span><span><b>Таймер:</b> подготовка — 2,5 минуты (150 секунд), ответ — 3 минуты (180 секунд). На подготовке выпиши 5 пунктов плана и по 1–2 слова-подсказки к каждому.</span></div>' +
      '<div><h2 style="font-size:20px;margin-bottom:12px">Готовые каркасы по трём темам</h2>' + templates + '</div>' +
      '<div class="card card-pad"><div class="card-title"><span class="ico">🎯</span>Полный образец ответа с разбором</div>' +
        '<div class="sample-box">' + esc(P.sampleFull.text) + '</div>' +
        '<div class="sample-notes">' + esc(P.sampleFull.notes) + '</div>' +
      '</div>' +
      '<div class="card card-pad"><div class="card-title"><span class="ico">📌</span>Темы проектов, которые встречаются в ЕГЭ</div>' +
        '<div class="cliche-list">' + P.topics.map(function (t) { return '<span class="chip" style="cursor:default">' + esc(t) + '</span>'; }).join('') + '</div>' +
        '<div class="counter-msg mt-12">Потренируйся на любой теме: опиши два фото по 5 пунктам плана и запиши ответ на диктофон — так слышны паузы, повторы и ошибки в интонации.</div>' +
      '</div>' +
      '<div><h2 style="font-size:20px;margin-bottom:12px">Частые ошибки</h2>' +
        D.speaking.mistakes.map(function (m) {
          return '<div class="mistake-item"><b>' + esc(m.title) + '</b><div class="mistake-why"><b style="color:var(--ink-2)">Почему снижают:</b> ' + esc(m.why) + '</div><div class="mistake-why"><b style="color:var(--accent-2)">Как исправить:</b> ' + esc(m.fix) + '</div></div>';
        }).join('') +
      '</div>'
  };
}
function viewSpeaking(n) {
  n = Number(n) || 1;
  if (n === 1) return viewSpeaking1();
  if (n === 2) return viewSpeaking2();
  if (n === 3) return viewSpeaking3();
  if (n === 4) return viewSpeaking4();
  return viewSpeaking1();
}

/* ============================================================
   ПРОБНЫЙ ТРЕНАЖЁР
   ============================================================ */
function mockVariant() {
  return D.mock.variants.filter(function (v) { return v.id === mockVariantId; })[0] || D.mock.variants[0];
}
function mockSummary(v) {
  var gSolved = v.grammar.gaps.filter(function (g) { return state.done['mock:' + v.id + ':g:' + g.num]; }).length;
  var wfSolved = v.wordFormation.gaps.filter(function (g) { return state.done['mock:' + v.id + ':wf:' + g.num]; }).length;
  var lxSolved = v.lexis.gaps.filter(function (g) { return state.done['mock:' + v.id + ':lx:' + g.num]; }).length;
  var letterDone = !!state.done['mock:' + v.id + ':letter'];
  var essayDone = !!state.done['mock:' + v.id + ':essay'];
  var spDone = [1, 2, 3, 4].filter(function (n) { return state.done['mock:' + v.id + ':sp:' + n]; }).length;
  var autoSolved = gSolved + wfSolved + lxSolved;
  var autoTotal = v.grammar.gaps.length + v.wordFormation.gaps.length + v.lexis.gaps.length;
  return {
    gSolved: gSolved, wfSolved: wfSolved, lxSolved: lxSolved, autoSolved: autoSolved, autoTotal: autoTotal,
    letterDone: letterDone, essayDone: essayDone, spDone: spDone,
    stepsDone: autoSolved + (letterDone ? 1 : 0) + (essayDone ? 1 : 0) + (spDone > 0 ? 1 : 0),
    stepsTotal: autoTotal + 3
  };
}
function scoreWord(score, total) {
  var r = total ? score / total : 0;
  if (r >= 0.9) return 'Отлично — уровень уверенной подготовки.';
  if (r >= 0.7) return 'Хорошо: разбери ошибки и закрепи темы.';
  if (r >= 0.45) return 'Есть над чем поработать: вернись к правилам и тренажёрам.';
  return 'Пока тяжело: начни с грамматических шпаргалок и словаря, потом возвращайся.';
}
function mockCheckHTML(kind, vid) {
  var key = 'mock:' + vid + ':' + kind;
  var text = state.drafts[key] || '';
  if (!text.trim()) return '<div class="callout warn"><span class="ico">✍️</span><span>Сначала напиши текст в поле выше.</span></div>';
  var checks = kind === 'letter' ? letterChecks(text) : essayChecks(text);
  var ok = checks.filter(function (c) { return c.ok; }).length;
  var all = ok === checks.length;
  if (all) markDone(key);
  return '<div class="card card-pad" data-all="' + (all ? '1' : '0') + '"><div class="row row-between mb-12"><div class="card-title" style="margin:0"><span class="ico">📋</span>Автопроверка</div><span class="tag ' + (all ? 'tag-ok' : 'tag-c') + '">' + ok + ' из ' + checks.length + '</span></div>' +
    checks.map(function (c) {
      return '<div class="ex-fb-item ' + (c.ok ? 'ok' : '') + '" style="margin-top:8px"><span class="ex-fb-ico">' + (c.ok ? '✓' : '○') + '</span><div class="ex-fb-body"><b>' + c.label + '</b>' + (c.ok ? '' : '<div class="why">' + c.hint + '</div>') + '</div></div>';
    }).join('') +
    '<div class="counter-msg mt-12">Проверка структуры и объёма. Лексику и грамматику перечитай самостоятельно.</div></div>';
}
function viewMock() {
  var v = mockVariant();
  var sum = mockSummary(v);
  var letters = v.writing;
  var essayTask = { kind: 'table', title: 'Задание 38. Эссе по таблице', topic: letters.essayTopic, question: letters.essayQuestion, audience: letters.essayAudience, data: letters.essayData };
  var letterKey = 'mock:' + v.id + ':letter', essayKey = 'mock:' + v.id + ':essay';
  var letterCfg = { title: '✍️ Задание 37. Электронное письмо', lo: 100, hi: 140, min: 90, max: 154, placeholder: 'Dear Ben,\n\nThanks for your email…' };
  var essayCfg = { title: '✍️ Задание 38. Эссе по таблице', lo: 200, hi: 250, min: 180, max: 275, placeholder: 'Nowadays, …\n\nAccording to the table, …', areaClass: 'essay-area' };

  var speakingMap = [
    { n: 1, title: 'Чтение текста вслух', desc: 'Таймер 1,5 + 2 минуты, подсветка сложных слов', href: '#/speaking/1' },
    { n: 2, title: 'Четыре вопроса по объявлению', desc: '20 секунд на вопрос, проверка порядка слов', href: '#/speaking/2' },
    { n: 3, title: 'Интервью: 5 вопросов', desc: 'Ответы из 2–3 предложений, 40 секунд на реплику', href: '#/speaking/3' },
    { n: 4, title: 'Монолог по проекту', desc: '12–15 фраз, подготовка 2,5 минуты, ответ 3 минуты', href: '#/speaking/4' }
  ];
  var speakingRows = speakingMap.map(function (s) {
    var key = 'mock:' + v.id + ':sp:' + s.n;
    var done = !!state.done[key];
    return '<div class="card card-pad card-soft" style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between">' +
      '<div style="min-width:220px;flex:1"><b>Задание ' + s.n + '. ' + s.title + '</b><div class="card-sub">' + s.desc + '</div></div>' +
      '<div class="row"><a class="btn btn-soft btn-sm" href="' + s.href + '">Тренироваться →</a>' +
      '<button type="button" class="btn ' + (done ? 'btn-green' : 'btn-ghost') + ' btn-sm" data-action="toggle-done" data-key="' + key + '" data-offlabel="Отметить выполненным">' + (done ? '✓ Выполнено' : 'Отметить выполненным') + '</button></div></div>';
  }).join('');

  var accs =
    accordionHTML({
      key: 'mockacc:' + v.id + ':g', icon: '⏳', title: 'Задания 19–24. Грамматика', open: true,
      meta: '<span class="card-sub">' + sum.gSolved + ' / ' + v.grammar.gaps.length + ' · 6 баллов</span>',
      body: '<div class="mt-12">' + exerciseHTML({
        exKey: 'mock:' + v.id + ':g', item: { instruction: v.grammar.instruction, gaps: v.grammar.gaps },
        doneKey: function (g) { return 'mock:' + v.id + ':g:' + g.num; }
      }) + '</div>'
    }) +
    accordionHTML({
      key: 'mockacc:' + v.id + ':wf', icon: '🧱', title: 'Задания 25–29. Словообразование', open: false,
      meta: '<span class="card-sub">' + sum.wfSolved + ' / ' + v.wordFormation.gaps.length + ' · 5 баллов</span>',
      body: '<div class="mt-12">' + exerciseHTML({
        exKey: 'mock:' + v.id + ':wf', item: { instruction: v.wordFormation.instruction, gaps: v.wordFormation.gaps },
        doneKey: function (g) { return 'mock:' + v.id + ':wf:' + g.num; }
      }) + '</div>'
    }) +
    accordionHTML({
      key: 'mockacc:' + v.id + ':lx', icon: '🎯', title: 'Задания 30–36. Лексика', open: false,
      meta: '<span class="card-sub">' + sum.lxSolved + ' / ' + v.lexis.gaps.length + ' · 7 баллов</span>',
      body: '<div class="mt-12">' + exerciseHTML({
        exKey: 'mock:' + v.id + ':lx', item: { instruction: v.lexis.instruction, gaps: v.lexis.gaps },
        doneKey: function (g) { return 'mock:' + v.id + ':lx:' + g.num; }
      }) + '</div>'
    }) +
    accordionHTML({
      key: 'mockacc:' + v.id + ':letter', icon: '✉️', title: 'Задание 37. Электронное письмо', open: false,
      meta: '<span class="card-sub">' + (sum.letterDone ? '✓ выполнено' : '6 баллов') + '</span>',
      body: '<div class="mt-12"><div class="ex-instruction" style="white-space:pre-wrap;font-size:14px">' + esc(letters.letterPrompt) + '</div>' +
        '<div class="card card-pad card-soft mt-12"><div class="card-sub mb-8" style="font-weight:700;color:var(--ink-2)">Проверь себя по аспектам содержания</div><ol style="font-size:14px;color:var(--ink-2);padding-left:1.15em">' + letters.letterPlan.map(function (p) { return '<li class="mt-8">' + esc(p) + '</li>'; }).join('') + '</ol></div>' +
        '<div class="mt-12">' + editorHTML(letterKey, letterCfg) + '</div>' +
        '<div class="row mt-12"><button type="button" class="btn btn-primary" data-action="mock-check" data-kind="letter" data-vid="' + v.id + '">🔍 Проверить письмо</button>' +
        '<button type="button" class="btn btn-ghost" data-action="clear-draft" data-key="' + letterKey + '">Очистить</button>' +
        '<button type="button" class="btn btn-ghost" data-action="toggle-done" data-key="' + letterKey + '" data-offlabel="Отметить выполненным">' + (sum.letterDone ? '✓ Выполнено' : 'Отметить выполненным') + '</button></div>' +
        '<div class="mt-12" id="mockCheck_' + v.id + '_letter"></div></div>'
    }) +
    accordionHTML({
      key: 'mockacc:' + v.id + ':essay', icon: '📝', title: 'Задание 38. Эссе по таблице', open: false,
      meta: '<span class="card-sub">' + (sum.essayDone ? '✓ выполнено' : '14 баллов') + '</span>',
      body: '<div class="mt-12"><div class="ex-instruction" style="font-size:14px"><b>Imagine that you are doing a project on ' + esc(letters.essayTopic) + '.</b> You have found some data on this issue — the results of the survey in a table. Comment on the data in the table and give your opinion on the subject of the project.<br><br>The survey question: <b>«' + esc(letters.essayQuestion) + '»</b> · Respondents: <b>' + esc(letters.essayAudience) + '</b>.</div>' +
        '<div class="grid grid-2 mt-12"><div>' + dataViewHTML(essayTask) + '</div>' +
        '<div class="card card-pad card-soft"><div class="card-sub mb-8" style="font-weight:700;color:var(--ink-2)">План ответа (5 абзацев)</div><ol style="font-size:13.5px;color:var(--ink-2);padding-left:1.15em">' + letters.essayPlan.map(function (p) { return '<li class="mt-8">' + esc(p) + '</li>'; }).join('') + '</ol></div></div>' +
        '<div class="mt-12">' + editorHTML(essayKey, essayCfg) + '</div>' +
        '<div class="row mt-12"><button type="button" class="btn btn-primary" data-action="mock-check" data-kind="essay" data-vid="' + v.id + '">🔍 Проверить эссе</button>' +
        '<button type="button" class="btn btn-ghost" data-action="clear-draft" data-key="' + essayKey + '">Очистить</button>' +
        '<button type="button" class="btn btn-ghost" data-action="toggle-done" data-key="' + essayKey + '" data-offlabel="Отметить выполненным">' + (sum.essayDone ? '✓ Выполнено' : 'Отметить выполненным') + '</button></div>' +
        '<div class="mt-12" id="mockCheck_' + v.id + '_essay"></div></div>'
    }) +
    accordionHTML({
      key: 'mockacc:' + v.id + ':sp', icon: '🎙️', title: 'Устная часть. Задания 1–4', open: false,
      meta: '<span class="card-sub">' + sum.spDone + ' / 4 · 20 баллов</span>',
      body: '<div class="mt-12 stack" style="gap:10px">' + speakingRows + '</div>'
    });

  return {
    nav: 'mock', title: 'Пробный тренажёр',
    after: function () {
      var out = document.getElementById('mockResultBox');
      if (out) out.innerHTML = mockResultHTML(v);
    },
    html:
      '<div class="page-head"><div class="page-head-text">' +
        '<span class="eyebrow">🧪 Проверка сил · мини-вариант ЕГЭ</span>' +
        '<h1 class="page-title">Пробный <em>тренажёр</em></h1>' +
        '<p class="lead">' + esc(D.mock.intro.desc) + '</p>' +
      '</div><span class="pill-stat" id="mockStepsPill">Пройдено шагов: <b>' + sum.stepsDone + ' / ' + sum.stepsTotal + '</b></span></div>' +
      '<div class="row" style="gap:6px"><span class="card-sub" style="font-weight:600">Вариант:</span>' +
        D.mock.variants.map(function (x) {
          return '<button type="button" class="chip' + (x.id === v.id ? ' active' : '') + '" data-action="mock-variant" data-vid="' + x.id + '">' + esc(x.title.replace(/^Вариант \d+\.\s*/, '')) + '</button>';
        }).join('') +
      '</div>' +
      '<div class="callout"><span class="ico">📝</span><span>' + esc(D.mock.intro.scoring) + '</span></div>' +
      '<div class="stat-grid" id="mockStatsGrid">' + mockStatsHTML(v, sum) + '</div>' +
      '<div class="card card-pad" id="mockResultBox">' + mockResultHTML(v) + '</div>' +
      '<div>' + accs + '</div>' +
      '<div class="row"><button type="button" class="btn btn-ghost" data-action="mock-reset" data-vid="' + v.id + '">↻ Сбросить ответы этого варианта</button></div>'
  };
}
function mockStatsHTML(v, sum) {
  return '<div class="stat"><div class="stat-num">' + sum.autoSolved + '<small> / ' + sum.autoTotal + '</small></div><div class="stat-label">Автопроверка 19–36</div>' + progressBar(sum.autoTotal ? sum.autoSolved / sum.autoTotal * 100 : 0) + '</div>' +
    '<div class="stat"><div class="stat-num">' + (sum.letterDone ? '✓' : '—') + '</div><div class="stat-label">Письмо, задание 37</div></div>' +
    '<div class="stat"><div class="stat-num">' + (sum.essayDone ? '✓' : '—') + '</div><div class="stat-label">Эссе, задание 38</div></div>' +
    '<div class="stat"><div class="stat-num">' + sum.spDone + '<small> / 4</small></div><div class="stat-label">Устная часть</div>' + progressBar(sum.spDone / 4 * 100) + '</div>';
}
function mockResultHTML(v) {
  var s = mockSummary(v);
  var ratio = s.autoTotal ? s.autoSolved / s.autoTotal : 0;
  var pct = Math.round(ratio * 100);
  var word = ratio >= 0.85 ? 'Отличный результат!' : ratio >= 0.65 ? 'Хорошая работа.' : ratio > 0 ? 'Есть над чем поработать.' : 'Начни с первого задания — результат появится здесь.';
  return '<div class="row row-between mb-12"><div class="card-title" style="margin:0"><span class="ico">📈</span>Результат варианта</div><span class="tag ' + (ratio >= 0.85 ? 'tag-ok' : ratio > 0 ? 'tag-w' : '') + '">' + pct + '%</span></div>' +
    '<div class="row" style="gap:18px;align-items:center">' +
      '<div class="ex-score">' + s.autoSolved + '<small> / ' + s.autoTotal + '</small></div>' +
      '<div style="flex:1;min-width:200px">' + progressBar(pct) + '<div class="card-sub mt-8">' + word + ' ' + esc(scoreWord(s.autoSolved, s.autoTotal)) + '</div></div>' +
      '<div class="row" style="gap:6px">' +
        '<span class="pill-stat">19–24: <b>' + s.gSolved + '/' + v.grammar.gaps.length + '</b></span>' +
        '<span class="pill-stat">25–29: <b>' + s.wfSolved + '/' + v.wordFormation.gaps.length + '</b></span>' +
        '<span class="pill-stat">30–36: <b>' + s.lxSolved + '/' + v.lexis.gaps.length + '</b></span>' +
      '</div>' +
    '</div>';
}

/* ============================================================
   РОУТЕР
   ============================================================ */
function resolveRoute(r) {
  var s = r.segs;
  var head = s[0] || 'home';
  var view = null;

  if (head === 'home') view = viewHome();
  else if (head === 'vocab') {
    if (!s[1]) view = viewVocabList();
    else {
      var mode = s[2] === 'cards' ? 'cards' : s[2] === 'test' ? 'test' : 'list';
      view = viewVocabTopic(s[1], mode);
    }
  }
  else if (head === 'grammar') {
    if (s[1] === 'trainer') view = viewGrammarTrainer();
    else if (s[1] === 'quiz') view = viewGrammarQuiz();
    else view = viewGrammarTables();
  }
  else if (head === 'wordformation') {
    var wm = s[1] === 'trainer' ? 'trainer' : s[1] === 'quiz' ? 'quiz' : 'theory';
    view = viewWordFormation(wm);
  }
  else if (head === 'lexis') {
    var lm = s[1] === 'partners' ? 'partners' : s[1] === 'quiz' ? 'quiz' : 'trainer';
    view = viewLexis(lm);
  }
  else if (head === 'writing') {
    if (s[1] === 'essay') {
      var em = s[2] === 'tasks' ? 'tasks' : s[2] === 'constructor' ? 'constructor' : s[2] === 'mistakes' ? 'mistakes' : 'template';
      view = viewWritingEssay(em);
    } else {
      var lm2 = s[2] === 'template' ? 'template' : s[2] === 'samples' ? 'samples' : 'constructor';
      view = viewWritingLetter(lm2);
    }
  }
  else if (head === 'speaking') view = viewSpeaking(s[1] || 1);
  else if (head === 'mock') view = viewMock();

  return view;
}

/* ============================================================
   СОБЫТИЯ
   ============================================================ */
function rerenderExercise(exKey) {
  var reg = exRegistry[exKey];
  if (!reg) return;
  var wrap = document.querySelector('[data-exercise="' + exKey + '"]');
  if (!wrap) return;
  var tmp = document.createElement('div');
  tmp.innerHTML = exerciseHTML({ exKey: exKey, item: reg.item, doneKey: reg.doneKey });
  wrap.parentNode.replaceChild(tmp.firstChild, wrap);
}
function applyQuizChoice(exKey, cardEl) {
  var reg = quizRegistry[exKey], ex = exFor(exKey);
  if (!reg || !ex.checked) return;
  var q = reg.q, chosen = Number(ex.values.chosen), ok = chosen === q.answer;
  $$('.opt', cardEl).forEach(function (btn, oi) {
    btn.disabled = true;
    btn.classList.remove('correct', 'wrong', 'dim');
    if (oi === q.answer) btn.classList.add('correct');
    else if (oi === chosen) btn.classList.add('wrong');
    else btn.classList.add('dim');
  });
  var head = $('.q-head', cardEl);
  if (head && !$('.q-tag', head)) {
    var tag = document.createElement('span');
    tag.className = 'tag q-tag ' + (ok ? 'tag-ok' : 'tag-bad');
    tag.textContent = ok ? 'верно' : 'ошибка';
    head.appendChild(tag);
  }
  var optsBox = $('.options', cardEl);
  if (optsBox && !$('.explain', cardEl)) {
    var fb = document.createElement('div');
    fb.className = 'explain ' + (ok ? 'ok' : 'bad');
    fb.innerHTML = '<b>' + (ok ? 'Верно! ' : 'Неверно. Правильный ответ — ' + esc(q.options[q.answer]) + '. ') + '</b>' + q.explain;
    optsBox.insertAdjacentElement('afterend', fb);
  }
}
function updateDoneButtons(key, now) {
  $$('[data-action="toggle-done"][data-key="' + key + '"]').forEach(function (b) {
    b.textContent = now ? '✓ Выполнено' : (b.dataset.offlabel || 'Отметить выполненным');
    if (b.classList.contains('btn-ghost') || b.classList.contains('btn-green')) {
      b.classList.toggle('btn-green', now);
      b.classList.toggle('btn-ghost', !now);
    }
  });
}
function afterExerciseChange(exKey) {
  updateSolvedPills();
  updateChrome();
  if (exKey.indexOf('mock:') === 0) {
    var reg = exRegistry[exKey];
    var wrap = document.querySelector('[data-exercise="' + exKey + '"]');
    if (reg && wrap) {
      var acc = wrap.closest('.accordion');
      var sub = acc && acc.querySelector('.acc-meta .card-sub');
      if (sub) {
        var ex = exFor(exKey);
        var n = reg.item.gaps.filter(function (g) { return isGapRight(g, ex.values[g.num] == null ? '' : ex.values[g.num]); }).length;
        sub.textContent = n + ' / ' + reg.item.gaps.length;
      }
    }
    var out = document.getElementById('mockResultBox');
    if (out) out.innerHTML = mockResultHTML(mockVariant());
  }
}
function revealToggle(btn) {
  var el = document.getElementById(btn.dataset.target);
  if (!el) return;
  el.hidden = !el.hidden;
  var off = btn.dataset.offtext || btn.textContent;
  if (!btn.dataset.offtext) btn.dataset.offtext = off;
  btn.textContent = el.hidden ? btn.dataset.offtext : 'Скрыть';
}
function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () { toast('Скопировано: «' + text.slice(0, 48) + (text.length > 48 ? '…' : '') + '»'); }, function () { fallbackCopy(text); });
  } else fallbackCopy(text);
}
function fallbackCopy(text) {
  var ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); toast('Скопировано в буфер обмена'); } catch (e) { toast('Не удалось скопировать'); }
  document.body.removeChild(ta);
}

function bindEvents() {
  document.addEventListener('click', function (e) {
    // чипы-фильтры словаря
    var vf = e.target.closest('[data-vfilter]');
    if (vf) {
      var r = parseHash();
      if (r.segs[0] === 'vocab' && r.segs[1]) {
        ui.vocabFilter = vf.dataset.vfilter;
        updateVocabChips(r.segs[1]);
        renderVocabWords(r.segs[1]);
        return;
      }
    }
    var tbtn = e.target.closest('[data-taction]');
    if (tbtn) { timerAction(tbtn, tbtn.dataset.taction, tbtn.dataset.phase); return; }
    var t = e.target.closest('[data-action]');
    if (!t) return;
    var a = t.dataset.action;
    switch (a) {
      case 'acc-toggle': toggleAcc(t); break;
      case 'go': { e.preventDefault(); go(t.dataset.href); break; }
      case 'search-open': openSearchItem(Number(t.dataset.idx)); break;
      case 'word-toggle': {
        var topic = t.dataset.topic, idx = Number(t.dataset.idx);
        var next = wordStatus(topic, idx) === 'known' ? 'new' : 'known';
        setWordStatus(topic, idx, next);
        var item = t.closest('.word-item');
        if (item) { item.classList.toggle('known', next === 'known'); t.textContent = next === 'known' ? '★' : '☆'; }
        updateVocabChips(topic);
        if (ui.vocabFilter !== 'all') renderVocabWords(topic);
        var r2 = parseHash();
        if (r2.segs[0] === 'vocab' && r2.segs[1] && r2.segs[1] !== 'cards') {
          var tt = findTopic(r2.segs[1]);
          if (tt) {
            var known = knownWordsIn(tt);
            var lbl = document.getElementById('topicKnownLabel');
            if (lbl) lbl.textContent = known + ' / ' + tt.words.length;
            var bar = document.getElementById('topicKnownBar');
            if (bar) bar.style.width = Math.round(known / tt.words.length * 100) + '%';
          }
        }
        break;
      }
      case 'vocab-reset': {
        var rr = parseHash();
        if (rr.segs[1]) {
          var tp = findTopic(rr.segs[1]);
          if (tp) tp.words.forEach(function (_, i) { setWordStatus(tp.id, i, 'new'); });
          refresh(true);
          toast('Статусы темы сброшены');
        }
        break;
      }
      case 'flash-flip': flashFlip(); break;
      case 'flash-answer': flashAnswer(t.dataset.val); break;
      case 'flash-mode': flashSetMode(t.dataset.mode); break;
      case 'flash-all': flashStart(flash.topicId, 'all'); break;
      case 'flash-review': flashStart(flash.topicId, 'review'); break;
      case 'vtest-choose': vocabTestChoose(Number(t.dataset.opt)); break;
      case 'vtest-next': vocabTestNext(); break;
      case 'vtest-restart': vocabTestStart(vocabTest.topicId); break;
      case 'vtest-mark-review': {
        if (vocabTest) {
          var q = vocabTest.questions[vocabTest.idx];
          setWordStatus(vocabTest.topicId, q.wordIdx, 'review');
          toast('Слово добавлено в «Повторить»');
          t.disabled = true; t.textContent = '↺ Добавлено в «Повторить»';
        }
        break;
      }
      case 'ex-check': { var k = t.dataset.ex; doExCheck(k); rerenderExercise(k); updateChrome(); afterExerciseChange(k); break; }
      case 'ex-retry': { var k2 = t.dataset.ex; doExRetry(k2); rerenderExercise(k2); afterExerciseChange(k2); break; }
      case 'ex-reveal': { var k3 = t.dataset.ex; doExReveal(k3); rerenderExercise(k3); break; }
      case 'ex-reset': { var k4 = t.dataset.ex; doExReset(k4); rerenderExercise(k4); afterExerciseChange(k4); break; }
      case 'quiz-choose': {
        var qk = t.dataset.ex, opt = Number(t.dataset.opt);
        var qreg = quizRegistry[qk], qex = exFor(qk);
        if (!qreg || qex.checked) break;
        qex.values.chosen = opt; qex.checked = true;
        var qok = opt === qreg.q.answer;
        if (qok) markDone(qreg.doneKey);
        recordAnswer(qok ? 1 : 0, 1);
        persistSoon();
        var card = t.closest('[data-qid]');
        if (card) applyQuizChoice(qk, card);
        updateSolvedPills();
        updateChrome();
        break;
      }
      case 'toggle-done': {
        var dk = t.dataset.key;
        var now = !state.done[dk];
        toggleDone(dk);
        updateDoneButtons(dk, now);
        updateSolvedPills();
        toast(now ? 'Засчитано в прогресс' : 'Отметка снята');
        break;
      }
      case 'insert-cliche': {
        var akey = activeEditorKey();
        if (t.dataset.kind === 'essay' && akey && akey.indexOf('essay:') === 0) akey = 'essay:' + ui.essayTaskId;
        else if (t.dataset.kind === 'letter' && akey && akey.indexOf('letter:') === 0) akey = 'letter:' + ui.letterTaskId;
        if (akey) {
          var inserted = insertIntoDraft(akey, t.dataset.text);
          toast(inserted ? 'Клише вставлено в текст' : 'Фраза добавлена в черновик — открой конструктор');
        } else copyText(t.dataset.text);
        break;
      }
      case 'insert-wordcount': {
        var wk = activeEditorKey();
        if (!wk) break;
        insertIntoDraft(wk, '— Подсчёт слов: ' + countWords(state.drafts[wk] || '') + ' —', 'end');
        toast('Подсчёт слов добавлен в конец текста');
        break;
      }
      case 'copy-text': copyText(t.dataset.text); break;
      case 'letter-task': ui.letterTaskId = t.dataset.task; refresh(true); break;
      case 'essay-task': ui.essayTaskId = t.dataset.task; refresh(true); break;
      case 'letter-use-task': ui.letterTaskId = t.dataset.task; go('#/writing/letter'); break;
      case 'essay-use-task': ui.essayTaskId = t.dataset.task; go('#/writing/essay/constructor'); break;
      case 'letter-check': renderLetterCheck(); break;
      case 'essay-check': renderEssayCheck(); break;
      case 'essay-copy-step': {
        var stepNum = Number(t.dataset.step);
        var plan = D.writing.essay.plan.filter(function (p) { return p.n === stepNum; })[0];
        if (!plan) break;
        var ekey = 'essay:' + ui.essayTaskId;
        if (document.querySelector('.textarea[data-draft="' + ekey + '"]')) {
          insertIntoDraft(ekey, plan.example);
          toast('Абзац-образец вставлен — замени факты и цифры своими');
        } else {
          go('#/writing/essay/constructor');
          setTimeout(function () { insertIntoDraft(ekey, plan.example); toast('Абзац-образец вставлен в конструктор'); }, 380);
        }
        break;
      }
      case 'clear-draft': {
        var ck = t.dataset.key;
        delete state.drafts[ck];
        persist();
        var ta = document.querySelector('.textarea[data-draft="' + ck + '"]');
        if (ta) { ta.value = ''; updateCounterFor(ta); }
        var out1 = document.getElementById('letterCheckOut'); if (out1) out1.innerHTML = '';
        var out2 = document.getElementById('essayCheckOut'); if (out2) out2.innerHTML = '';
        toast('Черновик очищен');
        break;
      }
      case 'hl-toggle': toggleHl(t); break;
      case 'mini-timer': toggleMiniTimer(t); break;
      case 'reveal': revealToggle(t); break;
      case 'mock-variant': mockVariantId = t.dataset.vid; refresh(true); break;
      case 'mock-check': {
        var kind = t.dataset.kind, vid = t.dataset.vid;
        var box = document.getElementById('mockCheck_' + vid + '_' + kind);
        if (box) {
          box.innerHTML = mockCheckHTML(kind, vid);
          var resCard = box.querySelector('[data-all]');
          if (resCard && resCard.dataset.all === '1') {
            var acc = box.closest('.accordion');
            var sub = acc && acc.querySelector('.acc-meta .card-sub');
            if (sub) sub.textContent = '✓ выполнено';
          }
        }
        updateSolvedPills();
        updateChrome();
        break;
      }
      case 'mock-reset': {
        var v = t.dataset.vid;
        Object.keys(state.done).forEach(function (k) {
          if (k.indexOf('mock:' + v + ':') === 0) delete state.done[k];
        });
        Object.keys(exState).forEach(function (k) {
          if (k.indexOf('mock:' + v + ':') === 0) delete exState[k];
        });
        persist();
        refresh(true);
        toast('Ответы варианта сброшены');
        break;
      }
      case 'reset-progress': {
        if (window.confirm('Сбросить весь прогресс: выученные слова, решённые задания и черновики? Это действие нельзя отменить.')) {
          try { localStorage.removeItem(STORAGE_KEY); } catch (err) { /* ignore */ }
          state.done = {}; state.words = {}; state.drafts = {}; state.checklist = {}; state.stats = { correct: 0, total: 0 };
          exState = {}; accOpen = {}; flash = null; vocabTest = null;
          Object.keys(timers).forEach(function (k) { delete timers[k]; });
          persist();
          go('#/home');
          refresh();
          toast('Прогресс сброшен');
        }
        break;
      }
      case 'theme': toggleTheme(); break;
      case 'open-search': openSearch(); break;
      case 'close-search': closeSearch(); break;
      case 'toggle-nav': document.body.classList.toggle('nav-open'); break;
      case 'close-nav': document.body.classList.remove('nav-open'); break;
      case 'flash-toggle': flashFlip(); break;
    }
  });

  document.addEventListener('input', function (e) {
    var el = e.target;
    if (el.id === 'searchInput') { renderSearchResults(el.value); return; }
    if (el.matches && el.matches('input[data-ex][data-gap]')) {
      var exKey = el.dataset.ex;
      var ex = exFor(exKey);
      ex.values[el.dataset.gap] = el.value;
      el.style.width = gapInputWidth(el.value) + 'px';
      return;
    }
    if (el.matches && el.matches('textarea[data-draft]')) {
      var key = el.dataset.draft;
      state.drafts[key] = el.value;
      persistSoon();
      updateCounterFor(el);
    }
  });

  document.addEventListener('change', function (e) {
    var el = e.target;
    if (el.matches && el.matches('select[data-ex][data-gap]')) {
      var ex = exFor(el.dataset.ex);
      ex.values[el.dataset.gap] = el.value;
      return;
    }
    if (el.matches && el.matches('input[data-action="checklist-toggle"]')) {
      var key = el.dataset.check;
      state.checklist[key] = el.checked;
      persist();
      var wrap = el.closest('.check-item');
      if (wrap) wrap.classList.toggle('checked', el.checked);
    }
  });

  document.addEventListener('focusin', function (e) {
    var el = e.target;
    if (el.matches && el.matches('textarea[data-draft]')) {
      var key = el.dataset.draft;
      if (key.indexOf('mock:') === 0) ui.mockEditor = key;
    }
  });

  // клик по карточке-перевороту
  document.addEventListener('click', function (e) {
    var card = e.target.closest('#flashCard');
    if (card && !e.target.closest('[data-action]')) flashFlip();
  });

  // клик по фону модального окна
  document.addEventListener('mousedown', function (e) {
    var modal = document.getElementById('searchModal');
    if (modal && e.target === modal) closeSearch();
  });

  document.addEventListener('keydown', function (e) {
    var modalOpen = document.getElementById('searchModal') && document.getElementById('searchModal').classList.contains('open');
    var tag = (e.target.tagName || '').toLowerCase();
    var typing = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable;

    if ((e.key === 'k' || e.key === 'K' || e.key === 'л' || e.key === 'Л') && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      if (modalOpen) closeSearch(); else openSearch();
      return;
    }
    if (modalOpen) {
      if (e.key === 'Escape') { e.preventDefault(); closeSearch(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); moveSearchSel(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); moveSearchSel(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); openSearchItem(searchSel); }
      return;
    }
    if (typing) return;
    if (e.key === '/' ) { e.preventDefault(); openSearch(); return; }
    if (flash && !flash.done && location.hash.indexOf('/cards') !== -1) {
      if (e.key === ' ') { e.preventDefault(); flashFlip(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); if (flash.flipped) flashAnswer('review'); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); if (flash.flipped) flashAnswer('known'); }
    }
  });

  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onChange = function () { if (state.theme === 'auto') applyTheme(); };
    if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) persist();
    else { Object.keys(timers).forEach(function (k) { timers[k].lastTick = Date.now(); }); }
  });
}

/* ============================================================
   СТАРТ
   ============================================================ */
function initApp() {
  applyTheme();
  buildSidebar();
  bindEvents();
  if (!location.hash) {
    try { history.replaceState(null, '', '#/home'); } catch (e) { location.hash = '#/home'; }
  }
  window.addEventListener('hashchange', function () { render(); });
  render();
  updateChrome();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
else initApp();
