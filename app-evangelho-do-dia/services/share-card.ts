import type { LiturgicalColor } from '../types/gospel';

export interface ShareCardData {
  /** Local calendar date in YYYY-MM-DD, used for the file name and accessibility label. */
  date: string;
  formattedDate: string;
  title: string;
  reference: string;
  quote: string;
  liturgicalSeason: string;
  liturgicalColor: LiturgicalColor;
  cycle: string;
  source?: string;
}

export interface ShareCardPalette {
  primary: string;
  backgroundFrom: string;
  backgroundTo: string;
  border: string;
  soft: string;
  text: string;
}

export const SHARE_CARD_WIDTH = 1080;
export const SHARE_CARD_HEIGHT = 1350;

export const LITURGICAL_PALETTES: Record<LiturgicalColor, ShareCardPalette> = {
  verde: {
    primary: '#1E7E48',
    backgroundFrom: '#FAFDFB',
    backgroundTo: '#E8F5ED',
    border: '#A3D9B8',
    soft: '#E8F5ED',
    text: '#11532E',
  },
  branco: {
    primary: '#9E7418',
    backgroundFrom: '#FFFEFA',
    backgroundTo: '#FCF8ED',
    border: '#E8D49E',
    soft: '#FCF8ED',
    text: '#6A4D0B',
  },
  roxo: {
    primary: '#6B2D82',
    backgroundFrom: '#FDFBFF',
    backgroundTo: '#F5EBF8',
    border: '#D0A8DE',
    soft: '#F5EBF8',
    text: '#4A185C',
  },
  vermelho: {
    primary: '#AC1F24',
    backgroundFrom: '#FFFBFB',
    backgroundTo: '#FCECEC',
    border: '#EBA5A8',
    soft: '#FCECEC',
    text: '#740E12',
  },
  rosa: {
    primary: '#B83280',
    backgroundFrom: '#FFFCFE',
    backgroundTo: '#FDF0F7',
    border: '#F3B1D8',
    soft: '#FDF0F7',
    text: '#7A1C53',
  },
};

const GOLD = '#8C6504';
const INK = '#1E1916';
const MUTED = '#5C544E';

/** Escapes text for XML/SVG so scraped content can never inject markup. */
export function escapeXml(value: string): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/** Wraps words into lines, hard-splitting long tokens and marking a truncated last line. */
export function wrapText(text: string, maxChars: number, maxLines = Number.POSITIVE_INFINITY): string[] {
  if (!Number.isInteger(maxChars) || maxChars < 1) {
    throw new RangeError('maxChars must be a positive integer');
  }
  const normalized = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!normalized) return [];

  const lines: string[] = [];
  const pushChunk = (chunk: string) => {
    if (lines.length === 0 || lines[lines.length - 1].length + 1 + chunk.length > maxChars) {
      if (chunk.length > maxChars) {
        for (let i = 0; i < chunk.length; i += maxChars) lines.push(chunk.slice(i, i + maxChars));
      } else {
        lines.push(chunk);
      }
    } else {
      lines[lines.length - 1] += ` ${chunk}`;
    }
  };

  for (const word of normalized.split(' ')) pushChunk(word);

  if (lines.length <= maxLines) return lines;
  const kept = lines.slice(0, maxLines);
  const last = kept[maxLines - 1];
  kept[maxLines - 1] = `${last.slice(0, Math.max(0, maxChars - 1)).replace(/\s+\S*$/, '')}…`;
  return kept;
}

function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, Math.max(0, maxLength - 1));
  const atWord = cut.replace(/\s+\S*$/, '').replace(/[.,;:\s]+$/, '');
  return `${atWord || cut.trim()}…`;
}

