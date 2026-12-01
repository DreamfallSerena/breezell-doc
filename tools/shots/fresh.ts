// A brand-new user: signed in, no folder open, no conversations, no repository. Nothing here comes from real use.
type Lang = 'zh-TW' | 'zh' | 'en';
export const fresh = ({ lang, chat, events, URI }: { lang: Lang; chat: any; events: any; URI?: any }) => {
	const L = (tw: string, cn: string, en: string) => lang === 'zh-TW' ? tw : lang === 'zh' ? cn : en;
	const ready = () => { for (const id of Object.keys(chat.state.allThreads)) chat._loadedThreadIds.add(id); };
	// The Git panel's source for a window with no folder: nothing to commit.
	const gitState = () => ({ hasFolder: false, menus: { g: { inline: [], context: [] }, r: { inline: [], context: [] } }, repositories: [] });
	const gitSource = () => {
		const listeners = new Set<() => void>();
		return {
			phase: 'ready', state: gitState(), error: undefined,
			onDidChange: (f: () => void) => { listeners.add(f); return { dispose: () => listeners.delete(f) }; },
			perform: async () => { }, openChanges: async () => { }, openFileDiff: async () => { }, query: async () => undefined, dispose() { },
		};
	};
	// the first message to the model just connected, and its answer
	const state = { stagingSelections: [], isBeingEdited: false };
	const firstChat = (ask: string, answer: string) => {
		const id = chat.createThread(); chat._loadedThreadIds.add(id);
		chat._addMessageToThread(id, { role: 'user', content: ask, displayContent: ask, selections: [], state });
		chat._addMessageToThread(id, { role: 'assistant', displayContent: answer, reasoning: '', content: [{ type: 'text', text: answer }] });
		chat.setThreadTitle?.(id, ask.slice(0, 24));
		chat.switchToThread?.(id);
		return id;
	};
	// a task just sent in the project: the agent says what it will do and starts reading files
	const taskStarted = (ask: string, title: string, reply: string, root: string, files: string[], streaming = '', attached: string[] = []) => {
		const id = chat.createThread(); chat._loadedThreadIds.add(id);
		const selections = attached.map(f => ({ type: 'File', uri: URI.file(`${root}/${f}`), language: f.endsWith('.html') ? 'html' : 'plaintext', state: { wasAddedAsCurrentFile: false } }));
		chat._addMessageToThread(id, { role: 'user', content: ask, displayContent: ask, selections, state });
		chat._addMessageToThread(id, { role: 'assistant', displayContent: reply, reasoning: '', content: [{ type: 'text', text: reply }] });
		files.forEach((f, n) => { const u = URI.file(`${root}/${f}`); chat._addMessageToThread(id, { role: 'tool', type: 'success', name: 'read', id: `r-${n}`, params: { uri: u, startLine: null, endLine: null, pageNumber: 1 }, rawParams: { uri: `${root}/${f}` }, result: { fileContents: '<!doctype html>', totalFileLen: 2400, totalNumLines: 80, hasNextPage: false, uri: u }, content: '<!doctype html>' }); });
		chat.setThreadTitle?.(id, title);
		// after the switch: switching runs cleanupStaleStreamStates, which clears a run with no live request
		chat.switchToThread?.(id);
		chat._setStreamState(id, { isRunning: 'LLM', interrupt: Promise.resolve(() => { }), llmInfo: { displayContentSoFar: streaming, reasoningSoFar: '', toolCallSoFar: null } });
		return id;
	};
	return {
		taskStarted,
		firstChat,
		lead: undefined, crew: [], history: () => [], otherStatus: () => undefined, openOther: async () => undefined,
		working: ready, finished: ready, ready, otherSent: () => { }, streams: () => { }, gitConflict: () => { }, gitSource, L, events,
	};
};
