// Chat personas, group threads and live channels. WarmWave talks back.

export interface Persona {
  id: string;
  name: string;
  handle: string;
  role: string;
  hue: [string, string]; // avatar gradient
  online: boolean;
  kind: 'artist' | 'mod' | 'fan';
  replies: string[];
  keywords?: Record<string, string>;
}

export const PERSONAS: Persona[] = [
  {
    id: 'kira',
    name: 'Модератор Кира',
    handle: '@kira_warmwave',
    role: 'Команда WarmWave',
    hue: ['#E8B6B9', '#D48F94'],
    online: true,
    kind: 'mod',
    keywords: {
      'плейлист': 'Чтобы создать плейлист: «Моя волна» → «Создать плейлист». А добавить песню — кнопка «+» на любой карточке трека. Всё руками, ничего автоматически.',
      'загруз': 'Загрузить свою песню можно в «Моя волна» → «Загрузить песню». Файл хранится только на этом устройстве — можно смело заливать черновики.',
      'аватар': 'Аватарка и фон меняются в профиле: «Кастомизация». Можно загрузить своё или выбрать генеративную — каждый аккаунт уникален.',
      'css': 'В «Кастомизации» есть поле «Кодинг» — туда можно писать свой CSS. Он применяется к вашему аккаунту на этом устройстве. Начните с var() и классов .card, .rail — аккуратно, но смело.',
      'код': 'В «Кастомизации» есть поле «Кодинг» — туда можно писать свой CSS. Он применяется к вашему аккаунту на этом устройстве. Начните с var() и классов .card, .rail — аккуратно, но смело.',
      'эффект': 'В «Кастомизации» включаются эффекты: неоновое свечение, плёночное зерно, CRT-строки, искры и вращающаяся рамка аватара. Комбинируйте как угодно.',
      'эфир': 'Раздел «Эфиры» — живые трансляции: синтвейв, запись треков, лоуфай. Можно смотреть, чатиться и даже «оставаться» на волне после конца эфира.',
    },
    replies: [
      'Я тут, если что-то сломалось — пишите, чиним руками.',
      'Тёплая волна требует бережного отношения. Спасибо, что вы с нами.',
      'Если совсем потерялись — «Моя волна» слева сохранит все ваши плейлисты.',
    ],
  },
  {
    id: 'nika',
    name: 'Ника Северова',
    handle: '@nika_severova',
    role: 'Исполнитель · «Юг и север»',
    hue: ['#9BBCB7', '#5F8A84'],
    online: true,
    kind: 'artist',
    replies: [
      'Привет! Если слушаешь «Окна в чужие города» в четыре часа утра — знай, я тоже не спала, когда писала.',
      'Делаю демо для нового EP. Туда войдёт всё, что не влезло в «Юг и север».',
      'Спасибо за тёплый отзыв — мне очень приятно. Правда-правда.',
      'Кама в тумане выглядит как незнакомая планета. Об этом следующая песня.',
    ],
  },
  {
    id: 'luma',
    name: 'Лума',
    handle: '@luma_fm',
    role: 'Исполнитель · «Далёкое сияние»',
    hue: ['#E8B6B9', '#9BBCB7'],
    online: false,
    kind: 'artist',
    replies: [
      'Неон на трассе Елабуга—Казань догорает, а я пишу это голосовым.',
      'Тему WarmWave писал(а) как домашнее задание: одну волну, чтобы всем стало чуть теплее.',
      'Если копить достаточно закатов, получится альбом.',
    ],
  },
  {
    id: 'sonya',
    name: 'Соня Марин',
    handle: '@sonya_marin',
    role: 'Исполнитель · lo-fi',
    hue: ['#F4CFD1', '#C99599'],
    online: true,
    kind: 'artist',
    replies: [
      'Кассеты для дождя записаны за три вечера. Громкость намеренно чуть тише, чем надо.',
      'В «Пластинке для двоих» играет моя старая дека 2003 года. Она хрипит — я не стала убирать.',
      'Спасибо, что слушаешь в наушниках. Это правильно.',
    ],
  },
];

export interface ChatThread {
  id: string;
  type: 'dm' | 'group';
  name: string;
  detail: string;
  personaId?: string;
  members?: string[];
  hue: [string, string];
  icon?: 'hash' | 'moon' | 'flask';
  seedMessages: { author: string; text: string; at: number; }[];
}

const now = Date.now();
const m = (mins: number) => now - mins * 60000;

