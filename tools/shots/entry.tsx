// The real Agents page of Breezell over faked services and invented projects, for filming.
import { AgentsPage } from '@b/browser/react/src2/sidebar-tsx/AgentsPage.tsx';
import { mountFnGenerator } from '@b/browser/react/src2/util/mountFnGenerator.tsx';
import { BreezellTooltip } from '@b/browser/react/src2/breezell-tooltip/BreezellTooltip.tsx';
import { ChatThreadService } from '@b/browser/chatThread/chatThreadServiceImpl.ts';
import { AccountSignIns } from '@b/browser/accountSignIns.ts';
import { resolvePluginUi } from '@b/common/breezellPluginUi.ts';
import { defaultGlobalSettings, defaultSettingsOfProvider } from '@b/common/breezellSettingsTypes.ts';
import { SUBAGENT_KICKOFF_PREFIX } from '@b/common/subagentThread.ts';
import { URI } from '@vs/base/common/uri.ts';
import { getCodiconFontCharacters } from '@vs/base/common/codiconsUtil.ts';
import '@vs/base/common/codicons.ts';
import React from 'react';
import { t as translate } from '@b/browser/react/src2/util/i18n.ts';
import { ChatThreadBindingContext } from '@b/browser/react/src2/util/services.tsx';
import { SidebarChat } from '@b/browser/react/src2/sidebar-tsx/SidebarChat.tsx';
import { ProjectGroupPage } from '@b/browser/react/src2/sidebar-tsx/ProjectGroupPage.tsx';
import { BoxSettingsPage } from '@b/browser/react/src2/breezell-settings-tsx/BoxSettingsPage.tsx';
import { CollabPreferenceCard } from '@b/browser/react/src2/breezell-settings-tsx/CollabPreferenceCard.tsx';
import { NewUserTourOverlay } from '@b/browser/newUserTourOverlay.ts';
import { NEW_USER_TOUR_STEPS } from '@b/common/newUserTour.ts';
import { BOX_REQUESTED_SECTION_KEY } from '@b/common/boxNavigation.ts';
import { titleBar, sideEditor, CONFIG_FILE, chatTitle, menus, toast } from './chrome.ts';
import { demo } from './demo.ts';
import { fresh } from './fresh.ts';
import { ep04, FILES, COMMAND } from './ep04.ts';
import { docsServices, docsScenes, type DocsOpts } from './docs.ts';
import { RulesMemories } from '@b/browser/react/src2/rules-memories-tsx/RulesMemories.tsx';
import { BreezellOnboarding } from '@b/browser/react/src2/breezell-onboarding/BreezellOnboarding.tsx';

type Lang = 'en' | 'zh' | 'zh-TW' | 'ja' | 'ko' | 'es' | 'pt-BR' | 'ru';
// Box reads dozens of services the film has no use for: there, whatever is not faked answers with this.
let lenient = false;
const absent = (thenable: boolean): any => {
	const self: any = new Proxy(() => { }, {
		get(_t, key) {
			if (key === Symbol.toPrimitive) return () => '';
			if (key === Symbol.iterator) return function* () { };
			if (key === 'then') return thenable ? (done: any) => { const value = done?.(quiet); return Promise.resolve(value); } : undefined;
			if (key === 'catch' || key === 'finally') return thenable ? () => Promise.resolve(quiet) : self;
			if (key === 'length' || key === 'size') return 0;
			if (key === 'toJSON' || typeof key === 'symbol') return undefined;
			return self;
		},
		apply: () => nothing, has: () => false,
	});
	return self;
};
const quiet: any = absent(false);
const nothing: any = absent(true);
const inert = (own: Record<string, any> = {}) => {
	const made = new Map<PropertyKey, unknown>();
	return new Proxy(own, {
		get(target, key) {
			if (key in target) return target[key as string];
			if (typeof key === 'symbol' || key === 'then' || key === 'toJSON') return undefined;
			if (lenient) return nothing;
			if (!made.has(key)) made.set(key, /^onDid|^onWill|^on[A-Z]/.test(String(key)) ? () => ({ dispose() { } }) : /^(list|getAll|find|sorted)/.test(String(key)) ? () => [] : () => undefined);
			return made.get(key);
		},
	});
};
const emitter = () => { const set = new Set<(v?: any) => void>(); const event = (f: (v?: any) => void) => { set.add(f); return { dispose: () => set.delete(f) }; }; return { event, fire: (v?: any) => [...set].forEach(f => f(v)) }; };

