/* ============================================================
   ПИСЬМЕННАЯ ЧАСТЬ (Задания 37 и 38)
   writing.letter — письмо 37
   writing.essay — эссе 38
   ============================================================ */
window.EGE_DATA = window.EGE_DATA || {};

window.EGE_DATA.writing = {
  letter: {
    meta: {
      title: 'Задание 37. Электронное письмо другу',
      points: '6 первичных баллов',
      volume: '100–140 слов (проверяется от 90 до 154)',
      time: 'около 20 минут',
      level: 'базовый уровень'
    },
    criteria: [
      { code: 'К1', name: 'Решение коммуникативной задачи', max: 2, desc: 'Полные ответы на 3 вопроса друга, 3 вопроса по теме, соблюдение стиля и норм вежливости. При 0 баллов по К1 всё задание оценивается в 0.' },
      { code: 'К2', name: 'Организация текста', max: 2, desc: 'Логичность, деление на абзацы, правильные обращение, завершающая фраза и подпись, связки.' },
      { code: 'К3', name: 'Языковое оформление', max: 2, desc: 'Лексика, грамматика, орфография и пунктуация. 2 балла — не более 1–2 лексико-грамматических и 1–2 орфографических/пунктуационных ошибок.' }
    ],
    structure: [
      { part: 'Обращение', hint: 'С отдельной строки, после запятой: Dear Emma,', words: '2 слова' },
      { part: 'Абзац 1: благодарность и эмоции', hint: 'Thanks for your email. It was great to hear from you. / I’m glad you liked…', words: '2 предложения' },
      { part: 'Абзац 2: ответы на вопросы друга', hint: 'Каждый ответ — 1–2 предложения. Отвечай на ВСЕ три вопроса, не пропуская ни одного. Используй связки: As for me…, Besides…, Actually…', words: '40–55 слов' },
      { part: 'Абзац 3: три вопроса по теме', hint: 'Начинай с фразы-мостика: I’d like to ask you some questions about… Then ask 3 прямой вопроса с вопросительным знаком.', words: '25–35 слов' },
      { part: 'Завершающая фраза', hint: 'Write back soon! / Take care, / Best wishes, — с отдельной строки', words: '2–3 слова' },
      { part: 'Подпись', hint: 'Имя без точки в конце: Yours, Alex / Alex', words: '1–2 слова' },
      { part: 'Дата', hint: 'Не пишется.', words: '—' }
    ],
    phrases: [
      { group: 'Обращение', items: ['Dear Emma,', 'Hi Sam,', 'Dear Mr Brown, (если друг — учитель, но в ЕГЭ пишем другу: Dear…)'] },
      { group: 'Начало письма', items: ['Thanks for your email. It was great to hear from you.', 'I was very glad to get your message.', 'It was nice to hear from you again.', 'Sorry for not writing earlier — I was busy preparing for my exams.'] },
      { group: 'Ответы на вопросы', items: ['As for me, …', 'Actually, …', 'To tell the truth, …', 'In my opinion, …', 'What about me, I usually…', 'Speaking about my school, I should say that…'] },
      { group: 'Переход к вопросам', items: ['I’d like to ask you some questions about your new school.', 'By the way, I have a few questions about…', 'Now I have some questions for you about…'] },
      { group: 'Вопросительные формулы', items: ['What is … like?', 'How often do you …?', 'Do you have …?', 'Are there any …?', 'How long does it take to …?', 'What kind of … do you prefer?'] },
      { group: 'Завершение', items: ['Write back soon!', 'I’m looking forward to your answer.', 'Take care,', 'Best wishes,', 'Yours,'] },
      { group: 'Неформальные связки (умеренно)', items: ['Also, …', 'Besides, …', 'Anyway, …', 'By the way, …', 'So, …', 'Well, …'] }
    ],
    rules: [
      'Объём 100–140 слов. Меньше 90 слов — 0 баллов, больше 154 — проверяют только первые 140 слов.',
      'Считаются все слова, включая обращение и подпись; стяжённые формы (I’m, don’t) — одно слово; числа и проценты — одно слово.',
      'Пиши неформально, но без сленга: I’m, it’s, don’t — уместны; gonna, wanna, LOL — нет.',
      'Обязательно задай ровно 3 вопроса по указанной теме — каждый с вопросительным знаком.',
      'Не переписывай формулировку задания: она не засчитывается в объём.',
      'Каждый ответ и вопросы — с новой строки, между абзацами оставляй пустую строку.',
      'Соблюдай нормы вежливости: поблагодари за письмо, вырази эмоции, пожелай написать снова.',
      'Проверь порядок слов в вопросах: What is your school like? (не What your school is like?).'
    ],
    mistakes: [
      { wrong: 'I want to ask you about…', right: 'I’d like to ask you about… / I have a few questions about…', why: '“I want” звучит категорично и менее вежливо, чем I’d like.' },
      { wrong: 'How your new school is?', right: 'What is your new school like? / How do you like your new school?', why: 'Прямой вопрос требует инверсии; How … is без like — калька с русского.' },
      { wrong: 'Thanks for your letter.', right: 'Thanks for your email.', why: 'В ЕГЭ 37 — электронное письмо (email), а не бумажное письмо. Слово letter эксперт может счесть неточностью.' },
      { wrong: 'Dear Emma!', right: 'Dear Emma,', why: 'В англоязычном письме после обращения ставится запятая, а не восклицательный знак.' },
      { wrong: 'I am agree with you.', right: 'I agree with you.', why: 'Agree — глагол, am не нужен.' },
      { wrong: 'Ask 3 questions about her school. (вопросы не заданы)', right: 'What is your new school like? Do you have a drama club?', why: 'Отсутствие вопросов — нераскрытый аспект содержания (минус балл по К1).' }
    ],
    tasks: [
      {
        id: 'ltr1',
        title: 'Письмо 1. Новая школа',
        prompt: `You have received an email message from your English-speaking pen-friend, Emma:

… I’ve just moved to a new school because my parents found a new job in another city. I’m a bit nervous, but I hope I’ll make friends soon. What is your school like? Which subjects do you find the most difficult? How do you usually spend your free time?
Write an email message to Emma. In your message: answer her 3 questions; ask 3 questions about her new school.
Write 100–140 words.`,
        toAnswer: ['What is your school like?', 'Which subjects do you find the most difficult?', 'How do you usually spend your free time?'],
        toAsk: 'Ask 3 questions about her new school (building, teachers, clubs, classmates, way to school).',
        useful: ['As for my school, it is a large modern building in the centre of my town.', 'To tell the truth, Maths and Physics are the most difficult subjects for me.', 'I’d like to ask you some questions about your new school.'],
        sample: `Dear Emma,

Thanks for your email. It was great to hear from you, and I’m sure you will soon make new friends!

As for my school, it is a large modern building near the park. I like it because there are two gyms and a big library. To tell the truth, Maths and Physics are the most difficult subjects for me, but I enjoy English and History. In my free time I usually play basketball with my friends or go to the cinema.

I’d like to ask you some questions about your new school. What is your new school like? Are there any interesting clubs there? How long does it take you to get to school?

Write back soon!
Take care,
Alex

(123 слова)`,
        sampleNotes: 'Абзацы: обращение → благодарность → ответы на 3 вопроса → 3 вопроса о новой школе → завершающая фраза → подпись. В ответах использованы связки As for…, To tell the truth…; вопросы — прямые, с инверсией.'
      },
      {
        id: 'ltr2',
        title: 'Письмо 2. Спорт и хобби',
        prompt: `You have received an email message from your English-speaking pen-friend, Oliver:

… You know, I’ve decided to join a sports camp this summer. I want to get fit and try something new. What sport do you do? Do your friends do any sports? How do you keep fit in winter?
Write an email message to Oliver. In your message: answer his 3 questions; ask 3 questions about his sports camp.
Write 100–140 words.`,
        toAnswer: ['What sport do you do?', 'Do your friends do any sports?', 'How do you keep fit in winter?'],
        toAsk: 'Ask 3 questions about his sports camp (place, activities, cost, instructors, time).',
        useful: ['I’ve been playing volleyball for three years.', 'Most of my friends are fond of cycling and swimming.', 'In winter I prefer skiing and skating.'],
        sample: `Dear Oliver,

Thanks for your message! It’s great to hear that you’ve decided to join a sports camp.

I’ve been playing volleyball for three years, and I really enjoy it because it teaches us to work in a team. Most of my friends are also fond of sports: two of them go swimming, and my best friend plays football. In winter it is hard to stay active, but I prefer skiing and skating. Besides, I try to walk to school every day.

By the way, I have a few questions about your sports camp. Where is it located? What kind of activities can you do there? How much does it cost?

Write back soon!
Best wishes,
Alex

(118 слов)`,
        sampleNotes: '3 ответа развёрнуты, заданы 3 прямых вопроса (Where…? What kind of…? How much…?). Стиль неформальный, но грамматически корректный.'
      },
      {
        id: 'ltr3',
        title: 'Письмо 3. Путешествия',
        prompt: `You have received an email message from your English-speaking pen-friend, Sophie:

… My family is planning a big trip to Canada next summer. We’ve never been there before, so I’m really excited! What is your favourite way to travel? Where did you go last summer? What do you usually take with you when you travel?
Write an email message to Sophie. In your message: answer her 3 questions; ask 3 questions about her trip to Canada.
Write 100–140 words.`,
        toAnswer: ['What is your favourite way to travel?', 'Where did you go last summer?', 'What do you usually take with you when you travel?'],
        toAsk: 'Ask 3 questions about her trip to Canada (places, duration, who with, activities, accommodation).',
        useful: ['My favourite way to travel is by train.', 'Last summer I went to the seaside with my family.', 'I always take my camera and a good book with me.'],
        sample: `Dear Sophie,

Thanks for your email! I’m very happy to hear about your trip to Canada — it sounds exciting!

As for me, my favourite way to travel is by train because I can read and enjoy the view. Last summer I went to the seaside with my family, and we spent a lot of time on the beach. When I travel, I always take my camera, a warm jacket and a good book. I also take some snacks for the journey.

Now I’d like to ask you some questions about your trip. Which part of Canada are you going to visit? How long are you going to stay there? Who are you going with?

Write back soon!
Take care,
Alex

(121 слово)`,
        sampleNotes: 'Ответы на все три вопроса даны полными предложениями. Вопросы о поездке соответствуют указанной теме и оформлены как прямые.'
      }
    ]
  },

  essay: {
    meta: {
      title: 'Задание 38. Эссе по таблице или диаграмме',
      points: '14 первичных баллов',
      volume: '200–250 слов (проверяется от 180 до 275)',
      time: 'около 60–70 минут',
      level: 'высокий уровень'
    },
    criteria: [
      { code: 'К1', name: 'Решение коммуникативной задачи', max: 3, desc: '5 аспектов содержания по плану, точные цифры, верная аудитория опроса, нейтральный стиль. При 0 по К1 всё задание — 0.' },
      { code: 'К2', name: 'Организация текста', max: 3, desc: 'Логика, 5 абзацев по плану, вступление и заключение, средства связи, их уместность.' },
      { code: 'К3', name: 'Лексика', max: 3, desc: 'Словарный запас высокого уровня, точность словоупотребления, отсутствие повторов.' },
      { code: 'К4', name: 'Грамматика', max: 3, desc: 'Разнообразие грамматических конструкций, отсутствие систематических ошибок.' },
      { code: 'К5', name: 'Орфография и пунктуация', max: 2, desc: 'Орфография, заглавные буквы, запятые, оформление числительных.' }
    ],
    plan: [
      {
        n: 1,
        title: 'Вступление',
        plan: 'make an opening statement on the subject of the project work',
        what: 'Сформулируй тему проекта общими словами и укажи, что данные взяты из таблицы/диаграммы. Не переписывай формулировку задания дословно!',
        phrases: ['Nowadays, more and more people are interested in…', 'Our project work is devoted to…', 'I have found some data on this issue in the table / in the pie chart.', 'The table / pie chart presents the results of a survey of…', 'According to the table, …'],
        example: 'Nowadays, choosing a future career is one of the most important decisions for young people. I have found some data on this issue in the table, which shows the results of a survey among 16–17-year-old students in Zetland.',
        words: '35–45 слов'
      },
      {
        n: 2,
        title: '2–3 факта из таблицы/диаграммы',
        plan: 'select and report 2–3 facts',
        what: 'Назови 2–3 конкретных факта с цифрами: самый высокий показатель, самый низкий и ещё один. Обязательно упомяни, какой вопрос был задан и среди кого проводился опрос.',
        phrases: ['According to the table / pie chart, …', 'It can be clearly seen that…', 'The highest percentage of respondents (…) …', 'The lowest figure is observed among those who…', 'Only …% of the respondents…', 'The survey was conducted among…', 'The respondents were asked what…'],
        example: 'According to the survey, the most popular answer is a high salary: 42% of the respondents choose it. The second most common answer is an interesting job (28%). It is noticeable that only 12% of the teenagers consider helping others the most important factor.',
        words: '55–65 слов'
      },
      {
        n: 3,
        title: '1–2 сравнения с комментариями',
        plan: 'make 1–2 comparisons where relevant and give your comments',
        what: 'Сравни 2–3 показателя: во сколько раз, на сколько процентов, больше/меньше. Обязательно добавь комментарий-объяснение: почему, по твоему мнению, так происходит.',
        phrases: ['It is clear that the principal difference is…', 'It is twice as high as…', 'The figure for … is almost three times higher than…', 'Compared to…, the percentage of… is slightly lower.', 'In contrast, …', 'It can be inferred that…', 'It is reasonable to assume that this is because…'],
        example: 'It is clear that the figure for a high salary is more than three times higher than that for helping others (42% and 12%). This can be explained by the fact that many teenagers want financial independence. However, an interesting job (28%) is almost twice as popular as career growth (18%), so young people value enjoyment more than promotion.',
        words: '60–70 слов'
      },
      {
        n: 4,
        title: 'Проблема и способ её решения',
        plan: 'outline a problem that can arise with … and suggest a way of solving it',
        what: 'Назови реальную проблему по теме проекта и конкретный способ её решения. Проблема не обязана вытекать из данных, но должна быть связана с темой.',
        phrases: ['One of the main problems connected with… is…', 'Another problem that can arise is…', 'A possible solution to this problem is…', 'To solve this problem, governments should…', 'First of all, schools should…', 'This problem can be solved by…'],
        example: 'One of the main problems connected with choosing a career is that many young people do not know what jobs they are good at. A possible solution is to organise career guidance lessons at school, where students could talk to professionals and try different activities.',
        words: '45–55 слов'
      },
      {
        n: 5,
        title: 'Заключение — личное мнение с объяснением',
        plan: 'draw a conclusion by giving and explaining your opinion on …',
        what: 'Вырази своё мнение по теме проекта и объясни почему. Не просто перескажи данные. В англоязычной традиции мнение логично давать в заключении.',
        phrases: ['In conclusion, I would like to say that…', 'In my opinion, …', 'I strongly believe that…', 'Personally, I think that…', 'I am convinced that…', 'This is because…', 'The reason is that…'],
        example: 'In conclusion, I believe that young people should not choose a career only for money. They should think about what they are really interested in, because a job that brings pleasure makes a person happier.',
        words: '35–45 слов'
      }
    ],
    stats: {
      title: 'Клише для описания статистики и сравнений',
      icon: '📊',
      groups: [
        {
          name: 'Ввод данных',
          items: ['According to the table…', 'As the pie chart shows…', 'The survey results show that…', 'According to the survey conducted among…', 'The respondents were asked what / how / why…']
        },
        {
          name: 'Рост, лидерство',
          items: ['The highest percentage of respondents (42%)…', 'The most popular answer is…', 'The figure for … is the highest / the largest.', 'It is twice as high as the figure for…', '… is three times higher than…', 'The percentage of … is almost twice as high as…']
        },
        {
          name: 'Снижение, минимум',
          items: ['The lowest figure is observed in…', 'Only 12% of the respondents…', 'The least popular answer is…', 'The figure for … is slightly lower than…', 'The percentage of … is half as high as…', 'A relatively small proportion of respondents…']
        },
        {
          name: 'Сравнение и комментарий',
          items: ['It is clear that the principal difference is…', 'In contrast, …', 'Compared to…, the figure for… is…', 'It is noticeable that…', 'It can be inferred that…', 'It is reasonable to assume that this is because…', 'This difference can be explained by the fact that…']
        },
        {
          name: 'Введение и заключение',
          items: ['Nowadays, … has become an important issue.', 'Our project is devoted to…', 'I have found some data on this issue in the table.', 'In conclusion, I would like to say that…', 'In my opinion, …', 'I am convinced that…']
        }
      ]
    },
    mistakes: [
      { title: 'Нарушение плана и абзацев', why: 'Если нет одного из 5 пунктов или абзацы не выделены, снижается К1 и К2. Каждый пункт плана — отдельный абзац.', fix: 'Пиши ровно 5 абзацев; в первом предложении каждого абзаца — его главная мысль.' },
      { title: 'Нет цифр или искажены данные', why: 'Числительные в задании 38 пишутся цифрами; неверный процент — фактическая ошибка.', fix: 'Проверь по таблице: все проценты, вопрос опроса и аудиторию (age group, country).' },
      { title: 'Краткие формы и разговорная лексика', why: 'Эссе — нейтральный стиль: I’m, don’t, it’s, a lot of, gonna, stuff — снижают К3 и К1.', fix: 'Пиши полные формы: I am, do not, it is; вместо a lot of — many/much, a large number of.' },
      { title: 'And / But / Because в начале абзаца', why: 'В начале абзаца сочинительные союзы and/but и подчинительный because не принимаются.', fix: 'Используй In addition, Moreover, However, In contrast, This is because…' },
      { title: 'Пересказ задания вместо вступления', why: 'Дословно скопированные фрагменты не засчитываются в объём; за непродуктивный текст (более 30%) — 0 баллов.', fix: 'Перефразируй тему своими словами и укажи источник данных.' },
      { title: 'Слишком мало слов', why: 'Менее 180 слов — работа не проверяется (0 баллов). Более 275 — проверяют только первые 250 слов.', fix: 'Целься в 220–240 слов; счётчик на сайте помогает держать объём.' },
      { title: 'Нет комментария к сравнению', why: 'Пункт “give your comments” раскрыт неполно, если просто сравнить цифры и не объяснить причину.', fix: 'После сравнения добавь фразу It can be inferred that… / This is probably because…' },
      { title: 'Отсутствие заключения или мнения', why: 'Без заключения и личного мнения с обоснованием задание не выполнено по плану.', fix: 'Пятый абзац: In conclusion, I believe that… + 1–2 предложения с объяснением.' }
    ],
    tasks: [
      {
        id: 'essay1',
        kind: 'table',
        title: 'Задание 38.1 (таблица). Будущая карьера',
        topic: 'Zetland teenagers about choosing a future career',
        question: 'What is the most important thing for you when choosing a future career?',
        audience: '16–17-year-old students in Zetland',
        data: [
          { label: 'A high salary', value: 42 },
          { label: 'An interesting job', value: 28 },
          { label: 'Career growth', value: 18 },
          { label: 'Helping others', value: 12 }
        ],
        plan: [
          'make an opening statement on the subject of the project work',
          'select and report 2–3 facts',
          'make 1–2 comparisons where relevant and give your comments',
          'outline a problem that can arise with choosing a future career and suggest a way of solving it',
          'draw a conclusion by giving and explaining your opinion on what is most important for young people when choosing a career'
        ],
        sample: `Nowadays, choosing a future career is one of the most important decisions for young people. I have found some data on this issue in the table, which shows the results of a survey among 16–17-year-old students in Zetland.

The respondents were asked what was the most important thing for them when choosing a career. According to the table, the most popular answer is a high salary: 42% of the teenagers choose it. The second most common answer is an interesting job (28%). Only 12% of the students consider helping others the most important factor.

It is clear that the figure for a high salary is more than three times higher than the figure for helping others (42% and 12%). This can be explained by the fact that many teenagers want financial independence. However, an interesting job (28%) is almost twice as popular as career growth (18%), so young people value enjoyment more than promotion.

One of the main problems connected with choosing a career is that many young people do not know what jobs they are really good at. A possible solution to this problem is to organise career guidance lessons at school, where students could talk to professionals and try different activities.

In conclusion, I believe that young people should not choose a career only because of money. They should think about what they are really interested in, because a job that brings pleasure makes a person happier and more successful.

(244 слова)`,
        notes: 'Во 2-м абзаце — 3 факта с цифрами, вопрос опроса и аудитория. В 3-м — два сравнения (в 3,5 раза; почти в 2 раза) с комментариями-объяснениями. В 4-м — проблема и конкретное решение. В 5-м — личное мнение с объяснением. Нейтральный стиль, полные формы.'
      },
      {
        id: 'essay2',
        kind: 'pie',
        title: 'Задание 38.2 (диаграмма). Почему подростки занимаются спортом',
        topic: 'Zetland teenagers about the reasons for doing sport',
        question: 'Why do you do sport?',
        audience: '15–16-year-old teenagers in Zetland',
        data: [
          { label: 'To keep fit', value: 45 },
          { label: 'To have fun', value: 25 },
          { label: 'To make friends', value: 20 },
          { label: 'Other reasons', value: 10 }
        ],
        plan: [
          'make an opening statement on the subject of the project work',
          'select and report 2–3 facts',
          'make 1–2 comparisons where relevant and give your comments',
          'outline a problem that can arise with doing sport and suggest a way of solving it',
          'draw a conclusion by giving and explaining your opinion on the role of sport in teenagers’ lives'
        ],
        outline: [
          '1. Nowadays, sport is an important part of teenagers’ lives. I have found some data on this issue in the pie chart, which shows the results of a survey among 15–16-year-old teenagers in Zetland.',
          '2. The respondents were asked why they do sport. According to the pie chart, the most popular answer is “to keep fit” (45%). The second most common reason is “to have fun” (25%). Only 10% of the respondents do sport for other reasons.',
          '3. It is clear that the figure for keeping fit is almost twice as high as the figure for making friends (45% and 20%). This difference can be explained by the fact that many teenagers care about their health. In contrast, having fun (25%) is slightly more popular than making friends (20%), which shows that young people see sport as an enjoyable activity.',
          '4. One of the main problems connected with doing sport is that some teenagers give up training because they have too much homework. A possible solution to this problem is to organise short PE breaks during the school day.',
          '5. In conclusion, I am convinced that sport plays a very important role in teenagers’ lives. It not only makes us healthier but also teaches us to work in a team and never give up.'
        ],
        sample: `Nowadays, sport is an important part of teenagers’ lives. I have found some data on this issue in the pie chart, which shows the results of a survey among 15–16-year-old teenagers in Zetland.

The respondents were asked why they do sport. According to the pie chart, the most popular answer is “to keep fit” (45%). The second most common reason is “to have fun” (25%). Only 10% of the respondents do sport for other reasons.

It is clear that the figure for keeping fit is almost twice as high as the figure for making friends (45% and 20% respectively). This difference can be explained by the fact that many teenagers care about their health. In contrast, having fun (25%) is slightly more popular than making friends (20%), which shows that young people see sport as an enjoyable activity rather than a way to socialise.

One of the main problems connected with doing sport is that some teenagers give up training because they have too much homework. A possible solution to this problem is to organise short PE breaks during the school day and to make sport lessons more varied.

In conclusion, I am convinced that sport plays a very important role in teenagers’ lives. It not only makes us healthier but also teaches us to work in a team and never give up.

(225 слов)`,
        notes: 'Для задания 38.2 (диаграмма) план тот же: 5 абзацев, 2–3 факта, 1–2 сравнения с комментариями, проблема и решение, заключение с личным мнением.'
      }
    ],
    checklist: [
      'Абзац 1: тема проекта названа своими словами, указан источник данных (таблица/диаграмма).',
      'Абзац 2: названы 2–3 факта с цифрами; указаны вопрос опроса и аудитория (возраст, страна).',
      'Абзац 3: есть 1–2 сравнения; к каждому дано объяснение (комментарий).',
      'Абзац 4: названа проблема по теме и предложен конкретный способ её решения.',
      'Абзац 5: выражено личное мнение по теме проекта и объяснено почему.',
      'Объём 200–250 слов (допустимо 180–275).',
      'Нейтральный стиль: нет стяжённых форм (I’m, don’t), сленга и разговорных оборотов.',
      'Нет and / but / because в начале абзаца; связки использованы уместно, без повторов.',
      'Числительные написаны цифрами; проценты и данные не искажены.',
      'Все 5 абзацев выделены; введение и заключение примерно равны по объёму.',
      'Проверены времена, артикли, предлоги, орфография и запятые.'
    ],
    statsQuiz: [
      {
        q: '42% против 12%. Какая фраза корректно описывает разницу?',
        options: ['The figure for a high salary is more than three times higher than the figure for helping others.', 'The figure for a high salary is more than three times higher as helping others.', 'The high salary is three times more popular than helping others is.', 'A high salary is 30% higher than helping others.'],
        answer: 0,
        explain: 'Сравнение строится по схеме the figure for X is … times higher than the figure for Y. Вариант с “higher as” неграмматичен; “30% higher” неверно математически (42 − 12 = 30 процентных пунктов, но не “на 30% выше”); третий вариант нарушает структуру сравнения.'
      },
      {
        q: 'Как правильно сказать “28% почти в два раза популярнее, чем 18%”?',
        options: ['An interesting job is almost twice as popular as career growth.', 'An interesting job is almost twice more popular as career growth.', 'An interesting job is almost two times popular than career growth.', 'An interesting job is almost twice as popular than career growth.'],
        answer: 0,
        explain: 'Схема сравнения в два раза: twice as + прилагательное + as. Вариант “twice more … as” и “twice as … than” — ошибки.'
      },
      {
        q: 'Какое предложение правильно вводит данные опроса?',
        options: ['According to the table, the most popular answer is a high salary (42%).', 'According to the table says that the most popular answer is a high salary.', 'The table tells that the most popular answer is a high salary.', 'As the table shows us, the most popular answer is a high salary, isn’t it?'],
        answer: 0,
        explain: 'According to the table — устойчивый оборот без лишних глаголов. “The table tells that…” — калька с русского; “…shows us, isn’t it?” — разговорное и пунктуационно неверное.'
      },
      {
        q: 'Как корректно сообщить, среди кого проводился опрос?',
        options: ['The survey was conducted among 16–17-year-old students in Zetland.', 'The survey was conducted between 16–17-year-old students in Zetland.', 'The survey was conducted among 16–17 years old students in Zetland.', 'The survey was spending among 16–17-year-old students in Zetland.'],
        answer: 0,
        explain: 'Conduct a survey among somebody — правильное управление. “Between” неверно, “16–17 years old students” — ошибка в образовании сложного прилагательного (нужно 16–17-year-old), “was spending” — не тот глагол.'
      },
      {
        q: 'Какой вариант уместен в нейтральном эссе?',
        options: ['It is reasonable to assume that this is because teenagers want to be independent.', 'It’s kinda obvious that teens wanna be independent.', 'You know, teenagers just want to be independent, that’s it.', 'I think it’s super cool that teenagers want to be independent.'],
        answer: 0,
        explain: 'Для эссе подходит нейтральный книжный стиль: It is reasonable to assume that… / This can be explained by… Стяжённые формы, kinda, wanna, teens, just, super cool — разговорная лексика, снижающая баллы.'
      }
    ]
  }
};
