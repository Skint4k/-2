/* ============================================================
   СЛОВООБРАЗОВАНИЕ (Задания 25–29)
   wordFormation.reference — справочник
   wordFormation.sets — наборы по 5 пропусков
   wordFormation.quiz — вопросы с выбором и объяснением
   ============================================================ */
window.EGE_DATA = window.EGE_DATA || {};

window.EGE_DATA.wordFormation = {
  reference: [
    {
      title: 'Логика выполнения задания 25–29',
      icon: '🧭',
      items: [
        'Прочитай весь текст, чтобы понять тему и время повествования.',
        'Определи, какая часть речи нужна в пропуске: перед существительным — прилагательное, после артикля — существительное, перед глаголом — наречие.',
        'Подбери суффикс или приставку. Проверь, не нужно ли отрицательное слово (un-, in-, im-, dis-).',
        'Проверь орфографию: удвоение согласных, выпадение -e (happy → happily, true → truly), -y → -i (easy → easily).',
        'Нужное число: если речь о нескольких объектах, слово может стоять во множественном числе (artist → artists).'
      ]
    },
    {
      title: 'Суффиксы существительных',
      icon: '📦',
      items: [
        '-tion / -sion: education, protection, decision, discussion, expression, impression, pollution, information, invention, celebration',
        '-ment: development, environment, government, achievement, improvement, agreement, advertisement, equipment, treatment',
        '-ness: happiness, illness, kindness, sadness, fitness, awareness, usefulness, weakness, business',
        '-ity / -ty: ability, activity, possibility, creativity, responsibility, safety, society, variety, reality, quality',
        '-ance / -ence: importance, performance, difference, independence, silence, patience, experience, influence, science',
        '-er / -or / -ist / -ian / -ant / -ent: teacher, visitor, artist, scientist, musician, assistant, student, economist, photographer',
        '-ship / -hood / -dom: friendship, leadership, membership, childhood, neighbourhood, freedom, wisdom',
        '-ure / -age / -al / -ance: pressure, pleasure, temperature, marriage, package, arrival, arrival, approval'
      ]
    },
    {
      title: 'Суффиксы прилагательных и наречий',
      icon: '🎨',
      items: [
        '-ful: careful, useful, helpful, successful, beautiful, powerful, meaningful, colourful',
        '-less: careless, useless, hopeless, endless, homeless, helpless, harmless, speechless',
        '-able / -ible: comfortable, reliable, affordable, valuable, enjoyable, possible, responsible, accessible',
        '-ive: creative, active, effective, attractive, expensive, impressive, productive, informative',
        '-ous: dangerous, famous, serious, various, curious, ambitious, mountainous',
        '-al: cultural, natural, traditional, environmental, educational, professional, social, personal',
        '-ic / -ical: scientific, economic, historical, practical, public, basic, realistic',
        '-y: healthy, lucky, rainy, sunny, noisy, tasty, wealthy, sleepy',
        '-ant / -ent: important, different, independent, patient, confident, convenient, absent, present',
        '-ly (наречие): quickly, carefully, successfully, easily, happily, truly, simply, fully, usually'
      ]
    },
    {
      title: 'Частые преобразования (запомнить наизусть)',
      icon: '⭐',
      items: [
        'choose → choice; succeed → success; explain → explanation; pronounce → pronunciation; describe → description; decide → decision',
        'strong → strength; long → length; wide → width; deep → depth; high → height; grow → growth; young → youth',
        'safe → safety; able → ability; responsible → responsibility; possible → possibility; creative → creativity; active → activity',
        'know → knowledge; live → life; hot → heat; high → height; poor → poverty; young → youth; true → truth; die → death',
        'advise (гл.) → advice (сущ.); practise (гл., BrE) → practice (сущ.); license (гл., AmE) → licence (сущ., BrE)',
        'invent → invention / inventor; science → scientist / scientific; art → artist / artistic; music → musician / musical; history → historian / historical'
      ]
    },
    {
      title: 'Приставки и отрицательные формы',
      icon: '🚫',
      items: [
        'un-: unusual, unhappy, unhealthy, unknown, unable, unnecessary, unemployed, unfair, unforgettable',
        'in- / im- / ir- / il-: incorrect, independent, invisible; impossible, impolite, impatient; irregular, irresponsible; illegal, illogical',
        'dis-: disappear, disagree, disadvantage, disapprove, disabled, dishonest, dislike',
        'mis-: misunderstand, mistake, misuse, mislead, mispronounce',
        're- (снова): rebuild, recycle, rewrite, reopen, reunite, reconsider',
        'over- / under-: overwork, overcrowded, overweight, overestimate; underestimate, underdeveloped, underground',
        'inter- / pre- / post- / co-: international, interactive, internet; prehistoric, preview; postgraduate; cooperation, co-worker'
      ]
    }
  ],

  sets: [
    {
      id: 'wf1',
      title: 'Набор 1. Экология',
      instruction: 'Прочитайте текст. Заполните пропуски, образовав от слов, напечатанных заглавными буквами в конце строк, родственное слово.',
      gaps: [
        {
          num: 1,
          before: 'Environmental ',
          after: ' has become one of the most important issues in the modern world.',
          prompt: 'PROTECT',
          answer: 'protection',
          explain: 'После прилагательного Environmental и перед глаголом has become нужно существительное. Глагол protect → существительное protection (суффикс -tion).'
        },
        {
          num: 2,
          before: 'Air ',
          after: ' is a serious problem in many large cities.',
          prompt: 'POLLUTE',
          answer: 'pollution',
          explain: 'Air — существительное, значит, перед ним нужно ещё одно существительное — «загрязнение». Pollute → pollution (-tion).'
        },
        {
          num: 3,
          before: 'Some chemicals are extremely ',
          after: ' for sea animals and plants.',
          prompt: 'DANGER',
          answer: 'dangerous',
          explain: 'После глагола-связки are и перед for нужно прилагательное. Danger → dangerous (суффикс -ous).'
        },
        {
          num: 4,
          before: 'Every person should take ',
          after: ' for the future of the planet.',
          prompt: 'RESPONSIBLE',
          answer: 'responsibility',
          explain: 'Устойчивое сочетание take responsibility for (нести ответственность за). Прилагательное responsible → существительное responsibility (-ity).'
        },
        {
          num: 5,
          before: 'Many household products are ',
          after: ' to the environment.',
          prompt: 'HARM',
          answer: 'harmful',
          explain: 'Нужно прилагательное после are: «вредны для». Harm → harmful (-ful). Слово harmless (безвредный) не подходит по смыслу.'
        }
      ]
    },
    {
      id: 'wf2',
      title: 'Набор 2. Здоровье и спорт',
      instruction: 'Прочитайте текст. Заполните пропуски, образовав от слов, напечатанных заглавными буквами в конце строк, родственное слово.',
      gaps: [
        {
          num: 1,
          before: 'Good ',
          after: ' is more important than money, and sport is one of the best ways to keep it.',
          prompt: 'HEALTHY',
          answer: 'health',
          explain: 'После прилагательного Good и перед глаголом is нужно существительное. Healthy (прил.) → health (сущ.) — образуется без суффикса, «обратным» способом.'
        },
        {
          num: 2,
          before: 'Regular physical ',
          after: ' helps people stay fit and feel more energetic.',
          prompt: 'ACTIVE',
          answer: 'activity',
          explain: 'Physical — прилагательное, значит, нужно существительное. Active → activity (-ity, при этом -ve заменяется на -vity).'
        },
        {
          num: 3,
          before: 'Eating too much sugar is ',
          after: ' for your teeth and skin.',
          prompt: 'HARM',
          answer: 'harmful',
          explain: 'После is перед for нужно прилагательное со значением «вредный». Harm → harmful (-ful).'
        },
        {
          num: 4,
          before: 'Careless drivers, who use their phones while driving, cause a lot of accidents, so society needs ',
          after: ' driving laws.',
          prompt: 'CARE',
          answer: 'careful',
          explain: 'Перед существительным driving нужно прилагательное. Care → careful (-ful) — «осторожные, внимательные» законы/водители. Слово careless (безрассудный) не подходит по смыслу: как раз careless-водители становятся причиной аварий.'
        },
        {
          num: 5,
          before: 'Sport builds ',
          after: ' and character, so it is useful for teenagers.',
          prompt: 'STRONG',
          answer: 'strength',
          explain: 'После глагола builds нужно существительное. Strong → strength (чередование: strong — strength, как long — length). Удвоения согласных здесь нет.'
        }
      ]
    },
    {
      id: 'wf3',
      title: 'Набор 3. Образование и карьера',
      instruction: 'Прочитайте текст. Заполните пропуски, образовав от слов, напечатанных заглавными буквами в конце строк, родственное слово.',
      gaps: [
        {
          num: 1,
          before: 'Higher ',
          after: ' gives young people more opportunities to find a well-paid job.',
          prompt: 'EDUCATE',
          answer: 'education',
          explain: 'Higher — прилагательное, после него нужно существительное. Educate → education (суффикс -tion).'
        },
        {
          num: 2,
          before: 'A ',
          after: ' career depends on hard work and constant learning.',
          prompt: 'SUCCESS',
          answer: 'successful',
          explain: 'Перед существительным career нужно прилагательное. Success → successful (суффикс -ful).'
        },
        {
          num: 3,
          before: 'Making the right ',
          after: ' is not always easy, especially for school leavers.',
          prompt: 'CHOOSE',
          answer: 'choice',
          explain: 'После артикля the и прилагательного right нужно существительное. Глагол choose → существительное choice (чередование гласных oo → oi, без суффикса).'
        },
        {
          num: 4,
          before: 'The main ',
          after: ' between the two programmes is their length.',
          prompt: 'DIFFER',
          answer: 'difference',
          explain: 'После the main нужно существительное. Differ → difference (суффикс -ence).'
        },
        {
          num: 5,
          before: 'Practical ',
          after: ' is as important as theoretical knowledge, so students should do internships.',
          prompt: 'KNOW',
          answer: 'knowledge',
          explain: 'После прилагательного Practical нужно существительное. Know → knowledge (суффикс -ledge, запомнить: knowledge — с буквой d).'
        }
      ]
    },
    {
      id: 'wf4',
      title: 'Набор 4. Наука и технологии',
      instruction: 'Прочитайте текст. Заполните пропуски, образовав от слов, напечатанных заглавными буквами в конце строк, родственное слово.',
      gaps: [
        {
          num: 1,
          before: 'The ',
          after: ' of the internet has changed the way people communicate.',
          prompt: 'INVENT',
          answer: 'invention',
          explain: 'После артикля The и перед of нужно существительное — «изобретение». Invent → invention (-tion). Слово inventor («изобретатель») не подходит по смыслу.'
        },
        {
          num: 2,
          before: 'The article is based on ',
          after: ' research carried out by a group of students.',
          prompt: 'SCIENCE',
          answer: 'scientific',
          explain: 'Перед существительным research нужно прилагательное. Science → scientific (-ific, при этом -ce заменяется на -tific).'
        },
        {
          num: 3,
          before: 'The rapid ',
          after: ' of technology affects every sphere of our life.',
          prompt: 'DEVELOP',
          answer: 'development',
          explain: 'После The rapid нужно существительное. Develop → development (суффикс -ment).'
        },
        {
          num: 4,
          before: 'It is ',
          after: ' to imagine modern life without a smartphone.',
          prompt: 'POSSIBLE',
          answer: 'impossible',
          explain: 'По смыслу нужно отрицательное прилагательное: «невозможно представить». Possible → impossible (отрицательная приставка im- перед p).'
        },
        {
          num: 5,
          before: 'When you look for information online, it is important to use only ',
          after: ' sources.',
          prompt: 'RELY',
          answer: 'reliable',
          explain: 'Перед существительным sources нужно прилагательное: «надёжные источники». Rely → reliable (суффикс -able, при этом буква y выпадает).'
        }
      ]
    },
    {
      id: 'wf5',
      title: 'Набор 5. Путешествия и туризм',
      instruction: 'Прочитайте текст. Заполните пропуски, образовав от слов, напечатанных заглавными буквами в конце строк, родственное слово.',
      gaps: [
        {
          num: 1,
          before: 'Tourism, which includes many ',
          after: ' from different countries, is an important part of the economy.',
          prompt: 'TRAVEL',
          answer: 'travellers',
          explain: 'После includes нужно существительное, обозначающее людей. Travel → traveller (суффикс -er, удвоение l: travel → traveller в британском английском). Речь о многих людях → множественное число: travellers.'
        },
        {
          num: 2,
          before: 'The ',
          after: ' of the hotel is very convenient: it is situated in the city centre.',
          prompt: 'LOCATE',
          answer: 'location',
          explain: 'После артикля The и перед of нужно существительное. Locate → location (-tion).'
        },
        {
          num: 3,
          before: 'The rooms in this hotel are spacious and ',
          after: ', which is important for families with children.',
          prompt: 'COMFORT',
          answer: 'comfortable',
          explain: 'Однородное прилагательное после are spacious and … . Comfort → comfortable (-able, при этом -e сохраняется).'
        },
        {
          num: 4,
          before: 'The main ',
          after: ' of the city is its ancient cathedral, which attracts thousands of tourists.',
          prompt: 'ATTRACT',
          answer: 'attraction',
          explain: 'После The main нужно существительное — «достопримечательность». Attract → attraction (-tion).'
        },
        {
          num: 5,
          before: 'Travelling by train can be rather ',
          after: ' in some countries, so many students prefer buses.',
          prompt: 'EXPENSE',
          answer: 'expensive',
          explain: 'После be rather нужно прилагательное. Expense → expensive (-ive). Слово inexpensive («недорогой») не подходит: many prefer buses логично объясняется именно высокой ценой поездов.'
        }
      ]
    },
    {
      id: 'wf6',
      title: 'Набор 6. Культура и общество',
      instruction: 'Прочитайте текст. Заполните пропуски, образовав от слов, напечатанных заглавными буквами в конце строк, родственное слово.',
      gaps: [
        {
          num: 1,
          before: 'The picture was painted by a well-known ',
          after: ', whose works are displayed in many museums.',
          prompt: 'ART',
          answer: 'artist',
          explain: 'После well-known нужно существительное, обозначающее человека. Art → artist (-ist).'
        },
        {
          num: 2,
          before: 'The ',
          after: ' of the orchestra lasted two hours and ended with a storm of applause.',
          prompt: 'PERFORM',
          answer: 'performance',
          explain: 'После артикля The и перед of нужно существительное. Perform → performance (-ance).'
        },
        {
          num: 3,
          before: 'The city is famous for its ',
          after: ' heritage, including old churches and theatres.',
          prompt: 'CULTURE',
          answer: 'cultural',
          explain: 'Перед существительным heritage нужно прилагательное. Culture → cultural (-al, при этом -e выпадает).'
        },
        {
          num: 4,
          before: 'Small acts of ',
          after: ' can make a difference in the lives of people around us.',
          prompt: 'KIND',
          answer: 'kindness',
          explain: 'После предлога of и прилагательного Small нужно существительное. Kind → kindness (-ness).'
        },
        {
          num: 5,
          before: 'Every ',
          after: ' helps the charity to provide hot meals for people in need.',
          prompt: 'DONATE',
          answer: 'donation',
          explain: 'После Every нужно существительное в единственном числе. Donate → donation (-tion).'
        }
      ]
    },
    {
      id: 'wf7',
      title: 'Набор 7. Интернет и гаджеты',
      instruction: 'Прочитайте текст. Заполните пропуски, образовав от слов, напечатанных заглавными буквами в конце строк, родственное слово.',
      gaps: [
        {
          num: 1,
          before: 'The internet has become an ',
          after: ' part of our daily life.',
          prompt: 'IMPORTANCE',
          answer: 'important',
          explain: 'Перед существительным part нужно прилагательное. Importance → important (-ant, при этом -ce заменяется на -t).'
        },
        {
          num: 2,
          before: 'Millions of people use social networks for ',
          after: ' with friends and relatives.',
          prompt: 'COMMUNICATE',
          answer: 'communication',
          explain: 'После предлога for нужно существительное — «общение». Communicate → communication (-tion).'
        },
        {
          num: 3,
          before: 'However, spending too much time online can be ',
          after: ' for teenagers.',
          prompt: 'DANGER',
          answer: 'dangerous',
          explain: 'После can be нужно прилагательное. Danger → dangerous (-ous).'
        },
        {
          num: 4,
          before: 'Some young people become ',
          after: ' on computer games and cannot stop playing.',
          prompt: 'ADDICT',
          answer: 'addicted',
          explain: 'Be addicted to — «быть зависимым от». Addict → addicted (-ed).'
        },
        {
          num: 5,
          before: 'Parents should pay attention to the ',
          after: ' of their children’s online behaviour.',
          prompt: 'SAFE',
          answer: 'safety',
          explain: 'После the и перед of нужно существительное. Safe → safety (-ty, при этом -e выпадает).'
        }
      ]
    }
  ],

  quiz: [
    {
      id: 'wfq1',
      q: 'The teacher praised my ______ in the school competition.',
      options: ['achieve', 'achievement', 'achievable', 'achiever'],
      answer: 1,
      explain: 'После притяжательного местоимения my нужно существительное: achievement — «достижение». Achiever («тот, кто достигает») не подходит по смыслу.'
    },
    {
      id: 'wfq2',
      q: 'It was an ______ experience that I will never forget.',
      options: ['forget', 'forgetful', 'unforgettable', 'forgettable'],
      answer: 2,
      explain: 'По смыслу нужно «незабываемый». Forget → unforgettable (un- + forget + -table).'
    },
    {
      id: 'wfq3',
      q: 'The doctor advised me to eat more ______ food.',
      options: ['health', 'healthy', 'healthily', 'healthiness'],
      answer: 1,
      explain: 'Перед существительным food нужно прилагательное: healthy food. Healthily — наречие, оно бы относилось к глаголу, а не к food.'
    },
    {
      id: 'wfq4',
      q: 'She answered all the questions ______.',
      options: ['confident', 'confidence', 'confidently', 'confidential'],
      answer: 2,
      explain: 'После глагола answered нужно наречие с суффиксом -ly: confidently — «уверенно». Confident — прилагательное.'
    },
    {
      id: 'wfq5',
      q: 'The ______ of the new stadium took two years.',
      options: ['construct', 'construction', 'constructive', 'constructor'],
      answer: 1,
      explain: 'После артикля The и перед of нужно существительное — «строительство». Construct → construction.'
    },
    {
      id: 'wfq6',
      q: 'We should try to be more ______ of other people’s opinions.',
      options: ['tolerate', 'tolerant', 'tolerance', 'tolerantly'],
      answer: 1,
      explain: 'После be more нужно прилагательное: tolerant of — «терпимее к». Tolerance — существительное, tolerantly — наречие.'
    },
    {
      id: 'wfq7',
      q: 'The ______ of the river was caused by the factory’s waste.',
      options: ['pollute', 'polluted', 'pollution', 'pollutant'],
      answer: 2,
      explain: 'После The и перед of нужно существительное: pollution — «загрязнение». Polluted — причастие/прилагательное.'
    },
    {
      id: 'wfq8',
      q: 'He made an important ______ to the development of the project.',
      options: ['contribute', 'contributor', 'contribution', 'contributory'],
      answer: 2,
      explain: 'Устойчивое сочетание make a contribution to — «внести вклад в». После an important нужно существительное: contribution.'
    },
    {
      id: 'wfq9',
      q: 'The new rule caused ______ among the students, because nobody understood its purpose.',
      options: ['confuse', 'confused', 'confusion', 'confusing'],
      answer: 2,
      explain: 'После глагола caused нужно существительное: confusion — «замешательство, недоумение». Confusing — прилагательное «сбивающий с толку».'
    },
    {
      id: 'wfq10',
      q: 'My grandmother is famous for her ______ and wonderful cakes.',
      options: ['hospitable', 'hospitality', 'hospital', 'hospitalise'],
      answer: 1,
      explain: 'После притяжательного местоимения her нужно существительное: hospitality — «гостеприимство». Hospitable — прилагательное.'
    },
    {
      id: 'wfq11',
      q: 'This exercise is quite ______; everyone can do it in five minutes.',
      options: ['simple', 'simply', 'simplify', 'simplicity'],
      answer: 0,
      explain: 'После is quite нужно прилагательное: simple — «простой». Simply — наречие, simplicity — существительное.'
    },
    {
      id: 'wfq12',
      q: 'The success of the project depended on the ______ of the whole team.',
      options: ['responsible', 'responsibility', 'responsibly', 'responsive'],
      answer: 1,
      explain: 'После the of нужно существительное с предлогом of: the responsibility of the team — «ответственность команды».'
    },
    {
      id: 'wfq13',
      q: 'Our school organises different events to raise ______ of environmental problems.',
      options: ['aware', 'awareness', 'unaware', 'awares'],
      answer: 1,
      explain: 'Устойчивое выражение raise awareness of — «повышать осведомлённость о». После raise нужно существительное: awareness.'
    },
    {
      id: 'wfq14',
      q: 'The ______ of the festival was so high that all the tickets were sold out.',
      options: ['popular', 'popularity', 'popularize', 'popularly'],
      answer: 1,
      explain: 'После The и перед of нужно существительное: popularity — «популярность».'
    },
    {
      id: 'wfq15',
      q: 'She spoke ______ about her experience of volunteering abroad.',
      options: ['enthusiastic', 'enthusiasm', 'enthusiastically', 'enthusiast'],
      answer: 2,
      explain: 'После глагола spoke нужно наречие: enthusiastically — «с энтузиазмом». Enthusiastic — прилагательное.'
    },
    {
      id: 'wfq16',
      q: 'It is ______ to drive a car without a seat belt in most countries.',
      options: ['legal', 'illegal', 'legally', 'legality'],
      answer: 1,
      explain: 'По смыслу это запрещено законом → отрицательное прилагательное illegal (приставка il- перед l). Legal — «законный».'
    },
    {
      id: 'wfq17',
      q: 'The ______ of the small town attracts tourists from all over the world.',
      options: ['beautiful', 'beautify', 'beauty', 'beautifully'],
      answer: 2,
      explain: 'После The и перед of нужно существительное: beauty — «красота». Beautiful — прилагательное, beautifully — наречие.'
    },
    {
      id: 'wfq18',
      q: 'Reading helps to develop ______ thinking and imagination.',
      options: ['create', 'creation', 'creative', 'creator'],
      answer: 2,
      explain: 'Перед существительным thinking нужно прилагательное: creative thinking — «творческое мышление».'
    },
    {
      id: 'wfq19',
      q: 'My cousin decided to become a ______ and work in a hospital.',
      options: ['physical', 'physics', 'physician', 'physically'],
      answer: 2,
      explain: 'После a и перед and work в больнице нужно слово «врач»: physician. Physics — физика, physical — физический.'
    },
    {
      id: 'wfq20',
      q: 'The instructions were written so ______ that even a child could understand them.',
      options: ['clear', 'clarity', 'clearly', 'clearance'],
      answer: 2,
      explain: 'Наречие clearly описывает, как были написаны инструкции (written so clearly). После so перед глаголом-причастием written нужно наречие.'
    }
  ]
};
