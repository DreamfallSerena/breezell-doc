// new-api's own screens for relay-link.md, done as the page says: the address, the chat presets, a new preset, a key's menu. Started by capture-panel.sh.
// The panel has no Korean, Spanish or Portuguese: BzJietu shows the English pictures there, as the panel shows its English screens.
import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const { BREEZELL_REPO, PROGRAM, CHROME, LANGS = 'en zh zh-TW ja ru', THEMES = 'light dark' } = process.env, here = path.dirname(fileURLToPath(import.meta.url)), at = 'http://127.0.0.1:3000', sleep = ms => new Promise(r => setTimeout(r, ms));
const LINK = 'breezell://custom-api/add?name=My%20Relay&baseUrl={address}&apiKey={key}&autoModels=1', SITE = 'https://relay.example.com', account = { username: 'owner', password: 'sample-owner-1' }, LOCALE = { en: 'en-US', zh: 'zh-CN', 'zh-TW': 'zh-TW', ja: 'ja-JP', ru: 'ru-RU' };
const post = (where, body) => fetch(at + where, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
fs.mkdirSync('/tmp/panel', { recursive: true }); const panel = spawn(PROGRAM, ['--port', '3000'], { cwd: '/tmp/panel', stdio: 'ignore', env: { ...process.env, SQLITE_PATH: '/tmp/panel/one-api.db', SESSION_SECRET: 'sample-session-secret', GLOBAL_API_RATE_LIMIT_ENABLE: 'false', GLOBAL_WEB_RATE_LIMIT_ENABLE: 'false', CRITICAL_RATE_LIMIT_ENABLE: 'false' } });
for (let i = 0; i < 160; i++) { if (await fetch(`${at}/api/status`).then(r => r.ok, () => false)) break; await sleep(250); }
await post('/api/setup', { ...account, confirmPassword: account.password, SelfUseModeEnabled: true, DemoSiteEnabled: false });
const { chromium } = createRequire(path.join(BREEZELL_REPO, 'package.json'))('playwright-core'), browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox', '--force-color-profile=srgb'] });

const signedIn = async (lang, theme) => {
	const context = await browser.newContext({ viewport: { width: 1120, height: 660 }, deviceScaleFactor: 2, locale: LOCALE[lang], colorScheme: theme, reducedMotion: 'reduce' }), page = await context.newPage(); page.setDefaultTimeout(15000);
	let headers = {}; page.on('request', r => { const h = r.headers(); if (h.authorization) headers = { authorization: h.authorization, 'new-api-user': h['new-api-user'] ?? '' }; });
	await page.goto(`${at}/sign-in`); await page.locator('input').first().fill(account.username); await page.locator('input[type=password]').fill(account.password); await page.keyboard.press('Enter'); await page.waitForURL(/dashboard/); await sleep(700);
	return { page, ask: (method, where, data) => page.request.fetch(at + where, { method, data, headers }).then(r => r.json()) };
};
const take = async (lang, theme) => {
	const { page } = await signedIn(lang, theme), out = path.join(here, 'out', lang, theme), marksFile = path.join(out, 'marks.json'), marks = fs.existsSync(marksFile) ? JSON.parse(fs.readFileSync(marksFile, 'utf8')) : {}; fs.mkdirSync(out, { recursive: true });
	// clip: the part of the window shown; the places to mark get their numbers in order
	const shot = async (name, clip, ...places) => {
		const boxes = []; for (const place of places) boxes.push(await place.boundingBox());
		await page.screenshot({ path: path.join(out, `${name}.png`), clip });
		marks[name] = { w: clip.width, h: clip.height, marks: boxes.map((b, i) => ({ x: +(b.x - clip.x).toFixed(1), y: +(b.y - clip.y).toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1), n: i + 1 })) };
	};
	const sideItem = where => page.locator(`a[href$="${where}"]`).first(), around = (b, by) => ({ x: Math.round(b.x - by), y: Math.round(b.y - by), width: Math.round(b.width + 2 * by), height: Math.round(b.height + 2 * by) });
	await page.goto(`${at}/system-settings/site/system-info`); const address = page.locator('input[name="ServerAddress"]'); await address.waitFor(); await sleep(900);
	await shot('panel-address', { x: 0, y: 48, width: 1120, height: 299 }, sideItem('/system-settings/site/system-info'), address, page.locator('main button').filter({ has: page.locator('svg') }).last());
	await page.goto(`${at}/system-settings/content/chat`); const rows = page.getByRole('row').filter({ hasText: 'breezell://' }); await rows.waitFor(); await sleep(700);
	const add = page.locator('button').filter({ has: page.locator('svg.lucide-plus') }).first(), save = page.locator('button').filter({ has: page.locator('svg.lucide-save') }).first();
	await shot('panel-presets', { x: 0, y: 48, width: 1120, height: 543 }, sideItem('/system-settings/content/chat'), add, save);
	await add.click(); const dialog = page.getByRole('dialog'), fields = dialog.locator('input'); await fields.nth(0).fill('Breezell'); await fields.nth(1).fill(LINK); await sleep(500);
	await shot('panel-add', around(await dialog.boundingBox(), 28), fields.nth(0), fields.nth(1), dialog.locator('button[type=submit], button').filter({ hasText: /./ }).nth(1));
	await page.goto(`${at}/keys`); const more = page.getByRole('row').filter({ hasText: 'my-key' }).getByRole('button').last(); await more.waitFor(); await sleep(700); await more.click();
	const chat = page.locator('[role=menuitem][aria-haspopup]').first(); await chat.click(); const item = page.getByRole('menuitem', { name: 'Breezell' }); await item.waitFor(); await sleep(400);
	const last = await item.boundingBox(); await shot('panel-key', { x: 400, y: 48, width: 720, height: Math.max(430, Math.round(last.y + last.height - 48 + 24)) }, more, chat, item);
	fs.writeFileSync(marksFile, JSON.stringify(marks, null, 1)); await page.context().close(); console.log('done', lang, theme);
};
// what a site has before the first picture: its address, two other chat presets and the new one, a user's key
const { page, ask } = await signedIn('en', 'light');
for (const [key, value] of [['ServerAddress', SITE], ['Chats', JSON.stringify([{ 'Cherry Studio': 'cherrystudio://providers/api-keys?v=1&data={cherryConfig}' }, { 'CC Switch': 'ccswitch' }, { Breezell: LINK }])]]) if (!(await ask('PUT', '/api/option/', { key, value })).success) console.log('not saved:', key);
await ask('POST', '/api/token/', { name: 'my-key', expired_time: -1, remain_quota: 0, unlimited_quota: true, model_limits_enabled: false, model_limits: '', allow_ips: '', group: 'default' }); await page.context().close();
const jobs = THEMES.split(' ').flatMap(theme => LANGS.split(' ').map(lang => () => take(lang, theme).catch(e => console.log('FAILED', lang, theme, e.message.split('\n').slice(0, 3).join(' ')))));
await Promise.all([0, 1, 2, 3].map(async () => { while (jobs.length) await jobs.shift()(); }));
await browser.close(); panel.kill(); process.exit(0);