/** Picks an explicit key verse or the first meaningful sentence of the Gospel. */
export function extractQuote(text: string, keyVerse?: string, maxLength = 220): string {
  const explicit = String(keyVerse ?? '').replace(/\s+/g, ' ').trim();
  if (explicit) return truncateText(explicit, maxLength);

  const normalized = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!normalized) return '';
  const sentences = (normalized.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [normalized])
    .map((sentence) => sentence.trim().replace(/^["“”'‘’]+|["“”'‘’]+$/g, ''))
    .filter(Boolean);
  const chosen =
    sentences.find((sentence) => sentence.length >= 40 && sentence.length <= maxLength) ??
    sentences[0] ??
    normalized;
  return truncateText(chosen, maxLength);
}

function renderLines(
  lines: string[],
  x: number,
  firstY: number,
  lineHeight: number,
  attrs: string
): string {
  return lines
    .map(
      (line, index) =>
        `<text x="${x}" y="${firstY + index * lineHeight}" ${attrs}>${escapeXml(line)}</text>`
    )
    .join('\n  ');
}

/** Renders a self-contained, accessible SVG share card for the daily Gospel. */
export function renderShareCardSvg(data: ShareCardData): string {
  const palette = LITURGICAL_PALETTES[data.liturgicalColor] ?? LITURGICAL_PALETTES.verde;
  const titleLines = wrapText(data.title || 'Evangelho do Dia', 32, 2);
  const quoteLines = wrapText(data.quote || data.reference, 26, 5);
  const quoted = data.quote ? `“${quoteLines.join(' ')}”` : '';
  const displayLines = quoteLines.length > 0 ? quoteLines : [data.reference || 'Evangelho do Dia'];
  const titleBlockBottom = 300 + Math.max(0, titleLines.length - 1) * 54;
  const referenceY = titleBlockBottom + 64;
  const dividerY = referenceY + 42;
  const quoteStartY = dividerY + 130;
  const footerLine = [data.liturgicalSeason, data.cycle].filter(Boolean).join(' · ');
  const source = data.source || 'Liturgia Diária';
  const label = escapeXml(`${data.formattedDate} — ${data.title} (${data.reference})`);

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${SHARE_CARD_WIDTH}" height="${SHARE_CARD_HEIGHT}" viewBox="0 0 ${SHARE_CARD_WIDTH} ${SHARE_CARD_HEIGHT}" role="img" aria-label="${label}">
  <title>${escapeXml(`${data.title} — ${data.reference}`)}</title>
  <desc>${escapeXml(quoted || displayLines.join(' '))}</desc>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${palette.backgroundFrom}" />
      <stop offset="100%" stop-color="${palette.backgroundTo}" />
    </linearGradient>
    <radialGradient id="glow" cx="86%" cy="10%" r="46%">
      <stop offset="0%" stop-color="${palette.primary}" stop-opacity="0.16" />
      <stop offset="100%" stop-color="${palette.primary}" stop-opacity="0" />
    </radialGradient>
  </defs>

  <rect width="${SHARE_CARD_WIDTH}" height="${SHARE_CARD_HEIGHT}" fill="url(#bg)" />
  <rect width="${SHARE_CARD_WIDTH}" height="${SHARE_CARD_HEIGHT}" fill="url(#glow)" />
  <rect x="40" y="40" width="1000" height="1270" rx="44" fill="none" stroke="${palette.border}" stroke-width="3" />
  <rect x="54" y="54" width="972" height="1242" rx="34" fill="none" stroke="${palette.border}" stroke-width="1" opacity="0.55" />

  <rect x="96" y="104" width="352" height="58" rx="29" fill="${palette.primary}" />
  <text x="272" y="142" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="23" font-weight="700" letter-spacing="3" fill="#FFFFFF">EVANGELHO DO DIA</text>

  <circle cx="914" cy="150" r="54" fill="${palette.soft}" stroke="${palette.border}" stroke-width="2" />
  <path d="M914 118 V182 M888 142 H940" stroke="${palette.primary}" stroke-width="6" stroke-linecap="round" />

  <text x="96" y="226" font-family="Helvetica, Arial, sans-serif" font-size="27" fill="${MUTED}">${escapeXml(data.formattedDate)}</text>

  ${renderLines(
    titleLines,
    96,
    300,
    54,
    `font-family="Georgia, 'Times New Roman', serif" font-size="42" font-weight="700" fill="${INK}"`
  )}

  <text x="96" y="${referenceY}" font-family="Helvetica, Arial, sans-serif" font-size="25" font-weight="700" letter-spacing="2.5" fill="${GOLD}">${escapeXml(String(data.reference || '').toUpperCase())}</text>
  <line x1="96" y1="${dividerY}" x2="984" y2="${dividerY}" stroke="${palette.border}" stroke-width="2" />

  <text x="84" y="${quoteStartY + 8}" font-family="Georgia, 'Times New Roman', serif" font-size="170" fill="${palette.primary}" opacity="0.16">“</text>
  ${renderLines(
    displayLines,
    118,
    quoteStartY + 24,
    82,
    `font-family="Georgia, 'Times New Roman', serif" font-size="54" font-style="italic" font-weight="500" fill="${INK}"`
  )}
  <text x="118" y="1042" font-family="Helvetica, Arial, sans-serif" font-size="25" font-weight="700" fill="${palette.primary}">— ${escapeXml(data.reference || 'Palavra do Senhor')}</text>

  <line x1="96" y1="1100" x2="984" y2="1100" stroke="${palette.border}" stroke-width="2" />
  <text x="96" y="1154" font-family="Georgia, 'Times New Roman', serif" font-size="28" font-style="italic" fill="${palette.text}">Palavra da Salvação. Glória a vós, Senhor.</text>
  <text x="96" y="1198" font-family="Helvetica, Arial, sans-serif" font-size="22" font-weight="600" fill="${MUTED}">${escapeXml(footerLine)}</text>
  <text x="96" y="1240" font-family="Helvetica, Arial, sans-serif" font-size="21" fill="${GOLD}">${escapeXml(source)}</text>
  <text x="984" y="1240" text-anchor="end" font-family="Helvetica, Arial, sans-serif" font-size="20" fill="${MUTED}">${escapeXml(data.date)}</text>
</svg>
`;
}
