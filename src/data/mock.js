/* ============================================================
   ПРОБНЫЙ ТРЕНАЖЁР
   3 варианта: грамматика (6), словообразование (5),
   лексика (7), письмо 37, эссе 38, устная часть.
   ============================================================ */
window.EGE_DATA = window.EGE_DATA || {};

window.EGE_DATA.mock = {
  intro: {
    title: 'Пробный тренажёр',
    desc: 'Мини-вариант в формате ЕГЭ: задания 19–24 (грамматика), 25–29 (словообразование), 30–36 (лексика), 37–38 (письмо) и устная часть. Грамматика, словообразование и лексика проверяются автоматически, письмо и устная часть — по чек-листам ФИПИ.',
    scoring: 'Максимум за автоматическую часть — 18 первичных баллов (6 + 5 + 7). Ориентир: 16–18 — отлично, 12–15 — хорошо, 8–11 — стоит повторить правила, меньше 8 — вернись к разделам теории.'
  },

  variants: [
    {
      id: 'mv1',
      title: 'Вариант 1. Городская библиотека',
      grammar: {
        instruction: 'Заполните пропуски, образовав грамматически соответствующую форму слова, напечатанного заглавными буквами.',
        gaps: [
          { num: 19, before: 'Last Saturday my friends and I ', after: ' (decide) to visit the new city library.', prompt: 'DECIDE', answer: 'decided', explain: 'Last Saturday → Past Simple; decide + -ed = decided.' },
          { num: 20, before: 'While we ', after: ' (look) at the old books, the librarian told us an interesting story.', prompt: 'LOOK', answer: 'were looking', explain: 'While + длительное действие в прошлом → Past Continuous: were looking.' },
          { num: 21, before: 'The library ', after: ' (open) in 1954 and is still popular today.', prompt: 'OPEN', answer: 'was opened', explain: 'Здание «было открыто» → Past Simple Passive: was opened.' },
          { num: 22, before: 'Since then it ', after: ' (become) one of the best libraries in our region.', prompt: 'BECOME', answer: 'has become', explain: 'Since then → Present Perfect: has + become (V3).' },
          { num: 23, before: 'By the end of last year, the library ', after: ' (receive) more than 5,000 new books.', prompt: 'RECEIVE', answer: 'had received', explain: 'By the end of last year → Past Perfect: had + received.' },
          { num: 24, before: 'Next month the library ', after: ' (hold) a festival of children’s books.', prompt: 'HOLD', answer: 'will hold', explain: 'Next month → Future Simple: will + hold.' }
        ]
      },
      wordFormation: {
        instruction: 'Образуйте от слов, напечатанных заглавными буквами, родственное слово так, чтобы оно грамматически и лексически соответствовало содержанию текста.',
        gaps: [
          { num: 25, before: 'The library is famous for its ', after: ' of rare books.', prompt: 'COLLECT', answer: 'collection', explain: 'После its нужно существительное: collect → collection (-tion).' },
          { num: 26, before: 'The staff are very ', after: ' and always ready to help readers.', prompt: 'FRIEND', answer: 'friendly', explain: 'После are нужно прилагательное: friend → friendly (-ly).' },
          { num: 27, before: 'Modern libraries offer ', after: ' in both printed and digital form.', prompt: 'INFORM', answer: 'information', explain: 'После offer нужно существительное: inform → information (неисчисл., без -s).' },
          { num: 28, before: 'It is ', after: ' to imagine a modern school without a library.', prompt: 'POSSIBLE', answer: 'impossible', explain: 'По смыслу «невозможно представить» → отрицательное im- + possible = impossible.' },
          { num: 29, before: 'The ', after: ' of e-books is growing every year.', prompt: 'POPULAR', answer: 'popularity', explain: 'После The и перед of нужно существительное: popular → popularity (-ity).' }
        ]
      },
      lexis: {
        instruction: 'Выберите слово, которое лучше всего подходит по смыслу и сочетаемости.',
        gaps: [
          { num: 30, before: 'Last weekend we decided to ', after: ' a visit to the new science museum.', options: ['pay', 'make', 'do', 'take'], answer: 0, explain: 'Pay a visit — устойчивое сочетание «нанести визит, посетить».' },
          { num: 31, before: 'The exhibition ', after: ' a lot of attention from young people.', options: ['attracted', 'pulled', 'pushed', 'dragged'], answer: 0, explain: 'Attract attention — «привлекать внимание».' },
          { num: 32, before: 'You can ', after: ' a free audio guide at the entrance.', options: ['take', 'borrow', 'lend', 'hire'], answer: 0, explain: 'Take a guide — «взять» (в музее, на входе). Borrow — «взять взаймы и вернуть», lend — «дать взаймы», hire — «арендовать за плату».' },
          { num: 33, before: 'The museum is ', after: ' to the public every day except Monday.', options: ['open', 'opened', 'opening', 'opens'], answer: 0, explain: 'Be open to the public — «быть открытым для посетителей» (прилагательное open).' },
          { num: 34, before: 'The guided tour ', after: ' for about an hour.', options: ['lasts', 'takes', 'goes', 'keeps'], answer: 0, explain: 'Last for + период — «длиться». Take требует дополнения времени: It takes an hour.' },
          { num: 35, before: 'Visitors are not allowed to ', after: ' photos with a flash.', options: ['take', 'make', 'do', 'put'], answer: 0, explain: 'Take photos — устойчивое сочетание «фотографировать».' },
          { num: 36, before: 'I was so ', after: ' in the exhibition that I forgot about the time.', options: ['interested', 'interesting', 'fond', 'keen'], answer: 0, explain: 'Be interested in — о человеке. Interesting — о предмете; fond of, keen on требуют других предлогов.' }
        ]
      },
      writing: {
        letterPrompt: `You have received an email message from your English-speaking pen-friend, Ben:

… I know you like watching films. What kind of films do you enjoy most? How often do you go to the cinema? Who do you usually watch films with?
Write an email message to Ben. In your message: answer his 3 questions; ask 3 questions about his favourite film.
Write 100–140 words.`,
        letterPlan: ['ответить на 3 вопроса Бена (о фильмах и кино)', 'задать 3 вопроса о его любимом фильме', 'соблюсти нормы вежливости и неформальный стиль'],
        essayTopic: 'Zetland teenagers about the ways they spend their free time',
        essayQuestion: 'How do you usually spend your free time?',
        essayAudience: '15–16-year-old teenagers in Zetland',
        essayData: [
          { label: 'Meeting friends', value: 38 },
          { label: 'Playing computer games', value: 27 },
          { label: 'Doing sport', value: 21 },
          { label: 'Reading books', value: 14 }
        ],
        essayPlan: [
          'make an opening statement on the subject of the project work',
          'select and report 2–3 facts',
          'make 1–2 comparisons where relevant and give your comments',
          'outline a problem that can arise with spending free time and suggest a way of solving it',
          'draw a conclusion by giving and explaining your opinion on the best way to spend free time'
        ]
      },
      speaking: { reading: 'rt2', questions: 'qt2', interview: 'iv1', project: 'pt1' }
    },
    {
      id: 'mv2',
      title: 'Вариант 2. Спортивный клуб',
      grammar: {
        instruction: 'Заполните пропуски, образовав грамматически соответствующую форму слова, напечатанного заглавными буквами.',
        gaps: [
          { num: 19, before: 'My brother ', after: ' (join) a swimming club two years ago.', prompt: 'JOIN', answer: 'joined', explain: 'Two years ago → Past Simple: joined.' },
          { num: 20, before: 'He ', after: ' (train) for two hours every day.', prompt: 'TRAIN', answer: 'trains', explain: 'Every day → Present Simple; he → trains.' },
          { num: 21, before: 'Right now he ', after: ' (prepare) for the regional competition.', prompt: 'PREPARE', answer: 'is preparing', explain: 'Right now → Present Continuous: is preparing.' },
          { num: 22, before: 'He ', after: ' (win) three medals since he started training.', prompt: 'WIN', answer: 'has won', explain: 'Since + Past Simple → Present Perfect: has won.' },
          { num: 23, before: 'By the time the competition began, he ', after: ' (break) his personal record.', prompt: 'BREAK', answer: 'had broken', explain: 'By the time + Past Simple → Past Perfect: had broken.' },
          { num: 24, before: 'If he ', after: ' (work) hard, he will become a champion.', prompt: 'WORK', answer: 'works', explain: 'First Conditional: в if-части Present Simple, he works.' }
        ]
      },
      wordFormation: {
        instruction: 'Образуйте от слов, напечатанных заглавными буквами, родственное слово так, чтобы оно грамматически и лексически соответствовало содержанию текста.',
        gaps: [
          { num: 25, before: 'Regular exercise is ', after: ' for both physical and mental health.', prompt: 'USE', answer: 'useful', explain: 'После is нужно прилагательное: use → useful (-ful).' },
          { num: 26, before: 'The ', after: ' of the players depends on their daily training.', prompt: 'FIT', answer: 'fitness', explain: 'После The и перед of нужно существительное: fit → fitness (-ness).' },
          { num: 27, before: 'Our school has a modern ', after: ' gym with new machines.', prompt: 'EQUIP', answer: 'equipped', explain: 'Перед существительным gym нужно прилагательное/причастие: equip → equipped (удвоение p).' },
          { num: 28, before: 'The team’s ', after: ' was a surprise for everyone.', prompt: 'SUCCEED', answer: 'success', explain: 'После притяжательного team’s нужно существительное: succeed → success.' },
          { num: 29, before: 'Swimming is an ', after: ' way to stay in shape.', prompt: 'ENJOY', answer: 'enjoyable', explain: 'Перед существительным way нужно прилагательное: enjoy → enjoyable (-able).' }
        ]
      },
      lexis: {
        instruction: 'Выберите слово, которое лучше всего подходит по смыслу и сочетаемости.',
        gaps: [
          { num: 30, before: 'My sister decided to ', after: ' up yoga to reduce stress.', options: ['take', 'make', 'put', 'get'], answer: 0, explain: 'Take up — «начать заниматься».' },
          { num: 31, before: 'Doctors recommend that people ', after: ' down on sugar and salt.', options: ['cut', 'get', 'take', 'put'], answer: 0, explain: 'Cut down on — «сократить потребление».' },
          { num: 32, before: 'The team ', after: ' a great victory in the final match.', options: ['won', 'gained', 'earned', 'beat'], answer: 0, explain: 'Win a victory — «одержать победу». Beat требует соперника (beat the other team).' },
          { num: 33, before: 'The match was ', after: ' because of the heavy rain, so we stayed at home.', options: ['cancelled', 'delayed', 'postponed', 'refused'], answer: 0, explain: 'Cancel — «отменить». Delayed/postponed — «отложить», тогда бы мы не остались дома, а ждали.' },
          { num: 34, before: 'If you want to get fit, you should ', after: ' in for a gym membership.', options: ['sign', 'take', 'put', 'set'], answer: 0, explain: 'Sign up for — «записаться на».' },
          { num: 35, before: 'He was so tired that he decided to ', after: ' up training for a week.', options: ['give', 'take', 'put', 'make'], answer: 0, explain: 'Give up — «бросить, прекратить».' },
          { num: 36, before: 'The coach was satisfied ', after: ' the results of the team.', options: ['with', 'of', 'about', 'for'], answer: 0, explain: 'Be satisfied with — «быть довольным чем-либо».' }
        ]
      },
      writing: {
        letterPrompt: `You have received an email message from your English-speaking pen-friend, Kate:

… I’ve just started going to the gym and I feel much better. What sport do you do? How often do you exercise? What do you usually eat to stay healthy?
Write an email message to Kate. In your message: answer her 3 questions; ask 3 questions about her new gym.
Write 100–140 words.`,
        letterPlan: ['ответить на 3 вопроса Кейт (о спорте, частоте занятий и еде)', 'задать 3 вопроса о её новом зале', 'соблюсти нормы вежливости и неформальный стиль'],
        essayTopic: 'Zetland teenagers about the most popular sports',
        essayQuestion: 'What sport do you do?',
        essayAudience: '14–16-year-old teenagers in Zetland',
        essayData: [
          { label: 'Football', value: 35 },
          { label: 'Swimming', value: 28 },
          { label: 'Basketball', value: 22 },
          { label: 'Cycling', value: 15 }
        ],
        essayPlan: [
          'make an opening statement on the subject of the project work',
          'select and report 2–3 facts',
          'make 1–2 comparisons where relevant and give your comments',
          'outline a problem that can arise with doing sport and suggest a way of solving it',
          'draw a conclusion by giving and explaining your opinion on the most useful sport for teenagers'
        ]
      },
      speaking: { reading: 'rt3', questions: 'qt1', interview: 'iv2', project: 'pt2' }
    },
    {
      id: 'mv3',
      title: 'Вариант 3. Поездка в Лондон',
      grammar: {
        instruction: 'Заполните пропуски, образовав грамматически соответствующую форму слова, напечатанного заглавными буквами.',
        gaps: [
          { num: 19, before: 'Last July my parents ', after: ' (take) me to London for the first time.', prompt: 'TAKE', answer: 'took', explain: 'Last July → Past Simple; take → took.' },
          { num: 20, before: 'I ', after: ' (never / be) abroad before that trip.', prompt: 'NEVER BE', answer: 'had never been', explain: 'Действие до момента в прошлом (before that trip) → Past Perfect: had never been.' },
          { num: 21, before: 'When we ', after: ' (walk) around the city, we met our old neighbours.', prompt: 'WALK', answer: 'were walking', explain: 'Длительное действие в прошлом, прерванное другим (met) → Past Continuous: were walking.' },
          { num: 22, before: 'The Tower of London ', after: ' (visit) by thousands of tourists every day.', prompt: 'VISIT', answer: 'is visited', explain: 'Башня «посещается» туристами → Present Simple Passive: is visited.' },
          { num: 23, before: 'By the end of the trip, we ', after: ' (see) almost all the famous sights.', prompt: 'SEE', answer: 'had seen', explain: 'By the end of the trip → Past Perfect: had seen.' },
          { num: 24, before: 'I hope I ', after: ' (go) back to London again next year.', prompt: 'GO', answer: 'will go', explain: 'Next year + I hope → Future Simple: will go.' }
        ]
      },
      wordFormation: {
        instruction: 'Образуйте от слов, напечатанных заглавными буквами, родственное слово так, чтобы оно грамматически и лексически соответствовало содержанию текста.',
        gaps: [
          { num: 25, before: 'London is a very ', after: ' city for tourists from all over the world.', prompt: 'ATTRACT', answer: 'attractive', explain: 'Перед существительным city нужно прилагательное: attract → attractive (-ive).' },
          { num: 26, before: 'The ', after: ' of our hotel was very convenient: it was in the city centre.', prompt: 'LOCATE', answer: 'location', explain: 'После The и перед of нужно существительное: locate → location (-tion).' },
          { num: 27, before: 'The underground is the ', after: ' way to get around the city.', prompt: 'QUICK', answer: 'quickest', explain: 'После the и перед way нужно превосходная степень: quick → the quickest.' },
          { num: 28, before: 'Many museums offer free ', after: ' for children under twelve.', prompt: 'ENTER', answer: 'entry', explain: 'После free нужно существительное: enter → entry (суффикс -y, -er выпадает).' },
          { num: 29, before: 'The trip was so ', after: ' that we still talk about it.', prompt: 'IMPRESS', answer: 'impressive', explain: 'После was so нужно прилагательное: impress → impressive (-ive).' }
        ]
      },
      lexis: {
        instruction: 'Выберите слово, которое лучше всего подходит по смыслу и сочетаемости.',
        gaps: [
          { num: 30, before: 'We decided to ', after: ' off early in the morning to avoid the traffic jams.', options: ['set', 'take', 'put', 'get'], answer: 0, explain: 'Set off — «отправиться в путь».' },
          { num: 31, before: 'It is cheaper to ', after: ' a flight at least two months in advance.', options: ['book', 'hire', 'rent', 'order'], answer: 0, explain: 'Book a flight — «забронировать билет на самолёт».' },
          { num: 32, before: 'Our train was ', after: ' for an hour because of the snow.', options: ['delayed', 'late', 'postponed', 'stopped'], answer: 0, explain: 'Be delayed — «быть задержанным». Be late — «опоздать» (о человеке), postpone — «перенести на другую дату».' },
          { num: 33, before: 'The best way to get ', after: ' a big city is by underground.', options: ['around', 'over', 'through', 'across'], answer: 0, explain: 'Get around — «передвигаться по городу».' },
          { num: 34, before: 'Tourists can ', after: ' a bike at the local rental office for just five euros a day.', options: ['hire', 'lend', 'borrow', 'return'], answer: 0, explain: 'Hire — «взять напрокат» (за плату). Borrow — «взять взаймы» (бесплатно у человека), lend — «дать взаймы».' },
          { num: 35, before: 'We were so ', after: ' by the beauty of the old cathedral that we stood in silence.', options: ['impressed', 'impressive', 'impressing', 'impression'], answer: 0, explain: 'Be impressed by — «быть под впечатлением от». Impressive — «впечатляющий» (о самом объекте).' },
          { num: 36, before: 'I am really looking forward ', after: ' our trip to the seaside next summer.', options: ['to', 'for', 'at', 'on'], answer: 0, explain: 'Look forward to — «ждать с нетерпением» (to — предлог, дальше существительное или -ing).' }
        ]
      },
      writing: {
        letterPrompt: `You have received an email message from your English-speaking pen-friend, Jack:

… My family is planning a trip to Italy next month. We want to see as much as possible. What is your favourite way to travel? Where did you go on your last trip? What do you always take with you when you travel?
Write an email message to Jack. In your message: answer his 3 questions; ask 3 questions about his trip to Italy.
Write 100–140 words.`,
        letterPlan: ['ответить на 3 вопроса Джека (о способе путешествовать, последней поездке и вещах в дорогу)', 'задать 3 вопроса о его поездке в Италию', 'соблюсти нормы вежливости и неформальный стиль'],
        essayTopic: 'Zetland residents about the ways they prefer to travel',
        essayQuestion: 'What is your favourite way to travel?',
        essayAudience: 'adults aged 25–35 in Zetland',
        essayData: [
          { label: 'By plane', value: 40 },
          { label: 'By car', value: 30 },
          { label: 'By train', value: 20 },
          { label: 'By bus', value: 10 }
        ],
        essayPlan: [
          'make an opening statement on the subject of the project work',
          'select and report 2–3 facts',
          'make 1–2 comparisons where relevant and give your comments',
          'outline a problem that can arise with travelling and suggest a way of solving it',
          'draw a conclusion by giving and explaining your opinion on the best way to travel'
        ]
      },
      speaking: { reading: 'rt1', questions: 'qt3', interview: 'iv3', project: 'pt3' }
    }
  ]
};
