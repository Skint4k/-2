/* ============================================================
   ГРАММАТИКА И ЛЕКСИКА (Задания 19–36)
   grammar.tables — шпаргалки
   grammar.transformationSets — тренажёр 19–24 (словоформы)
   grammar.rulesQuiz — вопросы с выбором варианта (грамматика)
   ============================================================ */
window.EGE_DATA = window.EGE_DATA || {};

window.EGE_DATA.grammar = {
  tables: [
    {
      id: 'tenses',
      title: 'Все времена: формы и маркеры',
      icon: '⏳',
      intro: 'Задания 19–24 проверяют умение поставить глагол в нужную видо-временную форму. Первый шаг — найти в предложении маркер времени или понять логику повествования.',
      cols: ['Время', 'Формула', 'Маркеры', 'Пример'],
      rows: [
        ['Present Simple', 'V / V-s', 'usually, often, every day, always', 'She <b>reads</b> English books every week.'],
        ['Present Continuous', 'am/is/are + V-ing', 'now, at the moment, Look! Listen!', 'They <b>are writing</b> a test right now.'],
        ['Present Perfect', 'have/has + V3', 'already, just, yet, ever, never, since, for', 'I <b>have already finished</b> my project.'],
        ['Present Perfect Continuous', 'have/has been + V-ing', 'for, since, all day, how long', 'He <b>has been learning</b> Chinese for three years.'],
        ['Past Simple', 'V2 / V-ed', 'yesterday, last year, ago, in 2010, when', 'We <b>visited</b> London two years ago.'],
        ['Past Continuous', 'was/were + V-ing', 'at 5 pm yesterday, while, when', 'She <b>was doing</b> homework when I called.'],
        ['Past Perfect', 'had + V3', 'by the time, before, after, already (в прошлом)', 'By the time we arrived, the film <b>had started</b>.'],
        ['Past Perfect Continuous', 'had been + V-ing', 'for, since (до момента в прошлом)', 'They <b>had been waiting</b> for two hours before the bus came.'],
        ['Future Simple', 'will + V', 'tomorrow, next week, I think, probably', 'I think he <b>will pass</b> the exam.'],
        ['Future Continuous', 'will be + V-ing', 'this time tomorrow, at 8 pm tomorrow', 'At 8 pm tomorrow we <b>will be flying</b> to Rome.'],
        ['Future Perfect', 'will have + V3', 'by, by the time, before', 'By June he <b>will have finished</b> school.'],
        ['Future Perfect Continuous', 'will have been + V-ing', 'by … for …', 'By May I <b>will have been studying</b> English for ten years.']
      ],
      tip: 'В ЕГЭ формат заданий 19–24 — вставить форму одного слова без подсказок. Если есть <i>since / for</i> — проверь Perfect; если <i>by the time / before</i> — Past Perfect; если действие происходило в конкретный момент прошлого — Past Continuous.'
    },
    {
      id: 'passive',
      title: 'Пассивный залог (Passive Voice)',
      icon: '🔄',
      intro: 'Passive нужен, когда важнее действие или объект, а не исполнитель: The house was built in 1900.',
      cols: ['Время', 'Формула', 'Пример'],
      rows: [
        ['Present Simple', 'am/is/are + V3', 'English <b>is spoken</b> all over the world.'],
        ['Present Continuous', 'am/is/are being + V3', 'The road <b>is being repaired</b> at the moment.'],
        ['Present Perfect', 'have/has been + V3', 'The letter <b>has just been sent</b>.'],
        ['Past Simple', 'was/were + V3', 'The museum <b>was opened</b> in 1990.'],
        ['Past Continuous', 'was/were being + V3', 'The bridge <b>was being built</b> when the flood started.'],
        ['Past Perfect', 'had been + V3', 'The report <b>had been written</b> before the meeting.'],
        ['Future Simple', 'will be + V3', 'The results <b>will be announced</b> tomorrow.'],
        ['Future Perfect', 'will have been + V3', 'By Friday all tickets <b>will have been sold</b>.'],
        ['Модальные глаголы', 'modal + be + V3', 'The task <b>must be done</b> by 5 o’clock.']
      ],
      tip: 'Слова-подсказки: <i>by</i> + исполнитель (by the students), <i>with</i> + инструмент (with a knife). Если в предложении Subject логично «сам делает» — Active, если «с ним делают» — Passive.'
    },
    {
      id: 'conditionals',
      title: 'Условные предложения (Conditionals) и wish',
      icon: '🔀',
      intro: 'Выбор типа условного предложения зависит от реальности ситуации и от формы глагола в одной из частей.',
      cols: ['Тип', 'If-часть', 'Главная часть', 'Смысл'],
      rows: [
        ['Zero (0)', 'If + Present Simple', 'Present Simple', 'Всегда так: If you heat ice, it melts.'],
        ['First (I)', 'If + Present Simple', 'will + V', 'Реальное будущее: If it rains, we will stay at home.'],
        ['Second (II)', 'If + Past Simple', 'would + V', 'Нереальное настоящее/будущее: If I had time, I would travel more.'],
        ['Third (III)', 'If + Past Perfect', 'would have + V3', 'Нереальное прошлое: If I had studied, I would have passed the exam.'],
        ['Mixed', 'If + Past Perfect', 'would + V', 'Прошлое влияет на настоящее: If I had taken the course, I would be a designer now.'],
        ['wish (наст.)', 'I wish + Past Simple', '—', 'I wish I knew English better.'],
        ['wish (прош.)', 'I wish + Past Perfect', '—', 'I wish I had started earlier.'],
        ['wish (будущ.)', 'I wish + would', '—', 'I wish it would stop raining.']
      ],
      tip: 'В if-части <b>никогда</b> не ставим will, would или had + V3 (would have). Запомни: <i>If I were you, I would…</i> — форма were используется для всех лиц.'
    },
    {
      id: 'gerund',
      title: 'Герундий или инфинитив',
      icon: '🧩',
      intro: 'После глагола, прилагательного или предлога может стоять только -ing или только to + V. В ЕГЭ это ловушка в заданиях на словоформы и в письме.',
      cols: ['Конструкция', 'Что поставить', 'Примеры'],
      rows: [
        ['enjoy, mind, avoid, suggest, keep, miss, imagine, finish, practise, deny, give up', '-ing', 'He denied <b>taking</b> the money. / She avoids <b>making</b> mistakes.'],
        ['want, decide, expect, hope, plan, promise, agree, refuse, seem, afford, manage', 'to + V', 'They decided <b>to move</b> abroad.'],
        ['would like, would love, would prefer', 'to + V', 'I would like <b>to join</b> the club.'],
        ['prefer / like / hate / begin / start / continue', '-ing или to + V (смысл почти одинаков)', 'I like <b>reading</b> / <b>to read</b> detective stories.'],
        ['remember, forget, try, stop, go on', 'смысл меняется', 'stop <b>smoking</b> (бросить) / stop <b>to smoke</b> (остановиться, чтобы покурить)'],
        ['после предлога (in, of, for, without, by, after, before, instead of)', '-ing', 'Instead of <b>watching</b> TV, he went for a run.'],
        ['для цели', 'to + V', 'I went to the shop <b>to buy</b> bread.'],
        ['после прилагательных (easy, hard, difficult, important, nice, glad, able)', 'to + V', 'It is important <b>to arrive</b> on time.'],
        ['после make / let / hear / see (bare infinitive)', 'V без to', 'The teacher made us <b>rewrite</b> the essay.'],
        ['used to + V / be used to + -ing', 'внимание на смысл', 'I <b>used to play</b> football (раньше). I <b>am used to getting</b> up early (привык).']
      ],
      tip: 'Запомни ловушки: <i>look forward to + -ing</i>, <i>be interested in + -ing</i>, <i>succeed in + -ing</i>, <i>be good at + -ing</i> — здесь to является предлогом, поэтому после него только -ing.'
    },
    {
      id: 'modals',
      title: 'Модальные глаголы и их эквиваленты',
      icon: '🗝️',
      intro: 'В заданиях 19–24 важно выбрать не только модальный глагол, но и его форму (could / was able to, must / had to, can / be able to).',
      cols: ['Глагол', 'Значение', 'Пример'],
      rows: [
        ['can / could', 'умение, возможность; could — вежливая просьба', 'She <b>can</b> speak three languages. <b>Could</b> you help me?'],
        ['be able to', 'эквивалент can в будущем и перфекте', 'I <b>will be able to</b> drive next year.'],
        ['must', 'сильная личная обязанность; уверенность (99%)', 'You <b>must</b> wear a seat belt. He <b>must be</b> tired.'],
        ['have to', 'вынужденность по обстоятельствам', 'We <b>had to</b> wait for two hours because of the fog.'],
        ['should / ought to', 'совет, рекомендация', 'You <b>should</b> see a doctor.'],
        ['may / might', 'разрешение; вероятность (50%)', 'It <b>might</b> rain later. <b>May</b> I come in?'],
        ['needn’t', 'нет необходимости', 'You <b>needn’t</b> bring your own equipment — it is provided.'],
        ['mustn’t', 'запрет', 'You <b>mustn’t</b> park here.'],
        ['can’t (в значении вероятности)', 'уверенное отрицание (0%)', 'He <b>can’t be</b> at home — his car is not there.'],
        ['need to be done / need doing', 'пассивная необходимость', 'The report <b>needs to be checked</b>. = The report <b>needs checking</b>.']
      ],
      tip: 'В ЕГЭ любят конструкции <i>had to</i> (прошлое от must), <i>will be able to</i> (будущее от can) и <i>should have + V3</i> (следовало сделать, но не сделал).'
    },
    {
      id: 'reported',
      title: 'Косвенная речь и согласование времён',
      icon: '💬',
      intro: 'При переводе прямой речи в косвенную время обычно сдвигается на шаг назад, а местоимения и указатели времени меняются.',
      cols: ['Прямая речь', 'Косвенная речь'],
      rows: [
        ['“I live in Moscow,” he said.', 'He said (that) he <b>lived</b> in Moscow.'],
        ['“We are watching a film,” they said.', 'They said they <b>were watching</b> a film.'],
        ['“I have finished,” she said.', 'She said she <b>had finished</b>.'],
        ['“I went to Paris,” he said.', 'He said he <b>had gone</b> to Paris.'],
        ['“I will call you,” she said.', 'She said she <b>would call</b> me.'],
        ['“Can you help me?” he asked.', 'He asked if I <b>could</b> help him.'],
        ['“Where do you live?” she asked.', 'She asked where I <b>lived</b>.'],
        ['now / today / tomorrow / yesterday / last week', 'then / that day / the next day / the day before / the previous week'],
        ['this / these / here', 'that / those / there']
      ],
      tip: 'В вопросах в косвенной речи порядок слов прямой (без инверсии и без do/does/did): She asked where I <b>went</b> every summer. В просьбах и приказах — <i>told somebody to do</i> / <i>asked somebody to do</i>.'
    },
    {
      id: 'determiners',
      title: 'Артикли, степени сравнения, числительные',
      icon: '🔢',
      intro: 'Эти темы часто встречаются в заданиях 19–24: степени сравнения прилагательных, порядковые числительные, артикли в устойчивых сочетаниях.',
      cols: ['Правило', 'Форма', 'Пример'],
      rows: [
        ['Сравнительная степень коротких прилагательных', '-er', 'big → bigger, easy → easier, hot → hotter'],
        ['Превосходная степень коротких', 'the + -est', 'the biggest, the easiest'],
        ['Длинные прилагательные (2+ слога)', 'more / the most', 'more interesting, the most beautiful'],
        ['Неправильные', '—', 'good → better → the best; bad → worse → the worst; many/much → more → the most; little → less → the least; far → farther/further → the farthest/furthest'],
        ['as … as / not as … as', 'положительная степень', 'He is <b>as tall as</b> his father.'],
        ['the more … the more', 'двойное сравнение', 'The more you practise, the better you speak.'],
        ['Числительные 21, 35 и т. д.', 'порядковые: twenty-first, thirty-fifth', 'the <b>twenty-first</b> of June'],
        ['Артикль с датами и временем', 'in + год, on + день, at + час', 'in 2026, on Monday, at 7 o’clock'],
        ['Артикль с городами, странами', 'без артикля, кроме the USA, the UK, the Netherlands, the Philippines', 'in Russia, in London, in <b>the</b> UK'],
        ['Артикль с названиями рек, морей, океанов, горных цепей', 'the', 'the Volga, the Black Sea, the Pacific Ocean, the Alps']
      ],
      tip: 'В задании 19–24 с числительным почти всегда требуется порядковая форма: <i>nine → the ninth</i>, <i>twelve → the twelfth</i>, <i>twenty → the twentieth</i>. Не забывай про <i>one → first, two → second, three → third</i>.'
    },
    {
      id: 'wordformation',
      title: 'Словообразование: суффиксы и приставки',
      icon: '🧱',
      intro: 'Задания 25–29: нужно образовать родственное слово от опорного. Сначала определи часть речи в пропуске, затем подбери суффикс. Итоговое слово должно быть написано без ошибок, включая смену орфографии и ударения.',
      cols: ['Часть речи', 'Основные суффиксы', 'Примеры'],
      rows: [
        ['Существительное (лицо)', '-er/-or, -ist, -ian, -ant/-ent, -ee', 'teach → teacher, act → actor, science → scientist, music → musician, assist → assistant, employ → employee'],
        ['Существительное (абстрактное)', '-tion/-sion, -ment, -ness, -ity, -ance/-ence, -ship, -hood, -dom, -ure, -age, -al', 'educate → education, develop → development, happy → happiness, able → ability, important → importance, friend → friendship, child → childhood, free → freedom, press → pressure, marry → marriage, arrive → arrival'],
        ['Прилагательное', '-ful, -less, -able/-ible, -ive, -ous, -al, -ic, -y, -ant/-ent, -ary, -like', 'care → careful / careless, comfort → comfortable, create → creative, danger → dangerous, nature → natural, science → scientific, health → healthy, differ → different, tradition → traditional, child → childlike'],
        ['Наречие', '-ly', 'quick → quickly, happy → happily, simple → simply, true → truly'],
        ['Глагол', '-ise/-ize, -en, -ify, -ate', 'modern → modernise, wide → widen, strong → strengthen, simple → simplify, active → activate'],
        ['Отрицательные приставки', 'un-, in-, im-, ir-, il-, dis-, mis-, non-', 'usual → unusual, possible → impossible, regular → irregular, legal → illegal, appear → disappear, understand → misunderstand, profit → non-profit'],
        ['Приставки со значением «пере-/снова/между/перед»', 're-, over-, under-, inter-, pre-, post-, co-', 'build → rebuild, work → overwork, estimate → underestimate, national → international, view → preview, operate → cooperate']
      ],
      tip: 'Проверяй часть речи по контексту: после артикля и прилагательного — существительное, перед существительным — прилагательное, перед глаголом или прилагательным — наречие. Помни про чередование: <i>happy → happily</i>, <i>easy → easily</i>, <i>true → truly</i>, <i>begin → beginning</i>, <i>run → running</i>.'
    },
    {
      id: 'synonyms',
      title: 'Слова-ловушки для заданий 30–36',
      icon: '🎯',
      intro: 'В заданиях 30–36 нужно выбрать слово из четырёх близких по смыслу. Решает не перевод, а сочетаемость (collocations) и управление (предлог).',
      cols: ['Слова', 'Разница', 'Пример'],
      rows: [
        ['say / tell / speak / talk', 'say + что; tell + кому (tell somebody); speak + язык / официально; talk + с кем (talk to/with somebody) о чём-то', 'He <b>said</b> that… / He <b>told</b> me that… / She <b>speaks</b> French. / We <b>talked</b> about school.'],
        ['offer / suggest / propose', 'offer + to do / offer somebody something; suggest + -ing / suggest that; propose + -ing (формальнее)', 'He <b>offered to help</b>. / She <b>suggested going</b> to the cinema. / They <b>suggested that</b> we should wait.'],
        ['do / make', 'do — работа, обязанности, действия; make — создать, изготовить, заставить', 'do homework, do housework, do a favour; make a decision, make a mistake, make progress, make an effort'],
        ['borrow / lend', 'borrow — взять взаймы (borrow from); lend — дать взаймы (lend to)', 'Can I <b>borrow</b> your pen? / He <b>lent</b> me some money.'],
        ['bring / take / fetch', 'bring — принести сюда; take — отнести туда; fetch — сходить и принести', 'Please <b>bring</b> me the book. / <b>Take</b> an umbrella with you. / He went to <b>fetch</b> some water.'],
        ['affect / effect / influence', 'affect — глагол «влиять»; effect — существительное «эффект»; influence — существительное и глагол', 'Stress <b>affects</b> health. / It had a positive <b>effect</b> on me. / Parents <b>influence</b> their children.'],
        ['raise / rise / arise', 'raise — поднять что-то (нужен объект); rise — подняться самому; arise — возникнуть (о проблеме)', 'They <b>raised</b> money for charity. / Prices <b>rise</b> every year. / A problem <b>arose</b>.'],
        ['cost / price / value / worth', 'cost — стоимость (затраты); price — цена товара; value — ценность; worth — стоящий', 'The <b>cost</b> of living is high. / The <b>price</b> of the ticket is €20. / It is <b>worth</b> reading.'],
        ['fit / match / suit', 'fit — подходить по размеру; match — сочетаться по цвету/стилю; suit — быть к лицу / подходить по ситуации', 'These shoes do not <b>fit</b> me. / The curtains <b>match</b> the sofa. / Red <b>suits</b> you.'],
        ['learn / teach / study', 'learn — учить, узнавать; teach — обучать кого-то; study — изучать (предмет, в вузе)', 'I <b>learn</b> new words every day. / She <b>teaches</b> maths. / He <b>studies</b> law.'],
        ['job / work / career / profession', 'job — конкретная работа (исчисл.); work — труд (неисчисл.); career — карьера; profession — профессия', 'a part-time <b>job</b>, go to <b>work</b>, build a <b>career</b>, the teaching <b>profession</b>'],
        ['look / watch / see / notice', 'look — смотреть (look at); watch — наблюдать за движущимся/событием; see — видеть; notice — замечать', 'I <b>looked at</b> the painting. / We <b>watched</b> a film. / I <b>saw</b> him yesterday. / I did not <b>notice</b> the sign.'],
        ['hear / listen', 'hear — слышать (результат); listen — слушать (listen to)', 'I <b>heard</b> a strange noise. / <b>Listen to</b> me carefully.'],
        ['stay / remain / keep', 'stay — оставаться (в месте, состоянии); remain — оставаться (формальнее); keep — продолжать / держать', '<b>stay</b> at home, <b>stay</b> calm; <b>remain</b> a mystery; <b>keep</b> trying'],
        ['except / besides / beside', 'except — кроме (исключая); besides — кроме того, помимо; beside — рядом с', 'Everyone came <b>except</b> Tom. / <b>Besides</b> sport, she likes art. / He sat <b>beside</b> me.'],
        ['–ed / –ing прилагательные', '-ed — чувства человека; -ing — свойство вещи/ситуации', 'I am <b>interested</b> in history. / The book is <b>interesting</b>.'],
        ['say / talk / ask / answer', 'согласование с речевой ситуацией', 'He <b>asked</b> a question. / She <b>answered</b> the question. / They <b>discussed</b> the problem.']
      ],
      tip: 'В заданиях 30–36 сначала определи, какое значение нужно по контексту, а потом проверь сочетаемость: <i>make a decision</i>, <i>do harm</i>, <i>take part</i>, <i>pay attention</i>, <i>keep in touch</i>. Учи слова сразу с предлогом.'
    },
    {
      id: 'prepositions',
      title: 'Предлоги и устойчивые сочетания',
      icon: '🔗',
      intro: 'Правильный предлог — половина балла в заданиях 30–36 и в письменной речи. Учи выражения целиком.',
      cols: ['Предлог', 'Сочетания', 'Пример'],
      rows: [
        ['in', 'in the morning, in summer, in 2026, in the end, in time, in advance, in charge of, in common, in fact', 'We arrived <b>in time</b> for the train.'],
        ['on', 'on Monday, on time, on foot, on purpose, on the whole, on holiday, on business, depend on, insist on, spend money on', 'The train arrived <b>on time</b>.'],
        ['at', 'at night, at the weekend, at the age of, at once, at last, at least, at present, good at, look at, arrive at (место)', 'She is <b>good at</b> drawing.'],
        ['to', 'listen to, belong to, look forward to, pay attention to, prefer … to …, lead to, contribute to', 'I am looking forward <b>to</b> hearing from you.'],
        ['for', 'wait for, look for, ask for, pay for, be responsible for, be famous for, thanks for', 'He is <b>responsible for</b> the project.'],
        ['of', 'be afraid of, be proud of, be full of, be fond of, think of, consist of, instead of', 'I am <b>proud of</b> my progress.'],
        ['with', 'be satisfied with, be familiar with, deal with, agree with (с человеком), compare with', 'I completely <b>agree with</b> you.'],
        ['about', 'think about, talk about, worry about, be excited about, be sorry about', 'Do not <b>worry about</b> small mistakes.'],
        ['from', 'suffer from, die from, prevent from, borrow from, differ from, be different from', 'The city suffers <b>from</b> air pollution.'],
        ['by', 'by car, by bus, by mistake, by chance, by the way, be surprised by, written by', 'I met him <b>by chance</b>.'],
        ['into', 'divide into, turn into, run into, be interested in (не into!)', 'Water turns <b>into</b> ice at 0 °C.'],
        ['after / before', 'look after, be named after, go after, the day after tomorrow', 'The boy is named <b>after</b> his grandfather.']
      ],
      tip: 'Запомни разницу: <i>arrive in</i> a city/country, <i>arrive at</i> a building/place; <i>agree with</i> somebody, <i>agree to</i> a plan, <i>agree on</i> a decision; <i>good at</i> an activity, <i>good for</i> health.'
    }
  ],

  /* ---------- Тренажёр: словоформы (аналог 19–24) ---------- */
  transformationSets: [
    {
      id: 'ts1',
      title: 'Набор 1. Школа и учёба',
      instruction: 'Прочитайте текст. Заполните пропуски, образовав от слов, напечатанных заглавными буквами в конце строк, грамматически соответствующую форму слова.',
      gaps: [
        {
          num: 1,
          before: 'Last September my cousin Anna ',
          after: ' (enter) a new school in a small town.',
          prompt: 'ENTER',
          answer: 'entered',
          explain: 'Past Simple: действие произошло в завершённом прошлом (Last September). Правильный глагол, поэтому добавляем -ed: enter → entered.'
        },
        {
          num: 2,
          before: 'She ',
          after: ' (not / know) anybody there at first, so she felt nervous.',
          prompt: 'NOT KNOW',
          answer: ["didn't know", 'did not know'],
          explain: 'Past Simple в отрицании: did + not + начальная форма глагола. Значит, know остаётся без изменений: did not know (didn’t know).'
        },
        {
          num: 3,
          before: 'By the end of the first week, however, she ',
          after: ' (make) several new friends.',
          prompt: 'MAKE',
          answer: 'had made',
          explain: 'Past Perfect: к моменту в прошлом (by the end of the first week) действие уже завершилось. Образуется had + V3: make → made → had made.'
        },
        {
          num: 4,
          before: 'Now Anna says that she ',
          after: ' (enjoy) her new school much more than her old one.',
          prompt: 'ENJOY',
          answer: 'enjoys',
          explain: 'Present Simple: речь идёт о постоянном факте и повторяющемся отношении (Now … says that she enjoys). Подлежащее she — 3-е лицо ед. ч., поэтому добавляем -s: enjoys.'
        },
        {
          num: 5,
          before: 'Yesterday she ',
          after: ' (write) to me that her class was going on a trip to a museum.',
          prompt: 'WRITE',
          answer: 'wrote',
          explain: 'Past Simple: маркер yesterday. Глагол write неправильный: write → wrote → written. Нужна форма V2 — wrote.'
        },
        {
          num: 6,
          before: 'I hope she ',
          after: ' (send) me some photos from that trip soon.',
          prompt: 'SEND',
          answer: 'will send',
          explain: 'Future Simple: soon указывает на будущее, а hope выражает предположение. Will + начальная форма: will send.'
        }
      ]
    },
    {
      id: 'ts2',
      title: 'Набор 2. Путешествие в горы',
      instruction: 'Прочитайте текст. Заполните пропуски, образовав от слов, напечатанных заглавными буквами в конце строк, грамматически соответствующую форму слова.',
      gaps: [
        {
          num: 1,
          before: 'Last summer my family ',
          after: ' (decide) to spend a week in the mountains.',
          prompt: 'DECIDE',
          answer: 'decided',
          explain: 'Past Simple: маркер last summer. Правильный глагол decide + -ed → decided.'
        },
        {
          num: 2,
          before: 'When we arrived at the hotel, the sun ',
          after: ' (shine) and the air was incredibly fresh.',
          prompt: 'SHINE',
          answer: 'was shining',
          explain: 'Past Continuous: описание фоновой обстановки в момент в прошлом (when we arrived … the sun was shining). Was + V-ing: was shining.'
        },
        {
          num: 3,
          before: 'Our guide told us that he ',
          after: ' (work) in these mountains for ten years.',
          prompt: 'WORK',
          answer: 'had been working',
          explain: 'Past Perfect Continuous: действие началось ранее, длилось десять лет (for ten years) и продолжалось к моменту в прошлом. Had been + V-ing: had been working.'
        },
        {
          num: 4,
          before: 'The next morning we ',
          after: ' (wake) up before sunrise to climb the highest peak.',
          prompt: 'WAKE',
          answer: 'woke',
          explain: 'Past Simple: последовательность событий в прошлом (The next morning … woke up). Неправильный глагол wake → woke → woken.'
        },
        {
          num: 5,
          before: 'By the time we reached the top, the clouds ',
          after: ' (disappear).',
          prompt: 'DISAPPEAR',
          answer: 'had disappeared',
          explain: 'Past Perfect: к моменту в прошлом (by the time we reached) облака уже исчезли. Had + V3: had disappeared.'
        },
        {
          num: 6,
          before: 'The view was so impressive that we ',
          after: ' (take) hundreds of photos.',
          prompt: 'TAKE',
          answer: 'took',
          explain: 'Past Simple: результат в завершённом прошлом. Неправильный глагол take → took → taken, нужна форма V2 — took.'
        }
      ]
    },
    {
      id: 'ts3',
      title: 'Набор 3. Волонтёрский проект',
      instruction: 'Прочитайте текст. Заполните пропуски, образовав от слов, напечатанных заглавными буквами в конце строк, грамматически соответствующую форму слова.',
      gaps: [
        {
          num: 1,
          before: 'Every year hundreds of volunteers ',
          after: ' (take) part in our “Clean River” project.',
          prompt: 'TAKE',
          answer: 'take',
          explain: 'Present Simple: маркер every year, подлежащее volunteers (мн. ч.). Начальная форма take без изменений.'
        },
        {
          num: 2,
          before: 'Last Sunday I ',
          after: ' (join) a group that was cleaning the bank of the river.',
          prompt: 'JOIN',
          answer: 'joined',
          explain: 'Past Simple: маркер last Sunday. Правильный глагол join + -ed → joined.'
        },
        {
          num: 3,
          before: 'While we ',
          after: ' (collect) plastic bottles, a local journalist came to interview us.',
          prompt: 'COLLECT',
          answer: 'were collecting',
          explain: 'Past Continuous: длительное действие (while we were collecting), которое прервало другое событие в прошлом (came). Were + V-ing: were collecting.'
        },
        {
          num: 4,
          before: 'By the end of the day, we ',
          after: ' (collect) more than twenty bags of rubbish.',
          prompt: 'COLLECT',
          answer: 'had collected',
          explain: 'Past Perfect: результат был достигнут к определённому моменту в прошлом (by the end of the day). Had + V3: had collected.'
        },
        {
          num: 5,
          before: 'The journalist said that the article ',
          after: ' (publish) in the local newspaper the following week.',
          prompt: 'PUBLISH',
          answer: 'would be published',
          explain: 'Future-in-the-Past + Passive: в косвенной речи will превращается в would, а статья «будет опубликована» (её опубликуют) → would be + V3: would be published.'
        },
        {
          num: 6,
          before: 'I am sure our project ',
          after: ' (make) our town cleaner and greener in the future.',
          prompt: 'MAKE',
          answer: 'will make',
          explain: 'Future Simple: in the future и I am sure указывают на будущий результат. Will + начальная форма: will make.'
        }
      ]
    },
    {
      id: 'ts4',
      title: 'Набор 4. Онлайн-обучение',
      instruction: 'Прочитайте текст. Заполните пропуски, образовав от слов, напечатанных заглавными буквами в конце строк, грамматически соответствующую форму слова.',
      gaps: [
        {
          num: 1,
          before: 'Nowadays more and more students ',
          after: ' (choose) online courses to prepare for exams.',
          prompt: 'CHOOSE',
          answer: 'choose',
          explain: 'Present Simple: nowadays, подлежащее students (мн. ч.). Форма choose совпадает с начальной.'
        },
        {
          num: 2,
          before: 'My friend Kate ',
          after: ' (study) maths online since September.',
          prompt: 'STUDY',
          answer: 'has been studying',
          explain: 'Present Perfect Continuous: since September — действие началось в прошлом и продолжается до сих пор. Has been + V-ing: has been studying.'
        },
        {
          num: 3,
          before: 'She says that online lessons ',
          after: ' (be) more flexible than traditional ones.',
          prompt: 'BE',
          answer: 'are',
          explain: 'Present Simple: постоянное утверждение в настоящем, подлежащее online lessons (мн. ч.) — форма are.'
        },
        {
          num: 4,
          before: 'However, last month she ',
          after: ' (realise) that she missed live communication with teachers.',
          prompt: 'REALISE',
          answer: 'realised',
          explain: 'Past Simple: маркер last month. Правильный глагол realise + -ed → realised (британское написание).'
        },
        {
          num: 5,
          before: 'So she decided that she ',
          after: ' (combine) online classes with a weekly meeting at school.',
          prompt: 'COMBINE',
          answer: 'would combine',
          explain: 'Future-in-the-Past: после decided (прошлое) будущее действие выражается через would + начальная форма: would combine.'
        },
        {
          num: 6,
          before: 'By June she ',
          after: ' (complete) the whole course successfully.',
          prompt: 'COMPLETE',
          answer: 'will have completed',
          explain: 'Future Perfect: by June — действие завершится к моменту в будущем. Will have + V3: will have completed.'
        }
      ]
    },
    {
      id: 'ts5',
      title: 'Набор 5. Экология города',
      instruction: 'Прочитайте текст. Заполните пропуски, образовав от слов, напечатанных заглавными буквами в конце строк, грамматически соответствующую форму слова.',
      gaps: [
        {
          num: 1,
          before: 'Air pollution ',
          after: ' (become) a serious problem in many large cities nowadays.',
          prompt: 'BECOME',
          answer: 'has become',
          explain: 'Present Perfect: nowadays + результат к настоящему моменту. Has + V3: become → become → become, значит has become.'
        },
        {
          num: 2,
          before: 'Twenty years ago people ',
          after: ' (not / think) about electric cars at all.',
          prompt: 'NOT THINK',
          answer: ["didn't think", 'did not think'],
          explain: 'Past Simple в отрицании: did not + начальная форма think. Маркер twenty years ago.'
        },
        {
          num: 3,
          before: 'Today electric cars ',
          after: ' (produce) by many companies around the world.',
          prompt: 'PRODUCE',
          answer: 'are produced',
          explain: 'Present Simple Passive: автомобили «производятся» компаниями, подлежащее electric cars (мн. ч.) → are + V3: are produced.'
        },
        {
          num: 4,
          before: 'Next year our city ',
          after: ' (open) a new park for cyclists and pedestrians.',
          prompt: 'OPEN',
          answer: 'will open',
          explain: 'Future Simple: маркер next year. Will + начальная форма: will open.'
        },
        {
          num: 5,
          before: 'If we ',
          after: ' (use) public transport more often, the air will become cleaner.',
          prompt: 'USE',
          answer: 'use',
          explain: 'First Conditional: в if-части после if используется Present Simple (не will), даже если речь о будущем. Подлежащее we → use.'
        },
        {
          num: 6,
          before: 'I wish people ',
          after: ' (care) more about the environment.',
          prompt: 'CARE',
          answer: 'cared',
          explain: 'Конструкция I wish + Past Simple выражает пожелание к настоящему. Глагол care правильный → cared.'
        }
      ]
    },
    {
      id: 'ts6',
      title: 'Набор 6. Культура и кино',
      instruction: 'Прочитайте текст. Заполните пропуски, образовав от слов, напечатанных заглавными буквами в конце строк, грамматически соответствующую форму слова.',
      gaps: [
        {
          num: 1,
          before: 'Last week my friends and I ',
          after: ' (go) to the premiere of a new Russian film.',
          prompt: 'GO',
          answer: 'went',
          explain: 'Past Simple: маркер last week. Неправильный глагол go → went → gone.'
        },
        {
          num: 2,
          before: 'The film ',
          after: ' (direct) by a young director who had never worked with such a big team.',
          prompt: 'DIRECT',
          answer: 'was directed',
          explain: 'Past Simple Passive: фильм «был снят» режиссёром. Was + V3: was directed.'
        },
        {
          num: 3,
          before: 'When we entered the hall, the audience ',
          after: ' (discuss) the trailer enthusiastically.',
          prompt: 'DISCUSS',
          answer: 'was discussing',
          explain: 'Past Continuous: длительное действие в момент в прошлом (when we entered … the audience was discussing). Подлежащее audience (неисчисл./собир.) → was + V-ing: was discussing.'
        },
        {
          num: 4,
          before: 'By the end of the film, almost everybody ',
          after: ' (cry).',
          prompt: 'CRY',
          answer: 'had cried',
          explain: 'Past Perfect: к моменту в прошлом (by the end of the film) действие уже завершилось. Had + V3: cry → cried.'
        },
        {
          num: 5,
          before: 'The film is so exciting that it ',
          after: ' (watch) by millions of people all over the world soon.',
          prompt: 'WATCH',
          answer: 'will be watched',
          explain: 'Future Simple Passive: фильм «будут смотреть» зрители, soon указывает на будущее. Will be + V3: will be watched.'
        },
        {
          num: 6,
          before: 'If I ',
          after: ' (have) more free time, I would go to the cinema every week.',
          prompt: 'HAVE',
          answer: 'had',
          explain: 'Second Conditional: нереальное настоящее. В if-части используется Past Simple: if I had. В главной части — would go.'
        }
      ]
    }
  ],

  /* ---------- Вопросы с выбором варианта и объяснением ---------- */
  rulesQuiz: [
    {
      id: 'gq1',
      q: 'By the time we got to the station, the train ______.',
      options: ['left', 'has left', 'had left', 'was leaving'],
      answer: 2,
      explain: 'By the time + Past Simple в придаточном требует Past Perfect в главной части: поезд ушёл раньше, чем мы пришли. Had + V3 → had left.'
    },
    {
      id: 'gq2',
      q: 'She has been learning Spanish ______ three years.',
      options: ['since', 'for', 'from', 'during'],
      answer: 1,
      explain: 'For используется с периодом времени (three years, two hours), since — с точкой отсчёта (since 2020, since Monday).'
    },
    {
      id: 'gq3',
      q: 'If I ______ you, I would apologise to her.',
      options: ['am', 'was', 'were', 'will be'],
      answer: 2,
      explain: 'В конструкции Second Conditional (совет: If I were you) используется форма were для всех лиц. Это устойчивое правило, а не ошибка.'
    },
    {
      id: 'gq4',
      q: 'The letter ______ yesterday, so you should receive it soon.',
      options: ['sent', 'was sent', 'has sent', 'is sent'],
      answer: 1,
      explain: 'Письмо не «отправило» само, его отправили — нужен пассив. Yesterday → Past Simple Passive: was + V3 → was sent.'
    },
    {
      id: 'gq5',
      q: 'He denied ______ the window.',
      options: ['to break', 'breaking', 'break', 'broke'],
      answer: 1,
      explain: 'После deny (отрицать) употребляется герундий (-ing): deny doing something → denied breaking.'
    },
    {
      id: 'gq6',
      q: 'I’m looking forward to ______ from you soon.',
      options: ['hear', 'hearing', 'heard', 'be heard'],
      answer: 1,
      explain: 'В конструкции look forward to слово to — предлог, поэтому после него только герундий: look forward to hearing from you.'
    },
    {
      id: 'gq7',
      q: 'She asked me where I ______ my summer holidays.',
      options: ['spend', 'spent', 'have spent', 'will spend'],
      answer: 1,
      explain: 'В косвенной речи после asked (Past Simple) время сдвигается на шаг назад: “Where do you spend…?” → asked where I spent. Вопрос становится утверждением без do.'
    },
    {
      id: 'gq8',
      q: 'The teacher made us ______ the essay again.',
      options: ['to rewrite', 'rewriting', 'rewrite', 'rewrote'],
      answer: 2,
      explain: 'После make (в значении «заставить») в активной конструкции инфинитив употребляется без to: make somebody do something → made us rewrite.'
    },
    {
      id: 'gq9',
      q: 'This is the ______ film I have ever seen.',
      options: ['more interesting', 'most interesting', 'interesting', 'more interesting than'],
      answer: 1,
      explain: 'Превосходная степень длинного прилагательного: the most interesting. Маркер — the … I have ever seen.'
    },
    {
      id: 'gq10',
      q: 'You ______ park your car here — it’s a pedestrian zone.',
      options: ['mustn’t', 'needn’t', 'don’t have to', 'shouldn’t have'],
      answer: 0,
      explain: 'Mustn’t выражает запрет (нельзя). Needn’t и don’t have to — «нет необходимости», а не запрет.'
    },
    {
      id: 'gq11',
      q: 'He speaks English ______ than his sister.',
      options: ['good', 'better', 'the best', 'more good'],
      answer: 1,
      explain: 'Сравнительная степень наречия well → better. В предложении есть than — значит, нужна сравнительная форма.'
    },
    {
      id: 'gq12',
      q: 'By next June, I ______ my driving test.',
      options: ['will pass', 'will have passed', 'pass', 'have passed'],
      answer: 1,
      explain: 'Future Perfect: by + будущее время означает, что действие завершится к этому моменту: will have passed.'
    },
    {
      id: 'gq13',
      q: 'The report needs ______ before Friday.',
      options: ['to check', 'checking', 'checked', 'be checked'],
      answer: 1,
      explain: 'Конструкция need + -ing имеет пассивное значение: the report needs checking = the report needs to be checked.'
    },
    {
      id: 'gq14',
      q: 'I wish I ______ more attention in class last year.',
      options: ['paid', 'had paid', 'would pay', 'pay'],
      answer: 1,
      explain: 'Сожаление о прошлом выражается через I wish + Past Perfect: had paid. Last year — маркер прошедшего времени.'
    },
    {
      id: 'gq15',
      q: 'We ______ to the mountains last weekend because of the rain.',
      options: ['didn’t went', 'didn’t go', 'not went', 'don’t go'],
      answer: 1,
      explain: 'В Past Simple отрицание строится как did not + начальная форма глагола: didn’t go (не went).'
    },
    {
      id: 'gq16',
      q: 'The museum ______ in 1895 and is still popular today.',
      options: ['was opened', 'opened', 'has opened', 'is opening'],
      answer: 0,
      explain: 'Музей не открывал сам себя — он был открыт. In 1895 → Past Simple Passive: was + V3 → was opened.'
    },
    {
      id: 'gq17',
      q: 'She suggested ______ a picnic in the park.',
      options: ['to have', 'having', 'have', 'had'],
      answer: 1,
      explain: 'После suggest (предложить) используется герундий: suggest doing something → suggested having. Вариант suggest to do — типичная ошибка.'
    },
    {
      id: 'gq18',
      q: 'I’m used to ______ up early, so 6 a.m. is not a problem for me.',
      options: ['get', 'getting', 'got', 'have got'],
      answer: 1,
      explain: 'Be used to + -ing означает «привык(ла) делать»; to здесь предлог. Сравни: used to get up — «раньше вставал».'
    },
    {
      id: 'gq19',
      q: 'If it ______ tomorrow, we will cancel the trip.',
      options: ['will rain', 'rains', 'rained', 'would rain'],
      answer: 1,
      explain: 'First Conditional: в if-части после if не ставится will, используется Present Simple → if it rains.'
    },
    {
      id: 'gq20',
      q: 'The number of students who study abroad ______ growing every year.',
      options: ['are', 'is', 'were', 'have'],
      answer: 1,
      explain: 'Подлежащее — слово number (число, ед. ч.), а не students. Поэтому нужен глагол в единственном числе: is growing.'
    },
    {
      id: 'gq21',
      q: 'I’d rather ______ at home tonight.',
      options: ['stay', 'to stay', 'staying', 'stayed'],
      answer: 0,
      explain: 'После would rather используется инфинитив без to: I’d rather stay. Вариант would rather to stay — ошибка.'
    },
    {
      id: 'gq22',
      q: 'He is the only person ______ knows the answer.',
      options: ['which', 'who', 'whose', 'whom'],
      answer: 1,
      explain: 'Для людей в роли подлежащего используется who. Who knows — кто знает.'
    },
    {
      id: 'gq23',
      q: 'By the time the guests arrived, she ______ everything ready.',
      options: ['got', 'had got', 'has got', 'was getting'],
      answer: 1,
      explain: 'Past Perfect: действие завершилось до момента в прошлом (by the time the guests arrived). Had got.'
    },
    {
      id: 'gq24',
      q: 'This is the first time I ______ such a beautiful sunset.',
      options: ['see', 'saw', 'have seen', 'had seen'],
      answer: 2,
      explain: 'После This is the first time (при первом разе) используется Present Perfect: have seen. Сравни: It was the first time I had seen.'
    }
  ]
};
