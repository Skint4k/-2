/* ============================================================
   CORE: состояние, прогресс, таймеры, счётчики слов,
   поиск, общие компоненты тренажёров и модальное окно
   ============================================================ */
var D = window.EGE_DATA;

var STORAGE_KEY = 'ege-en-trainer-v1';
var saved = {};
try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {}; } catch (e) { saved = {}; }

var state = {
  theme: saved.theme || 'auto',
  done: saved.done || {},
  words: saved.words || {},
  drafts: saved.drafts || {},
  checklist: saved.checklist || {},
  stats: saved.stats || { correct: 0, total: 0 },
  lastRoute: saved.lastRoute || '#/home'
};

var ui = {
  vocabFilter: 'all',
  wordQuery: '',
  letterTaskId: D.writing.letter.tasks[0].id,
  essayTaskId: D.writing.essay.tasks[0].id,
  pendingFocus: null
};
var exState = {};
var accOpen = {};
var exRegistry = {};
var quizRegistry = {};
var flash = null;
var vocabTest = null;
var qtPassed = {};
var mockVariantId = D.mock.variants[0].id;

/* ---------------- утилиты ---------------- */
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function $(sel, root) { return (root || document).querySelector(sel); }
function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
function sum(arr, fn) { return arr.reduce(function (n, x) { return n + fn(x); }, 0); }
function shuffle(a) {
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
function plural(n, one, few, many) {
  var n10 = n % 10, n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return one;
  if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return few;
  return many;
}
function fmtTime(sec) {
  sec = Math.max(0, Math.ceil(sec));
  var m = Math.floor(sec / 60), s = sec % 60;
  return m + ':' + String(s).padStart(2, '0');
}

/* ---------------- сохранение ---------------- */
var persistTimer = null;
function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      theme: state.theme, done: state.done, words: state.words, drafts: state.drafts,
      checklist: state.checklist, stats: state.stats, lastRoute: state.lastRoute
    }));
  } catch (e) { /* хранилище недоступно — просто работаем без сохранения */ }
}
function persistSoon() { clearTimeout(persistTimer); persistTimer = setTimeout(persist, 350); }

/* ---------------- прогресс ---------------- */
var wordTotal = sum(D.vocab, function (t) { return t.words.length; });
var totals = {
  vocab: wordTotal,
  grammar: sum(D.grammar.transformationSets, function (s) { return s.gaps.length; }) + D.grammar.rulesQuiz.length,
  wf: sum(D.wordFormation.sets, function (s) { return s.gaps.length; }) + D.wordFormation.quiz.length,
  lexis: sum(D.lexis.sets, function (s) { return s.gaps.length; }) + D.lexis.quiz.length,
  writing: D.writing.letter.tasks.length + D.writing.essay.tasks.length + D.writing.essay.statsQuiz.length,
  speaking: D.speaking.reading.texts.length + D.speaking.questions.tasks.length + D.speaking.interview.cards.length + D.speaking.project.templates.length,
  mock: sum(D.mock.variants, function (v) {
    return v.grammar.gaps.length + v.wordFormation.gaps.length + v.lexis.gaps.length + 3;
  })
};
var totalAll = totals.vocab + totals.grammar + totals.wf + totals.lexis + totals.writing + totals.speaking + totals.mock;

function moduleOf(key) {
  if (!key) return '';
  if (key.indexOf('mock:') === 0) return 'mock';
  if (key.indexOf('w:') === 0 || key.indexOf('test:') === 0) return 'vocab';
  if (key.indexOf('g:') === 0 || key.indexOf('gq:') === 0) return 'grammar';
  if (key.indexOf('wf:') === 0 || key.indexOf('wfq:') === 0) return 'wf';
  if (key.indexOf('lx:') === 0 || key.indexOf('lxq:') === 0) return 'lexis';
  if (key.indexOf('letter:') === 0 || key.indexOf('essay:') === 0 || key.indexOf('essayq:') === 0) return 'writing';
  if (key.indexOf('rt:') === 0 || key.indexOf('qt:') === 0 || key.indexOf('iv:') === 0 || key.indexOf('pt:') === 0) return 'speaking';
  return '';
}
var SURPLUS_PREFIXES = ['iv:', 'rt:', 'qt:'];
function isSurplusKey(k) { return SURPLUS_PREFIXES.indexOf(k.slice(0, 3)) === 0; }
function doneIn(mod) {
  var n = 0;
  for (var k in state.done) {
    if (!state.done[k] || moduleOf(k) !== mod) continue;
    if (isSurplusKey(k)) continue;
    n++;
  }
  return n;
}
function overallDone() {
  var n = 0;
  for (var k in state.done) {
    if (!state.done[k] || isSurplusKey(k)) continue;
    n++;
  }
  return n;
}
function markDone(key) {
  if (!state.done[key]) { state.done[key] = true; persist(); updateChrome(); }
}
function unmarkDone(key) {
  if (state.done[key]) { delete state.done[key]; persist(); updateChrome(); }
}
function toggleDone(key) { if (state.done[key]) unmarkDone(key); else markDone(key); }
function recordAnswer(correctCount, totalCount) {
  state.stats.correct += correctCount;
  state.stats.total += totalCount;
  persistSoon();
}

