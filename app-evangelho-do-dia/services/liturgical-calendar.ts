import type { LiturgicalColor } from '../types/gospel';

/**
 * Liturgical day for the Roman calendar as celebrated in Brazil: Epiphany,
 * Ascension, Saints Peter and Paul, Assumption and All Saints on Sunday, and
 * Our Lady of Aparecida as a solemnity. Memorials are not listed: on those
 * days the season is shown.
 */
export interface LiturgicalDay {
  season: string; // "4ª Semana do Advento", "Natal do Senhor"
  color: LiturgicalColor;
  colorLabel: string; // "Advento"
  cycle: string; // "Ano B / Ímpar"
}

type Celebration = [name: string, color: LiturgicalColor];

// Whole days since 1970 (UTC): plain integers, no time zone or DST in the math.
const DAY_MS = 86400000;
const dayNumber = (year: number, month: number, day: number): number =>
  Date.UTC(year, month - 1, day) / DAY_MS;
const weekday = (n: number): number => new Date(n * DAY_MS).getUTCDay();
const sundayOf = (n: number): number => n - weekday(n);
const sundayFrom = (n: number): number => n + ((7 - weekday(n)) % 7);

/** Gregorian Easter (anonymous algorithm). */
const easterOf = (year: number): number => {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const g = Math.floor((8 * b + 13) / 25);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return dayNumber(year, month, day);
};

/** First Sunday of Advent: the fourth Sunday before Christmas. */
const adventOf = (year: number): number => sundayOf(dayNumber(year, 12, 24)) - 21;

/** Epiphany is the Sunday from January 2 to 8; on the 7th or 8th, the Baptism is the next Monday. */
const baptismOf = (year: number): number => {
  const epiphany = sundayFrom(dayNumber(year, 1, 2));
  return epiphany >= dayNumber(year, 1, 7) ? epiphany + 1 : epiphany + 7;
};

// Solemnities and feasts of the Lord: they also replace a Sunday in Ordinary Time.
const FIXED_OVER_SUNDAY: Record<string, Celebration> = {
  '02-02': ['Apresentação do Senhor', 'branco'],
  '08-06': ['Transfiguração do Senhor', 'branco'],
  '09-14': ['Exaltação da Santa Cruz', 'vermelho'],
  '10-12': ['Nossa Senhora da Conceição Aparecida', 'branco'],
  '11-02': ['Fiéis Defuntos', 'roxo'],
  '11-09': ['Dedicação da Basílica do Latrão', 'branco'],
  '12-08': ['Imaculada Conceição de Nossa Senhora', 'branco'],
};

// Feasts: only on weekdays, a Sunday always wins.
const FIXED_WEEKDAY: Record<string, Celebration> = {
  '01-25': ['Conversão de São Paulo', 'branco'],
  '02-22': ['Cátedra de São Pedro', 'branco'],
  '04-25': ['São Marcos', 'vermelho'],
  '05-03': ['Santos Filipe e Tiago', 'vermelho'],
  '05-14': ['São Matias', 'vermelho'],
  '05-31': ['Visitação de Nossa Senhora', 'branco'],
  '07-03': ['São Tomé', 'vermelho'],
  '07-16': ['Nossa Senhora do Carmo', 'branco'],
  '07-22': ['Santa Maria Madalena', 'branco'],
  '07-25': ['São Tiago', 'vermelho'],
  '08-10': ['São Lourenço', 'vermelho'],
  '08-23': ['Santa Rosa de Lima', 'branco'],
  '08-24': ['São Bartolomeu', 'vermelho'],
  '09-08': ['Natividade de Nossa Senhora', 'branco'],
  '09-21': ['São Mateus', 'vermelho'],
  '09-29': ['Santos Arcanjos Miguel, Gabriel e Rafael', 'branco'],
  '10-18': ['São Lucas', 'vermelho'],
  '10-28': ['Santos Simão e Judas', 'vermelho'],
  '11-30': ['Santo André', 'vermelho'],
  '12-12': ['Nossa Senhora de Guadalupe', 'branco'],
  '12-26': ['Santo Estêvão', 'vermelho'],
  '12-27': ['São João Evangelista', 'branco'],
  '12-28': ['Santos Inocentes', 'vermelho'],
};

const week = (n: number, season: string, isSunday: boolean): string =>
  isSunday ? `${n}º Domingo ${season}` : `${n}ª Semana ${season}`;

