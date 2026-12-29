// What the docs' pictures show besides the film's projects: phrases, skills, MCP servers, rules, memories, plans and an
// investigation. Invented data only; the words of each language are in samples.json.
import SAMPLES from './samples.json';
type Lang = keyof typeof SAMPLES;
const DAY = 86_400_000, HOUR = 3_600_000;
const ageOf = (age: string) => parseInt(age, 10) * (age.endsWith('d') ? DAY : age.endsWith('h') ? HOUR : 60_000);

export const PHRASES = [
	{ id: 'p1', name: 'Run dev server', type: 'terminal', content: 'npm run dev' },
	{ id: 'p2', name: 'Review my changes', type: 'send', content: 'Review the uncommitted changes and list risky spots.' },
	{ id: 'p3', name: 'Tests first', type: 'input', content: 'Write the failing test first, then the fix.' },
	{ id: 'p4', name: 'Explain this error', type: 'input', content: 'Explain this error and name its most likely cause.' },
	{ id: 'p5', name: 'Clean install', type: 'terminal', content: 'rm -rf node_modules && npm install' },
];
const SKILLS = [
	...['breezell-design', 'breezell-settings', 'code-security-audit', 'hyperframes', 'media-use', 'office-documents', 'phone-control'].map(name => ({ name, description: '', scope: 'builtin' })),
	{ name: 'release-notes', description: "Write release notes from merged changes in the project's changelog style", scope: 'workspace' },
	{ name: 'api-review', description: 'Review REST endpoint changes for breaking changes and missing tests', scope: 'workspace' },
];
const RULES = '# Project rules\n- Use TypeScript strict mode. Do not add any.\n- Run `pnpm test` after changing files under src/.\n- Keep public API names unchanged unless I ask.\n';
const COMMIT = 'Write the subject in English, imperative mood, at most 72 characters.\nStart with a type: feat, fix, docs, refactor, test or chore.\nAdd a short body only when the change needs explaining.\n';
const NOTES = [['2026-12-18', 'm-01', 'The API server reads its port from PORT and defaults to 8080.'], ['2026-12-20', 'm-02', 'Release notes are written in English first.'], ['2026-12-21', 'm-03', 'Use pnpm, not npm, in this repository.']].map(([date, id, text]) => `<!-- memory-id: ${id} -->\n# ${date}\n${text}\n`).join('\n');
const FILES_OF_PROJECT = ['src/components/Sidebar.vue', 'src/composables/useSidebar.ts', 'src/styles/sidebar.css', 'src/pages/SettingsPage.vue', 'src/main.ts', 'README.md'];

/** The text box of the rules panel is Monaco, which needs a workbench: its text, drawn with the box's own font and colours. */
const models: any[] = [];
/** Writes into the text box made last (the picture's typing). */
export const writeInTextBox = (text: string) => models.at(-1)?.setValue(text);
export const textBox = () => ({
	createChild: () => ({
		createInstance: (_ctor: unknown, host: HTMLElement, options: any = {}) => {
			const box = document.createElement('div');
			box.style.cssText = `position:absolute;inset:0;overflow:hidden;white-space:pre-wrap;padding:${options.padding?.top ?? 10}px ${options.lineDecorationsWidth ?? 12}px;font-family:${options.fontFamily ?? 'inherit'};font-size:${options.fontSize ?? 13}px;line-height:${options.lineHeight || 20}px;color:var(--vscode-editor-foreground);background:var(--vscode-editor-background)`;
			if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
			host.appendChild(box);
			const none = () => ({ dispose() { } });
			return new Proxy({ setModel: (model: any) => { const draw = () => { box.textContent = model.getValue(); }; model.onChange = draw; draw(); }, dispose: () => box.remove(), getLayoutInfo: () => ({ height: host.clientHeight }), getScrollTop: () => 0, getScrollHeight: () => 0, getContentHeight: () => box.scrollHeight } as any, { get: (own, key) => key in own ? own[key as string] : /^on/.test(String(key)) ? none : () => undefined });
		},
		dispose() { },
	}),
	model: (text: string) => { const model: any = { getValue: () => text, setValue: (next: string) => { text = next; model.onChange?.(); }, onDidChangeContent: () => ({ dispose() { } }), dispose() { } }; models.push(model); return model; },
});

