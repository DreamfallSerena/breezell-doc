// The website's screenshots (breezell.com is English only): sign-in, account, invite and download pages, with made-up answers.
// node capture-site.mjs <light|dark> [name,name]      SITE = address of `astro dev` in a copy of Breezellwangye/front2; nothing leaves this computer
import { createRequire } from 'node:module'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), [theme = 'light', only] = process.argv.slice(2), site = process.env.SITE || 'http://127.0.0.1:4399';
const { chromium } = createRequire(path.join(process.env.BREEZELL_REPO || path.join(os.homedir(), 'xiangmu/breezellkuozhan/breezell'), 'package.json'))('playwright-core');
const outDir = path.join(here, 'out', 'site', theme); fs.mkdirSync(outDir, { recursive: true });
const marksFile = path.join(outDir, 'marks.json'), marks = fs.existsSync(marksFile) ? JSON.parse(fs.readFileSync(marksFile, 'utf8')) : {};
const browser = await chromium.launch({ executablePath: process.env.CHROME || path.join(os.homedir(), '.cache/ms-playwright/chromium-1247/chrome-linux64/chrome'), args: ['--no-sandbox', '--force-color-profile=srgb'] });
const LOGIN = '7d0f4a52-3c1e-4b8a-9f26-5a1be0c94d71', user = { id: 7, username: 'Mika Lin', email: 'you@example.com', plan: 'free', balance: 42.6, tokens: 42.6, created_at: '2026-03-02T00:00:00Z' };
const DEVICE = 'mac_arm64_url mac_x64_url mac_url windows_x64_system_url windows_x64_user_url windows_arm64_system_url windows_arm64_user_url linux_deb_url linux_rpm_url linux_arm64_deb_url linux_arm64_rpm_url'.split(' ');
const release = { id: 1, version: '1.4.7', created_at: '2026-12-10T00:00:00Z', ...Object.fromEntries(DEVICE.map(k => [k, 'https://example.com/' + k])) };
const access = (n) => ({ enforced: true, unlocked: n >= 5, source: n >= 5 ? 'assist' : null, assistCount: n, requiredAssists: 5 });
const failures = [], heightOf = (where) => (where.startsWith('/profile?') ? 940 : 720); // the account's settings: tall enough for the whole unlock card
// answers: { count, invite, assist, broken }
const open = async (where, { signedIn = true, answers = {}, view = { width: 1080, height: heightOf(where) }, mac = false } = {}) => {
	const context = await browser.newContext({ viewport: view, deviceScaleFactor: 2, locale: 'en-US', colorScheme: theme, reducedMotion: 'reduce', ...(mac ? { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36' } : {}) });
	await context.addInitScript(([t, u]) => { localStorage.setItem('theme', t); if (u) { for (const k of ['token', 'access_token', 'refresh_token']) { localStorage.setItem(k, 'sample'); } localStorage.setItem('user', JSON.stringify(u)); } }, [theme, signedIn ? user : null]);
	await context.route(url => url.origin !== site, r => r.abort());
	await context.route('**/api/**', (r) => {
		const p = new URL(r.request().url()).pathname, json = (body, status = 200) => r.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
		if (p === '/api/auth/me') return json({ success: true, user });
		if (p === '/api/auth/refresh') return json({ success: true, accessToken: 'sample', refreshToken: 'sample' });
		if (p === '/api/auth/editor-desktop-login') return json({ success: true, code: 'K7QF-2M9D' });
		if (p === '/api/modes/entanglement/access') return answers.broken ? json({}, 503) : json({ access: access(answers.count ?? 0) });
		if (p === '/api/modes/entanglement/invites') return json({ invite: { inviteUrl: 'https://breezell.com/mode-invite/entanglement?token=EXAMPLE' } });
		if (p.endsWith('/assist')) return answers.assist ? json(answers.assist, 409) : json({ access: access(3) });
		if (p.startsWith('/api/mode-invites/')) return json({ invite: { valid: true, ownerDisplayName: 'A***x', viewerState: signedIn ? 'eligible' : null, assistCount: 2, requiredAssists: 5, completed: false, ...answers.invite } });
		if (p === '/api/payment/config') return json({ success: true, enabled: true, items: [{ id: 'pro', type: 'plan', name: 'Pro', price: 20, days: 30, tokens: 20, enabled: true, available: true }] });
		if (p === '/api/frontend-releases/latest') return json({ code: 200, data: release });
		if (p === '/api/phone-releases/latest') return json({ code: 200, data: { latest: { version: '1.0.31', downloadUrl: 'https://example.com/a.apk' } } });
		return json({ success: false });
	});
	const page = await context.newPage(); page.setDefaultTimeout(5000);
	await page.goto(site + where, { waitUntil: 'load', timeout: 40000 }); await page.addStyleTag({ content: 'astro-dev-toolbar{display:none!important}' }); await page.waitForTimeout(1200); await page.evaluate(() => document.fonts.ready);
	return page;
};
const rect = async (loc) => { try { const b = await loc.first().boundingBox({ timeout: 2500 }); return b && { x: b.x, y: b.y, w: b.width, h: b.height }; } catch { return null; } };
const pad = (r, n = 24) => r && { x: r.x - n, y: r.y - n, w: r.w + 2 * n, h: r.h + 2 * n };
const shot = async (page, name, { clip, list = [] } = {}) => {
	const v = page.viewportSize(), c0 = clip || { x: 0, y: 0, w: v.width, h: v.height }, x = Math.max(0, Math.round(c0.x)), y = Math.max(0, Math.round(c0.y));
	const c = { x, y, width: Math.round(Math.min(c0.x + c0.w, v.width) - x), height: Math.round(Math.min(c0.y + c0.h, v.height) - y) };
	await page.screenshot({ path: path.join(outDir, name + '.png'), clip: c });
	marks[name] = { w: c.width, h: c.height, marks: list.filter(([r, n]) => r || (failures.push(`${name}: mark ${n} missing`), false)).map(([r, n]) => ({ x: +(r.x - c.x).toFixed(1), y: +(r.y - c.y).toFixed(1), w: +r.w.toFixed(1), h: +r.h.toFixed(1), n })) };
	console.log('shot', name, `${c.width}x${c.height}`);
};
const button = (page, name) => page.getByRole('button', { name, exact: true }), link = (page, name) => page.getByRole('link', { name, exact: true });
const card = (page) => rect(page.locator('.status-card')), unlockCard = (page) => rect(page.locator('main, body').getByText('Unlock Entanglement and Teams Modes').locator('xpath=ancestor::div[contains(@class,"rounded-xl")][1]'));
const invite = '/mode-invite/entanglement?token=EXAMPLE', settings = '/profile?tab=settings', login = `/login?editor=true&loginId=${LOGIN}`;
const SHOTS = {
	async 'web-login'() { const p = await open(login, { signedIn: false }); await shot(p, 'web-login', { list: [[await rect(p.locator('form button[type=submit]')), 3]] }); },
	async 'web-confirm'() { const p = await open(login); const c = pad(await card(p)); await shot(p, 'web-confirm', { clip: c, list: [[await rect(button(p, 'Sign in')), 4]] }); await button(p, 'Sign in').click(); await p.waitForTimeout(700); await shot(p, 'web-confirmed', { clip: pad(await card(p)) }); },
	async 'web-account-menu'() { const p = await open('/download'); await p.getByRole('button', { name: 'Account menu' }).click(); await p.waitForTimeout(500); await shot(p, 'web-account-menu', { clip: { x: 0, y: 0, w: 1080, h: 430 }, list: [[await rect(p.getByRole('link', { name: 'Profile' })), 1]] }); },
	async 'web-profile-menu'() { const p = await open('/profile'); await p.locator('aside').getByRole('button', { name: 'User menu' }).click(); await p.waitForTimeout(500); await shot(p, 'web-profile-menu', { list: [[await rect(p.getByRole('menuitem', { name: 'Account settings' })), 2]] }); },
	async 'web-unlock'() { const p = await open(settings); const c = await unlockCard(p); await shot(p, 'web-unlock', { list: [[c, 3]] }); await shot(p, 'web-unlock-generate', { clip: pad(c), list: [[await rect(button(p, 'Generate invite link')), 1]] }); await button(p, 'Generate invite link').click(); await p.waitForTimeout(700); await shot(p, 'web-unlock-link', { clip: pad(await unlockCard(p)), list: [[await rect(button(p, 'Copy link')), 2]] }); },
	async 'web-invite-signed-out'() { const p = await open(invite, { signedIn: false }); await shot(p, 'web-invite-signed-out', { clip: pad(await card(p)), list: [[await rect(link(p, 'Register')), 1]] }); },
	async 'web-signup'() { const p = await open('/signup?redirect=' + encodeURIComponent(invite), { signedIn: false }); await shot(p, 'web-signup', { list: [[await rect(button(p, 'Next')), 2]] }); },
	async 'web-invite'() { const p = await open(invite); await shot(p, 'web-invite', { clip: pad(await card(p)), list: [[await rect(button(p, 'Assist')), 3]] }); await button(p, 'Assist').click(); await p.getByText('Assist completed').waitFor({ timeout: 9000 }); await shot(p, 'web-invite-done', { clip: pad(await card(p)) }); },
	async 'web-unlock-progress'() { const p = await open(settings, { answers: { count: 3 } }); const a = await rect(p.getByText('Unlock progress')), c = await unlockCard(p); await shot(p, 'web-unlock-progress', { clip: pad(c), list: [[a && { x: a.x - 6, y: a.y - 4, w: c.x + c.w - a.x - 18, h: a.h + 26 }, 1]] }); },
	async 'web-unlock-done'() { const p = await open(settings, { answers: { count: 5 } }); await shot(p, 'web-unlock-done', { clip: pad(await unlockCard(p)) }); },
	async 'web-invite-invalid'() { const p = await open(invite, { answers: { invite: { valid: false, reason: 'NOT_FOUND' } } }); await shot(p, 'web-invite-invalid', { clip: pad(await card(p)) }); },
	async 'web-invite-other'() { const p = await open(invite, { answers: { invite: { viewerState: 'assisted_other' } } }); await shot(p, 'web-invite-other', { clip: pad(await card(p)) }); },
	async 'web-invite-device'() { const p = await open(invite, { answers: { assist: { code: 'DEVICE_ALREADY_ASSISTED' } } }); await button(p, 'Assist').click(); await p.getByText('This device has already completed').waitFor({ timeout: 9000 }); await shot(p, 'web-invite-device', { clip: pad(await card(p)) }); },
	async 'web-unlock-error'() { const p = await open(settings, { answers: { broken: true } }); const c = await rect(p.getByText('Unable to load unlock status').locator('xpath=ancestor::div[contains(@class,"rounded-xl")][1]')); await shot(p, 'web-unlock-error', { clip: pad(c), list: [[await rect(button(p, 'Retry')), 1]] }); },
	async 'web-download'() { const p = await open('/download', { mac: true, view: { width: 1080, height: 2400 } }); const tabs = await rect(p.getByRole('tablist')), top = await rect(p.locator('h1')), guide = await rect(p.locator('.guide').first()); await shot(p, 'web-download', { clip: { x: 0, y: Math.max(0, top.y - 60), w: 1080, h: guide.y - top.y + 40 }, list: [[tabs, 1]] }); await shot(p, 'web-download-mac', { clip: pad(guide, 8) }); },
};
const jobs = Object.entries(SHOTS).filter(([n]) => !only || only.split(',').includes(n));
const worker = async () => { for (let j; (j = jobs.shift());) { try { await j[1](); } catch (e) { failures.push(`${j[0]}: ${String(e.message).split('\n').slice(0, 9).join(' | ')}`); } } };
await Promise.all([worker(), worker(), worker()]); await browser.close();
fs.writeFileSync(marksFile + '.tmp', JSON.stringify(marks, null, 1)); fs.renameSync(marksFile + '.tmp', marksFile);
for (const f of failures) console.log('FAILED', f); console.log(Object.keys(marks).length, 'pictures');
