// WarmWave built-in library.
// Every track is a real playable composition: chord progression, key, tempo and seed
// drive the Web Audio synth engine (see audio/engine.ts). Melodies are generated
// deterministically from the seed, so a track always sounds the same.

export type ScaleName = 'minor' | 'major' | 'dorian';
export type SynthStyle = 'dreamwave' | 'lofi' | 'ambient' | 'darkwave' | 'citypop' | 'fm';

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  genre: string;
  style: SynthStyle;
  duration: number; // seconds
  bpm: number;
  root: number; // MIDI note of the tonic
  scale: ScaleName;
  progression: number[]; // chord root degrees, loops per bar
  withSeventh?: boolean;
  seed: number;
  wave: OscillatorType; // lead timbre
  palette: [string, string, string]; // cover gradient
  year: number;
  source?: 'builtin' | 'upload';
}

const T = (
  id: string,
  title: string,
  artist: string,
  album: string,
  genre: string,
  style: SynthStyle,
  duration: number,
  bpm: number,
  root: number,
  scale: ScaleName,
  progression: number[],
  seed: number,
  wave: OscillatorType,
  palette: [string, string, string],
  year: number,
  withSeventh = false
): Track => ({
  id, title, artist, album, genre, style, duration, bpm, root, scale, progression, seed, wave, palette, year, withSeventh,
  source: 'builtin',
});

