// Episode 4: the dark-mode task from episode 3 at work (edits, a command), waiting for approval, done with its
// changes to review; and a bigger task that starts two subagents. Invented project data only.
type Lang = 'zh-TW' | 'zh' | 'en';
export const ROOT = '/work/my-website';

const STYLE_OLD = 'body {\n  background: #ffffff;\n  color: #1f2328;\n}';
const STYLE_NEW = ':root {\n  --bg: #ffffff;\n  --text: #1f2328;\n}\n\n[data-theme="dark"] {\n  --bg: #16181d;\n  --text: #e6e6e6;\n}\n\nbody {\n  background: var(--bg);\n  color: var(--text);\n}';
const HTML_OLD = '    <nav>\n      <a href="about.html">About</a>\n    </nav>';
const HTML_NEW = '    <nav>\n      <a href="about.html">About</a>\n      <button id="theme-toggle">Dark mode</button>\n    </nav>';
const JS_OLD = "// menu for small screens\ndocument.querySelector('.menu')?.addEventListener('click', () => {\n  document.body.classList.toggle('menu-open');\n});";
const JS_NEW = JS_OLD + "\n\nconst toggle = document.getElementById('theme-toggle');\ntoggle.addEventListener('click', () => {\n  const dark = document.documentElement.dataset.theme === 'dark';\n  document.documentElement.dataset.theme = dark ? 'light' : 'dark';\n});";

// the files as they are after the edits, for the edit cards' diff previews
export const FILES: Record<string, string> = {
	'style.css': `/* my-website */\n\n${STYLE_NEW}\n\nnav {\n  display: flex;\n  gap: 16px;\n}\n`,
	'index.html': `<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8">\n    <title>My Website</title>\n    <link rel="stylesheet" href="style.css">\n  </head>\n  <body>\n${HTML_NEW}\n    <main>\n      <h1>Hello</h1>\n    </main>\n    <script src="script.js"></script>\n  </body>\n</html>\n`,
	'script.js': `${JS_NEW}\n`,
};
export const COMMAND = 'npx prettier --write style.css script.js';

