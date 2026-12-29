// The parts drawn by the window itself (title bar, explorer), from the whole Breezell on a virtual screen. Started by capture-window.sh, in a container without network.
// Shots: win-box (the switch), win-gear (the gear's menu), win-projects (the explorer with the project buttons), in every language, light and dark.
import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const { REPO, LIB, OUT, LANGS = 'en zh zh-TW ja ko es pt-BR ru', THEMES = 'light dark' } = process.env, { connect, windowOf } = await import(`${LIB}/attach.mjs`);
const sleep = ms => new Promise(r => setTimeout(r, ms)), home = '/tmp/home', user = `${home}/user`, project = `${home}/ws/lumen-web`;
fs.mkdirSync(`${user}/User`, { recursive: true }); fs.mkdirSync(`${project}/src`, { recursive: true });
fs.writeFileSync(`${project}/src/config.ts`, fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'sample-config.ts'))); fs.writeFileSync(`${project}/README.md`, '# lumen-web\n'); fs.writeFileSync(`${project}/package.json`, '{ "name": "lumen-web" }\n');
const settings = { 'workbench.startupEditor': 'none', 'window.restoreWindows': 'none', 'security.workspace.trust.enabled': false, 'telemetry.telemetryLevel': 'off', 'window.titleBarStyle': 'custom', 'window.controlsStyle': 'custom', 'window.menuStyle': 'custom', 'window.dialogStyle': 'custom', 'update.mode': 'none', 'extensions.autoCheckUpdates': false, 'editor.fontFamily': 'Consolas', 'workbench.colorTheme': 'Breezell Light' };
fs.writeFileSync(`${user}/User/settings.json`, JSON.stringify(settings));
const log = fs.openSync(`${OUT}/app-${THEMES.replace(" ", "-")}.log`, 'w');
const app = spawn(`${REPO}/node_modules/electron/dist/electron`, [REPO, '--no-sandbox', '--disable-gpu', '--force-device-scale-factor=2', `--user-data-dir=${user}`, `--extensions-dir=${home}/ext`, '--remote-debugging-port=19555', '--skip-welcome', '--skip-release-notes', '--disable-workspace-trust', '--disable-updates', '--password-store=basic', ...['vscode-api-tests', 'configuration-editing', 'typescript-language-features', 'git', 'github', 'github-authentication', 'json-language-features', 'markdown-language-features', 'emmet', 'npm', 'merge-conflict', 'terminal-suggest'].map(e => `--disable-extension=vscode.${e}`), project, `${project}/src/config.ts`], { cwd: home, stdio: ['ignore', log, log], env: { ...process.env, HOME: home, NODE_ENV: 'development', VSCODE_DEV: '1', VSCODE_SKIP_PRELAUNCH: '1' } });
let over = false; app.on('exit', c => { over = true; console.log('app ended', c); });
const report = { errors: [], async until(name, ask, ms = 20000, every = 200) { const end = Date.now() + ms; while (Date.now() < end && !over) { try { const v = await ask(); if (v) return v; } catch { } await sleep(every); } console.log('never came:', name); } };
const browser = await connect(REPO, 19555, () => !over), page = await windowOf(browser, 'lumen-web', report); page.setDefaultTimeout(5000);
await page.setViewportSize({ width: 1080, height: 620 });
const set = (k, v) => page.evaluate(([k, v]) => bzSim.get('BreezellSettingsService').setGlobalSetting(k, v), [k, v]), run = (id, ...a) => page.evaluate(([id, a]) => bzSim.get('commandService').executeCommand(id, ...a), [id, a]);
await set('isOnboardingComplete', true); await sleep(1500);
if (process.env.LOOK) { await page.screenshot({ path: `${OUT}/look.png` }); console.log(await page.evaluate(() => [...document.querySelectorAll('.part.titlebar [class*="tab"], .part.titlebar [aria-label], .part.sidebar [aria-label]')].slice(0, 60).map(e => `${e.tagName}.${String(e.className).slice(0, 50)} «${e.getAttribute('aria-label') ?? ''}» ${e.textContent.slice(0, 20)}`).join('\n'))); }
if (!process.env.LOOK) await (await import('./window-shots.mjs')).take({ page, set, run, sleep, report, OUT, langs: LANGS.split(' '), themes: THEMES.split(' ') });
app.kill(); await sleep(500); process.exit(0);
