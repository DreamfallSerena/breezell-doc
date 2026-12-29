import fs from 'node:fs';
export async function take({ page, set, run, sleep, report, OUT, langs, themes }) {
	const font = fs.readFileSync("/codicon.ttf").toString('base64');
	// a source build has no icon font beside its styles; the fonts are those of Windows, where most people use Breezell
	const dress = () => page.evaluate(async (font) => { if (!window.dressed) { const face = new FontFace('codicon', `url(data:font/ttf;base64,${font})`); document.fonts.add(await face.load()); window.dressed = true; } const w = document.querySelector('.monaco-workbench'); w.classList.remove('linux'); w.classList.add('windows'); }, font);
	const rect = async (l) => { const b = await l.first().boundingBox({ timeout: 4000 }).catch(() => null); return b && { x: b.x, y: b.y, w: b.width, h: b.height }; };
	const gear = page.locator('.part.titlebar .codicon-settings-view-bar-icon').first(), tab = name => page.locator('.breezell-mode-switch .breezell-mode-tab', { hasText: name });
	await dress(); await tab('Agents').click();
	const skipTour = () => page.evaluate(() => { const label = [...document.querySelectorAll('span,div')].find(n => !n.childElementCount && /^\d+ \/ \d+$/.test(n.textContent.trim()) && n.getBoundingClientRect().width); if (!label) return false; let card = label; while (card && card.querySelectorAll('button').length < 2) card = card.parentElement; [...card.querySelectorAll('button')].filter(b => b.textContent.trim())[0].click(); return true; });
	await report.until('the welcome tour', skipTour, 6000); await sleep(400);
	await page.evaluate(() => bzSim.get('commandService').executeCommand('notifications.clearAll')).catch(e => console.log('notifications', e.message)); const told = await page.evaluate(() => [...document.querySelectorAll('.notification-toast, [class*="toast"]')].map(e => e.textContent.slice(0, 160))); if (told.length) console.log('messages', told);
	for (const theme of themes) {
		await page.evaluate(id => bzSim.get('configurationService').updateValue('workbench.colorTheme', id), theme === 'light' ? 'Breezell Light' : 'Breezell Dark'); await sleep(900);
		for (const lang of langs) {
			const dir = `${OUT}/../${lang}/${theme}`, file = `${dir}/marks.json`; fs.mkdirSync(dir, { recursive: true });
			const marks = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
			const shot = async (name, h, list) => { await page.screenshot({ path: `${dir}/${name}.png`, clip: { x: 0, y: 0, width: 1000, height: h } }); marks[name] = { w: 1000, h, marks: list.filter(([r]) => r || (console.log('FAILED', lang, theme, name, 'mark missing'), false)).map(([r, n]) => ({ x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.w.toFixed(1), h: +r.h.toFixed(1), n })) }; };
			await set('language', lang); await page.setViewportSize({ width: 1000, height: 480 }); await tab('Agents').click(); await sleep(700); await dress();
			await page.mouse.move(640, 90); await sleep(200);
			await shot('win-box', 420, [[await rect(page.locator('.breezell-mode-switch')), 1]]);
			await gear.click(); await sleep(500); await shot('win-gear', 480, [[await rect(gear), 1]]);
			await page.keyboard.press('Escape'); await sleep(200);
			await tab('IDE').click(); await sleep(600); await dress(); await page.mouse.move(520, 380); await sleep(500);
			await shot('win-projects', 420, [[await rect(page.locator('.breezell-projects-group-button')), 1]]);
			fs.writeFileSync(file, JSON.stringify(marks, null, 1)); console.log('done', lang, theme);
		}
	}
}