export type DocsOpts = { commitModel?: string, group?: boolean, signedOut?: boolean, locked?: number, mode?: string, tab?: string, noMemory?: boolean, textOnlyModel?: boolean };

/** The services' answers for the docs' pictures; called before the page is mounted. */
export const docsServices = ({ lang, set, settings, inert, URI, docs }: { lang: Lang, set: (name: string, value: unknown) => void, settings: any, inert: (own?: object) => any, URI: any, docs: DocsOpts }) => {
	const T = SAMPLES[lang], now = Date.now();
	Object.assign(settings.globalSettings, {
		quickPhrases: PHRASES, favoriteQuickPhraseIds: ['p1', 'p2', 'p3'], chatMode: docs.mode ?? 'agent',
	});
	if (docs.commitModel) { settings.globalSettings.syncSCMToChat = false; settings.modelSelectionOfFeature = { ...settings.modelSelectionOfFeature, SCM: { providerName: 'anthropic', modelName: docs.commitModel } }; }
	const tools = (n: number) => Array.from({ length: n }, (_, i) => ({ name: `tool_${i}`, description: '' }));
	settings.mcpUserStateOfName = { playwright: { isOn: false } };
	set('mcpConfigService', inert({ state: { mcpServerOfName: { github: { status: 'success', tools: tools(26), command: '' }, postgres: { status: 'success', tools: tools(8), command: '' }, playwright: { status: 'offline', tools: [], command: '' } }, error: undefined }, getMCPTools: () => [], onDidChangeState: () => ({ dispose() { } }) }));
	const own = SKILLS.filter(s => s.scope !== 'builtin');
	set('rulesMemoriesService', inert({
		listAllSkills: async () => SKILLS, listWorkspaceSkills: async () => own, listGlobalSkills: async () => [], getWorkspaceRules: async () => RULES, getGlobalRules: async () => '', hasWorkspaceRules: async () => true,
		getWorkspaceMemories: async () => NOTES, getGlobalMemories: async () => '', getMemories: async () => NOTES, hasWorkspaceMemories: async () => true, getWorkspaceCommitPrompt: async () => COMMIT, getGlobalCommitPrompt: async () => '', hasWorkspaceCommitPrompt: async () => true,
		getWorkspaceSkills: async () => null, getGlobalSkills: async () => '', hasWorkspaceSkills: async () => false, workspaceInstructionsTrusted: async () => true, getSkillResources: async () => [],
	}));
	set('sidebarViewStateService', inert({ consumeRulesMemoriesDefaultTab: () => docs.tab ?? 'rules', state: { currentView: 'chat' }, onDidChangeState: () => ({ dispose() { } }) }));
	set('breezellPromptOptimizeService', inert({ optimize: (_id: string, _draft: string, cb: any) => { setTimeout(() => { cb.onText(T.optimize.better); cb.onDone(T.optimize.better); }, 60); return { started: true }; }, abort: () => undefined }));
	set('breezellQuotaService', inert({ getUserInfo: async () => ({ email: 'you@example.com', plan: 'free', tokens: 42.6, modeAccess: { entanglement: docs.locked === undefined ? { enforced: false, unlocked: true, source: null, assistCount: 0, requiredAssists: 5 } : { enforced: true, unlocked: false, source: null, assistCount: docs.locked, requiredAssists: 5 } } }) }));

	const box = textBox();
	set('instantiationService', inert({ createChild: box.createChild, createInstance: () => inert({ file: (folders: any[] = [], o: any = {}) => ({ type: 1, folderQueries: folders.map((f: any) => ({ folder: f.uri })), filePattern: o.filePattern, maxResults: o.maxResults }), text: () => ({ type: 2, folderQueries: [] }) }) }));
	set('modelService', inert({ createModel: (text: string) => box.model(text) }));
	const file = (path: string) => URI.file(`/work/lumen-web/${path}`);
	set('searchService', inert({ fileSearch: async (q: any) => ({ results: FILES_OF_PROJECT.filter(f => !q?.filePattern || f.toLowerCase().includes(String(q.filePattern).toLowerCase().replace(/[*]/g, ''))).map(f => ({ resource: file(f) })), limitHit: false, messages: [] }), textSearch: async () => ({ results: [], limitHit: false, messages: [] }) }));
	const editor = { resource: file(FILES_OF_PROJECT[0]) };
	set('editorService', inert({ getEditors: () => [{ editor }], editors: [editor], visibleEditors: [], activeEditor: undefined }));
	if (!docs.group) set('breezellProjectGroupPageService', inert({ state: () => ({ self: { key: '/work/lumen-web', name: 'lumen-web', env: 'Windows' }, otherGroups: [], openWindows: [], group: undefined }), mergeCheck: () => ({ ok: true }) }));
	set('breezellRecallEmbeddingService', inert({ status: () => ({ state: 'ready' }), onDidChangeStatus: () => ({ dispose() { } }) }));

	// ---- Super Memory
	const nodes = T.memories.map((m: any, i: number) => ({
		id: m.id, path: `/${m.type}/${m.id}`, category: m.type === 'experience' || m.type === 'trajectory' ? 'memory' : m.type, l0: m.title, l1: m.l1, l2: m.l2, hasL2: !!m.l2, priority: m.priority, tags: m.tags, parentDir: '', source: m.source,
		createdAt: now - ageOf(m.age), updatedAt: now - ageOf(m.age), lastAccessedAt: now - ageOf(m.age), lastConfirmedAt: now - ageOf(m.age), accessCount: m.read, confirmationCount: m.confirmed, expiresAt: m.expiresDays ? now + m.expiresDays * DAY : null,
		lifecycleState: m.dormant ? 'dormant' : 'active', syncedToBackend: true, workspaceId: m.resident ? null : '/work/lumen-web', managedBy: m.resident ? 'user' : 'auto',
		metadata: { alwaysInject: !!m.resident, reason: m.reason, ...(['experience', 'trajectory'].includes(m.type) ? { kind: m.type } : {}) }, order: i,
	}));
	const active = nodes.filter((n: any) => n.lifecycleState === 'active');
	const counts = { total: 48, active: 41, dormant: 7, p0: 1, p1: 27, p2: 20, memories: 14, skills: 23, resources: 11, activeMemories: 13, activeSkills: 9, activeExperiences: 6, experiences: 6, trajectories: 8 };
	const typeOf = new Map<any, string>(T.memories.map((m: any) => [m.id, m.type]));
	const index = (category: string, list: any[]) => `viking://${category}/ (${list.length})\n${list.map(n => `[${n.priority}|${new Date(n.createdAt).toISOString().slice(0, 16)}] ${n.tags.map((x: string) => '#' + x).join(' ')}: ${n.l0}`).join('\n')}`;
	set('vikingStoreService', inert({
		onDidChange: () => ({ dispose() { } }), getWorkspaceIdentity: () => ({ workspaceId: '/work/lumen-web', legacyWorkspaceIds: [] }), listWorkspaceIds: async () => ['/work/lumen-web'],
		getStats: async () => ({ total: 48, p0: 1, p1: 27, p2: 20, memories: 14, skills: 23, resources: 11, expiringSoon: 2, expired: 0, unsynced: 0 }), getNodeCounts: async () => counts,
		getInsights: async () => ({ fullCharacters: 42_400, l0Characters: 7_600, freshness: { fresh24h: 9, fresh7d: 17, fresh30d: 15, older: 7 }, topAccessed: [...active].sort((a: any, b: any) => b.accessCount - a.accessCount).slice(0, 4).map((n: any) => ({ id: n.id, l0: n.l0, accessCount: n.accessCount })), expiring: active.filter((n: any) => n.expiresAt && n.expiresAt < now + 8 * DAY).map((n: any) => ({ id: n.id, l0: n.l0, priority: n.priority, expiresAt: n.expiresAt })) }),
		getResidentMemoriesForPrompt: async () => ({ total: 1, entries: [], text: '' }),
		queryNodesPage: async (o: any = {}) => { const items = nodes.filter((n: any) => (!o.lifecycleState || n.lifecycleState === o.lifecycleState) && (!o.priority || n.priority === o.priority) && (!o.nodeType || typeOf.get(n.id) === o.nodeType)); return { items, total: items.length, hasMore: false }; },
		getNode: async (id: string) => nodes.find((n: any) => n.id === id),
		getL0Compact: async () => ({ text: [index('memories', active.filter((n: any) => typeOf.get(n.id) === 'memory')), index('skills', active.filter((n: any) => ['skill', 'experience'].includes(typeOf.get(n.id)!))), index('resources', active.filter((n: any) => typeOf.get(n.id) === 'resource'))].join('\n\n'), memoryEntries: [] }),
	}));
	set('skynetService', inert({ allowed: async () => false }));
	set('terminalPreviewService', inert({ detectedUrls: [{ url: 'http://localhost:5173/', terminalName: 'npm run dev' }], onDidChangeUrls: () => ({ dispose() { } }) }));
	if (docs.signedOut) set('IAuthenticationService', inert({ getSessions: async () => [] }));
	set('vikingEmbeddingSyncService', inert({ spentQuota: () => undefined, refreshQuota: async () => undefined, onDidChangeQuota: () => ({ dispose() { } }) }));
	set('breezellProjectIdentityService', inert({ sharedMemoryWorkspaces: () => new Map(), onDidChange: () => ({ dispose() { } }), memoryProjects: () => [], memoryIdsOfProjectKey: () => [] }));
	set('capabilityService', inert({ gateCustomProvider: async () => ({ allowed: true, reason: 'ok', plan: 'free' }), gateSuperMemory: async () => docs.noMemory ? { allowed: false, reason: 'plan_required', plan: 'free' } : { allowed: true, reason: 'ok', plan: 'pro' }, onDidChange: () => ({ dispose() { } }) }));
};