/** Days tied to Easter, Christmas or a Sunday. They win over any fixed feast. */
const movableCelebration = (n: number, year: number): Celebration | null => {
  const easter = easterOf(year);
  const advent = adventOf(year);
  const christmas = dayNumber(year, 12, 25);
  const nov1 = dayNumber(year, 11, 1);

  // Joseph and the Annunciation leave Sundays of Lent, Holy Week and the Easter octave.
  let joseph = dayNumber(year, 3, 19);
  if (joseph >= easter - 7 && joseph <= easter) joseph = easter - 8;
  else if (weekday(joseph) === 0) joseph += 1;
  let annunciation = dayNumber(year, 3, 25);
  if (annunciation >= easter - 7 && annunciation <= easter + 7) annunciation = easter + 8;
  else if (weekday(annunciation) === 0) annunciation += 1;

  // John the Baptist yields to the Sacred Heart (June 23) and to Corpus Christi (June 25).
  let john = dayNumber(year, 6, 24);
  if (john === easter + 68) john -= 1;
  else if (john === easter + 60) john += 1;

  const days: [number, Celebration][] = [
    [dayNumber(year, 1, 1), ['Santa Maria, Mãe de Deus', 'branco']],
    [sundayFrom(dayNumber(year, 1, 2)), ['Epifania do Senhor', 'branco']],
    [baptismOf(year), ['Batismo do Senhor', 'branco']],
    [joseph, ['São José', 'branco']],
    [annunciation, ['Anunciação do Senhor', 'branco']],
    [easter - 46, ['Quarta-feira de Cinzas', 'roxo']],
    [easter - 7, ['Domingo de Ramos', 'vermelho']],
    [easter - 3, ['Quinta-feira Santa', 'branco']],
    [easter - 2, ['Sexta-feira Santa', 'vermelho']],
    [easter - 1, ['Sábado Santo', 'branco']],
    [easter, ['Páscoa do Senhor', 'branco']],
    [easter + 42, ['Ascensão do Senhor', 'branco']],
    [easter + 49, ['Pentecostes', 'vermelho']],
    [easter + 56, ['Santíssima Trindade', 'branco']],
    [easter + 60, ['Corpus Christi', 'branco']],
    [easter + 68, ['Sagrado Coração de Jesus', 'branco']],
    [john, ['Natividade de São João Batista', 'branco']],
    [sundayFrom(dayNumber(year, 6, 28)), ['São Pedro e São Paulo', 'vermelho']],
    [sundayFrom(dayNumber(year, 8, 15)), ['Assunção de Nossa Senhora', 'branco']],
    // Finados on a Sunday keeps the Sunday: All Saints stays on Saturday the 1st.
    [weekday(nov1) === 6 ? nov1 : sundayFrom(nov1), ['Todos os Santos', 'branco']],
    [advent - 7, ['Cristo Rei do Universo', 'branco']],
    [christmas, ['Natal do Senhor', 'branco']],
    [
      weekday(christmas) === 0 ? christmas + 5 : sundayFrom(christmas + 1),
      ['Sagrada Família', 'branco'],
    ],
  ];
  return days.find(([day]) => day === n)?.[1] ?? null;
};

const seasonOf = (
  n: number,
  year: number
): { name: string; label: string; color: LiturgicalColor; privileged: boolean } => {
  const easter = easterOf(year);
  const advent = adventOf(year);
  const baptism = baptismOf(year);
  const isSunday = weekday(n) === 0;
  const weeksFrom = (start: number) => Math.floor((n - start) / 7) + 1;

  if (n >= dayNumber(year, 12, 25) || n <= baptism) {
    const octave = n > dayNumber(year, 12, 25);
    return {
      name: octave ? 'Oitava do Natal' : 'Tempo do Natal',
      label: 'Tempo do Natal',
      color: 'branco',
      privileged: false,
    };
  }
  if (n >= advent) {
    const w = weeksFrom(advent);
    return {
      name: week(w, 'do Advento', isSunday),
      label: 'Advento',
      color: isSunday && w === 3 ? 'rosa' : 'roxo',
      privileged: false,
    };
  }
  if (n >= easter - 46 && n < easter) {
    const firstSunday = easter - 42;
    const w = weeksFrom(firstSunday);
    const name =
      n > easter - 7
        ? 'Semana Santa'
        : n < firstSunday
          ? 'Depois das Cinzas'
          : week(w, 'da Quaresma', isSunday);
    return {
      name,
      label: 'Quaresma',
      color: isSunday && w === 4 ? 'rosa' : 'roxo',
      privileged: n > easter - 7,
    };
  }
  if (n >= easter && n <= easter + 49) {
    const octave = n <= easter + 6;
    return {
      name: octave ? 'Oitava da Páscoa' : week(weeksFrom(easter), 'da Páscoa', isSunday),
      label: 'Tempo Pascal',
      color: 'branco',
      privileged: octave,
    };
  }
  // Week 1 has no Sunday of its own; after Pentecost the count runs back from week 34.
  const w =
    n < easter
      ? weeksFrom(sundayOf(baptism))
      : 34 - (advent - 7 - sundayOf(n)) / 7;
  return {
    name: week(w, 'do Tempo Comum', isSunday),
    label: 'Tempo Comum',
    color: 'verde',
    privileged: false,
  };
};

/** Sunday cycle (A, B, C) and weekday cycle (odd, even): both change on Advent Sunday. */
const cycleOf = (n: number, year: number): string => {
  const liturgicalYear = n >= adventOf(year) ? year + 1 : year;
  const sunday = ['C', 'A', 'B'][liturgicalYear % 3];
  return `Ano ${sunday} / ${liturgicalYear % 2 === 0 ? 'Par' : 'Ímpar'}`;
};

/** Uses the device's calendar date, like the rest of the app. */
export const getLiturgicalDay = (date: Date): LiturgicalDay => {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const n = dayNumber(year, month, date.getDate());
  const key = `${String(month).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  const season = seasonOf(n, year);
  const isSunday = weekday(n) === 0;

  const fixed = season.privileged
    ? undefined
    : (FIXED_OVER_SUNDAY[key] ?? (isSunday ? undefined : FIXED_WEEKDAY[key]));
  const celebration = movableCelebration(n, year) ?? fixed;

  return {
    season: celebration?.[0] ?? season.name,
    color: celebration?.[1] ?? season.color,
    colorLabel: season.label,
    cycle: cycleOf(n, year),
  };
};
