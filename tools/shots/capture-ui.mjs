// The other pages' screenshots, from the real Breezell UI: chat, modes, rules, memories, Box and project groups.
// node capture-ui.mjs <lang> <light|dark> [part,part]      (the custom-API page's: capture.mjs)
import { start } from './kit.mjs';
const [lang = 'zh', theme = 'dark', partsArg] = process.argv.slice(2);
const wanted = partsArg && partsArg !== '-' ? new Set(partsArg.split(',')) : undefined;
const k = await start({ lang, theme });
const { open, rectOf, textRect, controlOf, clickAt, tr, union, shot } = k;
const pad = (r, n = 14) => ({ x: r.x - n, y: r.y - n, w: r.w + 2 * n, h: r.h + 2 * n });
const CHAT_W = 640;
const chat = (scene, opts = {}, h = 330, w = CHAT_W) => open({ scenario: 'demo', chatOnly: 'docs', scene, docs: {}, pick: 'anthropic', ...opts }, { width: w, height: h });
const box = (section, opts = {}, view = {}) => open({ scenario: 'demo', mount: 'box', section, docs: {}, pick: 'anthropic', ...opts }, { width: 1080, height: 760, ...view });
const input = (p) => p.locator('[data-breezell-chat-input-container] [contenteditable], [contenteditable="true"]').last();
const typed = async (p, text) => { await input(p).click(); await p.keyboard.insertText(text); await p.waitForTimeout(500); };
const slowly = async (p, text) => { await input(p).click(); await p.keyboard.type(text, { delay: 40 }); await p.waitForTimeout(900); };
// the round buttons under the box, left to right: browser, files, pictures, phrases, optimize, MCP, skills
const tray = (p, n) => p.evaluate((i) => { const all = [...document.querySelectorAll('button')].map(b => b.getBoundingClientRect()).filter(r => r.width > 10 && r.width < 40 && r.bottom > innerHeight - 34 && r.left < 420).sort((a, b) => a.left - b.left); const r = all[i]; return r && { x: r.x, y: r.y, w: r.width, h: r.height }; }, n);
const send = (p) => p.evaluate(() => { const all = [...document.querySelectorAll('button')].map(b => b.getBoundingClientRect()).filter(r => r.right > innerWidth - 40 && r.bottom > innerHeight - 80 && r.width > 14).sort((a, b) => b.right - a.right); const r = all[0]; return r && { x: r.x, y: r.y, w: r.width, h: r.height }; });
const modePill = (p) => p.evaluate(() => { const b = [...document.querySelectorAll('button,[role=button]')].filter(e => /^(Agent|Chat|Plan|Analyze|Entanglement)$/.test(e.textContent.trim())).at(-1); const r = b?.getBoundingClientRect(); return r && { x: r.x, y: r.y, w: r.width, h: r.height }; });
const PARTS = {
	async overview() {
		const p = await chat('start', { chatTitle: true }, 380);
		const head = union(await rectOf(p.locator('[data-title="add"]')), await rectOf(p.locator('[data-title="history"]')));
		const pill = await modePill(p), go = await send(p), at = await controlOf(p, '@', { nth: -1 }), model = await controlOf(p, 'claude-opus-5-5', { nth: -1, exact: false });
		const ring = await rectOf(p.locator('[aria-label="Context usage"]')), first = await tray(p, 0), last = await tray(p, 6), field = await rectOf(input(p));
		await shot(p, 'ui-chat-parts', { marks: [[head, 1], [{ ...field, w: field.w * .55 }, 2], [pill, 3], [model, 4], [ring, 5], [at, 6], [go, 7], [union(first, last), 8]] });
		await shot(p, 'ui-rules-button', { clip: { x: 0, y: 0, w: CHAT_W, h: 170 }, marks: [[await rectOf(p.locator('[data-title="notebook"]')), 1]] });
		await p.close();
		const q = await chat('open', {}, 210); await typed(q, await q.evaluate(() => window.__s.docs.T.start.ask));
		await shot(q, 'ui-chat-typed', { marks: [[await send(q), 0]] }); await q.close();
	},
	async queue() {
		const p = await chat('busy', {}, 420);
		const top = await textRect(p, (await tr(p, 'chat.queue.queued')).replace('{0}', '2'), { exact: false }), field = await rectOf(input(p));
		await shot(p, 'ui-chat-queue', { marks: [[top && { x: 14, y: top.y - 6, w: CHAT_W - 28, h: field.y - top.y - 6 }, 1]] }); await p.close();
	},
	async modes() {
		for (const [name, docs, row] of [['ui-mode-menu', {}, 'agent'], ['ui-mode-entanglement', { mode: 'entanglement' }, 'entanglement'], ['ui-mode-locked', { locked: 2 }, 'entanglement'], ['ui-mode-locked-3', { locked: 3 }, 'entanglement']]) {
			const p = await chat('open', { docs }, 430); await p.waitForTimeout(400);
			await clickAt(p, await modePill(p)); await p.waitForTimeout(700);
			const item = p.locator('[data-mode-list] >> text=/^' + (row === 'agent' ? 'Agent' : 'Entanglement') + '$/').first();
			await item.hover(); await p.waitForTimeout(700);
			await shot(p, name, { hold: true }); await p.close();
		}
	},
	async menus() {
		for (const [name, keys, h] of [['ui-at', '@', 330], ['ui-at-search', '@side', 420], ['ui-slash', '/', 520]]) {
			const p = await chat('open', {}, h); await slowly(p, keys); await shot(p, name, { hold: true }); await p.close();
		}
	},
	async panels() {
		for (const [name, n, h, mark] of [['ui-browser', 0, 330], ['ui-phrases', 3, 330, 'quickPhrases.manage'], ['ui-mcp', 5, 330], ['ui-skills', 6, 520]]) {
			const p = await chat('open', {}, h), b = await tray(p, n); await clickAt(p, b); await p.mouse.move(600, 20); await p.waitForTimeout(800);
			await shot(p, name, { hold: true, marks: [[mark ? await controlOf(p, await tr(p, mark)) : b, 1]] });
			if (mark) {
				await clickAt(p, await controlOf(p, await tr(p, mark))); await p.setViewportSize({ width: 900, height: 620 }); await p.waitForTimeout(700);
				await p.getByText('Explain this error', { exact: true }).last().click(); await p.waitForTimeout(400);
				const dialog = p.locator('[data-breezell-modal-overlay] > *').last(), arrow = await rectOf(p.locator(`button[aria-label="${await tr(p, 'quickPhrases.addFavorite')}"]`).last());
				await shot(p, 'ui-phrases-manage', { clip: pad(await rectOf(dialog), 10), marks: [[arrow, 2]] });
				await p.locator(`button[aria-label="${await tr(p, 'quickPhrases.edit')}"]`).first().click(); await p.waitForTimeout(700);
				await shot(p, 'ui-phrase-edit', { clip: pad(await rectOf(dialog), 10), marks: [[await rectOf(p.locator('.bzqp-seg, [class*="bzqp-seg"]').first()), 3]] });
			}
			await p.close();
		}
	},
	async optimize() {
		const p = await chat('open', {}, 400); await typed(p, await p.evaluate(() => window.__s.docs.T.optimize.draft));
		await clickAt(p, await tray(p, 4)); await p.mouse.move(600, 20); await p.waitForTimeout(900);
		await shot(p, 'ui-optimize', { hold: true, marks: [[await controlOf(p, await tr(p, 'promptOptimize.replace')), 1]] }); await p.close();
	},
	async context() {
		const p = await chat('start', {}, 480); await p.locator('[aria-label="Context usage"]').click(); await p.waitForTimeout(900);
		await shot(p, 'ui-context', { hold: true, marks: [[await controlOf(p, await tr(p, 'contextUsage.compress'), { exact: false }), 1]] }); await p.close();
	},
	async revert() {
		const p = await chat('done', {}, 420); await p.mouse.move(300, 28); await p.waitForTimeout(600);
		const back = await p.evaluate(() => { const b = [...document.querySelectorAll('button')].map(e => e.getBoundingClientRect()).filter(r => r.top < 60 && r.left > innerWidth * .8 && r.width > 8)[0]; return b && { x: b.x, y: b.y, w: b.width, h: b.height }; });
		await shot(p, 'ui-message-hover', { hold: true, clip: { x: 0, y: 0, w: CHAT_W, h: 170 }, marks: [[back, 1]] });
		await clickAt(p, back); await p.waitForTimeout(800); await shot(p, 'ui-revert', { hold: true }); await p.close();
	},
	async answers() {
		for (const [name, scene, docs, h] of [['ui-answer', 'T.chat', { mode: 'normal' }, 400], ['ui-analyze', 'T.analyze', { mode: 'analyze' }, 400]]) {
			const p = await chat('open', { docs, scene: name === 'ui-answer' ? 'answer' : 'analyze' }, h); await shot(p, name); await p.close();
		}
		const p = await chat('plan', { docs: { mode: 'plan' } }, 480); const run = await textRect(p, await tr(p, 'planCard.actions.viewPlan')), t = await textRect(p, 'dark-mode-toggle.plan.md');
		await shot(p, 'ui-plan-card', { marks: [[t && run && { x: 14, y: t.y - 10, w: CHAT_W - 28, h: run.y + run.h - t.y + 22 }, 1]] }); await p.close();
		const q = await chat('planSwitch', {}, 450); const head = await textRect(q, await tr(q, 'planSwitch.title')), skip = await textRect(q, await tr(q, 'planSwitch.skip'));
		await shot(q, 'ui-plan-switch', { marks: [[{ x: 14, y: head.y - 10, w: CHAT_W - 28, h: skip.y + skip.h - head.y + 28 }, 1]] }); await q.close();
	},
	async causal() {
		const W = 720;
		const p = await chat('causal', { stage: 'verify', docs: { mode: 'entanglement' } }, 440, W); const panel = () => rectOf(p.locator('[data-breezell-causal-dashboard]'));
		await shot(p, 'ui-causal', { marks: [[await panel(), 1]] });
		const first = await textRect(p, 'Locate', { exact: false }) ?? await textRect(p, 'LOCATE', { exact: false }), third = await textRect(p, 'Fix', { exact: false }) ?? await textRect(p, 'FIX', { exact: false });
		await shot(p, 'ui-causal-steps', { clip: pad(await panel(), 10), marks: [[first && third && union({ ...first, x: first.x - 24, w: first.w + 24 }, third), 1]] }); await p.close();
		for (const stage of ['verify', 'resolved']) {
			const q = await chat('causal', { stage, docs: { mode: 'entanglement' } }, 980, W); const dash = q.locator('[data-breezell-causal-dashboard]'), r = await rectOf(dash);
			await q.mouse.click(r.x + r.w - 24, r.y + r.h - 18); await q.waitForTimeout(500);
			// the panel scrolls inside 220 px; the picture shows all of it
			await dash.evaluate(d => { for (const e of d.querySelectorAll('div')) if (e.style.maxHeight === '220px') e.style.maxHeight = 'none'; }); await q.waitForTimeout(500);
			await shot(q, stage === 'verify' ? 'ui-causal-open' : 'ui-causal-resolved', { clip: pad(await rectOf(dash), 10) }); await q.close();
		}
	},
	async vision() {
		const o = { textOnly: true, pick: 'deepseek' };
		const p = await chat('open', o, 230); await p.evaluate(() => window.__s.docs.attach(window.__s.chat.state.currentThreadId)); await p.waitForTimeout(700);
		await shot(p, 'ui-vision-attached'); await p.setViewportSize({ width: CHAT_W, height: 300 }); await typed(p, await p.evaluate(() => window.__s.docs.T.vision.ask)); await clickAt(p, await send(p)); await p.waitForTimeout(900);
		await shot(p, 'ui-vision-hint', { marks: [[await controlOf(p, await tr(p, 'chat.visionProxyHint.configureAction')), 1]] }); await p.close();
		const q = await chat('visionAsked', o, 400); await shot(q, 'ui-vision-asked'); await q.close();
	},
	async visionDialog() {
		const p = await open({ scenario: 'byok', byok: 'after', mount: 'box', section: 'models', textOnly: true }, { width: 1160, height: 900 }), sheet = p.getByRole('dialog').first();
		await p.locator('[data-breezell-tour="box-models-category-api"]').first().click(); await p.waitForTimeout(600);
		await p.getByRole('button', { name: 'DeepSeek', exact: true }).first().click(); await p.waitForTimeout(900);
		await sheet.locator('[data-model-row]').filter({ has: p.getByText('deepseek-v4-pro', { exact: true }) }).first().locator('button').last().click(); await p.waitForTimeout(600);
		await clickAt(p, await controlOf(p, await tr(p, 'models.visionProxy'), { minX: 256 })); await p.waitForTimeout(800);
		const field = await controlOf(p, await tr(p, 'models.visionProxyModel.unset'), { exact: false }) ?? await textRect(p, await tr(p, 'models.visionProxyModel'));
		const select = p.locator('[role=dialog] button, dialog button, button').filter({ has: p.locator('svg') });
		await p.mouse.click(field.x + 60, field.y + (field.h > 24 ? field.h / 2 : 30)); await p.waitForTimeout(800);
		const tabs = await p.evaluate(([x, y]) => [...document.querySelectorAll('*')].filter(e => !e.children.length || e.matches('button,[role=tab]')).map(e => [e.textContent.trim(), e.getBoundingClientRect()]).filter(([s, r]) => /[0-9]$/.test(s) && r.left >= x - 20 && r.right <= x + 350 && r.top > y + 20 && r.top < y + 140 && r.height < 44).filter(([, r]) => r.width > 60).sort((a, b) => b[1].top - a[1].top || b[1].right - a[1].right).map(([, r]) => ({ x: r.x, y: r.y, w: r.width, h: r.height })), [field.x, field.y]); await clickAt(p, tabs[0]); await p.waitForTimeout(500); await clickAt(p, await textRect(p, 'claude-sonnet-5-5', { exact: false, minY: field.y })); await p.waitForTimeout(500);
		const chosen = await p.evaluate(([x, y]) => { let e = document.elementFromPoint(x + 60, y + 40); while (e.parentElement && e.getBoundingClientRect().width < 300) e = e.parentElement; const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; }, [field.x, field.y]);
		await p.mouse.click(chosen.x + 60, chosen.y + chosen.h / 2); await p.waitForTimeout(800);
		await shot(p, 'ui-vision-dialog', { hold: true, clip: { x: chosen.x - 130, y: chosen.y - 130, w: chosen.w + 260, h: 470 }, marks: [[chosen, 2]] }); await p.close();
	},
	async memoryLines() {
		for (const [name, scene, h] of [['ui-recall-one', 'hello', 330], ['ui-recall-three', 'recall', 400]]) {
			const p = await chat(scene, {}, h); const line = p.locator('button[aria-expanded]').filter({ has: p.locator('.codicon-library, [class*="codicon-library"]') }).first();
			await line.click(); await p.waitForTimeout(700); const r = await rectOf(line.locator('xpath=..'));
			await shot(p, name, { marks: scene === 'hello' ? [[r, 1]] : [] }); await p.close();
		}
	},
	async rules() {
		const V = { width: 900, height: 600 };
		for (const [name, tab] of [['ui-rules', 'rules'], ['ui-memories', 'memories'], ['ui-skill-new', 'skills'], ['ui-commit', 'commit']]) {
			const p = await open({ scenario: 'demo', mount: 'rules', docs: { tab } }, V); const marks = [];
			if (tab === 'memories') marks.push([await controlOf(p, await tr(p, 'rulesMemories.addMemory'), { exact: false }), 1]);
			if (tab === 'skills') { await clickAt(p, await controlOf(p, await tr(p, 'skills.newSkill'), { exact: false })); await p.waitForTimeout(600); const f = p.locator('input, textarea'); for (const [i, text] of ['release-notes', "Write release notes from merged changes in the project's changelog style"].entries()) if (await f.nth(i).count()) await f.nth(i).fill(text); await p.evaluate(() => window.__s.docs.write('# Release notes\n1. Read the merged changes since the last tag.\n2. Group them under Features, Fixes and Other.\n3. One line per change, user-facing wording.')); }
			await shot(p, name, { marks }); await p.close();
		}
	},
	async language() {
		const p = await box('general', {}, { height: 960 }), own = { en: 'English', zh: '简体中文', 'zh-TW': '繁體中文', ja: '日本語', ko: '한국어', es: 'Español', 'pt-BR': 'Português', ru: 'Русский' }[lang];
		await shot(p, 'ui-box-general', { marks: [[await controlOf(p, await tr(p, 'tab.general'), { maxX: 256 }), 2]] });
		const menu = await rectOf(p.locator('button').filter({ hasText: own }).first()); await clickAt(p, menu); await p.waitForTimeout(500);
		await shot(p, 'ui-language', { hold: true, clip: { x: 262, y: menu.y - 70, w: 800, h: 400 }, marks: [[menu, 3]] }); await p.close();
	},
	async boxes() {
		const p = await box('general', {}, { height: 960 }); await shot(p, 'ui-box'); await p.close();
		const q = await box('featureOptions', {}, { height: 960 }); await shot(q, 'ui-box-features', { marks: [[await controlOf(q, await tr(q, 'tab.featureOptions'), { maxX: 256 }), 1]] }); await q.close();
	},
	async features() {
		const p = await box('featureOptions', {}, { width: 1080, height: 7000 }); await p.waitForTimeout(600);
		const section = async (key, up) => { const h = await textRect(p, await tr(p, key), { minX: 257, minY: 100 }); return p.evaluate(([y, x, sel]) => { const r = document.elementFromPoint(x, y).closest(sel).getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; }, [h.y + 5, h.x + 5, up]); };
		for (const g of ['execution', 'editor', 'intelligence', 'system']) await shot(p, `ui-features-${g}`, { clip: pad(await section(`featureOptions.group.${g}`, 'section'), 14) });
		await p.close();
	},
	async commitModel() {
		const p = await box('featureOptions', { docs: { commitModel: 'claude-haiku-5-5' } }, { height: 900 });
		const row = await rectOf(p.locator('[data-box-option="scmModel"]').first());
		console.log('row', JSON.stringify(row)); await shot(p, 'ui-features-commit', { clip: { x: 257, y: 53, w: 823, h: 847 }, marks: [[row, 1]] }); await p.close();
	},
	async memory() {
		const group = 'box.memory.title', nav = async (p) => { const g = await controlOf(p, await tr(p, 'box.memory.group'), { maxX: 256 }); if (g) { await clickAt(p, g); await p.waitForTimeout(500); } };
		const M = (h) => ({ x: 257, y: 53, w: 823, h: h - 53 });
		const p = await box('memoryOverview', { scene: 'recall' }, { height: 1560 }); await shot(p, 'ui-memory-overview', { clip: { ...M(1560), h: 1440 } }); await p.setViewportSize({ width: 1080, height: 960 }); await nav(p);
		await shot(p, 'ui-memory-nav', { marks: [[await controlOf(p, await tr(p, 'box.memory.overview'), { maxX: 256 }), 1]] }); await p.close();
		const q = await box('memoryLibrary', { scene: 'recall' }, { height: 980 }); const titles = await q.evaluate(() => window.__s.docs.T.memories.map(m => m.title));
		const second = await textRect(q, titles[1], { minX: 257 }); await clickAt(q, second); await q.waitForTimeout(700);
		await shot(q, 'ui-memory-library', { clip: M(980), marks: [[await controlOf(q, 'P1', { minX: 257, minY: second.y - 14, maxY: second.y + 30 }), 1]] });
		await clickAt(q, await textRect(q, titles[1], { minX: 257 })); await q.waitForTimeout(400); const first = await textRect(q, titles[0], { minX: 257 }); await clickAt(q, first); await q.waitForTimeout(700);
		const pin = await q.evaluate((y) => { const b = [...document.querySelectorAll('button')].map(e => e.getBoundingClientRect()).filter(r => r.left > 800 && Math.abs(r.top + r.height / 2 - y) < 26 && r.width < 44).sort((a, b) => a.left - b.left)[0]; return b && { x: b.x, y: b.y, w: b.width, h: b.height }; }, first.y + 14);
		await shot(q, 'ui-memory-pinned', { clip: M(980), marks: [[pin, 1]] }); await q.close();
		const c = await box('memoryContext', { scene: 'context' }, { height: 900 }); await shot(c, 'ui-memory-context', { clip: M(900) }); await c.close();
		const m = await box('memoryMaintenance', { scene: 'recall' }, { height: 1420 }); await shot(m, 'ui-memory-maintenance', { clip: M(1420) }); await m.close();
		const l = await box('memoryOverview', { docs: { noMemory: true } }, { height: 330 }); await shot(l, 'ui-memory-locked', { clip: M(330) }); await l.close();
	},
	async account() {
		const NAV = { x: 0, y: 420, w: 560, h: 340 };
		for (const [name, signedOut, open] of [['ui-account-out', true, false], ['ui-account-sign-in', true, true], ['ui-account', false, true]]) {
			const p = await box('general', { docs: { signedOut } }); const card = await textRect(p, signedOut ? await tr(p, 'box.account.notSignedIn') : 'Mika Lin', { maxX: 256 });
			if (open) { await clickAt(p, card); await p.waitForTimeout(700); }
			await shot(p, name, { clip: NAV, marks: signedOut ? [[open ? await controlOf(p, await tr(p, 'box.account.signIn')) : { x: 8, y: 704, w: 240, h: 48 }, open ? 2 : 1]] : [] }); await p.close();
		}
	},
	async window() {
		const p = await open({ scenario: 'demo', chrome: true, side: true, docs: {}, pick: 'anthropic', scene: 'window' }, { width: 1360, height: 720 });
		const pill = await modePill(p), side = await rectOf(p.locator('#side'));
		await shot(p, 'ui-window', { marks: [[await rectOf(p.locator('.bz-switch')), 1], [{ x: 8, y: 160, w: 250, h: 300 }, 2], [{ x: 300, y: 72, w: side.x - 316, h: 130 }, 3], [pill, 4], [await controlOf(p, 'claude-opus-5-5', { nth: -1, exact: false }), 5], [{ x: side.x + 8, y: side.y + 6, w: side.w - 16, h: side.h * .55 }, 6]] }); await p.close();
		const q = await chat('start', { docs: { group: true } }, 560); const caps = await controlOf(q, 'Lumen', { exact: false }); await clickAt(q, caps); await q.waitForTimeout(800); await shot(q, 'ui-group-capsule', { hold: true, marks: [[await controlOf(q, 'Lumen', { exact: false }), 1]] }); await q.close();
	},
};
const began = Date.now();
const names = Object.keys(PARTS).filter(n => !wanted || wanted.has(n));
const next = async () => { for (let n; (n = names.shift());) { try { await PARTS[n](); console.log('part', n, Math.round((Date.now() - began) / 1000) + 's'); } catch (e) { console.log('FAILED', n, String(e.message).split('\n').slice(0, 2).join(' ').slice(0, 260)); } } };
await Promise.all([next(), next(), next()]);
await k.done();