/* слова */
function wordKey(topicId, i) { return topicId + ':' + i; }
function wordStatus(topicId, i) { return state.words[wordKey(topicId, i)] || 'new'; }
function setWordStatus(topicId, i, status) {
  var k = wordKey(topicId, i), dk = 'w:' + k;
  if (status === 'known') {
    state.words[k] = 'known'; state.done[dk] = true;
  } else if (status === 'review') {
    state.words[k] = 'review'; delete state.done[dk];
  } else {
    delete state.words[k]; delete state.done[dk];
  }
  persist(); updateChrome();
}
function knownWordsIn(topic) {
  var n = 0;
  topic.words.forEach(function (_, i) { if (wordStatus(topic.id, i) === 'known') n++; });
  return n;
}
function knownWordsTotal() {
  return sum(D.vocab, knownWordsIn);
}
function findTopic(id) {
  for (var i = 0; i < D.vocab.length; i++) if (D.vocab[i].id === id) return D.vocab[i];
  return null;
}

/* ---------------- тема ---------------- */
function applyTheme() {
  var t = state.theme;
  if (t === 'auto') {
    t = (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }
  document.documentElement.setAttribute('data-theme', t);
  updateThemeBtn();
}
function updateThemeBtn() {
  var b = document.getElementById('themeBtn');
  if (!b) return;
  var dark = document.documentElement.getAttribute('data-theme') === 'dark';
  b.innerHTML = dark ? '☀️ <span class="lbl">Светлая</span>' : '🌙 <span class="lbl">Тёмная</span>';
  b.setAttribute('aria-label', dark ? 'Включить светлую тему' : 'Включить тёмную тему');
}
function toggleTheme() {
  var cur = document.documentElement.getAttribute('data-theme');
  state.theme = cur === 'dark' ? 'light' : 'dark';
  persist();
  applyTheme();
  toast(state.theme === 'dark' ? 'Тёмная тема включена' : 'Светлая тема включена');
}

/* ---------------- тост ---------------- */
var toastTimer = null;
function toast(msg) {
  var el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2500);
}

/* ---------------- таймеры ---------------- */
var timers = {};
var timerLoop = null;

function initTimersIn(root) {
  $$('.timer[data-timer]', root || document).forEach(function (el) {
    var key = el.dataset.timer;
    if (!timers[key]) {
      var phases = (el.dataset.seconds || '60').split(',').map(function (n) { return Number(n) || 60; });
      var labels = (el.dataset.labels || 'Таймер').split('|');
      while (labels.length < phases.length) labels.push('Этап ' + (labels.length + 1));
      timers[key] = {
        phases: phases, labels: labels, phase: 0, remaining: phases[0],
        running: false, finished: false, doneKey: el.dataset.donekey || null, lastTick: Date.now()
      };
    }
    syncTimerEl(el);
  });
}
function syncTimerEl(el) {
  var key = el.dataset.timer, t = timers[key];
  if (!t) return;
  var disp = $('.timer-display', el), lab = $('.timer-label', el), btn = $('[data-taction="toggle"]', el);
  if (disp) disp.textContent = fmtTime(t.remaining);
  if (lab) lab.textContent = t.labels[t.phase] || '';
  el.classList.toggle('running', t.running);
  el.classList.toggle('warn', t.running && !t.finished && t.remaining <= 10);
  el.classList.toggle('done', t.finished);
  if (btn) {
    if (t.finished) btn.textContent = '↻ Ещё раз';
    else if (t.running) btn.textContent = '⏸ Пауза';
    else btn.textContent = t.remaining < t.phases[t.phase] ? '▶ Продолжить' : '▶ Старт';
  }
  $$('[data-taction="phase"]', el).forEach(function (b) {
    b.classList.toggle('active', Number(b.dataset.phase) === t.phase);
  });
}
function tickTimers() {
  var now = Date.now(), any = false;
  Object.keys(timers).forEach(function (key) {
    var t = timers[key];
    if (t.running) {
      any = true;
      var dt = Math.min(1.2, (now - t.lastTick) / 1000);
      t.lastTick = now;
      t.remaining -= dt;
      if (t.remaining <= 0) {
        if (t.phase < t.phases.length - 1) {
          t.phase++;
          t.remaining = t.phases[t.phase];
          toast('Этап «' + (t.labels[t.phase] || 'дальше') + '» — время пошло');
        } else {
          t.remaining = 0; t.running = false; t.finished = true;
          if (t.doneKey) markDone(t.doneKey);
          toast('Время вышло!');
        }
      }
    }
    $$('.timer[data-timer="' + key + '"]').forEach(syncTimerEl);
  });
  if (!any && timerLoop) { clearInterval(timerLoop); timerLoop = null; }
}
function ensureTimerLoop() { if (!timerLoop) timerLoop = setInterval(tickTimers, 200); }
function timerAction(el, action, phase) {
  var wrap = el.closest('[data-timer]');
  if (!wrap) return;
  var t = timers[wrap.dataset.timer];
  if (!t) return;
  if (action === 'toggle') {
    if (t.finished) {
      t.phase = 0; t.remaining = t.phases[0]; t.finished = false; t.running = true;
    } else if (t.running) {
      t.running = false;
    } else {
      t.running = true;
      if (t.remaining <= 0) t.remaining = t.phases[t.phase];
    }
    t.lastTick = Date.now();
    ensureTimerLoop();
  } else if (action === 'reset') {
    t.phase = 0; t.remaining = t.phases[0]; t.running = false; t.finished = false;
  } else if (action === 'phase') {
    t.phase = Math.max(0, Math.min(t.phases.length - 1, Number(phase) || 0));
    t.remaining = t.phases[t.phase];
    t.running = false; t.finished = false;
  }
  syncTimerEl(wrap);
}
function timerHTML(opts) {
  var phases = opts.phases.join(','), labels = opts.labels.join('|');
  var chips = '';
  if (opts.phases.length > 1) {
    chips = opts.labels.map(function (l, i) {
      return '<button type="button" class="chip" data-taction="phase" data-phase="' + i + '">' + esc(l) + ' · ' + fmtTime(opts.phases[i]) + '</button>';
    }).join('');
  }
  return '<div class="timer" data-timer="' + esc(opts.key) + '" data-seconds="' + phases + '" data-labels="' + esc(labels) + '"' + (opts.doneKey ? ' data-donekey="' + esc(opts.doneKey) + '"' : '') + '>' +
    '<div><div class="timer-label">' + esc(opts.title || 'Таймер') + '</div><div class="timer-display">' + fmtTime(opts.phases[0]) + '</div></div>' +
    '<div class="timer-actions"><button type="button" class="btn btn-primary btn-sm" data-taction="toggle">▶ Старт</button>' +
    '<button type="button" class="btn btn-ghost btn-sm" data-taction="reset">Сброс</button></div>' +
    (chips ? '<div class="timer-chips" style="width:100%">' + chips + '</div>' : '') +
    (opts.note ? '<div class="counter-msg" style="width:100%">' + esc(opts.note) + '</div>' : '') +
    '</div>';
}
var miniTimers = {};
function toggleMiniTimer(btn) {
  var key = btn.dataset.minitimer;
  if (miniTimers[key]) {
    clearInterval(miniTimers[key].id);
    delete miniTimers[key];
    btn.classList.remove('btn-danger-soft');
    btn.textContent = btn.dataset.label || '⏱ Таймер';
    return;
  }
  if (!btn.dataset.label) btn.dataset.label = btn.textContent;
  var total = Number(btn.dataset.sec) || 40, left = total;
  btn.classList.add('btn-danger-soft');
  btn.textContent = '⏱ ' + fmtTime(left) + ' — идёт ответ';
  miniTimers[key] = {
    id: setInterval(function () {
      left -= 1;
      if (left <= 0) {
        clearInterval(miniTimers[key].id);
        delete miniTimers[key];
        btn.classList.remove('btn-danger-soft');
        btn.textContent = '⏱ Время вышло — ещё раз';
      } else {
        btn.textContent = '⏱ ' + fmtTime(left) + ' — идёт ответ';
      }
    }, 1000)
  };
}
function clearMiniTimers() {
  Object.keys(miniTimers).forEach(function (k) { clearInterval(miniTimers[k].id); });
  miniTimers = {};
}

