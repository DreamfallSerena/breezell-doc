// The parts of the Breezell window that are not React: the title bar's page switch, the editor and
// terminal on the right of the Agents page, native menus and notifications. Drawn with the product's
// own measures and theme colors, because a browser page has no workbench to host them.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export const titleBar = (active: 'box' | 'agents' | 'ide') => {
	const bar = document.createElement('div'); bar.id = 'chrome';
	const tab = (id: string, label: string, extra = '') => `<button class="bz-tab ${active === id ? 'active' : ''}" ${extra}>${label}</button>`;
	bar.innerHTML = `<img src="/logo.png" alt=""><div class="bz-switch" data-breezell-tour="titlebar-pages">${tab('box', 'Box', 'data-breezell-tour="titlebar-box"')}${tab('agents', 'Agents')}${tab('ide', 'IDE')}</div><span class="gap"></span><span class="codicon codicon-chrome-minimize"></span><span class="codicon codicon-chrome-maximize"></span><span class="codicon codicon-chrome-close"></span>`;
	document.body.appendChild(bar);
};

const CODE = `import { rateLimit } from './limits'

const perKey = rateLimit({ perMinute: 120 })
const anonymous = rateLimit({ perMinute: 30 })

export function gateway(req: Request) {
  const limit = req.apiKey ? perKey : anonymous
  // anonymous callers are counted by address
  if (!limit.allow(req.apiKey ?? req.ip)) {
    return new Response('Too Many Requests', { status: 429 })
  }
  return forward(req)
}`;
const paint = (line: string) => esc(line)
	.replace(/(\/\/.*)$/, '<i class="c">$1</i>')
	.replace(/('[^']*')/g, '<i class="s">$1</i>')
	.replace(/\b(import|from|export|function|const|return|new|if|interface|let|async|await|as)\b/g, '<i class="k">$1</i>')
	.replace(/\b(Request|Response|Config|Promise|number)\b/g, '<i class="t">$1</i>')
	.replace(/\b(rateLimit|gateway|allow|forward|loadConfig|readFile|parse)(?=\()/g, '<i class="f">$1</i>')
	.replace(/\b(\d+)\b/g, '<i class="n">$1</i>');

export type SideFile = { name: string; other: string; code: string; term: string[] };
/** What the docs show there: the file the sample conversation is about. */
export const CONFIG_FILE: SideFile = { name: 'config.ts', other: 'index.ts', code: `import { readFile } from 'node:fs/promises'

interface Config { port: number }
let cached: Config | null = null

// Read once at startup, then kept in memory
export async function loadConfig(): Promise<Config> {
  if (!cached) {
    const text = await readFile('config.json', 'utf8')
    cached = JSON.parse(text) as Config
  }
  return cached
}`, term: ['<i class="p">~/config-service</i> $ npm test', '', '<i class="ok">PASS</i> tests/config.spec.ts', '  <i class="ok">✓</i> reads the file once <i class="d">(18 ms)</i>', '  <i class="ok">✓</i> loads before the server starts <i class="d">(9 ms)</i>', '', 'Tests:  <i class="ok">2 passed</i>, 2 total'] };
const GATEWAY_FILE: SideFile = { name: 'gateway.ts', other: 'limits.ts', code: CODE, term: ['<i class="p">~/lumen-api</i> $ npm test -- gateway', '', '<i class="ok">PASS</i> tests/gateway.spec.ts', '  <i class="ok">✓</i> allows 120 requests a minute per key <i class="d">(41 ms)</i>', '  <i class="ok">✓</i> limits anonymous callers to 30 <i class="d">(38 ms)</i>', '  <i class="ok">✓</i> answers 429 past the limit <i class="d">(12 ms)</i>', '', 'Tests:  <i class="ok">3 passed</i>, 3 total'] };
export const sideEditor = (file: SideFile = GATEWAY_FILE) => {
	const side = document.createElement('div'); side.id = 'side';
	const lines = file.code.split('\n').map((line, i) => `<div class="ln"><b>${i + 1}</b><span>${paint(line) || ' '}</span></div>`).join('');
	const term = file.term.map(l => `<div>${l || ' '}</div>`).join('');
	side.innerHTML = `<div class="tabs"><span class="on"><em class="codicon codicon-symbol-file"></em>${file.name}</span><span><em class="codicon codicon-symbol-file"></em>${file.other}</span></div><div class="crumb">src › ${file.name}</div><div class="code">${lines}</div><div class="term"><div class="thead"><span class="on">TERMINAL</span><span>OUTPUT</span></div><div class="tbody">${term}</div></div>`;
	document.body.appendChild(side);
};

export const menus = () => {
	const close = () => document.querySelector('.film-menu')?.remove();
	const show = (d: any) => {
		close();
		const a = d.getAnchor(); const box = a?.getBoundingClientRect ? a.getBoundingClientRect() : { left: a.x, top: a.y, bottom: a.y };
		const m = document.createElement('div'); m.className = 'film-menu';
		for (const act of d.getActions() as any[]) {
			if (act.id === 'vs.actions.separator') { m.appendChild(document.createElement('hr')); continue; }
			const row = document.createElement('div'); row.className = 'row' + (act.enabled === false ? ' off' : '');
			row.innerHTML = `<span class="codicon ${act.checked ? 'codicon-check' : ''}"></span><span class="l">${esc(act.label)}</span>${act.actions?.length ? '<span class="codicon codicon-chevron-right"></span>' : ''}`;
			m.appendChild(row);
		}
		m.style.left = box.left + 'px'; m.style.top = box.bottom + 'px';
		document.body.appendChild(m);
		const r = m.getBoundingClientRect();
		if (r.right > innerWidth - 8) m.style.left = Math.max(8, innerWidth - 8 - r.width) + 'px';
		if (r.bottom > innerHeight - 8) m.style.top = Math.max(8, innerHeight - 8 - r.height) + 'px';
	};
	return { showContextMenu: show, hideContextMenu: close };
};

export const toast = (message: string, buttons: string[]) => {
	const n = document.createElement('div'); n.className = 'film-toast'; n.setAttribute('data-film-toast', '');
	n.innerHTML = `<div class="m"><span class="codicon codicon-info"></span><span>${esc(message)}</span></div><div class="b">${buttons.map((b, i) => `<button class="${i === 0 ? 'primary' : ''}">${esc(b)}</button>`).join('')}</div>`;
	document.body.appendChild(n);
};

/** The title of the chat's side bar on the IDE page: New Chat, Rules & Skills & Memory, Chat History (sidebarActions.ts). */
export const chatTitle = () => {
	const bar = document.createElement('div'); bar.id = 'chat-title';
	bar.style.cssText = 'position:absolute;left:0;right:0;top:0;height:35px;display:flex;align-items:center;justify-content:flex-end;gap:4px;padding:0 8px;box-sizing:border-box;background:var(--vscode-sideBar-background);color:var(--vscode-icon-foreground)';
	bar.innerHTML = ['add', 'notebook', 'history'].map(icon => `<span class="codicon codicon-${icon}" data-title="${icon}" style="font-size:16px;padding:3px;display:inline-flex"></span>`).join('');
	document.body.appendChild(bar);
};