export const TRACKS: Track[] = [
  // ——— Dreamwave / Synthwave ———
  T('t01', 'Неоновый прибой', 'МОРЕ/НЕОН', 'Сепия ночью', 'Dreamwave', 'dreamwave', 104, 102, 57, 'minor', [0, 5, 2, 6], 101, 'sawtooth', ['#E8B6B9', '#9BBCB7', '#23160E'], 2024),
  T('t02', 'Полночь на трассе', 'Лума', 'Далёкое сияние', 'Synthwave', 'dreamwave', 112, 110, 55, 'minor', [0, 6, 5, 6], 102, 'sawtooth', ['#9BBCB7', '#23160E', '#5F4936'], 2023),
  T('t03', 'Хром и розы', 'Астра-9', 'Вектор', 'Synthwave', 'darkwave', 108, 118, 52, 'minor', [0, 5, 6, 5], 103, 'square', ['#E8B6B9', '#D48F94', '#23160E'], 2025),
  T('t04', 'Город из света', 'Далёкое Радио', 'Частоты', 'Dreamwave', 'dreamwave', 96, 96, 59, 'dorian', [0, 3, 5, 4], 104, 'sawtooth', ['#F5E9E2', '#9BBCB7', '#2A1C12'], 2022),
  T('t05', 'Обратный отсчёт', 'Кайто', 'Орбита-9', 'Dark Synth', 'darkwave', 116, 124, 50, 'minor', [0, 6, 5, 6], 105, 'square', ['#23160E', '#E8B6B9', '#4E392A'], 2024),
  T('t06', 'Сепия ночью', 'Лума', 'Далёкое сияние', 'Dreamwave', 'dreamwave', 106, 100, 57, 'minor', [5, 0, 6, 5], 106, 'sawtooth', ['#E8B6B9', '#F5E9E2', '#3E2C1F'], 2023),
  T('t07', 'Тёплая волна (тема WarmWave)', 'Лума', 'WarmWave Sessions', 'Warmwave', 'dreamwave', 118, 105, 60, 'major', [0, 5, 3, 4], 107, 'sawtooth', ['#9BBCB7', '#E8B6B9', '#23160E'], 2025),
  T('t08', 'Всё включено', 'МОРЕ/НЕОН', 'Сепия ночью', 'Synthwave', 'dreamwave', 100, 114, 57, 'minor', [0, 2, 5, 6], 108, 'sawtooth', ['#D48F94', '#23160E', '#9BBCB7'], 2024),

  // ——— Lo-fi / Chillhop ———
  T('t09', 'Тёплый дождь', 'Соня Марин', 'Кассеты для дождя', 'Lo-fi', 'lofi', 88, 74, 60, 'major', [1, 4, 0, 5], 109, 'triangle', ['#9BBCB7', '#5F4936', '#23160E'], 2023, true),
  T('t10', 'Кофе в 4 утра', 'Тихий Пульс', 'Ночная смена', 'Lo-fi', 'lofi', 92, 82, 57, 'dorian', [0, 3, 4, 0], 110, 'triangle', ['#F5E9E2', '#C99599', '#2A1C12'], 2022, true),
  T('t11', 'Пластинка для двоих', 'Соня Марин', 'Кассеты для дождя', 'Chillhop', 'lofi', 84, 78, 62, 'major', [0, 5, 1, 4], 111, 'sine', ['#E8B6B9', '#4E392A', '#23160E'], 2024, true),
  T('t12', 'Старая кассета', 'Далёкое Радио', 'Частоты', 'Lo-fi', 'lofi', 90, 70, 59, 'minor', [0, 3, 5, 4], 112, 'triangle', ['#C99599', '#23160E', '#9BBCB7'], 2021, true),
  T('t13', 'Ленивое воскресенье', 'Тихий Пульс', 'Ночная смена', 'Chillhop', 'lofi', 86, 84, 60, 'major', [5, 1, 4, 0], 113, 'sine', ['#B7D0CC', '#322217', '#23160E'], 2023, true),
  T('t14', 'Окна в чужие города', 'Ника Северова', 'Юг и север', 'Lo-fi', 'lofi', 94, 76, 55, 'minor', [0, 5, 3, 4], 114, 'triangle', ['#9BBCB7', '#E8B6B9', '#1A110B'], 2024, true),
  T('t15', 'Послевкусие лета', 'Соня Марин', 'Кассеты для дождя', 'Chillhop', 'lofi', 80, 80, 64, 'dorian', [0, 3, 5, 3], 115, 'sine', ['#E8B6B9', '#F5E9E2', '#5F4936'], 2025, true),

  // ——— Ambient ———
  T('t16', 'Дыхание океана', 'Северное Сияние', 'Воздух', 'Warm Ambient', 'ambient', 120, 60, 48, 'major', [0, 4, 5, 3], 116, 'sine', ['#9BBCB7', '#2A1C12', '#23160E'], 2022),
  T('t17', 'Полярный день', 'Северное Сияние', 'Воздух', 'Ambient', 'ambient', 128, 58, 45, 'dorian', [0, 3, 0, 5], 117, 'sine', ['#F5E9E2', '#9BBCB7', '#302115'], 2021),
  T('t18', 'Песок и тишина', 'Мирра', 'Тишина, том 1', 'Warm Ambient', 'ambient', 116, 55, 43, 'minor', [0, 5, 2, 5], 118, 'sine', ['#E8B6B9', '#322217', '#23160E'], 2023),
  T('t19', 'Утро в тёплом доме', 'Мирра', 'Тишина, том 1', 'Ambient', 'ambient', 112, 62, 50, 'major', [0, 3, 4, 5], 119, 'sine', ['#F4CFD1', '#4E392A', '#23160E'], 2024),

  // ——— Midnight FM / City Pop ———
  T('t20', 'Ночной эфир', 'МОРЕ/НЕОН', 'Частота 88', 'Midnight FM', 'fm', 102, 108, 62, 'minor', [0, 5, 1, 4], 120, 'square', ['#E8B6B9', '#23160E', '#9BBCB7'], 2024, true),
  T('t21', 'Широкая полоса', 'Кайто', 'Орбита-9', 'City Pop FM', 'citypop', 98, 112, 60, 'major', [0, 2, 5, 3], 121, 'sawtooth', ['#9BBCB7', '#F5E9E2', '#2A1C12'], 2023, true),
  T('t22', 'Такси домой', 'Волга Клуб', 'Ночные огни', 'Midnight FM', 'fm', 106, 104, 57, 'minor', [5, 0, 4, 5], 122, 'square', ['#D48F94', '#322217', '#23160E'], 2022, true),
  T('t23', 'Последний рейс', 'Волга Клуб', 'Ночные огни', 'City Pop', 'citypop', 110, 116, 65, 'major', [0, 5, 2, 4], 123, 'sawtooth', ['#F5E9E2', '#9BBCB7', '#3E2C1F'], 2023, true),

  // ——— Darkwave / Indie Wave ———
  T('t24', 'Чёрная смородина', 'Астра-9', 'Вектор', 'Dark Wave', 'darkwave', 114, 120, 52, 'minor', [0, 6, 5, 6], 124, 'square', ['#23160E', '#9BBCB7', '#E8B6B9'], 2025),
  T('t25', 'Бархатный голос', 'Призма', 'Стекло и бархат', 'Dark Wave', 'darkwave', 118, 126, 55, 'minor', [0, 5, 6, 0], 125, 'sawtooth', ['#4E392A', '#E8B6B9', '#1A110B'], 2024),
  T('t26', 'Письма не оттуда', 'Ника Северова', 'Юг и север', 'Indie Wave', 'dreamwave', 102, 98, 59, 'dorian', [0, 3, 4, 0], 126, 'triangle', ['#B7D0CC', '#23160E', '#D48F94'], 2023),
  T('t27', 'Тени на стене', 'Призма', 'Стекло и бархат', 'Dark Wave', 'darkwave', 122, 122, 50, 'minor', [5, 6, 0, 6], 127, 'square', ['#322217', '#23160E', '#E8B6B9'], 2025),

  // ——— Dream Pop / Shoegaze ———
  T('t28', 'Янтарный ветер', 'Лума', 'Далёкое сияние', 'Dream Pop', 'dreamwave', 100, 92, 60, 'major', [0, 4, 5, 3], 128, 'triangle', ['#E8B6B9', '#F4CFD1', '#4E392A'], 2025),
  T('t29', 'Облака над Камой', 'Ника Северова', 'Юг и север', 'Dream Pop', 'dreamwave', 108, 88, 62, 'dorian', [3, 0, 4, 5], 129, 'triangle', ['#9BBCB7', '#F5E9E2', '#322217'], 2024),
  T('t30', 'Тихий маяк', 'Мирра', 'Тишина, том 1', 'Shoegaze', 'ambient', 124, 86, 55, 'minor', [0, 3, 5, 6], 130, 'sawtooth', ['#5F4936', '#23160E', '#9BBCB7'], 2022),
];