/* ---------------- подсчёт слов и редактор ---------------- */
function countWords(text) {
  if (!text) return 0;
  var m = String(text).match(/[A-Za-z0-9]+(?:[-'’\/][A-Za-z0-9]+)*%?/g);
  return m ? m.length : 0;
}
function counterInfo(words, cfg) {
  var lo = cfg.lo, hi = cfg.hi, min = cfg.min, max = cfg.max, cls, msg;
  if (words === 0) {
    cls = '';
    msg = 'Счётчик считает слова по правилам ЕГЭ: числительные цифрами, «25%», слова через дефис и «he/she» — одно слово.';
  } else if (words < min) {
    cls = 'low';
    msg = 'Мало: менее ' + min + ' слов — работа не проверяется (0 баллов).';
  } else if (words < lo) {
    cls = 'near';
    msg = 'Чуть короче нормы: до ' + lo + ' слов не хватает ' + (lo - words) + '. Такой объём проверяется, но лучше дополнить.';
  } else if (words <= hi) {
    cls = 'ok';
    msg = 'Объём в норме: ' + lo + '–' + hi + ' слов.';
  } else if (words <= max) {
    cls = 'near';
    msg = 'Чуть длиннее нормы: сократи на ' + (words - hi) + ' ' + plural(words - hi, 'слово', 'слова', 'слов') + ', иначе эксперт может отсечь часть текста.';
  } else {
    cls = 'high';
    msg = 'Слишком много: проверяются только первые ' + hi + ' слов — всё, что дальше, эксперт не увидит.';
  }
  return { cls: cls, msg: msg };
}
function editorHTML(key, cfg) {
  var val = state.drafts[key] || '';
  var words = countWords(val);
  var info = counterInfo(words, cfg);
  var pct = Math.min(100, Math.round(words / cfg.max * 100));
  var loPct = Math.round(cfg.lo / cfg.max * 100), hiPct = Math.round(cfg.hi / cfg.max * 100);
  return '<div class="editor-shell" data-editor="' + esc(key) + '">' +
    '<div class="editor-head">' + cfg.title + '</div>' +
    '<textarea class="textarea ' + (cfg.areaClass || '') + '" data-draft="' + esc(key) + '" data-lo="' + cfg.lo + '" data-hi="' + cfg.hi + '" data-min="' + cfg.min + '" data-max="' + cfg.max + '" placeholder="' + esc(cfg.placeholder || '') + '" spellcheck="false">' + esc(val) + '</textarea>' +
    '<div class="editor-foot">' +
      '<div class="word-counter ' + info.cls + '"><b data-wcnum>' + words + '</b><span>слов · норма ' + cfg.lo + '–' + cfg.hi + '</span></div>' +
      '<div class="editor-bar ' + info.cls + '"><i data-wcbar style="width:' + pct + '%"></i><span class="editor-marks" style="left:' + loPct + '%"></span><span class="editor-marks" style="left:' + hiPct + '%"></span></div>' +
      '<div class="counter-msg ' + info.cls + '" data-wcmsg>' + esc(info.msg) + '</div>' +
    '</div>' +
  '</div>';
}
function updateCounterFor(textarea) {
  var key = textarea.dataset.draft;
  var shell = textarea.closest('.editor-shell');
  if (!shell) return;
  var cfg = { lo: +textarea.dataset.lo, hi: +textarea.dataset.hi, min: +textarea.dataset.min, max: +textarea.dataset.max };
  var words = countWords(textarea.value);
  var info = counterInfo(words, cfg);
  var num = $('[data-wcnum]', shell), bar = $('[data-wcbar]', shell), msg = $('[data-wcmsg]', shell);
  if (num) num.textContent = words;
  if (bar) bar.style.width = Math.min(100, Math.round(words / cfg.max * 100)) + '%';
  if (msg) { msg.textContent = info.msg; msg.className = 'counter-msg ' + info.cls; }
  var wc = $('.word-counter', shell); if (wc) wc.className = 'word-counter ' + info.cls;
  var eb = $('.editor-bar', shell); if (eb) eb.className = 'editor-bar ' + info.cls;
  // если текст изменился — убираем старый результат проверки
  var res = $('.editor-result[data-result="' + key + '"]');
  if (res && res.dataset.stale !== '1') { res.dataset.stale = '1'; }
}
function activeEditorKey() {
  var r = parseHash();
  if (r.segs[0] === 'writing') return (r.segs[1] === 'essay' ? 'essay:' : 'letter:') + (r.segs[1] === 'essay' ? ui.essayTaskId : ui.letterTaskId);
  if (r.segs[0] === 'mock') return ui.mockEditor || ('mock:' + mockVariantId + ':letter');
  return null;
}
function updateSolvedPills() {
  $$('[data-solved-pill]').forEach(function (el) {
    var mod = el.dataset.solvedPill, cur = 0, tot = 0;
    if (mod === 'grammar') {
      D.grammar.transformationSets.forEach(function (s) { s.gaps.forEach(function (g) { tot++; if (state.done['g:' + s.id + ':' + g.num]) cur++; }); });
    } else if (mod === 'wf') {
      D.wordFormation.sets.forEach(function (s) { s.gaps.forEach(function (g) { tot++; if (state.done['wf:' + s.id + ':' + g.num]) cur++; }); });
    } else if (mod === 'lexis') {
      D.lexis.sets.forEach(function (s) { s.gaps.forEach(function (g) { tot++; if (state.done['lx:' + s.id + ':' + g.num]) cur++; }); });
    } else if (mod === 'gquiz') {
      D.grammar.rulesQuiz.forEach(function (q) { tot++; if (state.done['gq:' + q.id]) cur++; });
    } else if (mod === 'wfquiz') {
      D.wordFormation.quiz.forEach(function (q) { tot++; if (state.done['wfq:' + q.id]) cur++; });
    } else if (mod === 'lxquiz') {
      D.lexis.quiz.forEach(function (q) { tot++; if (state.done['lxq:' + q.id]) cur++; });
    }
    el.innerHTML = 'Верно решено: <b>' + cur + ' / ' + tot + '</b>';
  });
  $$('[data-gaps-pill]').forEach(function (el) {
    var mod = el.dataset.gapsPill, cur = 0, tot = 0;
    var sets = mod === 'grammar' ? D.grammar.transformationSets : mod === 'wf' ? D.wordFormation.sets : D.lexis.sets;
    var pref = mod === 'grammar' ? 'g:' : mod === 'wf' ? 'wf:' : 'lx:';
    sets.forEach(function (s) { s.gaps.forEach(function (g) { tot++; if (state.done[pref + s.id + ':' + g.num]) cur++; }); });
    el.innerHTML = 'Решено пропусков: <b>' + cur + ' / ' + tot + '</b>';
  });
  var mb = document.getElementById('mockStepsPill');
  if (mb) {
    var v = mockVariant(), s = mockSummary(v);
    mb.innerHTML = 'Пройдено шагов: <b>' + s.stepsDone + ' / ' + s.stepsTotal + '</b>';
    var grid = document.getElementById('mockStatsGrid');
    if (grid) grid.innerHTML = mockStatsHTML(v, s);
    var box = document.getElementById('mockResultBox');
    if (box) box.innerHTML = mockResultHTML(v);
  }
}

/* ---------------- тренажёры ---------------- */
function exFor(key) {
  if (!exState[key]) exState[key] = { values: {}, checked: false, revealed: false };
  return exState[key];
}
function norm(s) {
  return String(s == null ? '' : s).toLowerCase()
    .replace(/[’`´]/g, "'").replace(/\s+/g, ' ').trim().replace(/[.!?,;:]+$/g, '').trim();
}
function firstAnswer(g) { return Array.isArray(g.answer) ? g.answer[0] : g.answer; }
function isGapCorrect(g, val) {
  var list = Array.isArray(g.answer) ? g.answer : [g.answer];
  var v = norm(val);
  if (!v) return false;
  return list.some(function (a) { return norm(a) === v; });
}
function isLexisGap(g) { return Array.isArray(g.options); }
function isGapRight(g, val) {
  if (isLexisGap(g)) return val !== '' && val != null && Number(val) === g.answer;
  return isGapCorrect(g, val);
}
function gapInputWidth(val) { return Math.min(250, Math.max(92, ((val || '').length || 6) * 9 + 30)); }

function registerEx(exKey, item, doneKeyFn) {
  exRegistry[exKey] = { item: item, doneKey: doneKeyFn };
}

function wordFormTextHTML(exKey, gaps) {
  var ex = exFor(exKey);
  return gaps.map(function (g) {
    var val = ex.values[g.num] == null ? '' : ex.values[g.num];
    var ok = isGapCorrect(g, val);
    var graded = ex.checked || ex.revealed;
    var cls = graded ? (ok ? 'ok' : 'bad') : '';
    var shown = (ex.revealed && !ok) ? firstAnswer(g) : val;
    var before = String(g.before || '').replace(/\s+$/, '');
    return '<span class="gap-chunk">' + esc(before) + ' <span class="gap-num">' + g.num + '</span>' +
      '<input class="gap-input ' + cls + '" data-ex="' + esc(exKey) + '" data-gap="' + g.num + '" value="' + esc(shown) + '" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Пропуск ' + g.num + '" style="width:' + gapInputWidth(shown) + 'px">' +
      esc(g.after) + ' <span class="gap-prompt">' + esc(g.prompt) + '</span></span> ';
  }).join('');
}
function lexisTextHTML(exKey, gaps) {
  var ex = exFor(exKey);
  return gaps.map(function (g) {
    var val = ex.values[g.num] == null ? '' : String(ex.values[g.num]);
    var ok = isGapRight(g, val);
    var graded = ex.checked || ex.revealed;
    var cls = graded ? (ok ? 'ok' : 'bad') : '';
    var before = String(g.before || '').replace(/\s+$/, '');
    var opts = '<option value="">— выбери —</option>' + g.options.map(function (o, i) {
      return '<option value="' + i + '"' + (val === String(i) ? ' selected' : '') + '>' + esc(o) + '</option>';
    }).join('');
    return '<span class="gap-chunk">' + esc(before) + ' <span class="gap-num">' + g.num + '</span>' +
      '<select class="gap-select ' + cls + '" data-ex="' + esc(exKey) + '" data-gap="' + g.num + '" aria-label="Пропуск ' + g.num + '">' + opts + '</select>' +
      esc(g.after) + '</span> ';
  }).join('');
}

function exerciseFeedbackHTML(exKey) {
  var reg = exRegistry[exKey];
  if (!reg) return '';
  var ex = exFor(exKey), item = reg.item;
  if (!ex.checked && !ex.revealed) return '';
  var correct = 0;
  var rows = item.gaps.map(function (g) {
    var val = ex.values[g.num] == null ? '' : ex.values[g.num];
    var ok = isGapRight(g, val);
    if (ok) correct++;
    var shownRight = isLexisGap(g) ? g.options[g.answer] : firstAnswer(g);
    var userText = isLexisGap(g) ? (val === '' ? '' : g.options[Number(val)]) : String(val).trim();
    var head;
    if (ok) head = 'Верно: <span class="ans">' + esc(userText) + '</span>';
    else head = 'Пропуск ' + g.num + ': ' + (userText ? 'у тебя «<span class="ans">' + esc(userText) + '</span>», ' : '') + 'правильно — <span class="ans">' + esc(shownRight) + '</span>';
    return '<div class="ex-fb-item ' + (ok ? 'ok' : 'bad') + '"><span class="ex-fb-ico">' + (ok ? '✓' : '✗') + '</span><div class="ex-fb-body"><b>' + g.num + '.</b> ' + head + '<div class="why">' + g.explain + '</div></div></div>';
  }).join('');
  var total = item.gaps.length;
  var ratio = correct / total;
  var note = ratio === 1 ? 'Идеально! Все ответы верны — можно двигаться дальше.'
    : ratio >= 0.7 ? 'Хороший результат. Разбери ошибки ниже и нажми «Попробовать ещё раз».'
    : 'Стоит повторить правило: прочитай объяснения ниже и попробуй ещё раз.';
  return '<div class="ex-result"><div class="ex-score">' + correct + '<small> / ' + total + '</small></div><p>' + note + '</p></div><div class="ex-feedback">' + rows + '</div>';
}

function exerciseHTML(opts) {
  // opts: {exKey, item, doneKey(g), ints?}
  var exKey = opts.exKey, item = opts.item;
  registerEx(exKey, item, opts.doneKey);
  var ex = exFor(exKey);
  var isLex = item.gaps.length && isLexisGap(item.gaps[0]);
  var block = isLex ? lexisTextHTML(exKey, item.gaps) : wordFormTextHTML(exKey, item.gaps);
  var retryBtn = (ex.checked || ex.revealed)
    ? '<button type="button" class="btn btn-ghost" data-action="ex-retry" data-ex="' + esc(exKey) + '">↻ Попробовать ещё раз</button>' : '';
  return '<div class="exercise" data-exercise="' + esc(exKey) + '">' +
    '<div class="ex-instruction">' + item.instruction + '</div>' +
    '<div class="text-block">' + block + '</div>' +
    '<div class="row ex-actions">' +
      '<button type="button" class="btn btn-primary" data-action="ex-check" data-ex="' + esc(exKey) + '">Проверить</button>' +
      retryBtn +
      '<button type="button" class="btn btn-ghost" data-action="ex-reveal" data-ex="' + esc(exKey) + '">Показать ответы</button>' +
      '<button type="button" class="btn btn-ghost" data-action="ex-reset" data-ex="' + esc(exKey) + '">Сбросить</button>' +
    '</div>' +
    '<div class="ex-out" data-out="' + esc(exKey) + '">' + exerciseFeedbackHTML(exKey) + '</div>' +
  '</div>';
}

function doExCheck(exKey) {
  var reg = exRegistry[exKey], ex = exFor(exKey);
  if (!reg || ex.checked) return;
  ex.checked = true;
  var correct = 0;
  reg.item.gaps.forEach(function (g) {
    var ok = isGapRight(g, ex.values[g.num] == null ? '' : ex.values[g.num]);
    if (ok) { correct++; markDone(reg.doneKey(g)); }
  });
  recordAnswer(correct, reg.item.gaps.length);
  persistSoon();
}
function doExRetry(exKey) {
  var ex = exFor(exKey), reg = exRegistry[exKey];
  if (!ex || !reg) return;
  reg.item.gaps.forEach(function (g) {
    if (!isGapRight(g, ex.values[g.num] == null ? '' : ex.values[g.num])) delete ex.values[g.num];
  });
  ex.checked = false; ex.revealed = false;
}
function doExReveal(exKey) {
  var ex = exFor(exKey);
  if (!ex) return;
  ex.revealed = true;
  ex.checked = false;
}
function doExReset(exKey) {
  exState[exKey] = { values: {}, checked: false, revealed: false };
}

/* вопросы с вариантами */
function formatQ(text) {
  return esc(text).replace(/_{3,}/g, '<span class="blank"></span>');
}
function quizListHTML(items, idPrefix, doneKeyFn) {
  return items.map(function (q, i) {
    var exKey = 'quiz:' + idPrefix + ':' + q.id;
    var ex = exFor(exKey);
    quizRegistry[exKey] = { q: q, doneKey: doneKeyFn(q) };
    var answered = !!ex.checked;
    var chosen = ex.values.chosen;
    var opts = q.options.map(function (o, oi) {
      var cls = 'opt';
      if (answered) {
        if (oi === q.answer) cls += ' correct';
        else if (oi === chosen) cls += ' wrong';
        else cls += ' dim';
      }
      return '<button type="button" class="' + cls + '" data-action="quiz-choose" data-ex="' + esc(exKey) + '" data-opt="' + oi + '"' + (answered ? ' disabled' : '') + '>' +
        '<span class="bullet">' + 'ABCD'[oi] + '</span><span>' + esc(o) + '</span></button>';
    }).join('');
    var fb = '';
    if (answered) {
      var ok = Number(chosen) === q.answer;
      fb = '<div class="explain ' + (ok ? 'ok' : 'bad') + '"><b>' + (ok ? 'Верно! ' : 'Неверно. Правильный ответ — ' + esc(q.options[q.answer]) + '. ') + '</b>' + q.explain + '</div>';
    }
    return '<div class="q-card" data-qid="' + esc(q.id) + '">' +
      '<div class="q-head"><span class="q-num">Вопрос ' + (i + 1) + ' из ' + items.length + '</span>' +
        (answered ? '<span class="tag ' + (Number(chosen) === q.answer ? 'tag-ok' : 'tag-bad') + '">' + (Number(chosen) === q.answer ? 'верно' : 'ошибка') + '</span>' : '') +
      '</div><div class="q-text">' + formatQ(q.q) + '</div><div class="options">' + opts + '</div>' + fb + '</div>';
  }).join('');
}
function statsQuizHTML(items, prefix) {
  return quizListHTML(items.map(function (q, i) { return { id: prefix + i, q: q.q, options: q.options, answer: q.answer, explain: q.explain }; }), prefix, function (q) { return 'essayq:' + q.id; });
}

/* ---------------- поиск ---------------- */
var searchIndex = null;
function buildSearchIndex() {
  var idx = [];
  D.vocab.forEach(function (t) {
    t.words.forEach(function (w, i) {
      idx.push({
        group: 'Словарь', icon: t.icon, title: w[0], sub: w[2] + ' · ' + t.title,
        text: (w[0] + ' ' + w[2] + ' ' + w[3] + ' ' + t.title).toLowerCase(),
        go: '#/vocab/' + t.id, focus: '[data-word="' + t.id + ':' + i + '"]'
      });
    });
  });
  D.grammar.tables.forEach(function (tb) {
    idx.push({
      group: 'Грамматика', icon: tb.icon, title: tb.title, sub: 'Шпаргалка · задания 19–24 и лексика',
      text: (tb.title + ' ' + tb.intro + ' ' + tb.rows.map(function (r) { return r.join(' '); }).join(' ') + ' ' + tb.tip).toLowerCase(),
      go: '#/grammar/tables', focus: '[data-table="' + tb.id + '"]'
    });
  });
  D.wordFormation.reference.forEach(function (r, i) {
    idx.push({
      group: 'Словообразование', icon: r.icon, title: r.title, sub: 'Справочник · задания 25–29',
      text: (r.title + ' ' + r.items.join(' ')).toLowerCase(),
      go: '#/wordformation/theory', focus: '[data-ref="' + i + '"]'
    });
  });
  D.speaking.questions.formulas.forEach(function (f, i) {
    idx.push({
      group: 'Устная часть', icon: '❓', title: f.theme, sub: 'Задание 2 · ' + f.formula, extra: f.example,
      text: (f.theme + ' ' + f.formula + ' ' + f.example).toLowerCase(),
      go: '#/speaking/2', focus: '[data-formula="' + i + '"]'
    });
  });
  D.writing.letter.phrases.forEach(function (g, gi) {
    g.items.forEach(function (it) {
      idx.push({
        group: 'Письмо · задание 37', icon: '✉️', title: it, sub: g.group,
        text: (it + ' ' + g.group).toLowerCase(),
        go: '#/writing/letter', focus: '[data-phrase-group="' + gi + '"]'
      });
    });
  });
  D.writing.essay.stats.groups.forEach(function (g, gi) {
    g.items.forEach(function (it) {
      idx.push({
        group: 'Эссе · задание 38', icon: '📊', title: it, sub: g.name,
        text: (it + ' ' + g.name).toLowerCase(),
        go: '#/writing/essay', focus: '[data-stats-group="' + gi + '"]'
      });
    });
  });
  D.speaking.project.phrases.forEach(function (g) {
    g.items.forEach(function (it) {
      idx.push({
        group: 'Устная часть · задание 4', icon: '🎙️', title: it, sub: g.group,
        text: (it + ' ' + g.group).toLowerCase(),
        go: '#/speaking/4', focus: '[data-proj-phrases]'
      });
    });
  });
  return idx;
}
var SEARCH_SHORTCUTS = [
  { icon: '📚', title: 'Словарь по темам', sub: '8 тем кодификатора · 144 слова', go: '#/vocab' },
  { icon: '⏳', title: 'Все времена и Passive Voice', sub: 'Грамматика · задания 19–24', go: '#/grammar/tables', focus: '[data-table="tenses"]' },
  { icon: '🎯', title: 'Слова-ловушки: say/tell, offer/suggest', sub: 'Лексика · задания 30–36', go: '#/grammar/tables', focus: '[data-table="synonyms"]' },
  { icon: '🧱', title: 'Суффиксы и приставки', sub: 'Словообразование · задания 25–29', go: '#/wordformation/theory' },
  { icon: '✉️', title: 'Шаблон письма и счётчик слов', sub: 'Письмо · задание 37', go: '#/writing/letter' },
  { icon: '📝', title: 'План эссе из 5 абзацев', sub: 'Эссе по графику · задание 38', go: '#/writing/essay' },
  { icon: '🎙️', title: 'Устная часть: задания 1–4', sub: 'Чтение, вопросы, интервью, монолог', go: '#/speaking/1' },
  { icon: '🧪', title: 'Пробный тренажёр', sub: 'Мини-вариант с проверкой', go: '#/mock' }
];
function ensureSearchIndex() { if (!searchIndex) searchIndex = buildSearchIndex(); }
function highlightText(text, tokens) {
  var out = esc(text);
  tokens.forEach(function (tk) {
    if (!tk) return;
    var re = new RegExp('(' + tk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
    out = out.replace(re, '<mark>$1</mark>');
  });
  return out;
}
var searchItems = [], searchSel = -1;
function renderSearchResults(q) {
  ensureSearchIndex();
  var box = document.getElementById('searchResults');
  if (!box) return;
  q = (q || '').trim().toLowerCase();
  var tokens = q ? q.split(/\s+/).filter(Boolean) : [];
  var list;
  if (!tokens.length) {
    list = SEARCH_SHORTCUTS.map(function (s) { return { shortcut: true, item: s }; });
  } else {
    list = searchIndex.filter(function (it) {
      return tokens.every(function (tk) { return it.text.indexOf(tk) !== -1; });
    }).sort(function (a, b) {
      var sa = a.title.toLowerCase().indexOf(q) === 0 ? 0 : 1;
      var sb = b.title.toLowerCase().indexOf(q) === 0 ? 0 : 1;
      return sa - sb;
    }).slice(0, 40).map(function (it) { return { shortcut: false, item: it }; });
  }
  searchItems = list;
  searchSel = list.length ? 0 : -1;
  if (!list.length) {
    box.innerHTML = '<div class="search-empty"><div style="font-size:28px;margin-bottom:6px">🔍</div>Ничего не найдено по запросу «' + esc(q) + '».<br>Попробуй другое слово или открой раздел в меню.</div>';
    return;
  }
  var html = '', lastGroup = '';
  list.forEach(function (row, i) {
    var it = row.item, group = row.shortcut ? 'Быстрый переход' : it.group;
    if (group !== lastGroup) { html += '<div class="search-group-label">' + esc(group) + '</div>'; lastGroup = group; }
    var title = row.shortcut ? esc(it.title) : highlightText(it.title, tokens);
    var sub = esc(it.sub || '');
    html += '<button type="button" class="search-result' + (i === 0 ? ' active' : '') + '" data-action="search-open" data-idx="' + i + '">' +
      '<span class="sr-ico">' + it.icon + '</span><span><span class="sr-title">' + title + '</span><span class="sr-sub" style="display:block">' + sub + (it.extra && !row.shortcut ? ' · ' + highlightText(it.extra, tokens) : '') + '</span></span></button>';
  });
  box.innerHTML = html;
}
function openSearch() {
  var modal = document.getElementById('searchModal');
  if (!modal) return;
  modal.classList.add('open');
  document.body.classList.add('no-scroll');
  var input = document.getElementById('searchInput');
  input.value = '';
  renderSearchResults('');
  setTimeout(function () { input.focus(); }, 30);
}
function closeSearch() {
  var modal = document.getElementById('searchModal');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.classList.remove('no-scroll');
}
function openSearchItem(i) {
  var row = searchItems[i];
  if (!row) return;
  closeSearch();
  var it = row.item;
  if (it.go.indexOf('#/vocab/') === 0) { ui.wordQuery = ''; ui.vocabFilter = 'all'; }
  go(it.go, it.focus || null);
}
function moveSearchSel(delta) {
  if (!searchItems.length) return;
  searchSel = (searchSel + delta + searchItems.length) % searchItems.length;
  $$('.search-result').forEach(function (el, i) { el.classList.toggle('active', i === searchSel); });
  var active = $('.search-result.active');
  if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest' });
}

/* ---------------- общий chrome: сайдбар, прогресс ---------------- */
var NAV_ITEMS = [
  { group: 'Обзор', items: [
    { id: 'home', route: '#/home', icon: '🏠', label: 'Главная', sub: 'План и прогресс' }
  ] },
  { group: 'Грамматика и лексика', items: [
    { id: 'vocab', route: '#/vocab', icon: '📚', label: 'Словарь по темам', sub: '8 тем кодификатора', badge: 'words' },
    { id: 'grammar', route: '#/grammar/tables', icon: '⏳', label: 'Грамматика', sub: 'Задания 19–24', badge: 'grammar' },
    { id: 'wordformation', route: '#/wordformation/theory', icon: '🧱', label: 'Словообразование', sub: 'Задания 25–29', badge: 'wf' },
    { id: 'lexis', route: '#/lexis/trainer', icon: '🎯', label: 'Лексика', sub: 'Задания 30–36', badge: 'lexis' }
  ] },
  { group: 'Речь', items: [
    { id: 'writing', subKey: 'letter', route: '#/writing/letter', icon: '✉️', label: 'Письмо', sub: 'Задание 37', badge: 'writing' },
    { id: 'writing', subKey: 'essay', route: '#/writing/essay', icon: '📝', label: 'Эссе по графику', sub: 'Задание 38' },
    { id: 'speaking', route: '#/speaking/1', icon: '🎙️', label: 'Устная часть', sub: 'Задания 1–4', badge: 'speaking' }
  ] },
  { group: 'Проверка', items: [
    { id: 'mock', route: '#/mock', icon: '🧪', label: 'Пробный тренажёр', sub: 'Мини-вариант ЕГЭ', badge: 'mock' }
  ] }
];
function buildSidebar() {
  var side = document.getElementById('sidebar');
  if (!side) return;
  var nav = NAV_ITEMS.map(function (g) {
    return '<div class="nav-group-label">' + esc(g.group) + '</div><div class="nav">' + g.items.map(function (it) {
      return '<a class="nav-item" href="' + it.route + '" data-nav="' + it.id + '"' + (it.subKey ? ' data-sub="' + it.subKey + '"' : '') + '>' +
        '<span class="nav-ico">' + it.icon + '</span>' +
        '<span class="nav-label">' + esc(it.label) + '<small>' + esc(it.sub) + '</small></span>' +
        (it.badge ? '<span class="nav-badge" data-badge="' + it.badge + '">0/0</span>' : '') +
      '</a>';
    }).join('') + '</div>';
  }).join('');
  side.innerHTML =
    '<a class="brand" href="#/home" style="text-decoration:none;color:inherit">' +
      '<span class="brand-mark">EN</span>' +
      '<span class="brand-text"><span class="brand-title">ЕГЭ·English</span><span class="brand-sub">тренажёр · B2</span></span>' +
    '</a>' + nav +
    '<div class="side-progress">' +
      '<div class="side-progress-head"><span>Общий прогресс</span><b id="sidePct">0%</b></div>' +
      '<div class="bar"><i id="sideBar" style="width:0%"></i></div>' +
      '<div class="side-progress-stats">' +
        '<span>Слов выучено: <b id="sideWords">0 / ' + wordTotal + '</b></span>' +
        '<span>Заданий решено: <b id="sideTasks">0 / ' + totalAll + '</b></span>' +
      '</div>' +
    '</div>';
}
function updateChrome() {
  var od = overallDone(), pct = totalAll ? Math.round(od / totalAll * 100) : 0;
  var el = document.getElementById('sidePct'); if (el) el.textContent = pct + '%';
  var bar = document.getElementById('sideBar'); if (bar) bar.style.width = pct + '%';
  var w = document.getElementById('sideWords'); if (w) w.textContent = knownWordsTotal() + ' / ' + wordTotal;
  var t = document.getElementById('sideTasks'); if (t) t.textContent = od + ' / ' + totalAll;
  $$('[data-badge]').forEach(function (b) {
    var mod = b.dataset.badge;
    b.textContent = mod === 'words' ? knownWordsTotal() + '/' + wordTotal : doneIn(mod) + '/' + totals[mod];
  });
}
function setActiveNav(navKey, navSub) {
  $$('.nav-item').forEach(function (el) {
    var on = el.dataset.nav === navKey && (!el.dataset.sub || el.dataset.sub === navSub);
    el.classList.toggle('active', on);
    if (on) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
  });
}

/* ---------------- роутер ---------------- */
function parseHash() {
  var raw = location.hash.replace(/^#\/?/, '');
  var parts = raw.split('?');
  var segs = parts[0].split('/').filter(Boolean);
  return { segs: segs, query: new URLSearchParams(parts[1] || '') };
}
function go(hash, focusSel) {
  if (focusSel) ui.pendingFocus = focusSel;
  if (location.hash === hash) {
    render();
  } else {
    location.hash = hash;
  }
}
function applyPendingFocus() {
  if (!ui.pendingFocus) return;
  var sel = ui.pendingFocus;
  ui.pendingFocus = null;
  var el = null;
  try { el = document.querySelector(sel); } catch (e) { el = null; }
  if (!el) return;
  var acc = el.closest('.accordion');
  if (acc) acc.classList.add('open');
  var modalAcc = el.closest('.acc-body');
  if (modalAcc) modalAcc.style.display = '';
  setTimeout(function () {
    if (el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.add('focus-flash');
    setTimeout(function () { el.classList.remove('focus-flash'); }, 2000);
  }, 90);
}

var lastRenderedHash = null;
function render(opts) {
  opts = opts || {};
  var r = parseHash();
  var route = resolveRoute(r);
  if (!route) { location.hash = '#/home'; return; }
  var view = document.getElementById('view');
  if (!view) return;

  clearMiniTimers();
  setActiveNav(route.nav, route.navSub || null);
  var tt = document.getElementById('topbarTitle'); if (tt) tt.textContent = route.title;
  document.title = route.title + ' · ЕГЭ·English';
  view.innerHTML = route.html;

  initTimersIn(view);
  if (typeof route.after === 'function') route.after();

  var changed = lastRenderedHash !== location.hash;
  lastRenderedHash = location.hash;
  if (!opts.keepScroll) {
    if (typeof window.scrollTo === 'function') { try { window.scrollTo(0, 0); } catch (e) { /* не критично */ } }
    if (view.focus) view.focus({ preventScroll: true });
  }
  document.body.classList.remove('nav-open');
  applyPendingFocus();
  updateChrome();
  state.lastRoute = location.hash;
  persistSoon();
}
function refresh(keepScroll) {
  render({ keepScroll: !!keepScroll });
}