export const THREADS: ChatThread[] = [
  {
    id: 'dm-kira', type: 'dm', name: 'Модератор Кира', detail: 'Команда WarmWave', personaId: 'kira',
    hue: ['#E8B6B9', '#D48F94'],
    seedMessages: [
      { author: 'kira', text: 'Привет! Я Кира из команды WarmWave. Спрашивай про плейлисты, эффекты, загрузку треков — что угодно.', at: m(320) },
      { author: 'kira', text: 'Совет дня: в «Кастомизации» включи неоновое свечение на аватаре — очень идёт к тёмному фону.', at: m(318) },
    ],
  },
  {
    id: 'dm-nika', type: 'dm', name: 'Ника Северова', detail: 'в сети · Исполнитель', personaId: 'nika',
    hue: ['#9BBCB7', '#5F8A84'],
    seedMessages: [
      { author: 'nika', text: 'Ты слушал(а) «Облака над Камой»? Напиши, что чувствуешь — мне важно.', at: m(95) },
    ],
  },
  {
    id: 'dm-luma', type: 'dm', name: 'Лума', detail: 'был(а) 2 ч назад', personaId: 'luma',
    hue: ['#E8B6B9', '#9BBCB7'],
    seedMessages: [
      { author: 'luma', text: 'Новая тема почти готова. Рабочее название — «Неоновый прибой».', at: m(1400) },
    ],
  },
  {
    id: 'dm-sonya', type: 'dm', name: 'Соня Марин', detail: 'в сети · Исполнитель', personaId: 'sonya',
    hue: ['#F4CFD1', '#C99599'],
    seedMessages: [
      { author: 'sonya', text: 'Если на улице опять дождь — включай «Тёплый дождь», я проверила, работает.', at: m(260) },
    ],
  },
  {
    id: 'g-nightdrive', type: 'group', name: 'ночной-драйв', detail: '34 участника', members: ['you', 'kira', 'nika', 'luma', 'sonya'],
    hue: ['#D48F94', '#23160E'], icon: 'moon',
    seedMessages: [
      { author: 'luma', text: 'Кто едет по кольцевой в час ночи — включайте WarmWave, там сейчас самое оно.', at: m(52) },
      { author: 'sonya', text: 'Я дома, но морально я тоже на трассе.', at: m(49) },
      { author: 'nika', text: 'Неон, трасса, «Неоновый прибой» — каноничный набор.', at: m(47) },
    ],
  },
  {
    id: 'g-testers', type: 'group', name: 'warmwave-тестеры', detail: '128 участников', members: ['you', 'kira'],
    hue: ['#9BBCB7', '#23160E'], icon: 'flask',
    seedMessages: [
      { author: 'kira', text: 'WarmWave 0.9: загрузка своих треков, эффекты профиля и этот чат. Ловим баги вместе.', at: m(800) },
      { author: 'kira', text: 'Баг-репорт в чат: что сломалось, на каком экране, что ожидали. Скрин не обязателен, но лишним не будет.', at: m(795) },
    ],
  },
];

export interface LiveChannel {
  id: string;
  name: string;
  streamer: string;
  title: string;
  category: string;
  viewers: number;
  hue: [string, string];
  mode: 'synthwave' | 'ocean' | 'rain' | 'aurora';
  tags: string[];
  chatPool: string[];
}

export const LIVE_CHANNELS: LiveChannel[] = [
  {
    id: 'lv-luma', name: 'Лума', streamer: '@luma_fm',
    title: 'Пишем новый трек в прямом эфире. Без дублей, только волна',
    category: 'Музыка', viewers: 842, hue: ['#E8B6B9', '#23160E'], mode: 'synthwave',
    tags: ['синтвейв', 'запись', 'lofi beats'],
    chatPool: ['как звук!', 'этот бас — огонь', 'добавь реверб на синт', 'всей нитью слушаю', 'магия в эфире', 'когда релиз?', 'лума лучшая'],
  },
  {
    id: 'lv-sonya', name: 'Соня Марин', streamer: '@sonya_marin',
    title: 'Дождь за окном, дека на столе, lo-fi как он есть',
    category: 'Музыка', viewers: 517, hue: ['#9BBCB7', '#2A1C12'], mode: 'rain',
    tags: ['lofi', 'дождь', 'уют'],
    chatPool: ['слышно даже дождь', 'включаю на ночь всегда', 'какой сэмпл сейчас?', 'уютно не могу', 'теплый звук'],
  },
  {
    id: 'lv-nika', name: 'Ника Северова', streamer: '@nika_severova',
    title: 'Акустика в тумане: напевы, тишина и «Юг и север»',
    category: 'Музыка', viewers: 236, hue: ['#B7D0CC', '#302115'], mode: 'ocean',
    tags: ['акустика', 'инди', 'живой звук'],
    chatPool: ['голос как инструмент', 'красота', 'запись для истории', 'так и надо делать', 'сколько ты так уже?'],
  },
  {
    id: 'lv-kira', name: 'Кира · WarmWave', streamer: '@kira_warmwave',
    title: 'WarmWave 0.9 — разбор обновления и ответы на вопросы',
    category: 'Сообщество', viewers: 1204, hue: ['#F5E9E2', '#4E392A'], mode: 'aurora',
    tags: ['warmwave', 'community', 'q&a'],
    chatPool: ['привет из Нижнекамска!', 'когда мобильное приложение?', 'загрузка треков — лучшее', 'спасибо за чат!', 'переехал(а) со спотифая'],
  },
];
