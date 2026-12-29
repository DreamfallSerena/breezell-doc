// The custom-API page's screenshots, from the real Breezell UI.
// node capture.mjs <lang> <light|dark> [shot,shot] [part,part]
import { start } from './kit.mjs';
const [lang = 'zh', theme = 'dark', onlyArg, partsArg] = process.argv.slice(2);
const only = onlyArg && onlyArg !== '-' ? new Set(onlyArg.split(',')) : undefined;
const parts = partsArg ? new Set(partsArg.split(',')) : undefined;
const k = await start({ lang, theme, only });
const { open, rectOf, textRect, controlOf, clickAt, tr, union, shot, part } = k;
// Box keeps its full side bar from 980 px on; below that it is a rail of icons, and the Models list is what the page talks about.
// Longer words than Chinese need a wider window, or the buttons of a provider's page run into its name.
const W = lang.startsWith('zh') ? 1000 : 1160, SIDE = 256;
const box = (opts = {}, view = { width: W, height: 620 }) => open({ scenario: 'byok', byok: 'before', mount: 'box', section: 'models', ...opts }, view);
const TALL = { width: W, height: 2600 };
const MAIN = { x: SIDE, y: 0, w: W - SIDE, h: 620 };
// the tabs over the provider cards (the sign-ins' tab is not a tour target: found by its word)
const catTab = async (p, id) => id === 'signin'
	? p.getByRole('tab', { name: await tr(p, 'box.models.group.signin') }).first()
	: p.locator(`[data-breezell-tour="box-models-category-${id}"]`).first();