/** The conversations the pictures show; each returns the conversation's id. */
export const docsScenes = ({ lang, chat, URI }: { lang: Lang, chat: any, URI: any }) => {
	const T = SAMPLES[lang], now = Date.now();
	const state = { stagingSelections: [], isBeingEdited: false };
	const noInterrupt = Promise.resolve(() => { });
	const add = (id: string, m: unknown) => chat._addMessageToThread(id, m);
	const user = (text: string, more: object = {}) => ({ role: 'user', content: text, displayContent: text, selections: [], state, ...more });
	const say = (text: string) => ({ role: 'assistant', displayContent: text, reasoning: '', content: [{ type: 'text', text }] });
	const open = () => { const id = chat.createThread(); chat._loadedThreadIds.add(id); chat.switchToThread?.(id); return id; };
	const talk = (p: { ask: string, say?: string }, more: object = {}) => { const id = open(); add(id, user(p.ask, more)); if (p.say) add(id, say(p.say)); return id; };
	const fields = (id: string, patch: object) => { chat.state.allThreads[id] = { ...chat.state.allThreads[id], ...patch }; chat._setState?.({ allThreads: { ...chat.state.allThreads } }); };
	const usage = (id: string, breakdown: any, budget = 200_000) => fields(id, { tokenUsage: { usedTokens: Object.values(breakdown).reduce((a: number, b: any) => a + b, 0), budgetTokens: budget, messageCount: 2, source: 'api', breakdown } });
	const entry = (id: string, source: string) => { const m = T.memories.find((x: any) => x.id === id) as any; return { id, l0: m.title, l1: m.l1, priority: m.priority, source, contextType: m.type === 'experience' ? 'experience' : m.type, scopeOrigin: m.resident ? 'global' : 'workspace', detailTier: 'l1', scoreBand: source === 'resident' ? undefined : 'high' }; };
	const snapshot = (id: string, turnId: string, ids: string[]) => {
		const entries = ids.map((x, i) => entry(x, i === 0 ? 'resident' : 'relevant')), relevant = entries.length - 1;
		const of = (key: string, value: string) => entries.filter((x: any) => x[key] === value).length;
		return { version: 2, status: 'complete', snapshotId: `s-${turnId}`, capturedAt: now - 60_000, workspaceId: '/work/lumen-web', threadId: id, turnId, mode: 'agent', queryHash: '', storeRevision: 1, candidateCount: entries.length, entries, inventoryChars: 1200, residentCount: 1, residentChars: 90, residentTotal: 1, omittedResidentCount: 0, relevantCount: relevant, relevantChars: 700, omittedRelevantCount: 0, dynamicCount: relevant, dynamicChars: 700, omittedDynamicCount: 0, formattingChars: 40, totalChars: 1640, estimatedTokens: 410, tokenCountEstimated: true,
			budgets: { residentChars: 4000, dynamicChars: 6000, dynamicEntries: 8 }, contextTypeCounts: { memory: of('contextType', 'memory'), resource: 0, skill: of('contextType', 'skill'), experience: of('contextType', 'experience') }, scopeCounts: { global: of('scopeOrigin', 'global'), workspace: of('scopeOrigin', 'workspace') }, omissions: [] };
	};
	const recalled = (p: { ask: string, say: string }, ids: string[]) => { const id = open(), turnId = 't-1'; add(id, user(p.ask, { turnId, timestamp: now - 60_000, recalledMemories: ids.map((x, i) => entry(x, i === 0 ? 'resident' : 'relevant')), memoryInjection: snapshot(id, turnId, ids) })); add(id, say(p.say)); return id; };
	const causal = (stage: 'verify' | 'resolved') => {
		const c = T.causal, resolved = stage === 'resolved';
		const hypotheses = c.hypotheses.map((h: any) => ({ id: h.id, description: h.text, status: resolved && h.status === 'testing' ? 'confirmed' : h.status, killCriterion: h.kill, lesson: h.lesson || undefined, createdAtTurn: 2, lastTouchedTurn: 4 }));
		return { schemaVersion: 2, episodeId: 'e1', phase: resolved ? 'CONVERGE' : 'INTERVENE', stage: resolved ? 'resolved' : 'verify', target: c.target, symptom: '', doneCriteria: c.done, rootCause: c.root, mechanism: c.mechanism, counterfactual: c.counterfactual, confidence: { level: resolved ? 'HIGH' : 'MEDIUM', history: ['LOW', 'LOW→MEDIUM', ...(resolved ? ['MEDIUM→HIGH'] : [])] },
			hypotheses, evidenceLog: c.evidence.map((e: any) => ({ tier: e.tier, content: e.text, turn: e.turn, sourceTool: e.tool || undefined, origin: 'model' })), causalGraph: c.edges.map((e: string[]) => e.join(' → ')).join('\n'), causalGraphEdges: c.edges.map(([from, to]: string[]) => ({ from, to })),
			fix: resolved ? c.fix : undefined, verify: resolved ? c.verify : undefined, pendingPrediction: resolved ? undefined : { intervention: c.fix, prediction: c.predict, madeAtTurn: 4 }, turnCount: resolved ? 6 : 4, stuckTurns: 0, revision: 4,
			completion: { status: resolved ? 'resolved' : 'investigating', requiredAuthority: 'machine', requirement: 'test', modifiedArtifacts: resolved ? ['src/tasks.ts'] : [], verifiedArtifacts: resolved ? ['src/tasks.ts'] : [], ...(resolved ? { verifiedBy: 'machine', verifiedCheck: 'test', verificationSufficient: true } : {}) }, facts: { runningToolIds: [], successfulToolIds: [], failedToolIds: [], editedFiles: [], passedValidations: [], failedValidations: [], failedInterventionIds: [], revertedInterventionIds: [], interventions: [] } };
	};
	const picture = (canvasText: string[]) => {
		const c = document.createElement('canvas'); c.width = 720; c.height = 440; const g = c.getContext('2d')!;
		g.fillStyle = '#1b1d23'; g.fillRect(0, 0, 720, 440); g.fillStyle = '#2a2d35'; g.fillRect(0, 0, 720, 40);
		g.font = '20px Consolas, monospace'; canvasText.forEach((line, i) => { g.fillStyle = i === 1 ? '#f1707b' : '#c9ced8'; g.fillText(line, 28, 92 + i * 38); });
		return { type: 'Image', base64: c.toDataURL('image/png').split(',')[1], mimeType: 'image/png', name: 'screenshot.png' };
	};
	const SCREEN = ['$ npm start', "Error: Cannot find module './config.json'", '    at loadConfig (src/config.ts:4:18)', '    at main (src/index.ts:9:3)', "  code: 'MODULE_NOT_FOUND'"];
	return {
		T, talk, open, usage, write: writeInTextBox,
		start: () => { const id = talk(T.start); usage(id, { systemPrompt: 9_800, tools: 14_600, rules: 1_200, memories: 600, skills: 2_100, mcp: 3_400, subagents: 0, conversation: 62_500 }); return id; },
		done: () => talk(T.done), window: () => talk(T.window), answer: () => talk(T.chat), analyze: () => talk(T.analyze),
		busy: () => { const id = talk({ ask: T.queue.ask }); chat._setStreamState(id, { isRunning: 'LLM', interrupt: noInterrupt, llmInfo: { displayContentSoFar: T.queue.say, reasoningSoFar: '', toolCallSoFar: null } }); for (const text of T.queue.waiting) chat.enqueueQueuedMessage({ threadId: id, text }); return id; },
		plan: () => {
			const id = talk(T.plan);
			const steps = ['SettingsPage.vue', 'theme.ts', 'main.css', 'settings.store.ts', 'SettingsPage.spec.ts'].map(step => ({ step, status: 'pending' }));
			const params = { title: T.plan.title, summary: T.plan.summary, explanation: T.plan.summary, plan: steps, references: [] };
			add(id, { role: 'tool', type: 'success', name: 'update_plan', id: 'plan1', mcpServerName: undefined, planUpdateContext: 'plan_card', params, rawParams: params, content: 'ok', result: { ...params, planFileName: 'dark-mode-toggle.plan.md', planFileDisplayName: 'dark-mode-toggle.plan.md', planFileUri: URI.file('/work/lumen-web/.breezell/plans/dark-mode-toggle.plan.md') } });
			return id;
		},
		planSwitch: () => { const id = talk(T.planSwitch); const params = { reason: T.planSwitch.reason }; add(id, { role: 'tool', type: 'success', name: 'plan_mode_switch', id: 'sw1', mcpServerName: undefined, params, rawParams: params, content: '', result: {} }); chat._setStreamState(id, { isRunning: 'awaiting_user' }); return id; },
		causal: (stage: 'verify' | 'resolved') => { const id = talk(T.causal); const snapshot = causal(stage), put = () => fields(id, { state: { ...chat.state.allThreads[id].state, causalState: snapshot, causalRuntime: { snapshot, episodeHistory: [], events: [] } } }); put(); setTimeout(put, 400); return id; },
		hello: () => recalled(T.hello, ['m1']), recall: () => recalled(T.recall, ['m1', 'm2', 'm3']),
		context: () => { const id = open(); T.turns.slice().reverse().forEach((t: any, i: number) => { const turnId = `t-${i + 1}`; add(id, user(t.text, { turnId, timestamp: now - (3 - i) * 40 * 60_000, memoryInjection: { ...snapshot(id, turnId, i === 2 ? ['m1', 'm2', 'm3'] : ['m1']), status: t.state } })); for (let r = 0; r < t.replies; r++) add(id, say(T.start.say)); }); return id; },
		visionAsked: () => { const id = open(); add(id, user(T.vision.ask, { selections: [picture(SCREEN)] })); add(id, say(T.vision.say)); return id; },
		attach: (id: string) => chat.addStagingSelection(id, picture(SCREEN)),
	};
};
