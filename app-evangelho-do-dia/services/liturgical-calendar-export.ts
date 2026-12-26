import type { LiturgicalColor } from '../types/gospel';
import type { LiturgicalDay } from './liturgical-calendar';

const MONTH_NAMES = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
];

const WEEKDAY_NAMES = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
];

export const LITURGICAL_COLOR_LABELS: Record<LiturgicalColor, string> = {
  verde: 'Verde',
  branco: 'Branco',
  roxo: 'Roxo',
  vermelho: 'Vermelho',
  rosa: 'Rosa',
};

const GENERIC_SEASON =
  /^(Tempo do Natal|Oitava do Natal|Oitava da Páscoa|Semana Santa|Depois das Cinzas|\d+[ºª] (Domingo|Semana) )/;

export interface CalendarDay {
  day: number;
  /** Local calendar date in YYYY-MM-DD. */
  date: string;
  /** 0 = Sunday ... 6 = Saturday. */
  weekday: number;
  weekdayLabel: string;
  season: string;
  color: LiturgicalColor;
  colorLabel: string;
  cycle: string;
  isSunday: boolean;
  isCelebration: boolean;
}

export interface MonthCalendar {
  year: number;
  month: number;
  title: string;
  cycles: string[];
  /** Empty cells before day 1 in a Sunday-first grid. */
  leadingBlanks: number;
  days: CalendarDay[];
  colorCounts: Record<LiturgicalColor, number>;
  celebrationCount: number;
}

const pad2 = (n: number): string => String(n).padStart(2, '0');

/** Checks that the year and month can form a real calendar month. */
export function isValidMonth(year: number, month: number): boolean {
  return (
    Number.isInteger(year) &&
    Number.isInteger(month) &&
    year >= 1 &&
    year <= 9999 &&
    month >= 1 &&
    month <= 12
  );
}

/** Builds a Sunday-first liturgical calendar for a civil month, as celebrated in Brazil. */
export function getMonthCalendar(
  year: number,
  month: number,
  getLiturgicalDay: (date: Date) => LiturgicalDay,
): MonthCalendar {
  if (!isValidMonth(year, month)) {
    throw new RangeError(`Mês inválido: ${year}-${month}. Use um ano entre 1 e 9999 e um mês entre 1 e 12.`);
  }

  const daysInMonth = new Date(year, month, 0).getDate();
  const days: CalendarDay[] = [];
  const colorCounts: Record<LiturgicalColor, number> = {
    verde: 0,
    branco: 0,
    roxo: 0,
    vermelho: 0,
    rosa: 0,
  };
  let celebrationCount = 0;

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month - 1, day);
    const liturgical = getLiturgicalDay(date);
    const weekday = date.getDay();
    const isCelebration = !GENERIC_SEASON.test(liturgical.season);
    if (isCelebration) celebrationCount++;
    colorCounts[liturgical.color]++;

    days.push({
      day,
      date: `${year}-${pad2(month)}-${pad2(day)}`,
      weekday,
      weekdayLabel: WEEKDAY_NAMES[weekday],
      season: liturgical.season,
      color: liturgical.color,
      colorLabel: liturgical.colorLabel,
      cycle: liturgical.cycle,
      isSunday: weekday === 0,
      isCelebration,
    });
  }

  return {
    year,
    month,
    title: `${MONTH_NAMES[month - 1]} de ${year}`,
    cycles: [...new Set(days.map((d) => d.cycle))],
    leadingBlanks: new Date(year, month - 1, 1).getDay(),
    days,
    colorCounts,
    celebrationCount,
  };
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const COLOR_STYLES: Record<LiturgicalColor, { accent: string; tint: string; ink: string }> = {
  verde: { accent: '#2F6B3C', tint: '#E8F3EA', ink: '#1E4427' },
  branco: { accent: '#B08A2E', tint: '#FFFDF7', ink: '#4A3A14' },
  roxo: { accent: '#6A4C93', tint: '#F1ECF8', ink: '#3E2A5A' },
  vermelho: { accent: '#B3262E', tint: '#FBEBEC', ink: '#6E161B' },
  rosa: { accent: '#C25E86', tint: '#FCEFF4', ink: '#7A2E49' },
};