export const trackById = new Map(TRACKS.map((t) => [t.id, t]));

export const GENRES: { id: string; label: string; palette: [string, string] }[] = [
  { id: 'Dreamwave', label: 'Dreamwave', palette: ['#E8B6B9', '#23160E'] },
  { id: 'Synthwave', label: 'Synthwave', palette: ['#9BBCB7', '#2A1C12'] },
  { id: 'Lo-fi', label: 'Lo-fi', palette: ['#C99599', '#23160E'] },
  { id: 'Chillhop', label: 'Chillhop', palette: ['#F5E9E2', '#4E392A'] },
  { id: 'Warm Ambient', label: 'Warm Ambient', palette: ['#B7D0CC', '#302115'] },
  { id: 'Midnight FM', label: 'Midnight FM', palette: ['#D48F94', '#23160E'] },
  { id: 'City Pop', label: 'City Pop', palette: ['#F5E9E2', '#9BBCB7'] },
  { id: 'Dark Wave', label: 'Dark Wave', palette: ['#4E392A', '#E8B6B9'] },
  { id: 'Dream Pop', label: 'Dream Pop', palette: ['#F4CFD1', '#3E2C1F'] },
  { id: 'Shoegaze', label: 'Shoegaze', palette: ['#9BBCB7', '#23160E'] },
];

export const ARTISTS = [...new Set(TRACKS.map((t) => t.artist))];