export const ep04 = ({ lang, chat, URI, review, kickoff }: { lang: Lang; chat: any; URI: any; review: any; kickoff: string }) => {
	const L = (tw: string, cn: string, en: string) => lang === 'zh-TW' ? tw : lang === 'zh' ? cn : en;
	const now = Date.now();
	const site = (f: string) => URI.file(`${ROOT}/${f}`);
	const state = { stagingSelections: [], isBeingEdited: false };
	const noInterrupt = Promise.resolve(() => { });
	const add = (id: string, m: unknown) => chat._addMessageToThread(id, m);
	const say = (text: string) => ({ role: 'assistant', displayContent: text, reasoning: '', content: [{ type: 'text', text }] });
	const read = (id: string, f: string, n: number) => add(id, { role: 'tool', type: 'success', name: 'read', id: `r-${id}-${n}`, mcpServerName: undefined, params: { uri: site(f), startLine: null, endLine: null, pageNumber: 1 }, rawParams: { uri: `${ROOT}/${f}` }, result: { fileContents: FILES[f] ?? '', totalFileLen: 2400, totalNumLines: 80, hasNextPage: false, uri: site(f) }, content: FILES[f] ?? '' });
	const edit = (n: number, f: string, oldString: string, newString: string, startLine: number, added: number, removed: number) => ({
		role: 'tool', type: 'success', name: 'edit_file', id: `e${n}`, mcpServerName: undefined, content: 'ok', rawParams: {},
		params: { uri: site(f), edits: [{ oldString, newString, replaceAll: false }], oldString, newString, replaceAll: false },
		result: { lintErrors: null, appliedEdits: [{ oldString, newString, startLine }], diffStats: { added, removed, version: 2 }, editsApplied: 1 },
	});
	const OUT = 'style.css 31ms\nscript.js 12ms';
	const cmdParams = { command: COMMAND, cwd: null, background: false, blockUntilMs: 30000, terminalId: 't1', temporaryScript: null, scriptExtension: null, purpose: 'execute', explanation: L('整理格式', '整理格式', 'Tidy the formatting') };
	const T = {
		ask: L('幫我在首頁加一個深色模式的切換按鈕。', '帮我在首页加一个深色模式的切换按钮。', 'Add a dark mode toggle button to the home page.'),
		title: L('首頁深色模式切換', '首页深色模式切换', 'Dark mode toggle on the home page'),
		reply: L('好的，我先看看首頁和樣式檔，再加上切換按鈕。', '好的，我先看看首页和样式文件，再加上切换按钮。', "Sure. I'll look at the home page and the stylesheet first, then add the toggle."),
		plan: L('首頁是 index.html，顏色都寫在 style.css。我先在樣式檔加上深色配色，再到首頁加一個切換按鈕。', '首页是 index.html，颜色都写在 style.css。我先在样式文件加上深色配色，再到首页加一个切换按钮。', 'The home page is index.html and the colors live in style.css. I will add a dark palette to the stylesheet, then a toggle button on the home page.'),
		tidy: L('最後整理一下格式。', '最后整理一下格式。', 'Last, tidy up the formatting.'),
		done: L('完成了：首頁右上角多了「Dark mode」按鈕，點一下就會切換成深色。', '完成了：首页右上角多了“Dark mode”按钮，点一下就会切换成深色。', 'Done: the home page now has a Dark mode button at the top right. Click it to switch to dark.'),
		queued: L('按鈕的字改成「深色」就好。', '按钮的字改成“深色”就好。', 'Just call the button "Dark".'),
	};
	const tasks: Record<string, string> = {};

	// ---- the dark-mode task, one state at a time ----
	const darkMode = (stage: 'working' | 'command' | 'approve' | 'done') => {
		const id = chat.createThread(); chat._loadedThreadIds.add(id);
		const index = { type: 'File', uri: site('index.html'), language: 'html', state: { wasAddedAsCurrentFile: false } };
		add(id, { role: 'user', content: T.ask, displayContent: T.ask, selections: [index], state });
		add(id, say(T.reply));
		read(id, 'index.html', 1); read(id, 'style.css', 2);
		add(id, say(T.plan));
		add(id, edit(1, 'style.css', STYLE_OLD, STYLE_NEW, 3, 12, 2));
		add(id, edit(2, 'index.html', HTML_OLD, HTML_NEW, 9, 1, 0));
		add(id, edit(3, 'script.js', JS_OLD, JS_NEW, 1, 6, 0));
		if (stage !== 'working') add(id, say(T.tidy));
		if (stage === 'approve') add(id, { role: 'tool', type: 'tool_request', name: 'run_terminal_cmd', id: 'c1', mcpServerName: undefined, result: null, content: '(Awaiting user permission...)', rawParams: { command: COMMAND }, params: cmdParams });
		if (stage === 'command' || stage === 'done') add(id, { role: 'tool', type: 'success', name: 'run_terminal_cmd', id: 'c1', mcpServerName: undefined, content: OUT, rawParams: { command: COMMAND }, params: cmdParams, result: { result: OUT, resultRaw: OUT, resolveReason: { type: 'done', exitCode: 0 }, terminalId: 't1' } });
		if (stage === 'done') add(id, say(T.done));
		chat.setThreadTitle?.(id, T.title);
		tasks.dark = id;
		return id;
	};
	// the run's state, set after the switch (switching clears a run that has no live request)
	const runState = (id: string, stage: string) => {
		if (stage === 'working') chat._setStreamState(id, { isRunning: 'LLM', interrupt: noInterrupt, llmInfo: { displayContentSoFar: T.tidy.slice(0, Math.ceil(T.tidy.length * .6)), reasoningSoFar: '', toolCallSoFar: null } });
		if (stage === 'command') chat._setStreamState(id, { isRunning: 'LLM', interrupt: noInterrupt, llmInfo: { displayContentSoFar: T.done.slice(0, Math.ceil(T.done.length * .45)), reasoningSoFar: '', toolCallSoFar: null } });
		if (stage === 'approve') chat._setStreamState(id, { isRunning: 'awaiting_user' });
	};
	// the files still waiting for Keep or Discard, as the changes bar reads them
	const pending = (on: boolean) => {
		const before = review.uris;
		review.uris = on ? ['style.css', 'index.html', 'script.js'].map(site) : [];
		review.state = Object.fromEntries(review.uris.map((u: any) => [u.fsPath, { sortedDiffIds: [], isStreaming: false }]));
		review.fire([...before, ...review.uris]);
	};

	// ---- a bigger task: the main agent starts two subagents ----
	const english = () => {
		const id = chat.createThread(); chat._loadedThreadIds.add(id);
		const ask = L('幫網站加上英文版：首頁和關於頁都要。', '帮网站加上英文版：首页和关于页都要。', 'Add an English version of the site: the home page and the About page.');
		add(id, { role: 'user', content: ask, displayContent: ask, selections: [], state });
		add(id, say(L('兩頁可以同時翻，我開兩個子代理分頭處理。', '两页可以同时翻，我开两个子代理分头处理。', 'The two pages can be done at once, so I will start two subagents.')));
		chat.setThreadTitle?.(id, L('網站加上英文版', '网站加上英文版', 'English version of the site'));
		const crew = [
			{ key: 'home', name: L('英文首頁', '英文首页', 'English home page'), task: L('把 index.html 翻成英文，存成 index.en.html，版面不變。', '把 index.html 翻成英文，存成 index.en.html，版面不变。', 'Translate index.html into English as index.en.html, keeping the layout.'), file: 'index.en.html', from: 'index.html' },
			{ key: 'about', name: L('英文關於頁', '英文关于页', 'English About page'), task: L('把 about.html 翻成英文，存成 about.en.html，版面不變。', '把 about.html 翻成英文，存成 about.en.html，版面不变。', 'Translate about.html into English as about.en.html, keeping the layout.'), file: 'about.en.html', from: 'about.html' },
		].map((c, i) => {
			const sub = chat.createThread(); chat._loadedThreadIds.add(sub);
			chat.setThreadTitle?.(sub, c.name);
			add(sub, { role: 'user', content: `${kickoff}${c.task}`, displayContent: c.task, selections: [], state });
			add(sub, say(L('先看原本的頁面。', '先看原本的页面。', 'First, the original page.')));
			read(sub, c.from, 1);
			return { ...c, id: sub, tool: `spawn-${c.key}`, order: i };
		});
		add(id, { role: 'assistant', displayContent: '', reasoning: '', content: [] });
		for (const c of crew) {
			const params = { name: c.name, task: c.task };
			add(id, { role: 'tool', type: 'running_now', name: 'spawn_subagent', id: c.tool, mcpServerName: undefined, params, rawParams: params, result: null, content: '' });
		}
		tasks.english = id;
		const run = () => {
			for (const c of crew) {
				chat._setThreadState(c.id, { subagentInfo: { leadThreadId: id, name: c.name, createdAt: 1000 + c.order, spawnToolId: c.tool, lifecycle: 'open', mode: 'agent', awaited: true, running: true, workStartedAt: now - 48_000 } });
				chat._setStreamState(c.id, { isRunning: 'tool', interrupt: noInterrupt, toolInfo: { toolName: 'edit_file', toolParams: { uri: site(c.file) }, id: `t-${c.key}`, content: '', rawParams: {}, mcpServerName: undefined } });
			}
			const first = crew[0];
			chat._setStreamState(id, { isRunning: 'tool', interrupt: noInterrupt, toolInfo: { toolName: 'spawn_subagent', toolParams: { name: first.name, task: first.task }, id: first.tool, content: '', rawParams: {}, mcpServerName: undefined } });
		};
		return { id, crew, run };
	};

	// the side bar lists conversations by time: the dark-mode task is the one just sent, the English one older
	const order = () => {
		const age: Record<string, number> = {};
		if (tasks.dark) age[tasks.dark] = 20_000;
		if (tasks.english) for (const id of Object.keys(chat.state.allThreads)) {
			const lead = chat.state.allThreads[id]?.state?.subagentInfo?.leadThreadId;
			if (id === tasks.english || lead === tasks.english) age[id] = 6 * 60_000;
		}
		for (const [id, ms] of Object.entries(age)) { const th = chat.state.allThreads[id]; if (th) th.lastModified = new Date(now - ms).toISOString(); }
		chat._setState?.({ allThreads: { ...chat.state.allThreads } });
	};
	// a message sent while the agent works waits in the queue above the composer
	const queue = (id: string) => chat.enqueueQueuedMessage({ threadId: id, text: T.queued });
	return { T, darkMode, runState, pending, english, tasks, order, queue };
};