/** Standalone, printable HTML page for the month; no external assets or network needed. */
export function renderMonthHtml(calendar: MonthCalendar): string {
  const cycleLabel =
    calendar.cycles.length === 1
      ? calendar.cycles[0]
      : `${calendar.cycles[0]} → ${calendar.cycles[calendar.cycles.length - 1]}`;

  const legend = (Object.keys(LITURGICAL_COLOR_LABELS) as LiturgicalColor[])
    .map((color) => {
      const style = COLOR_STYLES[color];
      return `<li class="legend-item"><span class="swatch" style="background:${style.accent}" aria-hidden="true"></span>${LITURGICAL_COLOR_LABELS[color]} <strong>${calendar.colorCounts[color]}</strong></li>`;
    })
    .join('');

  const grid = Array.from({ length: calendar.leadingBlanks }, () => '<div class="day empty" aria-hidden="true"></div>').join('');

  const cells = calendar.days
    .map((day) => {
      const style = COLOR_STYLES[day.color];
      const classes = ['day', `color-${day.color}`];
      if (day.isSunday) classes.push('sunday');
      if (day.isCelebration) classes.push('celebration');
      const badge = day.isCelebration ? '<span class="badge" title="Celebração">Festa</span>' : '';
      return `<article class="${classes.join(' ')}" style="--accent:${style.accent};background:${style.tint};color:${style.ink}" aria-label="${escapeHtml(`${day.day} de ${calendar.title}: ${day.season}`)}">
        <header class="day-head"><span class="day-number">${day.day}</span>${badge}</header>
        <p class="season">${escapeHtml(day.season)}</p>
        <p class="meta">${escapeHtml(day.weekdayLabel)} · ${escapeHtml(LITURGICAL_COLOR_LABELS[day.color])}</p>
      </article>`;
    })
    .join('');

  const weekdayHeaders = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
    .map((label) => `<div class="weekday" role="columnheader">${label}</div>`)
    .join('');

  const feasts = calendar.days
    .filter((day) => day.isCelebration)
    .map((day) => `${day.day} — ${escapeHtml(day.season)}`)
    .join(' · ');

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Calendário Litúrgico — ${escapeHtml(calendar.title)}</title>
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body { margin: 0; background: #F6F1E7; color: #1E1916; font-family: "Segoe UI", system-ui, -apple-system, sans-serif; }
  .page { max-width: 1180px; margin: 0 auto; padding: 24px; }
  header.top { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; margin-bottom: 14px; flex-wrap: wrap; }
  h1 { margin: 0; font-family: Georgia, "Times New Roman", serif; font-size: 30px; color: #5B1217; }
  .subtitle { margin: 4px 0 0; color: #5C544E; font-size: 14px; }
  .summary { text-align: right; color: #5C544E; font-size: 13px; line-height: 1.5; }
  .legend { display: flex; gap: 14px; list-style: none; padding: 0; margin: 0 0 14px; flex-wrap: wrap; font-size: 13px; color: #3A332D; }
  .legend-item { display: flex; align-items: center; gap: 6px; }
  .swatch { width: 12px; height: 12px; border-radius: 50%; display: inline-block; }
  .grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; }
  .weekday { text-align: center; font-size: 12px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #7C580A; padding: 2px 0; }
  .day { min-height: 112px; border-radius: 12px; border: 1px solid rgba(0,0,0,.08); border-top: 4px solid var(--accent); padding: 8px 10px; display: flex; flex-direction: column; gap: 4px; }
  .day.empty { background: transparent; border: none; }
  .day.sunday { box-shadow: 0 0 0 1px #B08A2E inset; }
  .day.celebration { border-color: var(--accent); }
  .day-head { display: flex; justify-content: space-between; align-items: center; }
  .day-number { font-size: 20px; font-weight: 800; line-height: 1; }
  .badge { font-size: 9px; font-weight: 800; text-transform: uppercase; letter-spacing: .05em; color: #fff; background: var(--accent); border-radius: 999px; padding: 2px 6px; }
  .season { margin: 4px 0 0; font-size: 12px; font-weight: 600; line-height: 1.3; }
  .meta { margin: auto 0 0; font-size: 10px; opacity: .82; }
  footer { margin-top: 16px; padding-top: 12px; border-top: 1px solid #DDD2C0; color: #5C544E; font-size: 12px; line-height: 1.5; }
  @media print { body { background: #fff; } .page { max-width: none; padding: 0; } .day { min-height: 96px; } }
</style>
</head>
<body>
<main class="page">
  <header class="top">
    <div>
      <h1>Calendário Litúrgico</h1>
      <p class="subtitle">${escapeHtml(calendar.title)} · Rito Romano no Brasil · ${escapeHtml(cycleLabel)}</p>
    </div>
    <div class="summary">
      <div>${calendar.days.length} dias</div>
      <div>${calendar.celebrationCount} celebrações</div>
    </div>
  </header>
  <ul class="legend" aria-label="Cores litúrgicas">${legend}</ul>
  <section class="grid" role="grid" aria-label="Calendário de ${escapeHtml(calendar.title)}">
    ${weekdayHeaders}
    ${grid}
    ${cells}
  </section>
  <footer>${feasts ? `Celebrações do mês: ${feasts}.` : 'Sem celebrações destacadas neste mês.'} Gerado pelo Evangelho do Dia a partir do calendário litúrgico local.</footer>
</main>
</body>
</html>
`;
}
