/* ============================================================
   УСТНАЯ ЧАСТЬ (Задания 1–4)
   speaking = { meta, plan, reading, questions, interview, project }
   Разметка сложных слов в тексте: [[слово|транскрипция|перевод]]
   ============================================================ */
window.EGE_DATA = window.EGE_DATA || {};

window.EGE_DATA.speaking = {
  meta: {
    time: '17 минут на всю устную часть (включая подготовку)',
    points: '20 первичных баллов',
    tasks: [
      { n: 1, title: 'Чтение текста вслух', points: '1 балл', timing: 'подготовка 1,5 мин + ответ 2 мин' },
      { n: 2, title: 'Условный диалог-расспрос', points: '4 балла', timing: 'подготовка 1,5 мин + 4 × 20 сек' },
      { n: 3, title: 'Диалог-интервью', points: '5 баллов', timing: 'без подготовки + 5 × 40 сек' },
      { n: 4, title: 'Монолог по проекту', points: '10 баллов', timing: 'подготовка 2,5 мин + ответ 3 мин' }
    ]
  },

  plan: [
    {
      n: 1,
      title: 'Чтение текста вслух',
      goal: 'Прочитать стилистически нейтральный текст (150–180 слов) с правильным произношением, ударением, паузами и интонацией.',
      points: [
        'Паузы: точка — длинная, запятая — короткая, перед союзом в длинном предложении — короткий вдох.',
        'Интонация: в утверждениях голос идёт вниз, в перечислениях и вопросах — вверх.',
        'Сложные слова: числительные, даты, географические названия, окончания -ed и -s.',
        'Не «проглатывай» окончания: произноси th ([θ]/[ð]), w/v, ng, звук [ɪ] в слабых слогах.'
      ],
      tip: 'На подготовке (1,5 мин) подчеркни числа, имена и длинные слова, проговори их шёпотом, расставь паузы. Не торопись: темп 120–140 слов в минуту.'
    },
    {
      n: 2,
      title: 'Условный диалог-расспрос',
      goal: 'Задать 4 прямых вопроса по рекламному объявлению и опорным словам.',
      points: [
        'Один вопрос — одна опора. Если опора «location», спрашиваем именно о месте.',
        'Прямой вопрос = вопросительное слово + вспомогательный глагол + подлежащее + основной глагол.',
        '20 секунд на каждый вопрос: успеть произнести вопрос и не потерять интонацию.',
        'Не используйте косвенные вопросы (Could you tell me where…?): они не засчитываются как прямой вопрос.',
        'Если опора — существительное (price), подставь глагол: How much does it cost? / What is the price?'
      ],
      tip: 'Выучи 5 универсальных формул: Where…? How much…? How long…? What kind of…? Are there any…? / Is it…? — и применяй к любой опоре.'
    },
    {
      n: 3,
      title: 'Диалог-интервью',
      goal: 'Ответить на 5 вопросов интервьюера. Каждый ответ — 2–3 связных предложения, а не одно слово.',
      points: [
        'Структура ответа: прямой ответ + причина или пример (2–3 предложения).',
        '40 секунд на ответ: одно предложение — 0 баллов за реплику, двух-трёх фраз достаточно.',
        'Связывай ответы: As for me…, Actually…, Besides…, To tell the truth…',
        'Не бойся пауз: That is an interesting question! Let me think… — это нормально.',
        'Если не понял вопрос — не молчи: Sorry, could you repeat that, please?'
      ],
      tip: 'Тренируйся отвечать по формуле «Answer → because / for example → conclusion». Пример: I prefer reading paper books. It is because I like the smell of paper. Besides, screens make my eyes tired.'
    },
    {
      n: 4,
      title: 'Монолог по теме проекта',
      goal: 'Обосновать выбор двух иллюстраций к проектной работе и выразить своё мнение по её проблематике. 12–15 предложений, 3 минуты.',
      points: [
        'План из 5 пунктов: описание двух фото → сходство → различие → какой вариант предпочитаю → почему.',
        'Начинай с темы проекта: I am going to talk about my project on… / Both pictures illustrate…',
        'Сравнивай по существу: Both photos show… / Unlike the first picture, the second one…',
        'Личное мнение — обязательно и с 2–3 аргументами или примером.',
        'Объём: меньше 12 фраз — риск потерять баллы; 7 и менее — 0 баллов за задание.'
      ],
      tip: 'Не заучивай монолог целиком — эксперты снижают балл за шаблонность. Учи только каркас и 2–3 клише на каждый пункт.'
    }
  ],

  /* ================= ЗАДАНИЕ 1: ЧТЕНИЕ ВСЛУХ ================= */
  reading: {
    tips: [
      'За 1,5 минуты подготовки прочитай текст про себя дважды: сначала для смысла, потом — вслух шёпотом.',
      'Подчеркни числа, даты и имена: в них чаще всего ошибаются (например, 1998 — nineteen ninety-eight, 2,500 — two thousand five hundred).',
      'Отметь длинные слова и проверь ударение: phoˈtography, techˈnology, eˈconomy, ˌinforˈmation.',
      'На время ответа (2 минуты) не спеши: пауза после точки — примерно 1 секунда, после запятой — полсекунды.',
      'Ошибки, которые «режут слух»: неверное окончание -ed (worked [t], wanted [ɪd]), -s после глухих [s], th вместо s/z.'
    ],
    texts: [
      {
        id: 'rt1',
        title: 'Текст 1. Городские сады',
        subtitle: 'Тема: природа и общество. 150 слов',
        text: `Urban gardening has become a [[popular|ˈpɒpjələ(r)|популярный]] [[hobby|ˈhɒbi|хобби]] in many cities. People grow [[vegetables|ˈvedʒtəblz|овощи]], fruit and flowers on roofs, in [[courtyards|ˈkɔːtjɑːdz|дворах]] and even on [[balconies|ˈbælkəniz|балконах]]. The idea is simple: [[fresh|freʃ|свежие]] food can be grown [[almost|ˈɔːlməʊst|почти]] everywhere if there is enough light and water.

Researchers say that city gardens make [[neighbourhoods|ˈneɪbəhʊdz|районы]] [[greener|ˈɡriːnə(r)|зеленее]] and cooler in summer. They also help people [[reduce|rɪˈdjuːs|сокращать]] the amount of [[rubbish|ˈrʌbɪʃ|мусора]] because families [[recycle|ˌriːˈsaɪkl|перерабатывают]] food waste as [[fertiliser|ˈfɜːtɪlaɪzə(r)|удобрение]].

Some schools and companies [[support|səˈpɔːt|поддерживают]] the idea too. They create small gardens on their roofs and [[encourage|ɪnˈkʌrɪdʒ|поощряют]] students and workers to take part. In several cities, [[local|ˈləʊkl|местные]] [[authorities|ɔːˈθɒrətiz|власти]] even give people free seeds and soil.

However, some [[residents|ˈrezɪdənts|жители]] [[complain|kəmˈpleɪn|жалуются]] that [[gardening|ˈɡɑːdnɪŋ|садоводство]] takes too much time and effort. [[Experts|ˈekspɜːts|эксперты]] [[recommend|ˌrekəˈmend|рекомендуют]] starting with a few [[pots|pɒts|горшков]] of herbs on a sunny window. In their opinion, [[growing|ˈɡrəʊɪŋ|выращивание]] your own food is not only [[useful|ˈjuːsfl|полезное]], but also a great way to meet your [[neighbours|ˈneɪbəz|соседей]].`
      },
      {
        id: 'rt2',
        title: 'Текст 2. Онлайн-обучение',
        subtitle: 'Тема: образование и технологии. 170 слов',
        text: `Online learning has changed the way students [[prepare|prɪˈpeə(r)|готовятся]] for exams. Thousands of teenagers now [[attend|əˈtend|посещают]] [[virtual|ˈvɜːtʃuəl|виртуальные]] lessons, watch [[educational|ˌedʒuˈkeɪʃənl|образовательные]] videos and take [[interactive|ˌɪntərˈæktɪv|интерактивные]] tests.

The main [[advantage|ədˈvɑːntɪdʒ|преимущество]] of online courses is [[flexibility|ˌfleksəˈbɪləti|гибкость]]. Students can study at their own pace and choose the [[materials|məˈtɪəriəlz|материалы]] that suit them best. Besides, they do not need to spend time or money on travelling to a [[timetable|ˈtaɪmteɪbl|расписание]]-based class.

Another [[advantage|ədˈvɑːntɪdʒ|преимущество]] is that students can watch difficult parts of a lesson again as many times as they need. This is especially [[helpful|ˈhelpfl|полезно]] for those who prepare for exams on their own.

On the other hand, many teachers [[argue|ˈɑːɡjuː|утверждают]] that online learning cannot [[replace|rɪˈpleɪs|заменить]] direct [[communication|kəˌmjuːnɪˈkeɪʃn|общение]]. Without live [[discussions|dɪˈskʌʃnz|обсуждений]], some students lose [[motivation|ˌməʊtɪˈveɪʃn|мотивацию]] and feel [[isolated|ˈaɪsəleɪtɪd|изолированными]]. They also find it difficult to ask questions and get [[immediate|ɪˈmiːdiət|немедленную]] feedback.

Many schools now combine traditional lessons with online tasks, and this mix seems to work best for most learners. In conclusion, experts [[believe|bɪˈliːv|считают]] that a [[combination|ˌkɒmbɪˈneɪʃn|сочетание]] of traditional lessons and online [[resources|rɪˈzɔːsɪz|ресурсов]] is the best [[solution|səˈluːʃn|решение]] for modern education.`
      },
      {
        id: 'rt3',
        title: 'Текст 3. Волонтёрство среди молодёжи',
        subtitle: 'Тема: общество и волонтёрство. 156 слов',
        text: `Volunteering is becoming increasingly popular among young people. Every year, [[thousands|ˈθaʊzndz|тысячи]] of students [[join|dʒɔɪn|присоединяются]] [[charity|ˈtʃærəti|благотворительные]] projects, help in animal [[shelters|ˈʃeltəz|приютах]] and [[organise|ˈɔːɡənaɪz|организуют]] [[environmental|ɪnˌvaɪrənˈmentl|экологические]] campaigns.

According to recent [[research|rɪˈsɜːtʃ|исследования]], [[teenagers|ˈtiːneɪdʒəz|подростки]] who [[volunteer|ˌvɒlənˈtɪə(r)|работают волонтёрами]] feel more [[confident|ˈkɒnfɪdənt|уверенными]] and [[responsible|rɪˈspɒnsəbl|ответственными]]. They learn to [[cooperate|kəʊˈɒpəreɪt|сотрудничать]], solve problems and manage their time. Many of them say that helping others gives them a sense of [[achievement|əˈtʃiːvmənt|достижения]].

Volunteering can also help young people choose a future career. For example, someone who works in a charity shop may [[discover|dɪˈskʌvə(r)|обнаружить]] an interest in business, while a volunteer at a hospital may decide to become a doctor. Besides, universities and [[employers|ɪmˈplɔɪəz|работодатели]] often [[pay attention to|peɪ əˈtenʃn tuː|обращают внимание на]] volunteering experience because it shows that a person is ready to take [[responsibility|rɪˌspɒnsəˈbɪləti|ответственность]].

Some young people, however, [[give up|ɡɪv ʌp|бросают]] volunteering after a few weeks because they find it [[boring|ˈbɔːrɪŋ|скучным]] or too [[time-consuming|ˈtaɪm kənsjuːmɪŋ|трудоёмким]]. [[Teachers|ˈtiːtʃəz|учителя]] and parents can help by showing how [[valuable|ˈvæljuəbl|ценен]] this [[experience|ɪkˈspɪəriəns|опыт]] is for future [[careers|kəˈrɪəz|карьеры]] and for the whole [[community|kəˈmjuːnəti|общество]].`
      }
    ]
  },

  /* ================= ЗАДАНИЕ 2: ВОПРОСЫ ================= */
  questions: {
    tips: [
      'Опора в задании — существительное (location, price, duration, group size). Преврати его в вопрос: Where is…? How much does…? How long does…? How many people…?',
      'Прямой вопрос обязателен: вопросительное слово → вспомогательный глагол → подлежащее → смысловой глагол.',
      'Не начинай с Could you tell me… / Do you know… — это косвенные вопросы, они не засчитываются.',
      'Следи за временем: 20 секунд на вопрос, говори чётко и с вопросительной интонацией.'
    ],
    formulas: [
      { theme: 'Место / location', formula: 'Where is/are …? / Where does … take place?', example: 'Where is the language camp located?' },
      { theme: 'Цена / price, cost', formula: 'How much does/do … cost? / How much is …?', example: 'How much does the course cost?' },
      { theme: 'Длительность / duration, opening hours', formula: 'How long does … last? / When does … start/finish? / What are the opening hours?', example: 'How long does each lesson last?' },
      { theme: 'Дата / dates, time', formula: 'When does … start? / What time does … begin?', example: 'When does the camp start?' },
      { theme: 'Количество / group size, number of people', formula: 'How many people/students are there in …? / How large is …?', example: 'How many students are there in a group?' },
      { theme: 'Программа / activities, programme', formula: 'What kind of activities are included? / What can visitors do there?', example: 'What kind of activities are included in the programme?' },
      { theme: 'Проживание / accommodation', formula: 'Where will the participants live? / What kind of accommodation is provided?', example: 'What kind of accommodation is provided?' },
      { theme: 'Условия / conditions, requirements', formula: 'Are there any special requirements? / Do I need to bring …? / Is … included in the price?', example: 'Is breakfast included in the price?' },
      { theme: 'Оплата / payment, discounts', formula: 'Can I pay by card? / Are there any discounts for students?', example: 'Are there any discounts for schoolchildren?' },
      { theme: 'Преподаватели / teachers, instructors', formula: 'Who will teach the course? / Are the instructors qualified?', example: 'Are the instructors native speakers?' }
    ],
    tasks: [
      {
        id: 'qt1',
        title: 'Ситуация 1. Фитнес-центр для подростков',
        situation: 'You are thinking of joining a new fitness centre for teenagers. You have 20 seconds to ask a direct question about each point of the advertisement.',
        points: [
          { key: 'location', prompt: 'Location', answer: 'Where is the fitness centre located?', alt: ['Where is the fitness centre situated?'], wrong: 'Where the fitness centre is located?', why: 'В прямом вопросе нужна инверсия: is ставится перед подлежащим the fitness centre.' },
          { key: 'open', prompt: 'Opening hours', answer: 'What are the opening hours of the fitness centre?', alt: ['When does the fitness centre open and close?', 'What time does the fitness centre open?'], wrong: 'When the fitness centre opens?', why: 'Без вспомогательного глагола does это не вопрос, а фрагмент утверждения.' },
          { key: 'price', prompt: 'Price', answer: 'How much does the monthly membership cost?', alt: ['How much is the monthly membership?', 'How much does it cost to join the fitness centre?'], wrong: 'How much the monthly membership costs?', why: 'После how much нужен вспомогательный глагол does, а смысловой глагол стоит в начальной форме cost.' },
          { key: 'group', prompt: 'Group size', answer: 'How many people are there in a training group?', alt: ['How large are the training groups?', 'How many students train in one group?'], wrong: 'How many people in a training group?', why: 'В полном прямом вопросе должно быть сказуемое: are there / train.' }
        ]
      },
      {
        id: 'qt2',
        title: 'Ситуация 2. Языковой лагерь на Мальте',
        situation: 'You are considering a summer language camp in Malta for your holidays. Ask four direct questions about the advertisement.',
        points: [
          { key: 'dates', prompt: 'Dates', answer: 'When does the summer camp start?', alt: ['What are the dates of the camp?', 'When does the camp begin?'], wrong: 'When the summer camp starts?', why: 'Прямой вопрос требует инверсии или вспомогательного глагола does: When does … start?' },
          { key: 'accommodation', prompt: 'Accommodation', answer: 'What kind of accommodation is provided?', alt: ['Where will the students live?', 'Is accommodation included in the price?'], wrong: 'What kind of accommodation?', why: 'Это неполный вопрос без сказуемого. Нужно is provided / will the students live.' },
          { key: 'activities', prompt: 'Activities', answer: 'What kind of activities can students do in the camp?', alt: ['What activities are included in the programme?', 'What can students do in their free time?'], wrong: 'What activities students can do?', why: 'Модальный глагол can ставится перед подлежащим: can students do.' },
          { key: 'cost', prompt: 'Cost', answer: 'How much does the camp cost?', alt: ['How much is the camp?', 'How much does a two-week course cost?'], wrong: 'How much the camp costs?', why: 'Порядок слов: how much + does + подлежащее + cost (без -s).' }
        ]
      },
      {
        id: 'qt3',
        title: 'Ситуация 3. Онлайн-курс фотографии',
        situation: 'You want to take an online photography course. Ask four direct questions about the advertisement.',
        points: [
          { key: 'duration', prompt: 'Duration', answer: 'How long does the course last?', alt: ['How many weeks does the course last?'], wrong: 'How long the course lasts?', why: 'Нужен вспомогательный глагол does и начальная форма last.' },
          { key: 'price', prompt: 'Price', answer: 'How much does the course cost?', alt: ['How much is the course?'], wrong: 'How much costs the course?', why: 'Вспомогательный глагол does обязателен: How much does the course cost?' },
          { key: 'certificate', prompt: 'Certificate', answer: 'Do students get a certificate after completing the course?', alt: ['Will I get a certificate at the end of the course?', 'Is a certificate given after the course?'], wrong: 'Students get a certificate?', why: 'Вопрос-утверждение без инверсии не считается прямым вопросом: нужно Do students get…?' },
          { key: 'teacher', prompt: 'Teacher', answer: 'Who will teach the course?', alt: ['Who is the teacher of the course?', 'Are the teachers professional photographers?'], wrong: 'Who the course teaches?', why: 'Смысл вопроса: кто будет вести курс. Who will teach the course? — правильная конструкция.' }
        ]
      }
    ]
  },

  /* ================= ЗАДАНИЕ 3: ИНТЕРВЬЮ ================= */
  interview: {
    tips: [
      'Каждый ответ — 2–3 предложения: прямой ответ + причина, пример или пояснение.',
      'Односложные ответы (Yes, I do. / No, I don’t.) оцениваются в 0 баллов за реплику.',
      'Говори 40 секунд: если ответ получился коротким, добавь пример из жизни или своё отношение.',
      'Пользуйся связками: As for me…, Actually…, To tell the truth…, Besides…, For example…, That is why…',
      'Если не знаешь, что ответить, выигрывай время: That is an interesting question! Let me think for a moment…'
    ],
    formula: 'Прямой ответ → because / for example → дополнительная мысль или вывод',
    cards: [
      {
        id: 'iv1',
        title: 'Карточка 1. Свободное время и хобби',
        intro: 'Imagine you are taking part in a survey about free time. Answer the interviewer’s five questions.',
        questions: [
          { q: 'How much free time do you have on weekdays?', sample: 'To tell the truth, I do not have much free time on weekdays because I have a lot of homework. I usually finish my lessons at three o’clock and study until six. Only after that I can relax and do something I enjoy.' },
          { q: 'What do you usually do to relax after school?', sample: 'After school I usually listen to music or play video games for half an hour. It helps me switch off and forget about the stress of the day. Sometimes I go for a walk with my friends if the weather is good.' },
          { q: 'Do you prefer spending your free time alone or with friends? Why?', sample: 'I prefer spending my free time with friends because it is much more fun. We can talk, play basketball or just walk around the city together. However, sometimes I also enjoy being alone with a good book.' },
          { q: 'What new hobby would you like to try in the future?', sample: 'I would like to try photography in the future. I think it is a creative way to capture important moments and share them with other people. Besides, it can help me travel more and notice beautiful things around me.' },
          { q: 'Why do you think hobbies are important for young people?', sample: 'I believe hobbies are important because they help young people relax and express themselves. For example, playing sport keeps us healthy, and drawing develops imagination. Moreover, hobbies often help us find new friends with similar interests.' }
        ]
      },
      {
        id: 'iv2',
        title: 'Карточка 2. Школа и будущая профессия',
        intro: 'Imagine you are answering questions about your school and future career plans.',
        questions: [
          { q: 'What is your favourite subject at school?', sample: 'My favourite subject is English because I enjoy learning new words and communicating with people. Moreover, I think it will be very useful for my future career. Our teacher always makes lessons interesting and interactive.' },
          { q: 'What do you like most about your school?', sample: 'What I like most about my school is the atmosphere and the teachers. They are always ready to help us and explain difficult topics again. Besides, there are many interesting clubs where we can develop our talents.' },
          { q: 'What profession are you going to choose? Why?', sample: 'I am going to become an IT specialist because I am interested in computers and modern technologies. I like solving complex problems and creating something useful for people. Besides, this profession offers good opportunities to work abroad.' },
          { q: 'What skills are important for your future profession?', sample: 'I think the most important skills are responsibility and the ability to work in a team. A specialist also needs good communication skills and the desire to learn all the time. Of course, knowledge of English is very important today.' },
          { q: 'Do you think school gives enough practical skills for adult life? Why or why not?', sample: 'I think school gives us many useful basics, such as reading, writing and teamwork. However, I would like to have more lessons on managing money and time. In my opinion, these practical skills are necessary for adult life.' }
        ]
      },
      {
        id: 'iv3',
        title: 'Карточка 3. Технологии и интернет',
        intro: 'Imagine you are answering questions about modern technologies in your life.',
        questions: [
          { q: 'How much time do you spend on the internet every day?', sample: 'On average, I spend about three or four hours on the internet every day. Most of this time I use it for studying and looking for information. In the evening I also watch videos or chat with my friends.' },
          { q: 'What do you use your smartphone for?', sample: 'I use my smartphone for many things: I text my friends, listen to music and check my timetable. It also helps me look up new words when I study English. Without it, my daily routine would be much more difficult.' },
          { q: 'Do you think social media is useful or harmful? Why?', sample: 'I think social media has both benefits and disadvantages. On the one hand, it helps people stay in touch and share interesting ideas. On the other hand, it can take too much time and make us compare ourselves with others.' },
          { q: 'How can teenagers use the internet safely?', sample: 'Teenagers should never share their personal data or passwords with strangers. It is also important to use strong passwords and be careful with links. Besides, it is better to limit time online and communicate with real friends more often.' },
          { q: 'What technology would you like to see in the future?', sample: 'I would like to see more affordable robots that can help elderly people and people with disabilities. They could clean the house, remind them to take medicine and call for help. In my opinion, technology should make life easier for everyone.' }
        ]
      }
    ]
  },

  /* ================= ЗАДАНИЕ 4: МОНОЛОГ ================= */
  project: {
    tips: [
      'На подготовку 2,5 минуты: запиши ключевые слова к каждому пункту плана — не пиши полный текст, на экзамене его нельзя заучивать.',
      'Начинай с темы проекта и связи фото с темой: I am going to talk about my project on… / Both photos illustrate different ways of…',
      'Описание — 2–3 фразы о каждом фото, затем сходство (both…, a common feature…), различие (unlike, while, whereas, in contrast).',
      'Пункт «which would you prefer» + «explain why» — обязателен. Дай 2–3 причины или пример.',
      'Объём: 12–15 фраз, 3 минуты. Не замолкай: лучше сказать проще, но сказать все пункты плана.'
    ],
    plan: [
      { n: 1, title: 'Тема проекта и описание двух фото', phrases: ['I am going to talk about my project on…', 'Both photos illustrate different ways of…', 'In the first photo, I can see…', 'In the second photo, there are…'] },
      { n: 2, title: 'Сходство', phrases: ['Both pictures have a lot in common.', 'The common feature of both photos is that…', 'In both photos, people are…'] },
      { n: 3, title: 'Различие', phrases: ['However, there are some differences.', 'Unlike the first photo, the second one shows…', 'While the first picture…, the second picture…'] },
      { n: 4, title: 'Какой вариант предпочитаю', phrases: ['As for me, I would prefer…', 'Personally, I would choose the first/second photo because…'] },
      { n: 5, title: 'Объяснение выбора (2–3 аргумента)', phrases: ['First of all, …', 'Moreover, …', 'For example, …', 'That is why I think this option is better.'] }
    ],
    phrases: [
      { group: 'Вступление', items: ['I am going to talk about my project on…', 'I have chosen two photos to illustrate my project.', 'Both photos illustrate different ways of…'] },
      { group: 'Описание фото', items: ['In the first photo, I can see… It looks like it was taken…', 'In the second photo, there is/are…', 'The people in the photo seem to be…', 'In the foreground / in the background…'] },
      { group: 'Сходство', items: ['Both photos have a lot in common.', 'The main similarity is that…', 'In both photos, people are…'] },
      { group: 'Различие', items: ['However, there are some differences.', 'Unlike the first photo, the second one…', 'While the first picture shows…, the second one…', 'The main difference is that…'] },
      { group: 'Мнение и аргументы', items: ['As for me, I would prefer…', 'Personally, I think the first option is better because…', 'First of all / Firstly, …', 'Moreover, …', 'For example, …', 'That is why I would choose…'] },
      { group: 'Завершение', items: ['That is all I wanted to say about these photos.', 'Thank you for listening.'] }
    ],
    templates: [
      {
        id: 'pt1',
        title: 'Проект «Способы путешествовать» (фото: поезд и самолёт)',
        opening: 'I am going to talk about my project on the ways people travel. Both photos illustrate different means of transport.',
        photo1: 'In the first photo, I can see a modern high-speed train standing at a platform. It looks like it was taken at a railway station in the morning. There are a few passengers with suitcases in the background.',
        photo2: 'In the second photo, there is a big aeroplane flying high above the clouds. It seems that the photo was taken from another plane or from the ground with a long lens. The sky is bright and clear.',
        common: 'Both photos have a lot in common: they show transport that helps people cover long distances and get to new places quickly. Besides, both trains and planes are used by tourists and businesspeople.',
        different: 'However, there are some differences. Unlike the train, the plane travels much faster and can cross oceans. While travelling by train is usually cheaper and more environmentally friendly, flying saves a lot of time on very long routes.',
        prefer: 'As for me, I would prefer travelling by train for most trips. First of all, I enjoy looking out of the window and watching the landscape change. Moreover, train stations are usually in the city centre, so there is no need to get there two hours before departure. That is why I think the train is a more comfortable option for me.'
      },
      {
        id: 'pt2',
        title: 'Проект «Как подростки читают книги» (фото: бумажная книга и планшет)',
        opening: 'I am going to talk about my project on the ways teenagers read books today. Both photos illustrate two different formats of reading.',
        photo1: 'In the first photo, I can see a girl sitting in a park and reading a thick paper book. She looks relaxed and focused on the story. There are green trees and a bench around her.',
        photo2: 'In the second photo, a boy is reading something on a tablet in a cafe. He is holding the device in one hand and a cup of coffee in the other. The atmosphere seems quiet and calm.',
        common: 'Both pictures have a lot in common. They show young people who enjoy reading and spend their free time with an interesting story. In both cases, the main activity is getting information from a text.',
        different: 'However, the formats are quite different. Unlike the paper book, the tablet can store hundreds of books and has a backlit screen. While reading a paper book is more traditional and does not need a charger, a tablet is lighter and allows you to change the font size.',
        prefer: 'As for me, I would choose the paper book. First of all, I like the feeling of turning pages and the smell of paper. Moreover, reading from a screen for a long time makes my eyes tired. That is why paper books remain my favourite way to read.'
      },
      {
        id: 'pt3',
        title: 'Проект «Здоровый образ жизни» (фото: пробежка в парке и тренировка в зале)',
        opening: 'I am going to talk about my project on the ways young people keep fit. Both photos show different kinds of physical activity.',
        photo1: 'In the first photo, I can see a young man running in a city park early in the morning. He is wearing sports clothes and headphones. The sun is rising and the air looks fresh.',
        photo2: 'In the second photo, there are two people exercising in a modern gym with machines and weights. They seem to be working out with a trainer. The room is bright and well equipped.',
        common: 'Both photos have a lot in common: they show people who care about their health and try to stay in good shape. In both cases, regular exercise helps to reduce stress and feel more energetic.',
        different: 'However, there are some differences. Unlike running in the park, training in the gym needs special equipment and a membership card. While outdoor exercise is free and takes place in the fresh air, a gym offers professional advice and protection from bad weather.',
        prefer: 'As for me, I would prefer exercising in the gym. First of all, I do not like running alone in cold weather, and the gym is warm all year round. Moreover, a trainer can explain how to do the exercises correctly so that I do not get injured. That is why the gym seems to me the best choice.'
      }
    ],
    sampleFull: {
      title: 'Полный образец ответа (14–15 фраз)',
      text: `I am going to talk about my project on the ways young people keep fit. Both photos show different kinds of physical activity. In the first photo, I can see a young man running in a city park early in the morning. He is wearing sports clothes and headphones. The sun is rising and the air looks fresh. In the second photo, there are two people exercising in a modern gym with machines and weights. They seem to be working out with a trainer. The room is bright and well equipped.

Both photos have a lot in common: they show people who care about their health and try to stay in good shape. In both cases, regular exercise helps to reduce stress and feel more energetic.

However, there are some differences. Unlike running in the park, training in the gym needs special equipment and a membership card. While outdoor exercise is free and takes place in the fresh air, a gym offers professional advice and protection from bad weather.

As for me, I would prefer exercising in the gym. First of all, I do not like running alone in cold weather, and the gym is warm all year round. Moreover, a trainer can explain how to do the exercises correctly so that I do not get injured. That is why I think the gym is the best choice for me.

That is all I wanted to say about these photos. Thank you for listening.`,
      notes: '15 фраз по пяти пунктам плана. Вступление → описание двух фото → сходство (2 фразы) → различие (2 фразы) → выбор и 2 причины → завершение. Использованы связки Both…, Unlike…, While…, First of all…, Moreover…, That is why…'
    },
    topics: [
      'Способы путешествовать (поезд / самолёт)',
      'Как подростки читают книги (бумажная книга / планшет)',
      'Здоровый образ жизни (бег в парке / тренировка в зале)',
      'Способы учиться (онлайн-курс / обычный урок в классе)',
      'Как провести выходные (пикник на природе / поход в кино)',
      'Популярные виды спорта (футбол / плавание)',
      'Способы общения (видеозвонок / личная встреча)',
      'Способы готовить еду (домашняя еда / кафе)',
      'Хобби (рисование / фотография)',
      'Покупки (обычный магазин / интернет-магазин)'
    ]
  },

  mistakes: [
    { title: 'Заученный монолог без привязки к картинкам', why: 'Эксперты слышат шаблон и снижают балл по К1: в монологе нет деталей конкретных фотографий.', fix: 'Учи только каркас и связки; детали (кто, где, что делает) бери с картинки.' },
    { title: 'Пропущен пункт плана', why: 'Каждый пункт плана — отдельный аспект содержания. Без «сходства» или «мнения» теряется балл, а без нескольких пунктов — 0 по К1.', fix: 'На подготовке выпиши 5 пунктов на листок и отмечай, что уже сказал.' },
    { title: 'Односложные ответы в задании 3', why: 'Ответ из одного слова или одной фразы оценивается в 0 баллов за реплику.', fix: 'Формула: ответ + because / for example + вывод. Говори 2–3 предложения.' },
    { title: 'Косвенные вопросы в задании 2', why: 'Could you tell me where the camp is located? — не прямой вопрос, балл не засчитывается.', fix: 'Задавай прямые вопросы: Where is the camp located? How much does it cost?' },
    { title: 'Ошибки в интонации и темпе (задание 1)', why: 'Монотонное чтение и отсутствие пауз снижают балл; окончания -ed и -s «проглатываются».', fix: 'Делай паузы, читай числа и даты вслух, не торопись: 120–140 слов в минуту.' }
  ]
};
