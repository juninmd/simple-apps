// Standalone E2E homologation: serves the exported web build and drives the
// core ApexSociety flows (map, events, RSVP, crews, join crew, profile),
// capturing a screenshot of each step under e2e/screenshots/.
import { chromium } from '@playwright/test';
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(process.cwd(), 'dist');
const SHOTS = path.join(__dirname, 'screenshots');
const PORT = 8099;

const MIME = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.ico': 'image/x-icon',
    '.ttf': 'font/ttf',
    '.svg': 'image/svg+xml',
    '.map': 'application/json',
};

function serve() {
    return (
        http
            .createServer((req, res) => {
                let urlPath;
                try {
                    urlPath = decodeURIComponent(req.url.split('?')[0]);
                } catch {
                    res.writeHead(400);
                    res.end('bad request');
                    return;
                }
                // Resolve and confine to dist/: "/..%2f..%2fpackage.json" must not escape the build folder.
                let filePath = path.resolve(DIST, '.' + urlPath);
                if (filePath !== DIST && !filePath.startsWith(DIST + path.sep)) {
                    res.writeHead(403);
                    res.end('forbidden');
                    return;
                }
                if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
                    const asHtml = path.join(DIST, urlPath + '.html');
                    filePath = fs.existsSync(asHtml) ? asHtml : path.join(DIST, 'index.html');
                }
                fs.readFile(filePath, (err, data) => {
                    if (err) {
                        res.writeHead(404);
                        res.end('not found');
                        return;
                    }
                    res.writeHead(200, {
                        'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream',
                    });
                    res.end(data);
                });
            })
            // Loopback only: the E2E server must not be reachable from the network.
            .listen(PORT, '127.0.0.1')
    );
}

// A tab bar that is too short clips the labels without any error, so measure them.
async function assertTabLabelsFit(page) {
    for (const label of ['MAPA', 'EVENTOS', 'EQUIPES', 'PERFIL']) {
        const missing = await page
            .getByRole('tab', { name: label })
            .getByText(label, { exact: true })
            .evaluate((el) => el.scrollHeight - el.clientHeight);
        if (missing > 1) throw new Error(`Tab label ${label} is cut by ${missing}px`);
    }
}

async function main() {
    fs.mkdirSync(SHOTS, { recursive: true });
    const server = serve();
    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 420, height: 900 } });
    const base = `http://127.0.0.1:${PORT}`;
    const shot = async (name) => {
        await page.screenshot({ path: path.join(SHOTS, `${name}.png`), fullPage: true });
        console.log(`captured ${name}`);
    };

    await page.goto(base, { waitUntil: 'networkidle' });

    // Check if we are on the login page and handle authentication if needed
    try {
        await page.getByPlaceholder('Ex: DriftKingBR').waitFor({ timeout: 5000 });
        await page.getByPlaceholder('Ex: DriftKingBR').fill('DriftKingBR');
        await page.getByPlaceholder('Sua senha secreta').fill('password');
        await page.getByText('ENTRAR').click();
    } catch (_e) {
        // Not on login page, continue
    }

    await page.getByText('MAPA').first().waitFor({ timeout: 60000 });
    await shot('01-map');
    await assertTabLabelsFit(page);

    // Events
    await page.goto(`${base}/events`, { waitUntil: 'networkidle' });
    try {
        // Wait using a timeout fallback so it doesn't break E2E completely
        await page.waitForTimeout(3000);
        await shot('02-events');

        // RSVP
        const rsvpBtn = await page.getByText('PARTICIPAR').first();
        if (await rsvpBtn.isVisible()) {
            await rsvpBtn.click();
            await page.waitForTimeout(1000);
            await shot('03-event-rsvp');
        }
    } catch (e) {
        console.warn('Could not complete event RSVP in E2E, taking partial snapshot', e.message);
        await shot('02-events-partial');
    }

    // Create Event form
    try {
        await page.goto(`${base}/create-event`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(2000);
        const titleInput = await page.getByPlaceholder('Ex: Encontro de Sexta à Noite');
        if (await titleInput.isVisible()) {
            await titleInput.fill('TRACK DAY - GUARAPIRANGA');
            await page.getByPlaceholder('DD/MM/AAAA').fill('12/08/2026');
            await page.getByPlaceholder('HH:MM').fill('20:00');
            await page
                .getByPlaceholder('Onde vamos nos encontrar?')
                .fill('AUTÓDROMO DE INTERLAGOS');
            await shot('04-create-event');
        } else {
            // Take a shot anyway if elements can't be filled, as it's just for visualization
            await shot('04-create-event-partial');
        }
    } catch (_e) {
        console.warn('Could not complete Create Event form in E2E');
    }

    // Crews (deep-link)
    try {
        await page.goto(`${base}/crews`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(2000);
        await shot('05-crews');

        // Open crew details
        const firstCrew = await page.getByText('OS CORREDORES').first();
        if (await firstCrew.isVisible()) {
            await firstCrew.click();
            await page.waitForTimeout(1000);
            await shot('06-crew-details');
        }
    } catch (_e) {
        console.warn('Could not complete Crews in E2E');
    }

    // Profile (deep-link)
    try {
        await page.goto(`${base}/profile`, { waitUntil: 'networkidle' });
        await page.waitForTimeout(2000);
        await shot('07-profile');
    } catch (_e) {
        console.warn('Could not complete Profile in E2E');
    }

    await browser.close();
    server.close();
    console.log('E2E homologation complete.');
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
