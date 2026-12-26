import type { LiturgicalDay } from './liturgical-calendar';
import {
  LITURGICAL_COLOR_LABELS,
  getMonthCalendar,
  type CalendarDay,
  type MonthCalendar,
} from './liturgical-calendar-export.ts';

const CRLF = '\r\n';
const MAX_LINE_OCTETS = 75;

const pad2 = (n: number): string => String(n).padStart(2, '0');
const pad4 = (n: number): string => String(n).padStart(4, '0');

const toIcsDate = (isoDate: string): string => isoDate.replace(/-/g, '');

/** Next local calendar day, done in UTC so DST never shifts the result. */
export function addOneDay(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) throw new RangeError(`Data ISO inválida: ${isoDate}`);
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]) + 1));
  return `${pad4(date.getUTCFullYear())}-${pad2(date.getUTCMonth() + 1)}-${pad2(date.getUTCDate())}`;
}

export function formatIcsTimestamp(date: Date): string {
  return (
    `${pad4(date.getUTCFullYear())}${pad2(date.getUTCMonth() + 1)}${pad2(date.getUTCDate())}` +
    `T${pad2(date.getUTCHours())}${pad2(date.getUTCMinutes())}${pad2(date.getUTCSeconds())}Z`
  );
}

/** Escapes a TEXT value per RFC 5545 and drops control chars that could break the feed. */
export function escapeIcsText(value: string): string {
  return String(value ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\\/g, '\\\\')
    .replace(/\r\n|\r|\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

const utf8Octets = (codePoint: number): number => {
  if (codePoint <= 0x7f) return 1;
  if (codePoint <= 0x7ff) return 2;
  if (codePoint <= 0xffff) return 3;
  return 4;
};

/** Folds a content line at 75 octets, never splitting a UTF-8 code point. */
export function foldIcsLine(line: string): string {
  const chunks: string[] = [];
  let current = '';
  let used = 0;
  let limit = MAX_LINE_OCTETS;

  for (const char of line) {
    const size = utf8Octets(char.codePointAt(0) ?? 0);
    if (used + size > limit) {
      chunks.push(current);
      current = '';
      used = 0;
      limit = MAX_LINE_OCTETS - 1; // continuation lines start with a single space
    }
    current += char;
    used += size;
  }
  chunks.push(current);
  return chunks.join(`${CRLF} `);
}

const eventLines = (day: CalendarDay, stamp: string): string[] => {
  const color = LITURGICAL_COLOR_LABELS[day.color];
  const description = [
    `Tempo litúrgico: ${day.colorLabel}`,
    `Cor litúrgica: ${color}`,
    `Ciclo: ${day.cycle}`,
    'Fonte: Evangelho do Dia',
  ].join('\n');

  return [
    'BEGIN:VEVENT',
    `UID:liturgia-${day.date}@evangelho-do-dia`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${toIcsDate(day.date)}`,
    `DTEND;VALUE=DATE:${toIcsDate(addOneDay(day.date))}`,
    `SUMMARY:${escapeIcsText(day.season)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `CATEGORIES:${escapeIcsText(color)}`,
    'TRANSP:TRANSPARENT',
    'END:VEVENT',
  ];
};

/** Serializes one or more civil months as an RFC 5545 all-day calendar feed. */
export function buildIcsFromMonths(months: MonthCalendar[], generatedAt: Date = new Date()): string {
  if (months.length === 0) throw new RangeError('Informe ao menos um mês para gerar o calendário.');
  const stamp = formatIcsTimestamp(generatedAt);
  const days = months.flatMap((month) => month.days);
  const celebrations = days.filter((day) => day.isCelebration).length;
  const sameYear = months.every((month) => month.year === months[0].year);
  const name =
    months.length === 1
      ? months[0].title
      : sameYear
        ? `Ano de ${months[0].year}`
        : `${months[0].title} — ${months[months.length - 1].title}`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Evangelho do Dia//Calendario Liturgico pt-BR//PT',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeIcsText(`Calendário Litúrgico — ${name}`)}`,
    `X-WR-CALDESC:${escapeIcsText(
      `${days.length} dias · ${celebrations} celebrações · Rito Romano no Brasil`
    )}`,
    'REFRESH-INTERVAL;VALUE=DURATION:P1D',
    'X-PUBLISHED-TTL:P1D',
    ...days.flatMap((day) => eventLines(day, stamp)),
    'END:VCALENDAR',
  ];

  return `${lines.map(foldIcsLine).join(CRLF)}${CRLF}`;
}

export function buildMonthIcs(
  year: number,
  month: number,
  getLiturgicalDay: (date: Date) => LiturgicalDay,
  generatedAt: Date = new Date()
): string {
  return buildIcsFromMonths([getMonthCalendar(year, month, getLiturgicalDay)], generatedAt);
}

export function buildYearIcs(
  year: number,
  getLiturgicalDay: (date: Date) => LiturgicalDay,
  generatedAt: Date = new Date()
): string {
  if (!Number.isInteger(year) || year < 1 || year > 9999) {
    throw new RangeError(`Ano inválido: ${year}. Use um ano entre 1 e 9999.`);
  }
  const months = Array.from({ length: 12 }, (_, index) =>
    getMonthCalendar(year, index + 1, getLiturgicalDay)
  );
  return buildIcsFromMonths(months, generatedAt);
}