const iconStyles = () => { const style = document.createElement('style'); style.textContent = Object.entries(getCodiconFontCharacters()).map(([id, code]) => `.codicon-${id}:before{content:"\\${(code as number).toString(16)}"}`).join('\n'); document.head.appendChild(style); };
const opt = (providerName: string, names: string[]) => names.map(modelName => ({ name: modelName, selection: { providerName, modelName } }));
const MODEL_OPTIONS = [
	...opt('breezell', ['GPT 6.2 Sol', 'GPT 6.2 Astra', 'Claude Fable 5.2', 'Claude Mythos 5.2', 'Claude Opus 5.5', 'Gemini 4 Hydrogen', 'DeepSeek V4.1 Flash']),
	...opt('openAiCodex', ['gpt-6.2-sol', 'gpt-6.2-astra', 'gpt-6.1-sol', 'gpt-6.1-terra']), ...opt('copilot', ['gpt-6.2-sol', 'gpt-6.2-astra', 'claude-sonnet-5']),
	...opt('openAI', ['gpt-6.2-astra', 'gpt-6.2-sol', 'gpt-6.1-sol']), ...opt('microsoftAzure', ['gpt-6.2-astra', 'gpt-6.2-sol']), ...opt('openRouter', ['openai/gpt-6.2-sol', 'openai/gpt-6.2-astra', 'qwen/qwen4-max', 'tencent/hy4-flash']), ...opt('aihubmix', ['gpt-6.2-sol', 'gpt-6.2-astra']),
];
const AUTO = { 'GPT 6.2 Sol': { modes: ['price', 'stable'], firstTokenSeconds: 60, price: { input: 0.1, output: 0.5 } }, 'GPT 6.2 Astra': { modes: ['price', 'stable'], firstTokenSeconds: 60, price: { input: 0.4, output: 2 } } };
type Opts = { chatTitle?: boolean, docs?: DocsOpts, scene?: string, stage?: string, textOnly?: boolean, group?: string, chatOnly?: string, mount?: 'agents' | 'group' | 'box' | 'collab' | 'onboarding' | 'rules', section?: string, side?: boolean, sidebar?: number, collapsed?: boolean, scenario?: 'fresh' | 'demo' | 'byok' | 'project', wsl?: boolean, byok?: 'before' | 'after', pick?: 'anthropic' | 'relay' | 'deepseek', relay?: 'nick' | 'url' | 'filled' | 'anthropic' | 'tested' | 'models', plan?: string, theme?: 'light' | 'dark', chrome?: boolean, relayFormat?: 'openai' | 'anthropic', fetchList?: string[], failModel?: string, oauth?: 'out' | 'pending' | 'in' };
export const boot = (lang: Lang, opts: Opts = {}) => {
	lenient = opts.mount === 'box';
	iconStyles();
	// the fonts Breezell shows on Windows: Segoe UI, and the system's CJK UI font for the language
	const cjk = ({ zh: '"Microsoft YaHei UI"', 'zh-TW': '"Microsoft JhengHei UI"', ja: '"Yu Gothic UI"', ko: '"Malgun Gothic"' } as Record<string, string>)[lang] ?? '"Microsoft YaHei UI"';
	document.documentElement.style.setProperty('--vscode-font-family', `"Segoe WPC","Segoe UI",${cjk},sans-serif`);
	const dark = opts.theme !== 'light';
	(document.getElementById('theme-vars') as HTMLLinkElement).href = dark ? '/theme-dark.css' : '/theme-light.css';
	document.body.className = `monaco-workbench windows ${dark ? 'vs-dark' : 'vs'}`;
	if (!dark) { const grain = document.createElement('div'); grain.className = 'breezell-workbench-grain'; document.body.appendChild(grain); }
	document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
	const realFetch = window.fetch.bind(window);
	window.fetch = (async (input: any, init: any) => String(input?.url ?? input).includes('/api/model-config') ? new Response(JSON.stringify({ code: 200, data: { pricingVisible: false, maxPlus: { enabled: true, requiresPro: false, description: {}, models: ['GPT 6.2 Sol', 'GPT 6.2 Astra'], prices: { 'GPT 6.2 Sol': { input: 0.797, output: 3.986 }, 'GPT 6.2 Astra': { input: 3.189, output: 15.944 } } }, autoTier: { models: AUTO } } }), { headers: { 'content-type': 'application/json' } }) : realFetch(input, init)) as typeof fetch;
	const G = (tw: string, cn: string, en: string) => lang === 'zh-TW' ? tw : lang === 'zh' ? cn : en;
	const member = (name: string, env: string, status: string, more: object = {}) => ({ key: `/work/${name}`, name, env, status, ...more });
	const groupState: any = { self: { key: '/work/lumen-web', name: 'lumen-web', env: 'Windows' }, otherGroups: [], openWindows: [], group: { id: 'g1', name: 'Lumen', merged: false, mergedOpen: false, permissions: { files: true, edit: true, memory: true, chat: true }, members: [
		member('lumen-web', 'Windows', 'here'),
		member('lumen-api', 'WSL: Ubuntu', 'open', { activity: { phase: 'working', kind: 'edit', target: 'gateway.ts', edited: true, editedFile: 'gateway.ts', title: G('加上速率限制', '加上速率限制', 'Add rate limiting'), model: 'GPT 6.2 Sol' }, conversations: [{ id: 'api-1', title: G('加上速率限制', '加上速率限制', 'Add rate limiting'), lastModified: new Date(Date.now() - 540000).toISOString() }, { id: 'api-2', title: G('最佳化訂單查詢', '优化订单查询', 'Speed up order queries'), lastModified: new Date(Date.now() - 10800000).toISOString() }] }),
		member('field-notes', 'SSH: studio', 'reachable'),
	] } };
	const fakes = new Map<string, unknown>();
	const accessor: any = { get: (id: unknown) => { const name = String(id); if (!fakes.has(name)) fakes.set(name, inert()); return fakes.get(name); } };
	const isProject = opts.scenario === 'project';
	const isByok = opts.scenario === 'byok' || isProject, byokOn = opts.scenario === 'byok' && opts.byok === 'after';
	const isFresh = opts.scenario === 'fresh' || isByok || opts.mount === 'onboarding';
	const SITE = URI.file('/work/my-website');
	const SITE_FILES = ['index.html', 'style.css', 'script.js', 'about.html', 'README.md', 'images/logo.png', 'images/hero.jpg'];
	const model = opts.pick === 'deepseek' ? { providerName: 'deepseek', modelName: 'deepseek-v4-pro' } : opts.pick === 'relay' ? { providerName: 'openAICompatible', modelName: 'claude-opus-5-5' } : opts.pick === 'anthropic' ? { providerName: 'anthropic', modelName: 'claude-opus-5-5' } : isFresh ? { providerName: 'breezell', modelName: 'Claude Opus 5.5' } : { providerName: 'breezell', modelName: 'GPT 6.2 Sol' };
	const settingsOfProvider: any = structuredClone(defaultSettingsOfProvider);
	settingsOfProvider.breezell = { ...settingsOfProvider.breezell, apiKey: 'demo', _didFillInProviderSettings: true };
	if (isByok) settingsOfProvider.anthropic = byokOn
		? { ...settingsOfProvider.anthropic, apiKey: 'sk-ant-api03-FILM-demo-key-not-real-0000000000', _didFillInProviderSettings: true, models: settingsOfProvider.anthropic.models.map((m: any, i: number) => ({ ...m, isHidden: i >= 5 && !['claude-sonnet-5-5', 'claude-haiku-5-5'].includes(m.modelName) })) }
		: { ...settingsOfProvider.anthropic, apiKey: '', _didFillInProviderSettings: false };
	if (opts.textOnly) settingsOfProvider.deepseek = { ...settingsOfProvider.deepseek, apiKey: 'sk-DOCS-example-key-not-real', _didFillInProviderSettings: true, models: settingsOfProvider.deepseek.models.map((m: any) => ({ ...m, isHidden: ['deepseek-chat', 'deepseek-reasoner'].includes(m.modelName) })) };
	if (opts.oauth === 'in') { const on = (pn: string, n: number) => { settingsOfProvider[pn] = { ...settingsOfProvider[pn], _didFillInProviderSettings: true, models: settingsOfProvider[pn].models.map((m: any, i: number) => ({ ...m, isHidden: i >= n })) }; }; on('copilot', 3); on('openAiCodex', 2); }
	const compatNow = Date.now();
	const RELAY = { url: opts.relayFormat === 'openai' ? 'https://relay.example.com/v1' : 'https://relay.example.com', backup: 'https://hk.relay.example.com', key: 'sk-relay-DOCS-example-not-a-real-key-000000', name: 'Claude Relay' };
	// the relay, one step at a time: nickname typed, address pasted, key pasted, protocol on Anthropic, speed tested,
	// then a backup address and the fetched models (claude-opus-5-5 switched on)
	if (isByok && opts.relay) {
		const step = ['nick', 'url', 'filled', 'anthropic', 'tested', 'models'].indexOf(opts.relay);
		const anth = step >= 3 && opts.relayFormat !== 'openai', hasUrl = step >= 1, hasKey = step >= 2, timed = step >= 4;
		settingsOfProvider.openAICompatible = { ...settingsOfProvider.openAICompatible, nickname: RELAY.name, endpoint: hasUrl ? RELAY.url : '', apiKey: hasKey ? RELAY.key : '', _didFillInProviderSettings: hasUrl && hasKey,
			apiFormat: anth ? 'anthropic' : 'openai', apiPathSuffix: anth ? '/v1/messages' : '/v1/chat/completions',
			...(hasUrl ? { savedEndpoints: { activeId: 'e1', endpoints: [{ id: 'e1', url: RELAY.url, ...(timed ? { latencyMs: 128, checkedAt: compatNow } : {}) }, ...(step >= 5 ? [{ id: 'e2', url: RELAY.backup, latencyMs: 236, checkedAt: compatNow }] : [])] } } : {}),
			...(hasKey ? { savedApiKeys: { activeId: 'k1', keys: [{ id: 'k1', name: lang === 'en' ? 'Main' : '主要', key: RELAY.key, endpointId: 'e1' }] } } : {}),
			models: step >= 5 ? ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5'].map((modelName) => ({ modelName, type: 'custom', isHidden: false })) : [] };
		if (opts.fetchList) delete settingsOfProvider.openAICompatible.savedApiKeys; // a plain key: Fetch models asks the relay once
	}
	if (!isByok) settingsOfProvider.openAICompatible = { ...settingsOfProvider.openAICompatible, endpoint: 'https://api.northwind.example/v1', apiKey: 'nw-film-key-primary-000000', _didFillInProviderSettings: true,
		savedApiKeys: { activeId: 'k1', keys: [{ id: 'k1', name: lang === 'en' ? 'Main' : lang === 'zh' ? '主要' : '主要', key: 'nw-film-key-primary-000000', endpointId: 'e1' }, { id: 'k2', name: lang === 'en' ? 'Backup' : lang === 'zh' ? '备用' : '備用', key: 'nw-film-key-backup-111111', endpointId: 'e1' }, { id: 'k3', name: lang === 'en' ? 'Team' : lang === 'zh' ? '团队' : '團隊', key: 'nw-film-key-team-2222222', endpointId: 'e2' }] },
		savedEndpoints: { activeId: 'e1', endpoints: [{ id: 'e1', url: 'https://api.northwind.example/v1', latencyMs: 142, checkedAt: compatNow }, { id: 'e2', url: 'https://eu.northwind.example/v1', latencyMs: 318, checkedAt: compatNow }] },
		models: [{ modelName: 'gpt-6.2-sol', type: 'custom', isHidden: false }, { modelName: 'gpt-6.2-astra', type: 'custom', isHidden: false }, { modelName: 'qwen4-max', type: 'custom', isHidden: false }] };
	const settingsState: any = {
		globalSettings: { ...defaultGlobalSettings, language: lang, isOnboardingComplete: opts.mount !== 'onboarding', showReLoginOnboarding: false }, settingsOfProvider,
		modelSelectionOfFeature: { Chat: model, Analysis: model }, optionsOfModelSelection: { Chat: {}, Analysis: {}, 'Ctrl+K': {}, Apply: {}, Autocomplete: {}, SCM: {} },
		overridesOfModel: {}, _modelOptions: isByok ? [...opt('breezell', ['Claude Opus 5.5', 'GPT 6.2 Sol', 'Gemini 4 Hydrogen', 'DeepSeek V4.1 Flash']), ...(byokOn ? opt('anthropic', settingsOfProvider.anthropic.models.filter((m: any) => !m.isHidden).map((m: any) => m.modelName)) : []), ...(opts.relay === 'models' ? opt('openAICompatible', ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5']) : []), ...(opts.oauth === 'in' ? [...opt('copilot', settingsOfProvider.copilot.models.slice(0, 3).map((m: any) => m.modelName)), ...opt('openAiCodex', settingsOfProvider.openAiCodex.models.slice(0, 2).map((m: any) => m.modelName))] : [])] : MODEL_OPTIONS, mcpUserStateOfName: {},
	};
	const settingsEvents = emitter();
	const settingsOwn: any = {
		state: settingsState, waitForInitState: Promise.resolve(), onDidChangeState: settingsEvents.event,
		setGlobalSetting(key: string, value: unknown) { settingsOwn.state = { ...settingsOwn.state, globalSettings: { ...settingsOwn.state.globalSettings, [key]: value } }; settingsEvents.fire(); },
		setOptionsOfModelSelection(feature: string, provider: string, name: string, patch: object) { const all = settingsOwn.state.optionsOfModelSelection; settingsOwn.state = { ...settingsOwn.state, optionsOfModelSelection: { ...all, [feature]: { ...all[feature], [provider]: { ...all[feature]?.[provider], [name]: { ...all[feature]?.[provider]?.[name], ...patch } } } } }; settingsEvents.fire(); },
	};
	const settingsService = inert(settingsOwn);
	const root = URI.file('/work/lumen-web');
	const workspace = isProject
		? inert({ getWorkspace: () => ({ id: 'w', folders: [{ uri: SITE, name: 'my-website', index: 0, toResource: (p: string) => URI.joinPath(SITE, p) }] }), getWorkbenchState: () => 2, getWorkspaceFolder: () => ({ uri: SITE, name: 'my-website', index: 0 }) })
		: isFresh
		? inert({ getWorkspace: () => ({ id: 'w', folders: [] }), getWorkbenchState: () => 1, getWorkspaceFolder: () => null })
		: inert({ getWorkspace: () => ({ id: 'w', folders: [{ uri: root, name: 'lumen-web', index: 0, toResource: (p: string) => URI.joinPath(root, p) }] }), getWorkbenchState: () => 2, getWorkspaceFolder: () => ({ uri: root, name: 'lumen-web', index: 0 }) });
	const theme = { type: dark ? 'dark' : 'light', label: dark ? 'Breezell Dark' : 'Breezell Light', getColor: () => undefined, defines: () => false, tokenColorMap: [], semanticHighlighting: false };
	const set = (name: string, value: unknown) => fakes.set(name, value);
	set('BreezellSettingsService', settingsService);
	// account sign-in (Codex, Copilot): signed out, waiting for the browser, or signed in
	const oauth = opts.oauth ?? 'out';
	const EMAIL = 'you@example.com';
	set('openAiCodexAuthService', inert({ getStatus: async () => (oauth === 'in' ? { signedIn: true, email: EMAIL } : { signedIn: false }), startSignIn: async () => 'https://auth.openai.com/oauth/authorize', signOut: async () => undefined, onDidChangeStatus: () => ({ dispose() { } }) }));
	let waiting = oauth === 'pending';
	set('copilotAuthService', inert({ getStatus: async () => (oauth === 'in' ? { signedIn: true, login: 'your-github' } : waiting ? { signedIn: false, pending: true } : { signedIn: false }),
		startSignIn: async () => (waiting = true, { verificationUriComplete: 'https://github.com/login/device', verificationUri: 'https://github.com/login/device', userCode: 'WDJB-MJHT', expiresInSec: 900, intervalSec: 5 }),
		signOut: async () => undefined, listModels: async () => [], getUsage: async () => ({ plan: 'pro', premium: { label: 'Premium requests', used: 72, limit: 300, resetsAt: Date.now() + 12 * 86_400_000 }, rows: [], fetchedAt: Date.now() }), onDidChangeStatus: () => ({ dispose() { } }) }));
	set('breezellAgentsOpenProjectsService', inert({ projects: [], refresh: async () => undefined, onDidChange: () => ({ dispose() { } }) }));
	set('nativeHostService', inert({ openExternal: async () => true }));
	// Box reads every sign-in through AccountSignIns: Codex and Copilot as faked above, the others signed out
	const signedOut = () => inert({ getStatus: async () => ({ signedIn: false }), onDidChangeStatus: () => ({ dispose() { } }) });
	const channels = inert({ getChannel: () => inert({ listen: () => () => ({ dispose() { } }), call: async () => ({ signedIn: false }) }) });
	const signIns = () => new (AccountSignIns as any)(accessor.get('openAiCodexAuthService'), accessor.get('copilotAuthService'), ...Array.from({ length: 6 }, signedOut), channels);
	set('breezellSignInAccountsService', inert({ list: async (provider: string) => oauth === 'in' && provider === 'copilot' ? [{ id: 'a1', label: 'your-github', active: true, addedAt: new Date(2026, 11, 28, 9, 30).getTime() }] : [], poolOn: async () => false, onDidChange: () => ({ dispose() { } }) }));
	// what a relay answers: its model list, and a short reply to the slot check (one model can be made to fail)
	set('llmMessageService', inert({
		fetchModels: async (...a: any[]) => { await new Promise(r => setTimeout(r, 120)); return opts.fetchList ?? []; },
		sendLLMMessage: async (p: any) => {  const name = p?.modelSelection?.modelName; setTimeout(() => name && name === opts.failModel ? p.onError?.({ message: '429 Too Many Requests', fullError: null }) : p.onText?.({ fullText: 'hi' }), 260); return 'req-' + Math.random().toString(36).slice(2); },
		abort: () => undefined,
	}));
	set('contextService', workspace);
	set('themeService', inert({ getColorTheme: () => theme, getFileIconTheme: () => ({ hasFileIcons: false, hasFolderIcons: false }), getProductIconTheme: () => ({}), getColorThemes: async () => [{ id: 'bz-dark', label: 'Breezell Dark', settingsId: 'Breezell Dark' }, { id: 'bz-light', label: 'Breezell Light', settingsId: 'Breezell Light' }], setColorTheme: async () => undefined }));
	set('ToolsService', inert({ getRunningBackgroundCommands: () => [] }));
	// the files still waiting for Keep or Discard (episode 4 sets them), as the changes bar above the composer reads them
	const reviewEvents = emitter();
	const review: any = { uris: [], state: {}, fire: (uris: any[]) => uris.forEach(uri => reviewEvents.fire({ uri })) };
	set('BreezellCommandBarService', inert({ get sortedURIs() { return review.uris; }, get stateOfURI() { return review.state; }, onDidChangeState: reviewEvents.event }));
	set('editCodeService', inert({ diffOfId: {}, diffAreasOfURI: {}, acceptOrRejectAllDiffAreas: () => undefined }));
	// the project's files as they are after the agent's edits, for the edit cards' diff previews
	const textOf = (uri: any) => FILES[String(uri?.path ?? '').split('/').pop() ?? ''];
	set('fileService', inert({ readFile: async (uri: any) => { const text = textOf(uri); if (text === undefined) throw new Error('not found'); return { resource: uri, value: { toString: () => text }, size: text.length }; }, exists: async (uri: any) => textOf(uri) !== undefined, stat: async (uri: any) => ({ resource: uri, size: (textOf(uri) ?? '').length, isFile: true, isDirectory: false }) }));
	set('TerminalToolService', inert({ isCommandTracked: () => false, getLiveOutput: () => undefined, terminalAliasVersion: 0 }));
	set('keybindingService', inert({ lookupKeybinding: () => undefined }));
	set('mcpConfigService', inert({ state: { mcpServerOfName: {}, error: undefined } }));
	set('instantiationService', inert({ createInstance: (ctor: unknown) => ctor === AccountSignIns ? signIns() : inert({ file: (folders: any[] = [], o: any = {}) => ({ type: 1, folderQueries: folders.map((f: any) => ({ folder: f.uri })), filePattern: o.filePattern, maxResults: o.maxResults, cacheKey: o.cacheKey }), text: () => ({ type: 2, folderQueries: [] }) }), invokeFunction: (fn: (a: unknown) => unknown) => fn(accessor) }));
	// the @ menu reads open editors and editor history before it searches: none here
	set('editorService', inert({ getEditors: () => [], editors: [], visibleEditors: [] }));
	set('historyService', inert({ getHistory: () => [] }));
	set('searchService', inert({ fileSearch: async (q: any) => ({ results: isProject ? SITE_FILES.filter(f => !q?.filePattern || f.toLowerCase().includes(String(q.filePattern).toLowerCase())).map(f => ({ resource: URI.joinPath(SITE, f) })) : [], limitHit: false, messages: [] }), textSearch: async () => ({ results: [], limitHit: false, messages: [] }) }));
	set('breezellPluginUiService', inert({ state: resolvePluginUi([]), statusLines: () => [], onDidChangeStatusLines: () => ({ dispose() { } }) }));
	// nothing is read again while a picture is taken
	set('breezellPeriodicWorkService', inert({ register: () => ({ dispose() { } }) }));
	// my-website (episodes 3 and 4) is in no project group: the group strip above the composer stays away
	const ownState: any = { self: { key: '/work/my-website', name: 'my-website', env: 'Windows' }, otherGroups: [], openWindows: [], group: undefined };
	set('breezellProjectGroupPageService', inert({ state: () => isProject ? ownState : groupState, mergeCheck: () => ({ ok: true }) }));
	set('breezellCloudPromptService', inert({ promptsForTurn: async () => ({ version: 'film', entries: {} }) }));
	set('scm', inert({ repositories: [] }));
	set('contextMenuService', inert(menus()));
	set('breezellPluginMarketService', inert({ getInstalled: async () => [], getCatalog: async () => [], listInstalled: async () => [], state: {} }));
	set('storageService', inert({ onDidChangeValue: () => () => ({ dispose() { } }), get: (key: string) => key === BOX_REQUESTED_SECTION_KEY ? opts.section : undefined, getBoolean: () => undefined, getNumber: () => undefined, keys: () => [], store() { }, remove() { } }));
	set('breezellCollabPreferenceService', inert({ state: { off: false, accepted: { ask: 'ask_less', autonomy: 'act', length: 'brief', pace: 'conclusion_first' }, declined: {}, pending: 0, signals: [], lastCheckAt: Date.now() - 3_600_000 } }));
	set('IAuthenticationService', inert(opts.mount === 'onboarding' ? { getSessions: async () => [], createSession: () => new Promise(() => { }), removeSession: async () => undefined } : { getSessions: async () => [{ id: 's', accessToken: 't', account: { label: 'Mika Lin' } }] }));
	set('breezellQuotaService', inert({ getUserInfo: async () => ({ email: 'mika@lumen.example', plan: opts.plan ?? 'free', tokens: isFresh ? 0 : 42.6 }) }));
	// nothing waiting to install, and own keys allowed: the film shows neither an update card nor a plan gate
	set('BreezellHotUpdateService', inert({ getStatus: async () => ({ supported: true, state: 'idle', lastCheckAt: Date.now(), version: '1.4.777', baseVersion: '1.4.7' }), getProgress: async () => undefined, onDidChangeStatus: () => ({ dispose() { } }), onDidChangeProgress: () => ({ dispose() { } }) }));
	set('capabilityService', inert({ gateCustomProvider: async () => ({ allowed: true, reason: 'ok', plan: opts.plan ?? 'free' }), onDidChange: () => ({ dispose() { } }) }));
	set('productService', inert({ breezellApiEndpoint: 'http://backend.film', breezellBackendEndpoint: 'http://backend.film', nameShort: 'Breezell' }));
	const names = (ctor: Function) => (/constructor\(([^)]*)\)/.exec(Function.prototype.toString.call(ctor))?.[1] ?? '').split(',').map(n => n.trim()).filter(Boolean);
	const chatServices: Record<string, unknown> = {
		_storageService: inert({ keys: () => [], get: () => undefined, getBoolean: () => undefined, getNumber: () => undefined, store() { }, remove() { } }),
		_historyStorageService: inert({ keysByPrefix: async () => [], listSiblingWorkspaceCandidates: async () => [] }),
		_settingsService: settingsService, _workspaceContextService: workspace,
		_mcpService: inert({ getMCPTools: () => [] }), _teamService: inert({ getAllTeams: () => [], releaseBrowserSession: () => ({ released: false }) }),
		_darkSeleneService: inert({ getSessionsOfThread: () => [] }), _vikingStore: inert({ getWorkspaceIdentity: () => ({ workspaceId: 'workspace' }) }),
		_logService: inert({ getLevel: () => 0 }), _streamHealthService: inert({ firstByteSamples: () => [], beginRequest: () => 'health' }),
		lifecycleService: inert({ phase: 4, when: () => new Promise(() => { }) }),
		mainProcessService: inert({ getChannel: () => inert({ listen: () => () => ({ dispose() { } }), call: async () => undefined }) }),
		_authenticationService: inert({ getSessions: async () => [] }), _configurationService: inert({ getValue: () => undefined }),
		_scmService: inert({ repositories: [] }), _pathService: inert({ userHome: async () => URI.file('/home/film') }),
		_fileService: inert({ exists: async () => false, createFolder: async () => undefined, createFile: async () => undefined }),
		_editCodeService: inert({ diffAreasOfURI: {} }), _contextHistoryService: inert({ writeTranscriptThrough: async () => '', saveSummary: async () => undefined }),
		_worktreeService: inert({ cleanupOrphanedWorktrees: async () => undefined }),
	};
	const chat: any = new (ChatThreadService as any)(...names(ChatThreadService).map(n => chatServices[n] ?? inert()));
	chat.residency._unloadIdleThreads = () => { }; chat.previews._buildPreviewsAndUnload = () => { }; chat.loading._conversationsShownOnPage = !opts.chatOnly;
	// the scenes set conversations up through these; the service keeps them on its parts
	chat._loadedThreadIds = chat.loading._loadedThreadIds; chat._ephemeralThreadIds = chat.agentLoop._ephemeralThreadIds;
	chat._addMessageToThread = (...a: any[]) => chat.messages._addMessageToThread(...a);
	chat._setThreadState = (...a: any[]) => chat.threadFields._setThreadState(...a);
	set('breezellChatThreadService', chat);
	const events = { history: emitter(), statuses: emitter(), sidebar: emitter(), focus: emitter() };
	const scene: any = isFresh ? fresh({ lang, chat, events, URI }) : demo({ lang, chat, URI, kickoff: SUBAGENT_KICKOFF_PREFIX, events });
	if (isProject) {
		scene.ep04 = ep04({ lang, chat, URI, review, kickoff: SUBAGENT_KICKOFF_PREFIX });
		// edit-and-resend: the command it ran after the message cannot be undone, so the withdrawal asks first
		chat.previewMessageWithdrawal = async () => ({ canRevertFiles: true, manuallyEditedFiles: [], lastingCommands: [COMMAND] });
		// what "Always allow" would keep for that command
		chat.terminalAllowRulesOfRequest = () => ['npx prettier'];
		chat.remoteCommandsOf = () => undefined; // a conversation of this window: no other window's commands
	}
	set('breezellAgentsPageService', inert({
		onDidChangeHistory: events.history.event, onDidChangeOtherStatuses: events.statuses.event, onDidChangeSidebarProjects: events.sidebar.event, onDidRequestFocus: events.focus.event,
		isVisible: () => true, getEnvironment: () => ({ kind: 'local', label: '' }), getOpenOnStartup: () => true, isSidebarCollapsed: () => !!opts.collapsed, getSidebarWidth: () => opts.sidebar ?? 268, isEditorShown: () => !!opts.side,
		getHistoryProjects: () => scene.history(), historyChangesOf: () => new Map(), historyUsageOf: () => new Map(), statusOfOtherConversation: (_uri: string, id: string) => scene.otherStatus(id),
		getOwnProject: () => isProject ? ({ key: 'own', uri: SITE.toString(), name: 'my-website', env: '' }) : isFresh ? ({ key: 'own', uri: '', name: translate('agentsPage.noProject' as any, lang), env: '' }) : ({ key: 'own', uri: root.toString(), name: 'lumen-web', env: '' }), getAddedProjects: () => [], getHiddenProjects: () => new Set(), getWorkspaceMembers: () => undefined, isWorkspaceGone: () => false,
		getGroupBy: () => opts.group ?? 'project', isHistoryProjectExpanded: (key: string) => !key.startsWith('folded:'), areSubagentsFolded: () => false, canAddFromWsl: async () => !!opts.wsl, getAddProjectPlaces: async () => [],
		openHistoryConversation: async (_p: unknown, row: { id: string }) => scene.openOther(row.id), threadInItsWindow: () => undefined, takeDraft: () => undefined,
	}));
	set('breezellAgentsGitService', inert({ local: () => scene.gitSource(), remote: () => scene.gitSource(), takePendingPanelRequest: () => undefined }));
	if (opts.docs) docsServices({ lang, set, settings: settingsState, inert, URI, docs: opts.docs });
	const docs = opts.docs ? docsScenes({ lang, chat, URI }) : undefined;
	if (docs && !opts.chatOnly && opts.scene) (docs as any)[opts.scene](opts.stage);
	const host = document.getElementById('host')!;
	const mount = opts.mount ?? 'agents';
	if (!opts.chatOnly && mount !== 'onboarding' && opts.chrome !== false) { titleBar(mount === 'box' ? 'box' : 'agents'); host.style.inset = '35px 0 0 0'; }
	if (opts.chatTitle) { chatTitle(); host.style.inset = '35px 0 0 0'; }
	if (opts.docs && opts.theme === 'light') document.body.classList.add('docs-light');
	if (opts.side) { host.style.right = '44%'; sideEditor(opts.docs ? CONFIG_FILE : undefined); }
	const scoped = (child: React.ReactNode, style: object = {}) => React.createElement('div', { className: dark ? 'breezell-scope dark' : 'breezell-scope', style: { position: 'absolute', inset: 0, background: 'var(--vscode-editor-background)', overflow: 'auto', ...style } }, child);
	if (mount === 'onboarding') mountFnGenerator(BreezellOnboarding)(host, accessor, {});
	else if (mount === 'group') mountFnGenerator(() => scoped(React.createElement(ProjectGroupPage)))(host, accessor, {});
	else if (mount === 'box') mountFnGenerator(() => React.createElement(BoxSettingsPage, { visible: true }))(host, accessor, {});
	else if (mount === 'collab') mountFnGenerator(() => scoped(React.createElement('div', { style: { width: 720, margin: '60px auto' } }, React.createElement(CollabPreferenceCard, { t: (k: any) => translate(k, lang) }))))(host, accessor, {});
	else if (mount === 'rules') mountFnGenerator(() => scoped(React.createElement(RulesMemories, { onBack: () => { } })))(host, accessor, {});
	else if (opts.chatOnly) {
		const id = opts.chatOnly === 'docs' ? (docs as any)[opts.scene ?? 'start'](opts.stage) : opts.chatOnly === 'sub' ? scene.crew[0].id : opts.chatOnly === 'lead' ? scene.lead : opts.chatOnly;
		const Bound = () => React.createElement('div', { className: dark ? 'breezell-scope dark' : 'breezell-scope', style: { position: 'absolute', inset: 0, background: 'var(--vscode-editor-background)' } }, React.createElement(ChatThreadBindingContext.Provider, { value: id }, React.createElement(SidebarChat, { isActive: true })));
		mountFnGenerator(Bound)(host, accessor, {});
	} else mountFnGenerator(AgentsPage)(host, accessor, { visible: true });
	const tip = document.createElement('div'); document.body.appendChild(tip); mountFnGenerator(BreezellTooltip)(tip, accessor);
	const tour = () => new NewUserTourOverlay({ document, container: document.body, text: (k: string) => translate(k as any, lang), prepare: async () => { }, ended() { }, targetWaitMs: 200 } as any);
	// a second conversation on the right side of the page, as "Open on the Right" puts it: an editor tab with the chat in it
	const side = (id: string, title: string) => {
		host.style.right = '44%';
		const pane = document.createElement('div'); pane.id = 'side';
		pane.innerHTML = `<div class="tabs"><span class="on"><em class="codicon codicon-comment-discussion"></em>${title.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span></div><div id="sidechat" style="position:relative;flex:1;min-height:0"></div>`;
		document.body.appendChild(pane);
		const Bound = () => React.createElement('div', { className: dark ? 'breezell-scope dark' : 'breezell-scope', style: { position: 'absolute', inset: 0, background: 'var(--vscode-editor-background)' } }, React.createElement(ChatThreadBindingContext.Provider, { value: id }, React.createElement(SidebarChat, { isActive: true })));
		mountFnGenerator(Bound)(pane.querySelector('#sidechat') as HTMLElement, accessor, {});
	};
	return { chat, scene, docs, set, settings: settingsOwn, tour, steps: NEW_USER_TOUR_STEPS, toast, side };
};
(window as any).__studio = { boot, t: translate };
