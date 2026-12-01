// The custom-API page's screenshots, from the real Breezell UI.
// node capture.mjs <lang> <light|dark> [shot,shot] [part,part]
import { start } from './kit.mjs';
const [lang = 'zh', theme = 'dark', onlyArg, partsArg] = process.argv.slice(2);
const only = onlyArg && onlyArg !== '-' ? new Set(onlyArg.split(',')) : undefined;
const parts = partsArg ? new Set(partsArg.split(',')) : undefined;
const k = await start({ lang, theme, only });
const { open, rectOf, textRect, controlOf, clickAt, tr, union, shot, part } = k;
const SIDE = 256; // Box side bar
const cat = (page, id) => page.locator(`[data-breezell-tour="box-models-category-${id}"]`).first();
const box = (opts = {}, view) => open({ scenario: 'byok', byok: 'before', mount: 'box', section: 'models', ...opts }, view);
const scrollMain = (page, dy) => page.evaluate((d) => { const s = [...document.querySelectorAll('*')].filter(e => /auto|scroll/.test(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight + 4 && e.getBoundingClientRect().left > 200).sort((a, b) => b.clientHeight - a.clientHeight)[0]; if (s) s.scrollTop = d === 'top' ? 0 : s.scrollTop + d; return !!s; }, dy);
const scrollToText = (page, text, block = 'center') => page.evaluate(([t, b]) => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) if (w.currentNode.nodeValue.trim() === t) { w.currentNode.parentElement.scrollIntoView({ block: b }); return true; } return false; }, [text, block]);
const MAIN = { x: SIDE, y: 0, w: 880 - SIDE, h: 620 };
await part('models', async () => {
const p = await box();
await shot(p, 'step2-models', { marks: [[async () => textRect(p, await tr(p, 'tab.models'), { maxX: SIDE }), 2]] });
await p.close();
}, parts);
const toggleAt = (p, row) => row && p.evaluate((y) => { const c = [...document.querySelectorAll('*')].filter(e => { const b = e.getBoundingClientRect(); return b.width >= 34 && b.width <= 60 && b.height >= 16 && b.height <= 30 && Math.abs(b.y + b.height / 2 - y) < 12 && getComputedStyle(e).borderRadius !== '0px'; }).map(e => e.getBoundingClientRect()); c.sort((a, b) => b.x - a.x || b.width - a.width); const b = c[0]; return b && { x: b.x, y: b.y, w: b.width, h: b.height }; }, row.y + row.h / 2);
const dotsAt = (p, row) => row && p.evaluate((y) => { const c = [...document.querySelectorAll('button')].filter(e => e.querySelector('.lucide-ellipsis') && Math.abs(e.getBoundingClientRect().y + e.getBoundingClientRect().height / 2 - y) < 14).map(e => e.getBoundingClientRect()); const b = c[0]; return b && { x: b.x, y: b.y, w: b.width, h: b.height }; }, row.y + row.h / 2);
const selectApi = async (p, name) => { await cat(p, 'api').click(); await p.waitForTimeout(500); await clickAt(p, await controlOf(p, name, { minX: SIDE })); await p.waitForTimeout(700); };
const openEdit = async (p) => { await clickAt(p, await controlOf(p, await tr(p, 'box.models.editConfig'), { minX: SIDE })); await p.waitForTimeout(900); };
const openSlot = async (p) => { await cat(p, 'compat').click(); await p.waitForTimeout(700); await openEdit(p); };
const TALL = { width: 880, height: 2600 };
// the content column from y0 to y1
const band = (y0, y1) => ({ x: SIDE, y: y0, w: 880 - SIDE, h: y1 - y0 });
const tableTop = async (p) => (await textRect(p, 'claude-fable-5-2', { minX: SIDE }))?.y - 62;
await part('anthropic', async () => {
	const p = await box();
	const search = p.locator(`input[placeholder="${await tr(p, 'box.models.searchProvidersPlaceholder')}"]`).first();
	await cat(p, 'api').click(); await p.waitForTimeout(600);
	await search.click(); await p.keyboard.type('Anthropic'); await p.waitForTimeout(500);
	await clickAt(p, await controlOf(p, 'Anthropic', { minX: SIDE })); await p.waitForTimeout(700);
	const edit = await tr(p, 'box.models.editConfig');
	await scrollToText(p, edit, 'end'); await p.waitForTimeout(300);
	const r = { cat: await rectOf(cat(p, 'api')), search: await rectOf(search), tile: await controlOf(p, 'Anthropic', { minX: SIDE }), edit: await controlOf(p, edit, { minX: SIDE }) };
	await shot(p, 'a1-anthropic', { clip: MAIN, marks: [[r.cat, 1], [r.search, 2], [r.tile, 3], [r.edit, 4]] });
	await p.close();
	const q = await box({}, TALL);
	await selectApi(q, 'Anthropic'); await openEdit(q);
	const key = q.locator('input[placeholder*="sk-"]').first();
	await key.click(); await q.keyboard.type('sk-ant-api03-DOCS-example-key-not-real'); await q.waitForTimeout(300);
	const head = await controlOf(q, 'Anthropic', { minX: SIDE, nth: -1 }), kr = await rectOf(key);
	await shot(q, 'a2-key', { clip: band(head.y - 24, kr.y + kr.h + 90), marks: [[kr, 1]] });
	await q.close();
}, parts);
await part('anthropic-models', async () => {
	const p = await box({ byok: 'after' }, TALL);
	await selectApi(p, 'Anthropic');
	const marks = [];
	for (const m of ['claude-sonnet-5-5', 'claude-haiku-5-5']) { const r = await textRect(p, m, { minX: SIDE }); marks.push([await toggleAt(p, r), 0]); }
	const top = (await controlOf(p, 'Anthropic', { minX: SIDE, nth: -1 })).y - 24, last = await textRect(p, 'claude-haiku-4-5', { minX: SIDE });
	await shot(p, 'a3-models', { clip: band(top, last.y + last.h + 22), marks });
	await p.close();
}, parts);
await part('compat', async () => {
	const p = await box();
	await cat(p, 'compat').click(); await p.waitForTimeout(700);
	const r = { cat: await rectOf(cat(p, 'compat')), slot: await controlOf(p, 'Slot 1', { minX: SIDE }), add: await controlOf(p, await tr(p, 'box.models.addCompat'), { minX: SIDE }), edit: await controlOf(p, await tr(p, 'box.models.editConfig'), { minX: SIDE }) };
	await shot(p, 'b1-compat', { clip: MAIN, marks: [[r.cat, 1], [r.slot, 2], [r.add, 3], [r.edit, 4]] });
	await p.close();
}, parts);
const reqRect = (p, label) => p.evaluate((l) => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let last = null; while (w.nextNode()) if (w.currentNode.nodeValue.includes(l)) { let e = w.currentNode.parentElement; while (e && e.getBoundingClientRect().width < 300) e = e.parentElement; const b = (e || w.currentNode.parentElement).getBoundingClientRect(); if (b.left > 200) last = { x: b.x, y: b.y, w: b.width, h: b.height }; } return last; }, label);
await part('form', async () => {
	for (const [name, fmt] of [['b2-form', 'anthropic'], ['c-form', 'openai']]) {
		const p = await box({ relay: 'anthropic', relayFormat: fmt }, TALL);
		await openSlot(p);
		const top = await textRect(p, await tr(p, 'settings.sectionConnection'), { minX: SIDE });
		const req = await reqRect(p, (await tr(p, 'settings.requestUrl')).replace(/[:：]\s*$/, ''));
		const proto = await controlOf(p, fmt === 'openai' ? 'OpenAI' : 'Anthropic', { minX: SIDE, minY: top.y });
		await shot(p, name, { clip: band(top.y - 20, req.y + req.h + 20), marks: [[proto, 0], [req, 0]] });
		await p.close();
	}
}, parts);
await part('headers', async () => {
	const p = await box({ relay: 'anthropic' }, TALL);
	await openSlot(p);
	const top = await textRect(p, await tr(p, 'settings.customHeaders'), { minX: SIDE, exact: false });
	const one = await controlOf(p, 'Claude 1M', { minX: SIDE });
	const pool = await controlOf(p, await tr(p, 'box.accountPool.manage'), { minX: SIDE, exact: false }).catch(() => null);
	await shot(p, 'b4-headers', { clip: band(top.y - 20, (pool ? pool.y + pool.h : top.y + 240) + 30), marks: [[one, 0]] });
	await p.close();
}, parts);
await part('fetch', async () => {
	const p = await box({ relay: 'anthropic', fetchList: ['claude-fable-5-1', 'claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5', 'gpt-6.2-sol', 'deepseek-v4.1-flash'] }, TALL);
	await openSlot(p);
	const f = await tr(p, 'box.models.fetch');
	const fr = await controlOf(p, f, { minX: SIDE });
	await clickAt(p, fr); await p.waitForTimeout(900);
	for (const m of ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5']) { const r = await controlOf(p, m, { minX: SIDE }); if (r) { await clickAt(p, r); await p.waitForTimeout(150); } }
	const add = await controlOf(p, await tr(p, 'box.models.addSelected'), { minX: SIDE, exact: false });
	const lastRow = await textRect(p, 'deepseek-v4.1-flash', { minX: SIDE });
	await shot(p, 'b5-fetch', { clip: band(fr.y - 70, Math.max(add ? add.y + add.h : 0, lastRow ? lastRow.y + lastRow.h : 0) + 26), marks: [[fr, 1], [add, 2]] });
	await p.close();
}, parts);
await part('check', async () => {
	const p = await box({ relay: 'models', failModel: 'claude-haiku-5-5' }, TALL);
	await openSlot(p);
	const c = await tr(p, 'box.models.health.checkSlot');
	const btn = await controlOf(p, c, { minX: SIDE, nth: -1 });
	await clickAt(p, btn); await p.waitForTimeout(2000);
	const top = await textRect(p, await tr(p, 'box.models.fetch'), { minX: SIDE }), last = await textRect(p, 'claude-sonnet-5-5', { minX: SIDE, nth: -1 });
	await shot(p, 'b6-check', { clip: band(top.y - 70, last.y + last.h + 24), marks: [[btn, 1]] });
	await p.close();
}, parts);
await part('menu', async () => {
	const p = await box({ relay: 'models' }, TALL);
	await openSlot(p);
	const row = await textRect(p, 'claude-opus-5-5', { minX: SIDE });
	const dots = await dotsAt(p, row);
	await clickAt(p, dots); await p.waitForTimeout(600);
	const top = await textRect(p, await tr(p, 'box.models.fetch'), { minX: SIDE });
	await shot(p, 'menu', { clip: band(top.y - 70, row.y + 260), marks: [[dots, 1]], hold: true });
	await p.close();
	const q = await box({ relay: 'models' }, { width: 880, height: 1000 });
	await openSlot(q);
	await scrollToText(q, 'claude-opus-5-5', 'center'); await q.waitForTimeout(300);
	await clickAt(q, await dotsAt(q, await textRect(q, 'claude-opus-5-5', { minX: SIDE }))); await q.waitForTimeout(500);
	await clickAt(q, await controlOf(q, await tr(q, 'box.models.advanced'), { minX: SIDE })); await q.waitForTimeout(900);
	const label = await tr(q, 'models.enableCustomSettings');
	const geo = await q.evaluate((l) => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) if (w.currentNode.nodeValue.trim() === l) { const e = w.currentNode.parentElement; const sw = e.nextElementSibling.getBoundingClientRect(); let d = e; while (d && !(/fixed|absolute/.test(getComputedStyle(d).position) && d.getBoundingClientRect().width > 500)) d = d.parentElement; const b = d.getBoundingClientRect(); return { sw: { x: sw.x, y: sw.y, w: sw.width, h: sw.height }, dlg: { x: b.x - 14, y: b.y - 14, w: b.width + 28, h: b.height + 28 } }; } return null; }, label);
	await clickAt(q, geo.sw); await q.waitForTimeout(600);
	await shot(q, 'advanced', { clip: geo.dlg, marks: [[geo.sw, 1]] });
	await q.close();
}, parts);
await part('signin', async () => {
	// the tiles, Codex signed out, Copilot's device code, Copilot signed in
	const p = await box({}, { width: 880, height: 1100 });
	await cat(p, 'signin').click(); await p.waitForTimeout(700);
	const tiles = await p.evaluate(() => { const g = [...document.querySelectorAll('*')].filter(e => /Codex/.test(e.textContent) && /OpenRouter/.test(e.textContent) && e.getBoundingClientRect().height < 260 && e.getBoundingClientRect().left > 250).sort((a, b) => a.getBoundingClientRect().height - b.getBoundingClientRect().height)[0]; const b = g.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; });
	const head = await textRect(p, 'OpenAI Codex', { minX: SIDE });
	await shot(p, 'signin-tiles', { clip: band(0, head.y + head.h + 26), marks: [[await rectOf(cat(p, 'signin')), 1], [tiles, 0]] });
	await openEdit(p);
	const btn = await controlOf(p, 'Sign in to OpenAI Codex', { minX: SIDE });
	const first = await textRect(p, 'gpt-6.2-sol', { minX: SIDE });
	await shot(p, 'signin-codex', { clip: band(head.y - 24, first.y - 30), marks: [[btn, 1]] });
	await p.close();
	for (const [name, oauth] of [['signin-copilot-code', 'out'], ['signin-copilot-done', 'in']]) {
		const q = await box({ oauth }, { width: 880, height: 1100 });
		await cat(q, 'signin').click(); await q.waitForTimeout(700);
		await clickAt(q, await controlOf(q, 'Copilot', { minX: SIDE })); await q.waitForTimeout(600);
		await openEdit(q);
		const marks = [];
		if (oauth === 'out') { const b = await controlOf(q, 'Sign in to GitHub', { minX: SIDE }); await clickAt(q, b); await q.waitForTimeout(900); marks.push([await textRect(q, 'WDJB-MJHT', { minX: SIDE, exact: false }), 1]); }
		else marks.push([await textRect(q, 'Signed in as your-github', { minX: SIDE, exact: false }), 0]);
		const h = await textRect(q, 'GitHub Copilot', { minX: SIDE });
		const firstRow = await q.evaluate(() => { const t = [...document.querySelectorAll('*')].find(e => e.childElementCount === 0 && /^claude-|^gpt-/.test(e.textContent.trim()) && e.getBoundingClientRect().left > 300); const b = t.getBoundingClientRect(); return b.y; });
		await shot(q, name, { clip: band(h.y - 24, firstRow - 30), marks, hold: true });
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
