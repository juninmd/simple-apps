/**
 * Script to scrape the Gospel of the Day from Canção Nova website
 * This script uses parse5 + css-select to parse HTML and axios to fetch the page
 */

const axios = require('axios');
const { selectAll, selectOne } = require('css-select');
const { textContent } = require('domutils');
const { parse } = require('parse5');
const { adapter: treeAdapter } = require('parse5-htmlparser2-tree-adapter');
const fs = require('fs');
const path = require('path');

const DEFAULT_CANCAO_NOVA_URL = 'https://liturgia.cancaonova.com/pb/';
const REQUEST_TIMEOUT_MS = 15000;
const MAX_RESPONSE_BYTES = 2 * 1024 * 1024;
const MIN_GOSPEL_TEXT_LENGTH = 200;
// The reading belongs to the Brazilian day; servers usually run in UTC, already tomorrow after 21h.
const TIME_ZONE = 'America/Sao_Paulo';
const OUTPUT_PATH = path.join(__dirname, '..', 'gospel-data.json');

const compactText = (value) => String(value || '').replace(/\s+/g, ' ').trim();
const normalizeText = (value) =>
  String(value || '')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

const selectText = (selector, root) => {
  const element = selectOne(selector, root);
  return element ? textContent(element) : '';
};

function extractParagraphs(root, selector) {
  const element = selectOne(selector, root);
  if (!element) {
    return '';
  }

  const paragraphs = selectAll('p', element.children)
    .map((node) => normalizeText(textContent(node)))
    .filter(Boolean);

  return paragraphs.length > 0 ? paragraphs.join('\n\n') : normalizeText(textContent(element));
}

/**
 * Parse and validate the Canção Nova liturgy page.
 */
function parseGospelHtml(html) {
  const root = parse(html || '', { treeAdapter });

  const title = compactText(selectText('.liturgia-title', root)) || 'Evangelho do Dia';
  const reference = compactText(selectText('.evangelho-referencia', root));
  const text = extractParagraphs(root, '.evangelho-texto');
  const reflection = extractParagraphs(root, '.reflexao');

  if (!reference) {
    throw new Error('Scraped content invalid: reference');
  }
  if (!text) {
    throw new Error('Scraped content invalid: text');
  }
  if (text.length < MIN_GOSPEL_TEXT_LENGTH) {
    throw new Error(`Scraped content invalid: text too short (${text.length} chars)`);
  }

  return { title, reference, text, reflection };
}

async function fetchGospelHtml(url) {
  const response = await axios.get(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    },
    responseType: 'text',
    timeout: REQUEST_TIMEOUT_MS,
    maxContentLength: MAX_RESPONSE_BYTES,
  });

  if (typeof response.data !== 'string') {
    throw new Error('Unexpected response type from Canção Nova');
  }

  return response.data;
}

function removeOutput() {
  try {
    if (fs.existsSync(OUTPUT_PATH)) {
      fs.unlinkSync(OUTPUT_PATH);
    }
  } catch (error) {
    console.warn('Could not remove stale gospel-data.json:', error.message);
  }
}

/**
 * Scrape the Gospel of the Day from Canção Nova.
 * On any failure the stale output is removed and the error is rethrown.
 */
async function scrapeGospel(url = process.env.CANCAO_NOVA_URL || DEFAULT_CANCAO_NOVA_URL) {
  try {
    console.log('Fetching gospel from Canção Nova...');

    const html = await fetchGospelHtml(url);
    const parsed = parseGospelHtml(html);

    const gospel = {
      date: new Date().toLocaleDateString('pt-BR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: TIME_ZONE,
      }),
      ...parsed,
      sourceUrl: url,
      scrapedAt: new Date().toISOString(),
    };

    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(gospel, null, 2));
    console.log('Gospel scraped successfully!');
    console.log(`Saved to: ${OUTPUT_PATH}`);

    return gospel;
  } catch (error) {
    removeOutput();
    console.error('Error scraping gospel:', error.message);
    throw error;
  }
}

// Run the scraper
if (require.main === module) {
  scrapeGospel()
    .then(() => {
      console.log('Scraping completed!');
      process.exit(0);
    })
    .catch(() => {
      process.exit(1);
    });
}

module.exports = { scrapeGospel, parseGospelHtml, OUTPUT_PATH };
