/* ============================================================
   ЛЕКСИКА (Задания 30–36)
   lexis.sets — наборы из 7 пропусков с вариантами и объяснением
   lexis.quiz — отдельные вопросы с выбором
   ============================================================ */
window.EGE_DATA = window.EGE_DATA || {};

window.EGE_DATA.lexis = {
  sets: [
    {
      id: 'lx1',
      title: 'Набор 1. Школьная жизнь',
      instruction: 'Прочитайте текст с пропусками. Выберите из четырёх вариантов слово, которое лучше всего подходит по смыслу и сочетаемости.',
      gaps: [
        {
          num: 1,
          before: 'Last year our school ',
          after: ' a new environmental club.',
          options: ['made', 'set up', 'put off', 'took up'],
          answer: 1,
          explain: 'Set up — «создать, организовать» (клуб, организацию, компанию). Make не сочетается с club в этом значении; put off — «отложить»; take up — «начать заниматься чем-то».'
        },
        {
          num: 2,
          before: 'At first, only five students ',
          after: ' part in its activities.',
          options: ['took', 'made', 'did', 'joined'],
          answer: 0,
          explain: 'Устойчивое выражение take part in — «принимать участие в». Варианты make part / do part / join part не существуют.'
        },
        {
          num: 3,
          before: 'Our teacher ',
          after: ' us that we could make a real difference in our town.',
          options: ['said', 'spoke', 'told', 'talked'],
          answer: 2,
          explain: 'Tell употребляется с косвенным дополнением: tell somebody that. Say не имеет дополнения с that в такой конструкции (say to somebody), speak и talk не сочетаются с «us that».'
        },
        {
          num: 4,
          before: 'We decided to ',
          after: ' a survey among the students to find out what problems worried them most.',
          options: ['carry out', 'put out', 'give out', 'look out'],
          answer: 0,
          explain: 'Carry out a survey — «провести опрос». Put out — «потушить»; give out — «раздавать»; look out — «быть осторожным».'
        },
        {
          num: 5,
          before: 'The results were surprising: most teenagers were worried about air ',
          after: ' in the city centre.',
          options: ['pollution', 'population', 'poverty', 'protection'],
          answer: 0,
          explain: 'Air pollution — «загрязнение воздуха». Population — «население», poverty — «бедность», protection — «защита».'
        },
        {
          num: 6,
          before: 'Some of them even ',
          after: ' that the park was full of plastic bottles and paper.',
          options: ['noticed', 'watched', 'looked', 'listened'],
          answer: 0,
          explain: 'Notice — «заметить, обратить внимание» (увидеть, осознать). Watch — «наблюдать за движущимся», look требует предлога at, listen — «слушать» (listen to).'
        },
        {
          num: 7,
          before: 'Thanks to the club, many students became more ',
          after: ' of environmental problems and started recycling at home.',
          options: ['afraid', 'aware', 'interested', 'responsible'],
          answer: 1,
          explain: 'Be aware of — «осознавать, быть осведомлённым о». Be afraid of — «бояться», be interested in (нужен предлог in), be responsible for — «отвечать за».'
        }
      ]
    },
    {
      id: 'lx2',
      title: 'Набор 2. Здоровый образ жизни',
      instruction: 'Прочитайте текст с пропусками. Выберите из четырёх вариантов слово, которое лучше всего подходит по смыслу и сочетаемости.',
      gaps: [
        {
          num: 1,
          before: 'Many teenagers find it difficult to ',
          after: ' a healthy lifestyle because of a busy schedule.',
          options: ['lead', 'make', 'do', 'take'],
          answer: 0,
          explain: 'Lead a healthy lifestyle — «вести здоровый образ жизни». Глаголы make, do, take с lifestyle не употребляются.'
        },
        {
          num: 2,
          before: 'Doctors recommend that young people ',
          after: ' down on fast food and sweet drinks.',
          options: ['cut', 'get', 'take', 'put'],
          answer: 0,
          explain: 'Cut down on — «сократить потребление чего-либо». Get down — «спуститься, приняться за», take down — «снять, записать», put down — «положить, записать».'
        },
        {
          num: 3,
          before: 'Regular exercise has a positive ',
          after: ' on both physical and mental health.',
          options: ['affect', 'effect', 'affection', 'effective'],
          answer: 1,
          explain: 'Have a positive effect on — устойчивое сочетание «оказывать положительное влияние на». Affect — глагол («влиять»), affection — «привязанность, нежность», effective — прилагательное («эффективный»).'
        },
        {
          num: 4,
          before: 'However, some teenagers become ',
          after: ' to energy drinks and cannot stop drinking them.',
          options: ['addicted', 'attracted', 'interested', 'used'],
          answer: 0,
          explain: 'Be addicted to — «быть зависимым от». Be attracted to — «привлекать», be interested in (другой предлог), be used to — «привыкнуть к» (но тогда требовалось бы -ing: used to drinking).'
        },
        {
          num: 5,
          before: 'Lack of sleep can ',
          after: ' to poor concentration and bad marks at school.',
          options: ['lead', 'lead to', 'cause', 'result'],
          answer: 1,
          explain: 'Lead to — «приводить к» (нужен предлог to). Cause не сочетается с предлогом to (cause something), result требует in (result in).'
        },
        {
          num: 6,
          before: 'That is why experts advise students to ',
          after: ' at least eight hours of sleep.',
          options: ['get', 'take', 'make', 'do'],
          answer: 0,
          explain: 'Get enough sleep — «высыпаться, получать достаточно сна». Устойчивое сочетание с get.'
        },
        {
          num: 7,
          before: 'Those who follow this advice usually ',
          after: ' from fewer illnesses and feel more confident.',
          options: ['suffer', 'benefit', 'borrow', 'protect'],
          answer: 1,
          explain: 'Benefit from — «получать пользу от». Suffer from — «страдать от» (противоречит смыслу: fewer illnesses); borrow from — «занимать у»; protect from — «защищать от».'
        }
      ]
    },
    {
      id: 'lx3',
      title: 'Набор 3. Путешествие и туризм',
      instruction: 'Прочитайте текст с пропусками. Выберите из четырёх вариантов слово, которое лучше всего подходит по смыслу и сочетаемости.',
      gaps: [
        {
          num: 1,
          before: 'Last summer my family decided to ',
          after: ' a few days in a small town on the coast.',
          options: ['spend', 'waste', 'pass', 'take'],
          answer: 0,
          explain: 'Spend time — «провести время» (нейтрально, о приятном или запланированном времени). Waste — «потратить впустую», pass time — «коротать время», take time — «занимать время».'
        },
        {
          num: 2,
          before: 'We booked a hotel in advance, so we did not have to worry about ',
          after: '.',
          options: ['accommodation', 'accommodate', 'accompany', 'accomplishment'],
          answer: 0,
          explain: 'Accommodation — существительное «жильё, размещение». Accommodate — глагол, accompany — «сопровождать», accomplishment — «достижение».'
        },
        {
          num: 3,
          before: 'The train was ',
          after: ' for an hour because of the heavy rain, so we arrived later than planned.',
          options: ['delayed', 'cancelled', 'missed', 'wasted'],
          answer: 0,
          explain: 'Be delayed — «быть задержанным». Cancelled — «отменён» (тогда мы бы не приехали вовсе), missed — «пропущен», wasted — «потрачен впустую».'
        },
        {
          num: 4,
          before: 'The town is known for its beautiful beaches, and tourists can ',
          after: ' a bike at the local rental office for just five euros a day.',
          options: ['hire', 'lend', 'borrow', 'return'],
          answer: 0,
          explain: 'Hire a bike — «взять напрокат» (BrE, типично для ЕГЭ). Lend — «дать взаймы», borrow — «взять взаймы» (бесплатно у человека), return — «вернуть».'
        },
        {
          num: 5,
          before: 'Every evening we went ',
          after: ' and took hundreds of photos of the old streets.',
          options: ['sightseeing', 'shopping', 'swimming', 'sightsee'],
          answer: 0,
          explain: 'Go sightseeing — «осматривать достопримечательности». Sightsee — глагол, но после go в таком значении нужна форма -ing: go sightseeing.'
        },
        {
          num: 6,
          before: 'One day we decided to get ',
          after: ' the beaten track and explore a village in the mountains.',
          options: ['off', 'out', 'away', 'over'],
          answer: 0,
          explain: 'Get off the beaten track — «свернуть с проторённой дороги, уехать в глушь». Устойчивое выражение с предлогом off.'
        },
        {
          num: 7,
          before: 'The trip was rather ',
          after: ', but the impressions were worth every euro.',
          options: ['expensive', 'valuable', 'cheap', 'free'],
          answer: 0,
          explain: 'Expensive — «дорогой». Valuable — «ценный» (не о цене), cheap — «дешёвый», free — «бесплатный». Смысл предложения: поездка была дорогой, но впечатления того стоили.'
        }
      ]
    },
    {
      id: 'lx4',
      title: 'Набор 4. Наука и технологии',
      instruction: 'Прочитайте текст с пропусками. Выберите из четырёх вариантов слово, которое лучше всего подходит по смыслу и сочетаемости.',
      gaps: [
        {
          num: 1,
          before: 'The invention of the internet is considered one of the greatest ',
          after: ' in the history of humanity.',
          options: ['breakthroughs', 'breakdowns', 'outbreaks', 'turnovers'],
          answer: 0,
          explain: 'Breakthrough — «прорыв, крупное достижение». Breakdown — «поломка, срыв», outbreak — «вспышка (болезни)», turnover — «оборот».'
        },
        {
          num: 2,
          before: 'Scientists all over the world ',
          after: ' research to find new ways of treating serious diseases.',
          options: ['do', 'make', 'carry out', 'take'],
          answer: 2,
          explain: 'Carry out research — «проводить исследование». Do research тоже возможно, но среди вариантов есть точное устойчивое сочетание carry out; make/take research не употребляются.'
        },
        {
          num: 3,
          before: 'Thanks to modern technology, people can ',
          after: ' with friends on the other side of the planet in seconds.',
          options: ['communicate', 'talk', 'speak', 'tell'],
          answer: 0,
          explain: 'Communicate with somebody — «общаться с кем-либо» (о связи, переписке, звонках). Talk/speak требуют to/with и звучат менее точно с «in seconds»; tell требует прямого дополнения (tell somebody something).'
        },
        {
          num: 4,
          before: 'Artificial intelligence is already used to ',
          after: ' complex problems in medicine and education.',
          options: ['solve', 'decide', 'resolve', 'settle'],
          answer: 0,
          explain: 'Solve a problem — «решить задачу/проблему». Decide — «принимать решение» (decide on), resolve — «урегулировать (конфликт)», settle — «уладить, поселиться».'
        },
        {
          num: 5,
          before: 'However, some people are worried that robots will ',
          after: ' human workers in many industries.',
          options: ['replace', 'change', 'remove', 'return'],
          answer: 0,
          explain: 'Replace — «заменить» (robots replace workers). Change — «изменить», remove — «убрать, удалить», return — «вернуть».'
        },
        {
          num: 6,
          before: 'Another problem is that personal data online is not always ',
          after: ' from hackers.',
          options: ['protected', 'saved', 'defended', 'guarded'],
          answer: 0,
          explain: 'Be protected from — «быть защищённым от». Defend — «защищать (в бою, в суде)», guard — «охранять», save — «спасать, сохранять». В контексте данных устойчиво protected from.'
        },
        {
          num: 7,
          before: 'That is why users should ',
          after: ' their passwords regularly and never share them with strangers.',
          options: ['change', 'exchange', 'replace', 'alter'],
          answer: 0,
          explain: 'Change a password — «сменить пароль». Exchange — «обменять», replace — «заменить (на другой предмет)», alter — «переделывать, менять форму» (одежду, планы).'
        }
      ]
    },
    {
      id: 'lx5',
      title: 'Набор 5. Культура и свободное время',
      instruction: 'Прочитайте текст с пропусками. Выберите из четырёх вариантов слово, которое лучше всего подходит по смыслу и сочетаемости.',
      gaps: [
        {
          num: 1,
          before: 'According to a recent survey, most young people prefer to ',
          after: ' their free time with friends rather than alone.',
          options: ['spend', 'take', 'pass', 'hold'],
          answer: 0,
          explain: 'Spend free time with somebody — устойчивое сочетание «проводить свободное время с кем-то».'
        },
        {
          num: 2,
          before: 'Many teenagers are ',
          after: ' in modern music and attend concerts whenever they can.',
          options: ['interested', 'fond', 'keen', 'excited'],
          answer: 0,
          explain: 'Be interested in — «интересоваться». Fond of, keen on, excited about требуют других предлогов, а здесь предлог in.'
        },
        {
          num: 3,
          before: 'The new exhibition in our local museum ',
          after: ' a lot of attention from visitors.',
          options: ['attracted', 'pulled', 'dragged', 'pushed'],
          answer: 0,
          explain: 'Attract attention — «привлекать внимание». Остальные глаголы с attention в этом значении не сочетаются.'
        },
        {
          num: 4,
          before: 'My cousin has been ',
          after: ' in photography since he was ten years old.',
          options: ['interested', 'interesting', 'fond', 'keen'],
          answer: 0,
          explain: 'Be interested in — о человеке и его увлечении. Interesting описывает предмет («интересный»), а fond of / keen on требуют других предлогов.'
        },
        {
          num: 5,
          before: 'The film received positive ',
          after: ' from critics, although some viewers found it boring.',
          options: ['reviews', 'remarks', 'notes', 'recipes'],
          answer: 0,
          explain: 'Positive reviews — «положительные рецензии, отзывы» (о фильме, книге, спектакле). Remarks — «замечания», notes — «заметки», recipes — «рецепты».'
        },
        {
          num: 6,
          before: 'Would you like to ',
          after: ' part in a school theatre project next term?',
          options: ['take', 'make', 'do', 'have'],
          answer: 0,
          explain: 'Take part in — «принимать участие в».'
        },
        {
          num: 7,
          before: 'Reading books not only entertains but also ',
          after: ' our horizons.',
          options: ['broadens', 'widens', 'expands', 'increases'],
          answer: 0,
          explain: 'Broaden one’s horizons — устойчивое выражение «расширять кругозор». Widens/expands/increases с horizons не употребляются.'
        }
      ]
    },
    {
      id: 'lx6',
      title: 'Набор 6. Общество и волонтёрство',
      instruction: 'Прочитайте текст с пропусками. Выберите из четырёх вариантов слово, которое лучше всего подходит по смыслу и сочетаемости.',
      gaps: [
        {
          num: 1,
          before: 'Volunteering is a great opportunity for young people to get ',
          after: ' in the life of their community.',
          options: ['involved', 'joined', 'connected', 'attached'],
          answer: 0,
          explain: 'Get involved in — «вовлечься, принимать участие в». Get connected — «подключиться» (к сети), attached — «привязанный» (be attached to).'
        },
        {
          num: 2,
          before: 'Last month our class decided to ',
          after: ' a charity event to raise money for a local animal shelter.',
          options: ['organise', 'order', 'discover', 'establish'],
          answer: 0,
          explain: 'Organise an event — «организовать мероприятие». Order — «заказывать», discover — «обнаруживать», establish — «учреждать» (организацию, а не мероприятие).'
        },
        {
          num: 3,
          before: 'We asked local businesses to ',
          after: ' prizes for the winners of the competition.',
          options: ['donate', 'give', 'provide', 'supply'],
          answer: 0,
          explain: 'Donate prizes — «пожертвовать, предоставить в дар призы» (для благотворительного события). Give — слишком общее, provide/supply требуют with и звучат как «обеспечить».'
        },
        {
          num: 4,
          before: 'Many people ',
          after: ' up their free time to help elderly neighbours.',
          options: ['give', 'take', 'put', 'make'],
          answer: 0,
          explain: 'Give up time — «отдавать, жертвовать время». Take up — «начать заниматься», put up — «мириться, устанавливать», make up — «придумывать».'
        },
        {
          num: 5,
          before: 'Small actions can make a real ',
          after: ' to the lives of people around us.',
          options: ['difference', 'change', 'effect', 'influence'],
          answer: 0,
          explain: 'Make a difference — «изменить ситуацию к лучшему». Make a change — тоже возможно, но «make a real difference to the lives» — устойчивое выражение; effect/influence требуют on, а не to.'
        },
        {
          num: 6,
          before: 'The volunteers were pleased to see that their work was ',
          after: '.',
          options: ['rewarding', 'awarded', 'boring', 'disappointing'],
          answer: 0,
          explain: 'Rewarding — «приносящий удовлетворение, благодарный». Awarded — «награждённый», boring — «скучный», disappointing — «разочаровывающий». Контекст pleased to see подсказывает положительную оценку.'
        },
        {
          num: 7,
          before: 'The campaign was aimed at raising ',
          after: ' of the problems faced by homeless people.',
          options: ['awareness', 'knowledge', 'attention', 'understanding'],
          answer: 0,
          explain: 'Raise awareness of — «повышать осведомлённость о». Raise knowledge/understanding — нестандартные сочетания, raise attention не употребляется.'
        }
      ]
    }
  ],

  quiz: [
    {
      id: 'lxq1',
      q: 'Can you ______ me your pen for a minute?',
      options: ['lend', 'borrow', 'give', 'take'],
      answer: 0,
      explain: 'Lend — «дать взаймы» (lend somebody something). Borrow — «взять взаймы» (borrow something from somebody). Просьба «одолжи мне» → Can you lend me…'
    },
    {
      id: 'lxq2',
      q: 'The teacher ______ us to hand in the essays by Friday.',
      options: ['said', 'told', 'spoke', 'talked'],
      answer: 1,
      explain: 'Tell somebody to do something — «велеть, сказать кому-то сделать». Say не имеет дополнения с to: said to us to hand in — ошибка.'
    },
    {
      id: 'lxq3',
      q: 'She ______ going to the cinema instead of staying at home.',
      options: ['offered', 'suggested', 'proposed', 'advised'],
      answer: 1,
      explain: 'Suggest + -ing — «предложить сделать что-то». Offer + to do; advise + somebody to do; propose + -ing грамматически возможно, но в ЕГЭ в этом значении предпочтительно suggested.'
    },
    {
      id: 'lxq4',
      q: 'Doing sports helps people to keep ______.',
      options: ['fit', 'healthy', 'shape', 'strong'],
      answer: 0,
      explain: 'Keep fit — устойчивое выражение «поддерживать хорошую форму». Keep healthy тоже возможно, но в задании с опорой на коллокацию выбираем keep fit.'
    },
    {
      id: 'lxq5',
      q: 'The new law will ______ all citizens, regardless of their age.',
      options: ['affect', 'effect', 'influence', 'impact'],
      answer: 0,
      explain: 'Affect — глагол «влиять, затрагивать». Effect — существительное; influence и impact как глаголы требуют предлога: impact on.'
    },
    {
      id: 'lxq6',
      q: 'I’m really looking forward to ______ you again.',
      options: ['see', 'seeing', 'seeing to', 'be seen'],
      answer: 1,
      explain: 'Look forward to + -ing: после предлога to только герундий → looking forward to seeing you.'
    },
    {
      id: 'lxq7',
      q: 'These shoes don’t ______ me — they are too small.',
      options: ['fit', 'match', 'suit', 'go'],
      answer: 0,
      explain: 'Fit — «быть по размеру» (too small — подсказка). Match — «сочетаться по цвету/стилю», suit — «быть к лицу, подходить по ситуации».'
    },
    {
      id: 'lxq8',
      q: 'The heavy rain ______ the football match to be cancelled.',
      options: ['made', 'forced', 'caused', 'led'],
      answer: 2,
      explain: 'Cause something to happen — «стать причиной того, что…». Make/force требуют дополнение-лицо (made us…), lead требует to (led to the cancellation).'
    },
    {
      id: 'lxq9',
      q: 'She has a part-time ______ in a local café.',
      options: ['job', 'work', 'career', 'labour'],
      answer: 0,
      explain: 'Job — исчисляемое существительное «работа, место работы» (a part-time job). Work — неисчисляемое, career — «карьера», labour — «труд».'
    },
    {
      id: 'lxq10',
      q: 'Everyone came to the party ______ Tom, who was ill.',
      options: ['besides', 'except', 'beside', 'except for'],
      answer: 1,
      explain: 'Except — «кроме» (исключая): все пришли, кроме Тома. Besides — «кроме того, помимо» (включая), beside — «рядом с».'
    },
    {
      id: 'lxq11',
      q: 'The story was so ______ that I couldn’t stop reading it.',
      options: ['interested', 'interesting', 'interest', 'interestingly'],
      answer: 1,
      explain: 'Interesting описывает предмет/историю («интересный»). Interested описывает чувство человека (I was interested).'
    },
    {
      id: 'lxq12',
      q: 'He ______ us a great deal of help when we moved to a new flat.',
      options: ['did', 'gave', 'made', 'took'],
      answer: 1,
      explain: 'Give help — «оказать помощь». Также возможно do somebody a favour, но не do help. Make help не употребляется.'
    },
    {
      id: 'lxq13',
      q: 'The museum is ______ to the public every day except Monday.',
      options: ['opened', 'open', 'opening', 'opens'],
      answer: 1,
      explain: 'Be open to the public — «быть открытым для посетителей» (прилагательное open). Opened — причастие от глагола (The museum was opened in 1990).'
    },
    {
      id: 'lxq14',
      q: 'Don’t worry — I’ll ______ after your cat while you are on holiday.',
      options: ['look', 'take', 'see', 'care'],
      answer: 0,
      explain: 'Look after — «присматривать за, заботиться о». Take after — «быть похожим на».'
    },
    {
      id: 'lxq15',
      q: 'We need to ______ a decision as soon as possible.',
      options: ['do', 'make', 'take', 'have'],
      answer: 1,
      explain: 'Make a decision — устойчивое сочетание «принять решение». Take a decision возможно в официально-деловом стиле, но в ЕГЭ стандарт — make a decision.'
    },
    {
      id: 'lxq16',
      q: 'I ______ a strange noise outside, but I didn’t pay attention to it.',
      options: ['listened', 'heard', 'listened to', 'was hearing'],
      answer: 1,
      explain: 'Hear — «слышать» (результат, непроизвольно). Listen to — «слушать» (процесс, целенаправленно).'
    },
    {
      id: 'lxq17',
      q: 'The number of tourists visiting our city has ______ significantly over the last five years.',
      options: ['risen', 'raised', 'arisen', 'rised'],
      answer: 0,
      explain: 'Rise (rose, risen) — «расти, подниматься» самому (число туристов растёт). Raise — «поднять что-то» (нужен объект). Arise — «возникнуть». Формы rised не существует.'
    },
    {
      id: 'lxq18',
      q: 'The concert was ______ live on TV to millions of viewers.',
      options: ['shown', 'broadcast', 'translated', 'spread'],
      answer: 1,
      explain: 'Broadcast — «транслировать (по радио, ТВ)». Show — «показывать» (возможно shown live, но в задании с broadcast — точное слово для прямого эфира; форма broadcast одинакова в трёх формах).'
    },
    {
      id: 'lxq19',
      q: 'It was very ______ of you to help the old lady carry her bags.',
      options: ['kind', 'polite', 'friendly', 'nice'],
      answer: 0,
      explain: 'It is kind of somebody to do something — «мило с чьей-то стороны». Polite/friendly/nice возможны, но устойчивая конструкция It is kind of you to… — стандарт.'
    },
    {
      id: 'lxq20',
      q: 'My brother is very ______ on football and never misses a match.',
      options: ['fond', 'keen', 'interested', 'excited'],
      answer: 1,
      explain: 'Be keen on — «увлекаться, болеть за». Fond требует предлога of (be fond of), interested — in (be interested in), excited — about (be excited about). Предлог on подсказывает единственный вариант — keen.'
    }
  ]
};
