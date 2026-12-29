// Opens the studio in Chromium and takes 2x screenshots of the real Breezell UI, with the places to mark.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { serve } from './serve.mjs';
const here = path.dirname(fileURLToPath(import.meta.url));
const repo = process.env.BREEZELL_REPO || path.join(os.homedir(), 'xiangmu/breezellkuozhan/breezell');
const { chromium } = createRequire(path.join(repo, 'package.json'))('playwright-core');
const CHROME = process.env.CHROME || path.join(os.homedir(), '.cache/ms-playwright/chromium-1247/chrome-linux64/chrome');
const LOCALE = { en: 'en-US', zh: 'zh-CN', 'zh-TW': 'zh-TW', ja: 'ja-JP', ko: 'ko-KR', es: 'es-ES', 'pt-BR': 'pt-BR', ru: 'ru-RU' };
export const start = async ({ lang, theme, only }) => {
	const { server, port } = await serve();
	const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox', '--force-color-profile=srgb'] });
	const errors = [];
	const outDir = path.join(here, 'out', lang, theme); fs.mkdirSync(outDir, { recursive: true });
	const marks = {};
	const open = async (opts = {}, view = { width: 880, height: 620 }) => {
		const page = await browser.newPage({ viewport: view, deviceScaleFactor: 2, locale: LOCALE[lang] });
		page.setDefaultTimeout(4000); page.on('pageerror', e => errors.push(String(e.message).slice(0, 200)));
		await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'load', timeout: 60000 });
		await page.evaluate(([l, o]) => { window.__s = window.__studio.boot(l, o); }, [lang, { theme, chrome: false, ...opts }]);
		await page.waitForTimeout(900);
		await page.evaluate(() => document.fonts.ready);
		return page;
	};
	const box = (b) => b && { x: +b.x.toFixed(1), y: +b.y.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1) };
	const rectOf = async (loc) => { try { return box(await loc.first().boundingBox({ timeout: 800 })); } catch { return null; } };
	// a visible text (or the control that holds it), the nth match inside an x range
	const finder = (mode) => (page, text, { exact = true, minX = 0, maxX = 1e9, minY = 0, maxY = 1e9, nth = 0 } = {}) => page.evaluate(([t, ex, a, b, y0, y1, n, m]) => {
		const hit = []; const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
		const ok = (e) => !e.closest('[aria-hidden="true"]');
		while (walk.nextNode()) {
			const v = walk.currentNode.nodeValue.trim();
			if (!(ex ? v === t : v.includes(t))) continue;
			let e = walk.currentNode.parentElement; if (!ok(e)) continue;
			if (m === 'control') { const start = e; let found = null; for (let i = 0; i < 6 && e && e !== document.body; i++, e = e.parentElement) if (e.matches('button,[role=button],a,[role=menuitem],[role=option],[role=tab],input,label')) { found = e; break; } if (!found) for (e = start; e && e !== document.body; e = e.parentElement) if (getComputedStyle(e).cursor === 'pointer') { found = e; break; } e = found || start; }
			let c; if (m === 'control') c = e.getBoundingClientRect(); else { const r = document.createRange(); r.selectNodeContents(walk.currentNode); c = r.getBoundingClientRect(); }
			const st = getComputedStyle(walk.currentNode.parentElement);
			if (c.width > 0 && c.left >= a && c.left <= b && c.top >= y0 && c.top <= y1 && c.top >= -2 && c.bottom <= innerHeight + 2 && st.visibility !== 'hidden' && +st.opacity !== 0) hit.push({ x: +c.x.toFixed(1), y: +c.y.toFixed(1), w: +c.width.toFixed(1), h: +c.height.toFixed(1) });
		}
		return n < 0 ? hit.at(n) : hit[n];
	}, [text, exact, minX, maxX, minY, maxY, nth, mode]);
	const textRect = finder('text'), controlOf = finder('control');
	const clickAt = async (page, r) => { if (!r) throw new Error('nothing to click'); await page.mouse.click(r.x + r.w / 2, r.y + r.h / 2); };
	const tr = (page, key) => page.evaluate(([k, l]) => window.__studio.t(k, l), [key, lang]);
	const park = async (page) => { const v = page.viewportSize(); await page.mouse.move(v.width - 2, v.height - 2); await page.waitForTimeout(200); };
	const union = (...rs) => { rs = rs.filter(Boolean); if (!rs.length) return null; const x = Math.min(...rs.map(r => r.x)), y = Math.min(...rs.map(r => r.y)); return { x, y, w: Math.max(...rs.map(r => r.x + r.w)) - x, h: Math.max(...rs.map(r => r.y + r.h)) - y }; };
	// clip: the part of the window shown; marks: [rect, badge number or 0 for a ring only, badge corner]
	const shot = async (page, name, { clip, marks: list = [], hold = false } = {}) => {
		if (!hold) await park(page);
		const v = page.viewportSize();
		const c = clip ? { x: Math.max(0, Math.round(clip.x)), y: Math.max(0, Math.round(clip.y)), width: Math.round(Math.min(clip.w, v.width - Math.max(0, clip.x))), height: Math.round(Math.min(clip.h, v.height - Math.max(0, clip.y))) } : { x: 0, y: 0, width: v.width, height: v.height };
		if (!only || only.has(name)) await page.screenshot({ path: path.join(outDir, name + '.png'), clip: c });
		const got = [];
		for (const [r0, n, corner] of list) { const r = typeof r0 === 'function' ? await r0() : r0; if (!r) { console.log('  mark missing', name, n); continue; } got.push({ x: +(r.x - c.x).toFixed(1), y: +(r.y - c.y).toFixed(1), w: r.w, h: r.h, n: n || 0, ...(corner ? { c: corner } : {}) }); }
		marks[name] = { w: c.width, h: c.height, marks: got };
		console.log('shot', name, `${c.width}x${c.height}`, got.length + '/' + list.length);
	};
	const part = async (name, fn, parts) => { if (parts && !parts.has(name)) return; try { await fn(); } catch (e) { console.log('FAILED', name, String(e.message).split('\n')[0].slice(0, 300)); } };
	const done = async () => {
		// a run of some parts only adds to what an earlier run measured
		const file = path.join(outDir, 'marks.json'), before = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
		fs.writeFileSync(file, JSON.stringify({ ...before, ...marks }, null, 1));
		if (errors.length) console.log('page errors:\n' + [...new Set(errors)].slice(0, 10).join('\n'));
		await browser.close(); server.close();
	};
	return { open, rectOf, textRect, controlOf, clickAt, tr, park, union, shot, part, done };
};