const goTab = async (p, id) => { await (await catTab(p, id)).click(); await p.waitForTimeout(600); };
const card = (p, title) => p.getByRole('button', { name: title, exact: true }).first();
const openCard = async (p, title) => { await card(p, title).click(); await p.waitForTimeout(900); };
// a provider opens in a sheet that slides over the cards
const sheet = (p) => p.getByRole('dialog').first();
const sheetRect = (p) => rectOf(sheet(p));
const sheetButton = (p, name) => sheet(p).getByRole('button', { name, exact: true }).first();
const openEdit = async (p) => { await sheetButton(p, await tr(p, 'box.models.editConfig')).click(); await p.waitForTimeout(900); };
const openSlot = async (p) => { await goTab(p, 'compat'); await openCard(p, 'Claude Relay'); };
// a strip of the sheet from y0 to y1
const band = async (p, y0, y1) => { const s = await sheetRect(p); return { x: s.x, y: y0, w: s.w, h: y1 - y0 }; };
const modelRow = (p, name) => sheet(p).locator('[data-model-row]').filter({ has: p.getByText(name, { exact: true }) }).first();
const toggleOf = (p, name) => rectOf(modelRow(p, name).locator('button, [role=switch], input[type=checkbox], label').last());
const dotsOf = (p, name) => modelRow(p, name).locator('button[aria-haspopup="menu"]').first();
const menuItem = async (p, key) => p.getByText(await tr(p, key), { exact: true }).last();
await part('models', async () => {
	const p = await box();
	const tab = await controlOf(p, await tr(p, 'tab.models'), { minX: SIDE, maxY: 60 });
	await shot(p, 'step2-models', { marks: [[tab, 1], [await controlOf(p, await tr(p, 'box.models.nav.providers'), { maxX: SIDE }), 2]] });
	await p.close();
}, parts);
await part('anthropic', async () => {
	const p = await box();
	await goTab(p, 'api');
	const search = p.locator(`input[placeholder="${await tr(p, 'box.models.rail.search')}"]`).first();
	await search.click(); await p.keyboard.type('Anthropic'); await p.waitForTimeout(500);
	await p.evaluate(() => document.activeElement.blur());
	const tile = await rectOf(card(p, 'Anthropic'));
	const field = await rectOf(search.locator('xpath=..'));
	await shot(p, 'a1-anthropic', { clip: { ...MAIN, h: Math.min(620, tile.y + tile.h + 90) }, marks: [[await rectOf(await catTab(p, 'api')), 1], [field, 2], [tile, 3]] });
	await p.close();
	const q = await box({}, TALL);
	await goTab(q, 'api'); await openCard(q, 'Anthropic'); await openEdit(q);
	const key = q.locator('input[placeholder*="sk-"]').first();
	await key.click(); await q.keyboard.type('sk-ant-api03-DOCS-example-key-not-real'); await q.waitForTimeout(500);
	await q.evaluate(() => document.activeElement.blur()); await q.waitForTimeout(300);
	const s = await sheetRect(q), kr = await rectOf(key);
	const page = await rectOf(sheet(q).getByRole('button', { name: /Get your API Key/ }).first());
	await shot(q, 'a2-key', { clip: await band(q, s.y, kr.y + kr.h + 90), marks: [[kr, 1], [page, 2]] });
	await q.close();
}, parts);
await part('anthropic-models', async () => {
	const p = await box({ byok: 'after' }, TALL);
	await goTab(p, 'api'); await openCard(p, 'Anthropic');
	const marks = [];
	for (const m of ['claude-sonnet-5-5', 'claude-haiku-5-5']) marks.push([await toggleOf(p, m), 0]);
	const s = await sheetRect(p), last = await rectOf(modelRow(p, 'claude-haiku-4-5'));
	await shot(p, 'a3-models', { clip: await band(p, s.y, last.y + last.h + 16), marks });
	await p.close();
}, parts);
await part('compat', async () => {
	const p = await box({ relay: 'filled' });
	await goTab(p, 'compat');
	const slot = await rectOf(card(p, 'Claude Relay'));
	const add = await controlOf(p, await tr(p, 'box.models.addCompat'), { minX: SIDE });
	await shot(p, 'b1-compat', { clip: { ...MAIN, h: slot.y + slot.h + 60 }, marks: [[await rectOf(await catTab(p, 'compat')), 1], [add, 2], [slot, 3]] });
	await p.close();
}, parts);
const reqRect = (p, label) => p.evaluate((l) => { const w = document.createTreeWalker(document.querySelector('[role=dialog]'), NodeFilter.SHOW_TEXT); let last = null; while (w.nextNode()) if (w.currentNode.nodeValue.includes(l)) { let e = w.currentNode.parentElement; while (e && e.getBoundingClientRect().width < 300) e = e.parentElement; const b = (e || w.currentNode.parentElement).getBoundingClientRect(); last = { x: b.x, y: b.y, w: b.width, h: b.height }; } return last; }, label);
await part('form', async () => {
	for (const [name, fmt] of [['b2-form', 'anthropic'], ['c-form', 'openai']]) {
		const p = await box({ relay: 'anthropic', relayFormat: fmt }, TALL);
		await openSlot(p); await openEdit(p);
		const s = await sheetRect(p);
		const req = await reqRect(p, (await tr(p, 'settings.requestUrl')).replace(/[:：]\s*$/, ''));
		const proto = await controlOf(p, fmt === 'openai' ? 'OpenAI' : 'Anthropic', { minX: s.x, minY: s.y + 60 });
		const field = async key => rectOf(sheet(p).getByText(await tr(p, key), { exact: true }).first().locator('xpath=following::input[1]'));
		const fields = [await field('settings.nickname'), await field('settings.baseUrl'), await field('settings.apiKey'), proto, req];
		await shot(p, name, { clip: await band(p, s.y, req.y + req.h + 16), marks: fmt === 'openai' ? [[proto, 0], [req, 0]] : fields.map((r, i) => [r, i + 1]) });
		await p.close();
	}
}, parts);
await part('headers', async () => {
	const p = await box({ relay: 'anthropic' }, TALL);
	await openSlot(p); await openEdit(p);
	const top = await textRect(p, await tr(p, 'settings.customHeaders'), { minX: SIDE, exact: false });
	const one = await controlOf(p, 'Claude 1M', { minX: SIDE });
	const pool = await controlOf(p, await tr(p, 'box.accountPool.manage'), { minX: SIDE, exact: false });
	await shot(p, 'b4-headers', { clip: await band(p, top.y - 22, pool.y + pool.h + 28), marks: [[one, 0]] });
	await p.close();
}, parts);
await part('fetch', async () => {
	const p = await box({ relay: 'anthropic', fetchList: ['claude-fable-5-1', 'claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5', 'gpt-6.2-sol', 'deepseek-v4.1-flash'] }, TALL);
	await openSlot(p);
	const f = sheetButton(p, await tr(p, 'box.models.fetch'));
	await f.click(); await p.waitForTimeout(900);
	for (const m of ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5']) { await sheet(p).locator('label').filter({ hasText: m }).first().click(); await p.waitForTimeout(150); }
	const fr = await rectOf(f);
	const add = await controlOf(p, await tr(p, 'box.models.addSelected'), { minX: SIDE, exact: false });
	const lastRow = await rectOf(sheet(p).locator('label').filter({ hasText: 'deepseek-v4.1-flash' }));
	const s = await sheetRect(p);
	await shot(p, 'b5-fetch', { clip: await band(p, s.y, lastRow.y + lastRow.h + 26), marks: [[fr, 1], [add, 2]] });
	await p.close();
}, parts);
await part('check', async () => {
	const p = await box({ relay: 'models', failModel: 'claude-haiku-5-5' }, TALL);
	await openSlot(p);
	const b = sheetButton(p, await tr(p, 'box.models.health.checkSlot'));
	await b.click(); await p.waitForTimeout(2000);
	const s = await sheetRect(p), last = await rectOf(sheet(p).locator('[data-model-row]').last());
	await shot(p, 'b6-check', { clip: await band(p, s.y, last.y + last.h + 20), marks: [[await rectOf(b), 1]] });
	await p.close();
}, parts);
await part('vision-menu', async () => {
	// a model that reads text only: its row menu has the vision proxy
	const p = await box({ textOnly: true }, TALL);
	await goTab(p, 'api'); await openCard(p, 'DeepSeek');
	const d = dotsOf(p, 'deepseek-v4-pro'), dots = await rectOf(d);
	await d.click(); await p.waitForTimeout(600);
	const item = await controlOf(p, await tr(p, 'models.visionProxy'), { minX: SIDE });
	const last = await rectOf(sheet(p).locator('[data-model-row]').last()), s = await sheetRect(p);
	await shot(p, 'vision-menu', { clip: { x: s.x, y: s.y, w: W - s.x, h: Math.max(last.y + last.h, item.y + item.h + 140) + 20 - s.y }, marks: [[dots, 1], [item, 2]], hold: true });
	await p.close();
}, parts);
await part('menu', async () => {
	const p = await box({ relay: 'models' }, TALL);
	await openSlot(p);
	const d = dotsOf(p, 'claude-opus-5-5');
	const dots = await rectOf(d);
	await d.click(); await p.waitForTimeout(600);
	const bottom = await rectOf(await menuItem(p, 'box.models.remove'));
	const s = await sheetRect(p);
	// the menu reaches past the sheet's right edge
	await shot(p, 'menu', { clip: { x: s.x, y: s.y, w: W - s.x, h: bottom.y + bottom.h + 28 - s.y }, marks: [[dots, 1]], hold: true });
	await p.close();
	const q = await box({ relay: 'models' }, { width: W, height: 1000 });
	await openSlot(q);
	await dotsOf(q, 'claude-opus-5-5').click(); await q.waitForTimeout(500);
	await (await menuItem(q, 'box.models.advanced')).click(); await q.waitForTimeout(900);
	const label = await tr(q, 'models.enableCustomSettings');
	const geo = await q.evaluate((l) => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) if (w.currentNode.nodeValue.trim() === l) { const e = w.currentNode.parentElement; const sw = e.nextElementSibling.getBoundingClientRect(); let d = e; while (d && !(parseFloat(getComputedStyle(d).borderTopLeftRadius) >= 10 && d.getBoundingClientRect().width > 500)) d = d.parentElement; const b = d.getBoundingClientRect(); return { sw: { x: sw.x, y: sw.y, w: sw.width, h: sw.height }, dlg: { x: b.x - 14, y: b.y - 14, w: b.width + 28, h: b.height + 28 } }; } return null; }, label);
	await clickAt(q, geo.sw); await q.waitForTimeout(600);
	await shot(q, 'advanced', { clip: geo.dlg, marks: [[geo.sw, 1]] });
	await q.close();
}, parts);
await part('signin', async () => {
	// the cards, Codex signed out, Copilot's device code, Copilot signed in
	const p = await box({}, { width: W, height: 1100 });
	await goTab(p, 'signin');
	const tiles = await p.evaluate(() => { const b = [...document.querySelectorAll('section')].at(-1).getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; });
	await shot(p, 'signin-tiles', { clip: { ...MAIN, h: tiles.y + tiles.h + 24 }, marks: [[await rectOf(await catTab(p, 'signin')), 1], [tiles, 0]] });
	await openCard(p, 'OpenAI Codex'); await openEdit(p); await p.waitForTimeout(600);
	const s = await sheetRect(p);
	const btn = await rectOf(sheetButton(p, await tr(p, 'box.models.group.signin')));
	const first = await rectOf(sheet(p).locator('[data-model-row]').first());
	await shot(p, 'signin-codex', { clip: await band(p, s.y, first.y - 76), marks: [[btn, 1]] });
	await p.close();
	for (const [name, oauth] of [['signin-copilot-code', 'out'], ['signin-copilot-done', 'in']]) {
		const q = await box({ oauth }, { width: W, height: 1100 });
		await goTab(q, 'signin'); await openCard(q, 'GitHub Copilot'); await openEdit(q); await q.waitForTimeout(600);
		const marks = [];
		if (oauth === 'out') { await sheetButton(q, await tr(q, 'box.models.group.signin')).click(); await q.waitForTimeout(900); marks.push([await textRect(q, 'WDJB-MJHT', { minX: SIDE, exact: false }), 1]); }
		else {
			// the account list arrives after the card and pushes things down: measure when it is there
			await q.getByText(await tr(q, 'box.accounts.inUse'), { exact: true }).first().waitFor(); await q.waitForTimeout(900);
			marks.push([await textRect(q, 'your-github', { minX: SIDE, nth: -1 }), 0]);
		}
		const sh = await sheetRect(q), field = await rectOf(sheet(q).locator('[data-model-row]').first());
		await shot(q, name, { clip: await band(q, sh.y, field.y - 76), marks, hold: true });
		await q.close();
	}
}, parts);
const CHAT = {
	en: ['Hi! Which model are you?', "Hi! I'm Claude Opus 5.5, running in Breezell on your own API key. What shall we work on today?"],
	zh: ['你好！你是哪个模型？', '你好！我是 Claude Opus 5.5，正通过你自己的 API 密钥在 Breezell 中运行。今天我们来做点什么？'],
	'zh-TW': ['你好！你是哪個模型？', '你好！我是 Claude Opus 5.5，正透過你自己的 API 金鑰在 Breezell 中執行。今天要做什麼？'],
	ja: ['こんにちは！あなたはどのモデルですか？', 'こんにちは！Claude Opus 5.5 です。あなた自身の API キーで Breezell 上で動いています。今日は何をしましょうか？'],
	ko: ['안녕하세요! 어떤 모델인가요?', '안녕하세요! 저는 Claude Opus 5.5이며, 여러분의 API 키로 Breezell에서 실행되고 있습니다. 오늘은 무엇을 할까요?'],
	es: ['¡Hola! ¿Qué modelo eres?', '¡Hola! Soy Claude Opus 5.5 y funciono en Breezell con tu propia clave de API. ¿En qué trabajamos hoy?'],
	'pt-BR': ['Olá! Qual modelo é você?', 'Olá! Sou o Claude Opus 5.5, rodando no Breezell com a sua própria chave de API. No que vamos trabalhar hoje?'],
	ru: ['Привет! Какая ты модель?', 'Привет! Я Claude Opus 5.5 и работаю в Breezell на вашем собственном API-ключе. Чем займёмся сегодня?'],
}[lang];
const AGENTS = { width: 880, height: 900 };
const menuRect = (p) => p.evaluate(() => { const c = [...document.querySelectorAll('*')].filter(e => { const s = getComputedStyle(e); const b = e.getBoundingClientRect(); return /fixed|absolute/.test(s.position) && b.width > 260 && b.height > 200 && b.left > 262 && e.querySelector('input') && /OpenAI-Compatible/.test(e.textContent); }).map(e => e.getBoundingClientRect()).sort((a, b) => a.width * a.height - b.width * b.height); const b = c[0]; return b && { x: b.x, y: b.y, w: b.width, h: b.height }; });
const pad = (r, n = 16) => ({ x: r.x - n, y: r.y - n, w: r.w + 2 * n, h: r.h + 2 * n });
const hoverRow = async (p, r) => { await p.mouse.move(r.x + 20, r.y + r.h / 2, { steps: 8 }); await p.waitForTimeout(300); await p.mouse.move(r.x + 60, r.y + r.h / 2, { steps: 8 }); await p.waitForTimeout(1200); };
const floating = (p) => p.evaluate(() => { const panels = [...document.querySelectorAll('*')].filter(e => { const b = e.getBoundingClientRect(); return /fixed|absolute/.test(getComputedStyle(e).position) && b.width > 180 && b.height > 120 && (e.querySelector('input[placeholder]') || /Context|Effort/.test(e.textContent)) && !e.querySelector('[data-breezell-chat-composer-dock]'); }).map(e => e.getBoundingClientRect()); if (!panels.length) return null; const x = Math.min(...panels.map(b => b.x)), y = Math.min(...panels.map(b => b.y)); return { x, y, w: Math.max(...panels.map(b => b.right)) - x, h: Math.max(...panels.map(b => b.bottom)) - y }; });
await part('picker', async () => {
	const p = await open({ scenario: 'byok', byok: 'after', relay: 'models', pick: 'anthropic' }, AGENTS);
	await clickAt(p, await controlOf(p, 'claude-opus-5-5', { minX: 268 })); await p.waitForTimeout(800);
	const api = await controlOf(p, await tr(p, 'box.models.group.api'), { minX: 268, exact: false, nth: -1 });
	await clickAt(p, api); await p.waitForTimeout(500);
	await p.mouse.move(870, 10); await p.waitForTimeout(300);
	await shot(p, 'chat-picker-api', { clip: pad(await menuRect(p)), marks: [[api, 0]], hold: true });
	await p.close();
	const q = await open({ scenario: 'byok', byok: 'after', relay: 'models', pick: 'relay' }, AGENTS);
	await clickAt(q, await controlOf(q, 'claude-opus-5-5', { minX: 268 })); await q.waitForTimeout(800);
	await q.mouse.move(870, 10); await q.waitForTimeout(300);
	const compat = await controlOf(q, 'OpenAI-Compatible', { minX: 268, exact: false });
	await shot(q, 'chat-picker-compat', { clip: pad(await menuRect(q)), marks: [[compat, 1]], hold: true });
	await hoverRow(q, await controlOf(q, 'claude-opus-5-5', { minX: 268, nth: -1 }));
	await shot(q, 'chat-options', { clip: pad(await floating(q)), marks: [], hold: true });
	await q.close();
}, parts);
await part('chat', async () => {
	const p = await open({ scenario: 'byok', byok: 'before', relay: 'models', pick: 'relay' }, AGENTS);
	await p.evaluate(([a, b]) => window.__s.scene.firstChat(a, b), CHAT); await p.waitForTimeout(1400);
	await shot(p, 'chat-reply', { clip: { x: 260, y: 0, w: 620, h: 900 }, marks: [[await controlOf(p, 'claude-opus-5-5', { minX: 268, nth: -1 }), 0]] });
	await p.close();
}, parts);
await part('signin-picker', async () => {
	const p = await open({ scenario: 'byok', byok: 'before', oauth: 'in' }, AGENTS);
	const chip = await controlOf(p, 'Claude Opus 5.5', { minX: 268 });
	await clickAt(p, chip); await p.waitForTimeout(800);
	const tab = await controlOf(p, await tr(p, 'settings.providersTabSignIn'), { minX: 268, exact: false, nth: -1 });
	if (tab) { await clickAt(p, tab); await p.waitForTimeout(600); }
	await p.mouse.move(870, 10); await p.waitForTimeout(300);
	await shot(p, 'signin-picker', { clip: pad(await floating(p)), marks: [[tab, 1]], hold: true });
	await p.close();
}, parts);
await k.done();
