// The invented projects, conversations and repository the film shows. Nothing here comes from real use.
type Lang = 'zh-TW' | 'zh' | 'en';
export const demo = ({ lang, chat, URI, kickoff, events }: any) => {
	const L = (tw: string, cn: string, en: string) => lang === 'zh-TW' ? tw : lang === 'zh' ? cn : en;
	const now = Date.now(), min = 60_000, hour = 60 * min;
	const state = { stagingSelections: [], isBeingEdited: false };
	const noInterrupt = Promise.resolve(() => { });
	const uri = (p: string) => URI.file('/work/lumen-web/' + p);
	const user = (text: string) => ({ role: 'user', content: text, displayContent: text, selections: [], state });
	const say = (text: string) => ({ role: 'assistant', displayContent: text, reasoning: '', content: [{ type: 'text', text }] });
	const blank = () => ({ role: 'assistant', displayContent: '', reasoning: '', content: [] });
	const add = (id: string, m: unknown) => chat._addMessageToThread(id, m);
	const stamp = (id: string, ageMs: number) => { const t = chat.state.allThreads[id]; if (t) t.lastModified = new Date(now - ageMs).toISOString(); };
	const ages = new Map<string, number>();
	const loaded = (id: string) => { chat._loadedThreadIds.add(id); return id; };
	const restamp = () => { for (const [id, age] of ages) stamp(id, age); chat._setState?.({ allThreads: { ...chat.state.allThreads } }); };
	const thread = (title: string, ageMs: number) => { const id = loaded(chat.createThread()); chat.setThreadTitle(id, title); ages.set(id, ageMs); return id; };
	const read = (id: string, file: string, n: number) => add(id, { role: 'tool', type: 'success', name: 'read', id: `r-${id}-${n}`, params: { uri: uri(file), startLine: null, endLine: null, pageNumber: 1 }, rawParams: { uri: `/work/lumen-web/${file}` }, result: { fileContents: 'export {}', totalFileLen: 9, totalNumLines: 1, hasNextPage: false, uri: uri(file) }, content: 'export {}' });
	const edit = (id: string, file: string, n: number) => add(id, { role: 'tool', type: 'success', name: 'edit_file', id: `e-${id}-${n}`, params: { uri: uri(file) }, rawParams: { uri: `/work/lumen-web/${file}` }, result: { lintErrors: [] }, content: 'ok' });

	for (const [title, age] of [[L('修正登入逾時', '修复登录超时', 'Fix the sign-in timeout'), 26 * hour], [L('升級建置工具', '升级构建工具', 'Upgrade the build tools'), 5 * hour]] as const) {
		const id = thread(title, age); add(id, user(title)); add(id, say(L('處理好了。', '处理好了。', 'Done.')));
	}
	const lead = thread(L('重新設計結帳流程', '重新设计结账流程', 'Redesign the checkout flow'), 2 * min);
	const ask = L('重新設計結帳流程：付款失敗要能重試，手機版要一頁完成，並補上測試。', '重新设计结账流程：付款失败要能重试，手机版要一页完成，并补上测试。', 'Redesign the checkout: failed payments can be retried, mobile fits on one page, and add tests.');
	add(lead, user(ask));
	add(lead, say(L('我把工作拆成三份，讓三個子代理同時進行。', '我把工作拆成三份，让三个子代理同时进行。', 'I split this into three pieces, with three subagents working at the same time.')));

	const crew = [
		{ key: 'pay', name: L('付款重試', '付款重试', 'Payment retry'), task: L('在 src/checkout/retry.ts 加上付款失敗的重試，保留原本的錯誤訊息。', '在 src/checkout/retry.ts 加上付款失败的重试，保留原本的错误信息。', 'Add retries for failed payments in src/checkout/retry.ts and keep the existing error messages.'), file: 'src/checkout/retry.ts', tool: 'edit_file', steps: 12, ms: 92_000, files: ['src/checkout/retry.ts', 'src/api/orders.ts'], report: L('付款失敗會自動重試兩次，仍失敗時顯示原本的錯誤。測試通過。', '付款失败会自动重试两次，仍失败时显示原本的错误。测试通过。', 'Failed payments retry twice, then show the original error. Tests pass.') },
		{ key: 'ui', name: L('手機版結帳頁', '手机版结账页', 'Mobile checkout'), task: L('把手機版結帳改成一頁完成，沿用現有元件。', '把手机版结账改成一页完成，沿用现有组件。', 'Make mobile checkout a single page, using the existing components.'), file: 'src/checkout/Summary.tsx', tool: 'read', steps: 18, ms: 131_000, files: ['src/checkout/Summary.tsx', 'src/checkout/PaymentForm.tsx', 'src/styles/checkout.css'], report: L('手機版三個步驟合成一頁，桌面版不受影響。', '手机版三个步骤合成一页，桌面版不受影响。', 'The three mobile steps are now one page. Desktop is unchanged.') },
		{ key: 'test', name: L('結帳測試', '结账测试', 'Checkout tests'), task: L('為結帳流程補上端對端測試，涵蓋付款失敗與重試。', '为结账流程补上端到端测试，涵盖付款失败与重试。', 'Add end-to-end checkout tests, covering failed payments and retries.'), file: 'tests/checkout.spec.ts', tool: 'run_terminal_cmd', steps: 9, ms: 74_000, files: ['tests/checkout.spec.ts'], report: L('新增 6 個測試，全部通過。', '新增 6 个测试，全部通过。', 'Added 6 tests, all passing.') },
	].map((c, i) => {
		const id = loaded(chat.createThread());
		chat.setThreadTitle(id, c.name); ages.set(id, (i + 1) * 40_000);
		add(id, { ...user(`${kickoff}${c.task}`), displayContent: c.task });
		add(id, say(L('先看現有的程式。', '先看现有的代码。', 'First, the existing code.')));
		read(id, 'src/checkout/PaymentForm.tsx', 1); read(id, c.file, 2);
		add(id, say(L('接著修改。', '接着修改。', 'Now the change.')));
		edit(id, c.file, 3);
		return { ...c, id, tool_id: `spawn-${c.key}`, order: i };
	});
	const params = (c: any) => ({ name: c.name, task: c.task });
	const info = (c: any, extra: object) => chat._setThreadState(c.id, { subagentInfo: { leadThreadId: lead, name: c.name, createdAt: 1000 + c.order, spawnToolId: c.tool_id, lifecycle: 'open', mode: 'agent', ...extra } });
	const stream = (c: any) => chat._setStreamState(c.id, { isRunning: 'tool', interrupt: noInterrupt, toolInfo: c.tool === 'run_terminal_cmd'
		? { toolName: 'run_terminal_cmd', toolParams: { command: 'npm test -- checkout' }, id: `t-${c.key}`, content: '', rawParams: {}, mcpServerName: undefined }
		: { toolName: c.tool, toolParams: { uri: uri(c.file) }, id: `t-${c.key}`, content: '', rawParams: {}, mcpServerName: undefined } });
	const leadRows = () => chat.state.allThreads[lead].messages as any[];
	const dropRows = () => { const t = chat.state.allThreads[lead]; const keep = t.messages.filter((m: any) => m.role === 'checkpoint' || (m.role === 'user') || (m.role === 'assistant' && m.displayContent && m.displayContent === t.messages.find((x: any) => x.role === 'assistant')?.displayContent)); chat._setState?.({ allThreads: { ...chat.state.allThreads, [lead]: { ...t, messages: keep } } }); };
	const ready = () => { for (const id of Object.keys(chat.state.allThreads)) chat._loadedThreadIds.add(id); };
	const working = () => {
		ready(); dropRows(); add(lead, blank());
		for (const c of crew) { info(c, { awaited: true, running: true, workStartedAt: now - 70_000 }); add(lead, { role: 'tool', type: 'running_now', name: 'spawn_subagent', id: c.tool_id, params: params(c), rawParams: params(c), result: null, content: '' }); stream(c); }
		const first = crew[0]; restamp();
		chat._setStreamState(lead, { isRunning: 'tool', interrupt: noInterrupt, toolInfo: { toolName: 'spawn_subagent', toolParams: params(first), id: first.tool_id, content: '', rawParams: params(first), mcpServerName: undefined } });
	};
	const finished = () => {
		ready(); dropRows(); add(lead, blank());
		for (const c of crew) {
			chat._setStreamState(c.id, undefined);
			info(c, { lastWork: { startedAt: now - c.ms, endedAt: now, steps: c.steps, files: c.files.length, outcome: 'report' } });
			add(c.id, say(c.report));
			add(lead, { role: 'tool', type: 'success', name: 'spawn_subagent', id: c.tool_id, params: params(c), rawParams: params(c), result: { subagentThreadId: c.id, name: c.name, text: '', outcome: 'report', report: c.report, files: c.files }, content: c.report });
		}
		restamp();
		chat._setStreamState(lead, { isRunning: 'LLM', interrupt: noInterrupt, llmInfo: { displayContentSoFar: L('三份都完成了，我再跑一次完整測試確認。', '三份都完成了，我再跑一次完整测试确认。', 'All three are done. One full test run to confirm.'), reasoningSoFar: '', toolCallSoFar: null } });
	};

	const otherA = thread(L('加上速率限制', '加上速率限制', 'Add rate limiting'), 9 * min);
	add(otherA, user(L('為公開 API 加上速率限制，超過時回傳 429。', '为公开 API 加上速率限制，超过时返回 429。', 'Add rate limiting to the public API and answer 429 past the limit.')));
	add(otherA, say(L('已加在閘道層，每個金鑰每分鐘 120 次。要不要也限制匿名請求？', '已加在网关层，每个密钥每分钟 120 次。要不要也限制匿名请求？', 'Done at the gateway: 120 requests per minute per key. Should anonymous requests be limited too?')));
	chat._ephemeralThreadIds.add(otherA); ages.delete(otherA);
	const otherSent = (text: string) => {
		add(otherA, user(text)); add(otherA, say(L('好，匿名請求也加上限制。', '好，匿名请求也加上限制。', 'OK, limiting anonymous requests too.')));
		chat._setStreamState(otherA, { isRunning: 'tool', interrupt: noInterrupt, toolInfo: { toolName: 'edit_file', toolParams: { uri: URI.file('/work/lumen-api/src/gateway.ts') }, id: 't-other', content: '', rawParams: {}, mcpServerName: undefined } });
	};
	const history = () => [
		{ key: 'api', uri: 'file:///work/lumen-api', workspaceId: 'w-api', name: 'lumen-api', env: '', lastModifiedMs: now - 9 * min, rows: [
			{ id: 'api-1', title: L('加上速率限制', '加上速率限制', 'Add rate limiting'), lastModifiedMs: now - 9 * min, pinned: false },
			{ id: 'api-2', title: L('最佳化訂單查詢', '优化订单查询', 'Speed up order queries'), lastModifiedMs: now - 3 * hour, pinned: false },
		] },
		{ key: 'notes', uri: 'file:///work/field-notes', workspaceId: 'w-notes', name: 'field-notes', env: 'WSL: Ubuntu', lastModifiedMs: now - 40 * min, rows: [
			{ id: 'notes-1', title: L('離線同步', '离线同步', 'Offline sync'), lastModifiedMs: now - 40 * min, pinned: false },
			{ id: 'notes-2', title: L('匯出成 PDF', '导出成 PDF', 'Export to PDF'), lastModifiedMs: now - 7 * hour, pinned: false },
		] },
	];

	// The repository of lumen-web, as the Git panel's source gives it.
	const K = (f: string) => `file:///work/lumen-web/${f}`;
	const res = (file: string, letter: string, menu = 'r') => { const name = file.split('/').pop()!; return { key: K(file), name, folder: file.slice(0, Math.max(0, file.length - name.length - 1)), letter, color: letter === 'U' ? 'gitDecoration.untrackedResourceForeground' : letter === 'A' ? 'gitDecoration.addedResourceForeground' : 'gitDecoration.modifiedResourceForeground', menu, contextValue: menu }; };
	const convoFiles = ['src/checkout/retry.ts', 'src/api/orders.ts', 'src/checkout/Summary.tsx', 'src/checkout/PaymentForm.tsx', 'src/styles/checkout.css', 'tests/checkout.spec.ts'];
	let gitMode = 'normal';
	const gitState = () => ({ hasFolder: true, menus: { g: { inline: [], context: [] }, r: { inline: [], context: [] } }, repositories: [{
		id: 'scm0', name: 'lumen-web', git: true, canCommit: true,
		input: { value: L('結帳：付款失敗可重試，手機版一頁完成', '结账：付款失败可重试，手机版一页完成', 'Checkout: retry failed payments, one-page mobile'), placeholder: 'Message', enabled: true, visible: true },
		status: [{ title: '$(git-branch) main*', tooltip: 'main', command: 'git.checkout' }, { title: '$(sync) 0↓ 2↑', tooltip: 'Synchronize Changes', command: 'git.sync' }],
		title: [{ id: 'git.commit', label: 'Commit', icon: 'check' }],
		groups: [
			...(gitMode === 'conflict' ? [{ id: 'merge', label: 'Merge Changes', total: 1, menu: 'g', resources: [{ ...res('src/api/orders.ts', 'C'), color: 'gitDecoration.conflictingResourceForeground' }] }] : []),
			{ id: 'index', label: 'Staged Changes', total: 2, menu: 'g', resources: [res('src/checkout/retry.ts', 'M'), res('src/api/orders.ts', 'M')] },
			{ id: 'workingTree', label: 'Changes', total: 5, menu: 'g', resources: [res('src/checkout/Summary.tsx', 'M'), res('src/checkout/PaymentForm.tsx', 'M'), res('src/styles/checkout.css', 'M'), res('docs/roadmap.md', 'M')] },
			{ id: 'untracked', label: 'Untracked Changes', total: 1, menu: 'g', resources: [res('tests/checkout.spec.ts', 'U')] },
		],
		changelists: [{ id: lead, title: L('重新設計結帳流程', '重新设计结账流程', 'Redesign the checkout flow'), keys: convoFiles.map(K) }],
	}] });
	const c = (hash: string, parents: string[], ago: number, author: string, subject: string, refs: string[] = []) => ({ hash: hash.padEnd(8, '0'), parents: parents.map(p => p.padEnd(8, '0')), author, email: 'dev@lumen.example', date: Math.floor((now - ago) / 1000), refs, subject });
	const log = [
		c('a7', ['a6', 'b3'], 40 * min, 'Mika', L('合併：訂單頁重構', '合并：订单页重构', 'Merge: order page refactor'), ['HEAD -> main', 'origin/main']),
		c('b3', ['b2'], 2 * hour, 'Ren', L('訂單頁改用共用表格', '订单页改用共用表格', 'Order page uses the shared table'), ['feature/orders']),
		c('a6', ['a5'], 3 * hour, 'Mika', L('修正登入逾時', '修复登录超时', 'Fix the sign-in timeout')),
		c('b2', ['a4'], 5 * hour, 'Ren', L('抽出訂單狀態元件', '抽出订单状态组件', 'Extract the order status component')),
		c('a5', ['a4'], 7 * hour, 'Aki', L('升級建置工具', '升级构建工具', 'Upgrade the build tools')),
		c('a4', ['a3', 'd2'], 26 * hour, 'Mika', L('合併：搜尋建議', '合并：搜索建议', 'Merge: search suggestions'), ['v2.3.0']),
		c('d2', ['d1'], 28 * hour, 'Aki', L('搜尋框加上鍵盤操作', '搜索框加上键盘操作', 'Keyboard support in the search box')),
		c('a3', ['a2'], 30 * hour, 'Ren', L('商品頁載入更快', '商品页加载更快', 'Faster product pages')),
		c('d1', ['a2'], 34 * hour, 'Aki', L('搜尋建議第一版', '搜索建议第一版', 'First version of search suggestions')),
		c('a2', ['a1'], 50 * hour, 'Mika', L('購物車記住選項', '购物车记住选项', 'The cart remembers options')),
		c('a1', [], 72 * hour, 'Mika', L('首頁改版', '首页改版', 'New home page')),
	];
	const hunks = { path: 'src/checkout/retry.ts', binary: false, staged: [{ id: 'h1', header: '@@ -8,6 +8,9 @@ export async function pay(order)', added: 3, removed: 1, lines: ['   const card = order.card', '-  return charge(card, order.total)', '+  return withRetry(() => charge(card, order.total), {', '+    attempts: 3,', '+  })'], more: 0 }], unstaged: [{ id: 'h2', header: '@@ -31,4 +34,6 @@ function backoff(n)', added: 2, removed: 0, lines: ['   const base = 400', '+  // wait longer after each failure', '+  return base * 2 ** n'], more: 0 }] };
	const answers = (q: any) => q.kind === 'log' ? { commits: log.slice(q.skip, q.skip + q.limit), hasMore: false } : q.kind === 'commit' ? { ...log.find(x => x.hash === q.hash), committer: 'Mika', committedDate: 0, message: log.find(x => x.hash === q.hash)?.subject, files: [{ status: 'M', path: 'src/orders/OrderTable.tsx' }, { status: 'A', path: 'src/orders/StatusBadge.tsx' }], moreFiles: 0 } : q.kind === 'hunks' ? hunks : q.kind === 'messages' ? [] : q.kind === 'stashes' ? { stashes: [{ ref: 'stash@{0}', index: 0, date: Math.floor((now - 2 * hour) / 1000), branch: 'main', message: L('未完成的首頁實驗', '未完成的首页实验', 'Unfinished home page experiment') }] } : q.kind === 'stashFiles' ? { ref: 'stash@{0}', files: [{ status: 'M', path: 'src/home/Hero.tsx' }] } : undefined;
	const gitSource = () => { const listeners = new Set<() => void>(); return { phase: 'ready', state: gitState(), error: undefined, onDidChange: (f: () => void) => { listeners.add(f); return { dispose: () => listeners.delete(f) }; }, perform: async () => { }, openChanges: async () => { }, openFileDiff: async () => { }, query: async (_r: string, q: any) => answers(q), run: async () => ({ ok: true }), retry() { }, dispose() { } }; };

	restamp(); chat.switchToThread?.(lead);
	return { lead, crew, otherA, history, otherStatus: (id: string) => id === 'api-1' ? 'working' : id === 'notes-1' ? 'waiting' : undefined, openOther: async () => otherA, working, finished, ready, otherSent, streams: () => crew.forEach(stream), gitConflict: () => { gitMode = 'conflict'; }, gitSource, L, events };
};
