---
editLink: false
next: false
---

# Changelog

## 1.4.786 · Hot Update · 2027-01-02

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Stability and performance

- **Large projects no longer keep the computer at full load:** When the AI searched or changed code in a very large project, Breezell could run several searches at once. That kept the processor at full load, and sometimes no result came back at all. Searches now take turns and leave part of the processor to your other programs, and their results come back. A search of a small folder is still answered at once.
- **Less work after a change:** When the AI changes several functions at once, a single search now finds everything that still uses them. Where a project is too large to check quickly, this is left out instead of keeping the computer busy for nothing.
- **Stop really stops:** When you press Stop, a text search under way ends at once. It no longer goes on in the background.

## 1.4.785 · Hot Update · 2027-01-01

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

**This version changes a large part of Breezell's core code and makes working with Codex better. If you run into a problem, please go back to the previous version and tell us: open Box ▸ Updates, check for updates, then pick 1.4.784 under "Switch to another version". If the update is offered again afterwards, press "Not now".**

### Chat

- **Codex and GPT no longer go round in circles:** In long tasks with a Codex sign-in or other GPT models, the AI could forget files it had just read once about half of the chat's room was used, and keep looking at the same ones over and over. This is fixed. Should it look up the same things again and again after all, Breezell tells it so first, and stops it if it gets no further.
- **Summaries stay in view:** When the AI had written its summary and a background command then made it add one more line, the summary was folded away under "Worked for". It now stays outside.
- **A review shows how its second look is going:** While a review checks its findings again, you see the step it is at and the time it has taken. If that fails, it is tried once more; if it fails again, the card says why and offers "Check these again", so the whole review need not be repeated.

### Code

- **Search finds the right place sooner:** When the AI searches your code, the most relevant results come first. If nothing matches, it looks again in another way by itself and lists similar names. It can also read a function or class directly by its name.
- **Read-only files are named as such:** When the AI is to change a file you marked as read-only, it now says that it cannot, instead of showing the change as made while the file stayed the same.

### Stability and performance

- **Large files take less memory:** Changing a very large file now handles only the part that changes, and takes far less memory.
- **Memory use fits your computer:** With plenty of free memory, Breezell keeps more at hand to be faster. When memory runs short, it gives some back first; large work waits and goes on by itself later, and replies under way are not cut off.
- **More is kept after an unexpected exit:** Chats are saved more often, and changes you had not yet kept or discarded are back when you open Breezell again.
- **Large pictures paste faster:** Pasting several large pictures at once takes about a quarter of the time.
- **Two chats at once no longer get mixed up:** With two chats running at the same time, what the AI gave its tools in one could get mixed up with the other. This is fixed.

## 1.4.784 · Hot Update · 2026-12-31

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Chat

- **Compression no longer stands at 95%:** Very long chats often stood at 95% for minutes while being compressed. They now go on within seconds, and Stop takes effect at once during a compression.
- **Chats that looked at pictures are not compressed again and again:** After a chat has looked at pictures or screenshots, its compression is kept as it should be: the AI no longer compresses anew at every step, nor forgets what it did before.
- **Long runs are steadier:** In long tasks, such as one that runs overnight, pictures no longer needed, finished subagents and closed terminals give their memory back instead of adding up.
- **You can see what is running:** In a Claude Code chat, a running command is shown with its name and the time of that step, instead of "Deciding next step" all the while.

## 1.4.783 · Hot Update · 2026-12-31

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Chat

- **No more waiting forever on a subagent:** When the AI reads a subagent, the main chat or its memories while your computer is busy or the network is down, it goes on with what it has instead of leaving the whole chat standing still.
- **Progress can be read at any time:** The main agent and its subagents can read each other while the other is still working, without trying again and again.
- **Pasted text no longer affects the chat record:** Text pasted from Word or a web page may contain special line breaks; the chat is now updated and read correctly with them.

## 1.4.782 · Hot Update · 2026-12-31

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Chat

- **File names in a reply open:** When the AI lists pictures or files by name, a click opens them from the folder the reply names, also files of your project that Git ignores. If a file cannot be found, Breezell tells you.
- **Readable in a narrow panel:** A subagent's page now wraps in a narrow panel: its text no longer stands one character wide, and its buttons stay in view.

## 1.4.781 · Hot Update · 2026-12-31

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Chat

- **One press on "Send now" is enough:** While the AI replies, also with subagents at work, "Send now" on a queued message shows at once that it is being sent, and the message and its attachments no longer come back into the box.
- **Edit and send again smoothly:** Changing a message you sent and sending it again no longer lags, the edit box stays open, and one press is enough.
- **Earlier messages stay in view:** Jump to an earlier message while the AI replies, and the view stays where you are reading.
- **Smooth after long use:** With a long chat history, windows no longer stop for a moment every so often.
- **Copying pictures works again:** Pictures in the chat, the browser and Image Studio can be copied.
- **Right progress while Claude Code condenses a chat:** The progress no longer starts over again and again.

### Screen control

- **No longer stops by itself while waiting:** When the AI waits longer for something on the screen, it no longer stops suddenly or says that you stopped it.
- **"Put it on the desktop" no longer interrupts coding:** Ask for the result on your desktop while coding, and the AI goes on with files and commands. When you ask it to control the screen, it still uses the mouse and keyboard only.

### Other

- **Editor update:** The editor is now based on VS Code 1.151.1, with its security fixes.
- **Steps fold away completely:** Closing a group of steps in a chat also closes what was opened inside it.
- **Memories stay right after a revert:** Reverting a message you had sent again no longer brings back the old memory it had replaced.

## 1.4.780 · Hot Update · 2026-12-30

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

**This version changes parts of Breezell's core code and performs much better. If you run into a problem, please tell us soon and go back to the previous version: open Box ▸ Updates, check for updates, then pick 1.4.779 under "Switch to another version". If the update is offered again afterwards, press "Not now".**

### Conversation map

- **The map grows while the AI answers:** Once you send a question, the map updates along with the reply instead of waiting for its end, in all three views. Your computer draws it by itself, so it uses no tokens.
- **The view follows what is being written:** After you drag, zoom or select something, the map stays where you are looking. Press "Follow what is being written" to catch up again.

### Fixes

- **Plugin pages open again:** Breezell Office and the pages of other plugins no longer fail to show because of the error "Could not register service worker".
- **Smoother when memories are read:** With many memories, the window pauses far less while the AI reads them, and uses less memory.
- **Works with a wrong computer clock:** Checking your plan no longer fails when the computer's clock is hours off.
- **Long lists are smoother:** Many changed files, a long Git history or a large code review now open and scroll more smoothly.

## 1.4.779 · Hot Update · 2026-12-30

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Conversation map

- **See a conversation as a picture:** Press the map button under a reply, or choose "Show as a map" in the conversation's title row or in the menu of the conversation list. Your computer draws it by itself, so it uses no tokens.
- **Three views:** "Mind map" sums up one reply, "Canvas" shows the whole conversation with its branches, and "Work map" lists the files the AI read or changed and the commands it ran. Switch between them at the top left.
- **Carry on from the map:** Click an item to read it, go to its message, ask about it or continue from there. You can also save the map as a picture, a vector image or an outline.

### Fixes

- **The window no longer hangs while the AI reads files:** A file with a very long text without punctuation or line breaks no longer stops the window from responding, or holds the conversation at exploring for a long time.
- **Going to a message lands where it should:** Going to a message from the memory page in Box now works while the conversation is still opening.
- **New files are listed as new:** Files the AI creates are no longer listed as modified.

## 1.4.778 · Hot Update · 2026-12-29

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Long conversations

- **Fewer, better timed compressions:** When a service takes less context than you set, Breezell remembers its limit and tells you, instead of compressing the conversation again and again. A per-minute limit is waited for and no longer compresses anything, and a service that reports far too much usage brings compression forward much less often.
- **More errors handled for you:** More kinds of "conversation too long" errors, Chinese ones included, now compress the conversation and carry on instead of stopping it.

### Stability

- **Carry on after a window closed:** If a window closes or crashes before a reply is finished, what was written stays in the conversation. Open it again and press "Continue reply" to go on.

### Plugins

- **Pictures no longer flash:** Going from one picture of a folder to the next in a Breezell Office tab no longer makes the page flash.
- **Why a model cannot answer:** When a plugin's model is not available, the message says why, for example that you are signed out or the network cannot be reached.

## Phone app 1.0.31 · 2026-12-28

- Working on "This phone", a message to the Agent now connects to your computer by itself, through Breezell remote too. There is no need to switch to the computer first.
- With no models yet, on first use, the app connects to get those of your computer, and says "Connecting to the computer" meanwhile.
- A Breezell remote connection made this way ends after about a minute without use, so its time does not keep counting.
- Breezell Office: slides no longer shake while something on them is moved, and long drop-down lists have the same look as the rest.
- The workspace on the phone needs Android 8 or newer, and Breezell 1.4.777 or newer on the computer.

## 1.4.777 · Hot Update · 2026-12-28

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### A workspace on your phone (Android phone app 1.0.30)

- **Write code on the phone itself:** The start page of the phone app now offers "This phone". Projects, files and conversations are kept on the phone: read files, edit code, use a terminal and Git, or let the Agent do the work.
- **With the models of your computer:** Once the phone is connected to this computer, the Agent on the phone uses the models set up here, and no key is sent to the phone. Turn "Use this computer's models on the phone" on or off on the phone page in Box.

### Screen control on your phone

- **Live control:** The Agent can keep up with what moves on the phone's screen, such as a small game. It needs Android 11 or newer, and the phone asks first whether its screen may be recorded. Touch the screen or press Stop and it lets go.

## 1.4.776 · Hot Update · 2026-12-28

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Start screen

- **Start screen on Mac:** On some Macs, a light box covered each letter of BREEZELL while the editor was starting. This is fixed.

### Phone app and web version 1.0.28

- **Office files:** Open, edit and save Excel, Word, PowerPoint, PDF and picture files, on your computer and on GitHub.
- **Control of the phone (phone app):** The AI opens an app with nothing to set up first; for more, the phone asks you by itself and goes on once you allow it.
- **Editing code:** Code stays coloured while you edit it, and large files are smooth to type in. Every code block in an answer has a copy button.
- **Connection:** When the computer stops answering or the network is gone, this is noticed and it connects again, instead of showing "Connected" for good.

## 1.4.775 · Hot Update · 2026-12-28

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Office files

- **The Breezell Office plugin:** New in the plugin market: open and edit spreadsheets, documents, presentations, PDF and pictures in Breezell. Ask about what you select in the chat, or let the Agent change it.
- **Open files straight from your computer:** With the plugin installed, pick the kinds of files in the toolbar menu of an open file. A double click then opens such a file in a small window of its own, without starting the editor.

### Conversations

- **Refer to pictures and PDF:** Press Ctrl+L (Cmd+L on Mac) on a picture or a PDF to add the file to the message box.
- **When a balance is used up:** If the provider says that the balance or quota is used up, you are told so, instead of reading that the key was refused.
- **Projects in WSL:** Changes that the Agent makes with a script and that wait for your decision can now be kept or undone as usual.

### Plugins

- **Plugin icons:** The plugin page in Box shows the own icon of each installed plugin.

## 1.4.774 · Hot Update · 2026-12-27

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Conversations

- **Conversations with many pictures:** A long run, the same conversation open in two windows, or a plugin that reads conversations no longer uses up the memory and closes the window.
- **Opening a very large conversation:** Opened from another project, it no longer stays on loading.
- **Tidying up a long conversation:** What the model has just received and not read yet is kept whole where possible, so it reads fewer things twice.

### Usage limits

- **See when it is back:** When the account you signed in with has used up its limit, you see about when it resets, and Breezell stops trying again and again. If it resets within two minutes, it waits and goes on by itself.

### Reviewing changes

- **A repeated review knows the earlier ones:** It knows what was reported, what was handed to the Agent to fix, and which files changed since.
- **Know when to stop:** When a repeated review finds nothing serious, the report says that you can stop once these are fixed.

## 1.4.773 · Hot Update · 2026-12-26

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

**This version updates most of Breezell's core code to keep everything as smooth as possible, and thorough testing found no problems. If something goes wrong, please tell us and go back to the previous version for now: open Box ▸ Updates, check for updates, then pick 1.4.772 under "Switch to another version". If the update is offered again afterwards, press "Not now".**

### Conversations

- **No more freezes with many conversations:** Saving the conversation list no longer stops the window for seconds, and it takes far less memory.
- **Harder to lose:** New messages are stored sooner. If they cannot be stored for several minutes, you are told.
- **A conversation that does not open:** You see whether it just could not be read or its messages are gone, and can try again or remove it from the list.
- **Chinese input:** Fixed: after Breezell had been busy, the input method typed plain letters only. The end of a reply no longer interrupts what you are typing in another field.

### Model services you set up yourself

- **Wrongly "too long":** With thinking models such as DeepSeek, Kimi, GLM and Qwen, thinking is no longer counted twice, which stopped messages with "Request not sent".
- **Settings a service refuses:** When a service does not take the output limit or the thinking settings, Breezell adjusts them and sends again. You are told when your thinking setting changed.

### Your keys and the phone

- **Keys stay on the computer:** With "Send keys to the phone" off, changing a service's address from the phone needs the key typed again, and saved keys never go to the new address. A settings backup needs that switch on too.
- **Signed out means disconnected:** A connected phone is disconnected once its sign-in ends or the computer changes account.

### Stability

- **Saving settings:** With several windows open, settings and the conversation list are no longer left unsaved when the database is busy.
- **Closing Breezell:** Fixed an occasional crash on Windows when closing.

### Phone app 1.0.20

- **In the background:** The app no longer closes by itself while it stays connected for a long time.
- **Slide to pay:** When your phone's screen is controlled, sliding to pay or to confirm asks you first.
- **Unsaved text:** It stays when you open more files, and closing a tab asks whether to save.
- **Older Android:** A reply no longer empties the page.

## 1.4.772 · Hot Update · 2026-12-24

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

**This version rebuilds part of Breezell's core code. If something goes wrong, go back to 1.4.771: open Box ▸ Updates, check for updates, then pick 1.4.771 under "Switch to another version". If the update is offered again afterwards, press "Not now".**

### Screen control on your phone (phone app 1.0.19)

- **Pick the screen:** Beside the message box on the phone, choose "This phone", "The computer" or "No screen". Only the one you pick is touched.
- **Open apps:** Say which app you want; it opens and the work goes on there, full screen or in a small window. On iPhone it can only open apps for you.
- **Asks first:** It asks before paying, deleting or sending, right over the app in use.
- **What it sees:** Only while it works, it sees the screen with the names of its buttons and fields. You always type passwords yourself.

### Phone app

- **Keeps going in the background:** The connection and finished notices no longer stop after you switch apps or turn the screen off.
- **Sending pictures:** If the chosen model cannot see pictures, you are told to pick another. Larger pictures you sent before show in the conversation again.

### Smoother and lighter

- **Interface:** Box, menus, the terminal and long conversations open and scroll more smoothly.
- **Power:** Less processor work while replies arrive and while idle.
- **Memory:** Closed files give their memory back, and several subagents at once use less.

### Models

- **Kimi K3.2 Flash:** Available, with images and video.
- **Step 5:** Five thinking levels, and available on AIHubMix and Together.
- **GLM-5.4:** Available on OpenRouter and AIHubMix, with the right price shown.

## 1.4.771 · Hot Update · 2026-12-23

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Review changes (Analyze mode)

- **Review your own work:** In Analyze mode, press "Review changes" and pick uncommitted changes, the current branch, a commit or this conversation's changes. It lists each problem with its place in the code, then checks every one again. It works in old conversations too.
- **Hand problems over:** Choose the problems you want fixed and hand them straight to Agent, Entanglement or Myth.
- **Deep review:** Turn it on in the "Review changes" menu. Several reviewers share the work and find more, for about three to four times the usage.

### Account usage

- **What each account has used:** Under Box ▸ Models, open a sign-in such as OpenAI Codex or GitHub Copilot to see what each account has used and when it resets, and switch between them.
- **Switch accounts in the chat:** Press the usage beside the message box to see all your accounts. When the current one is running low, Breezell suggests which to use next.

### Computer Use

- **Mac:** Clicking and typing work again, and live screen control (experimental) is now available on Mac.
- **Linux:** Fixed Computer Use not working on Linux.

### Fixes

- **Terminal without output:** The first time a terminal is used in a new folder, the trust question now appears in front of you, so the command no longer keeps waiting.
- **Memory:** Breezell uses less memory in long sessions.
- **Discarding changes:** A plan file that was rewritten goes back to its earlier content instead of being deleted. If one file cannot be restored, the others still are.
- **Claude thinking:** The newest Claude models no longer stop thinking partway through a conversation that uses tools.

### Phone app and web version 1.0.18

- **Review changes:** Review your changes from the phone and hand the problems to another mode.
- **Reject all:** Afterwards it lists the files that could not be restored, and why.

## 1.4.770 · Hot Update · 2026-12-22

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Discard and keep

- **Discard all leaves what you kept:** It now takes back only the changes you have not decided on. Everything you kept earlier stays.
- **Single changes are exact:** Discarding, keeping or restoring one change touches that change alone. Renamed, deleted and re-created files and pictures come back correctly too.
- **The same everywhere:** The editor, Code Review and the phone now agree on what was kept and what was discarded.

### Experimental features (Box ▸ Experimental, off by default)

- **Live screen control:** Turn it on under Computer Use. The model does several actions in one go, works faster and can keep up with moving screens such as games. Move the mouse and it waits for you.
- **Voice input:** Press the microphone in the message box and what you say is typed into it. By default your voice is recognized on your computer only.
- **Faster checks:** After changing code, the model runs only the tests its change can affect, and says which ran and which were skipped.
- **Phone control:** The model can use your Android phone for you. It needs phone app 1.0.17 with This phone ▸ Screen control turned on.

### Chat

- **File links in replies:** Files named in a reply open more reliably, including those on your desktop.
- **Referenced conversations:** A conversation you reference is shown by its title, so you can tell which one it is.
- **"Do not control my screen" is understood:** Once you say so, the model leaves your screen alone.
- **Many subagents at once:** When the window runs low on memory, fewer of them run at the same time, so long jobs are less likely to be cut off.
- **Terminal:** A command cut short by a new message is no longer shown as stopped by you, and Chinese output has no extra spaces.

### Phone app and web version 1.0.17

- **Voice input:** You can now speak your messages on the phone.
- **Sign-in accounts:** Set each account's name, network and models from the phone, and see when a sign-in was lost.
- **Myth docs:** See which branch Myth's docs are saved on, and push it.

## 1.4.769 · Hot Update · 2026-12-21

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Claude Opus 5.6 and Sonnet 5.6

- **Two new models:** Use them with Breezell, Anthropic, OpenRouter, OpenCode Zen and Microsoft Foundry; custom API keys recognize them too. If you do not see them in the list, turn them on in Box on the Models page.
- **Long thinking is no longer cut off:** These two models show nothing while they think. Breezell now waits until they are done instead of starting over halfway.

### Gemini

- **Gemini Helium and Gemini 4 Carbon:** Both can be picked from the OpenRouter and Vertex AI lists, and AIHubMix now has Gemini Helium.
- **Costs shown correctly:** The cost of Gemini 4 Carbon and Gemini 4 Argon now follows Google's current prices. It used to show half.

### Terminal

- **Long jobs run separately:** The model gives each long job a command of its own, so whatever finishes first can be used first and its progress stays visible.
- **Clearer waiting time:** While a command is waited for, the clock says how much longer it may take at most, so it no longer looks stuck.

## 1.4.768 · Hot Update · 2026-12-21

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Sign-in accounts

- **Import and export:** The account pool in Box has "Import accounts…" and "Export accounts…". They take several accounts at once, and an exported file can be protected with a passphrase. Codex's auth.json and the export files of several common tools can be read. Importing a ChatGPT account signs out the tool it came from; tick "Access token only" to avoid that. Claude accounts can be neither imported nor exported.
- **Settings for each account:** Give an account a name, choose the network it uses and which models it offers, and limit how many accounts work at once. When an account's sign-in is lost, you are told once.
- **A key tied to one account:** A key you give to another tool can be set to use one account only, and never moves to another.
- **Use in Codex:** Pick a ChatGPT account from the pool and hand it to Codex. The sign-in file Codex had is backed up first.

### Myth mode

- **Existing code is found more easily:** Before it writes anything, Myth compares your message with the functions and types of the project, so code whose name does not say what it does is found too, and less is written twice.
- **Its files stay out of your Git changes:** The docs and rules Myth writes are saved to a branch of their own, breezell-myth. They no longer show among your changes and are never pushed by themselves; you decide on the Docs page of Skynet.
- **Files committed before:** If the Git history of a project already holds Myth's files, you are asked once whether to move them out. Nothing happens to them without your answer. The separate branch can be turned off in Box under Feature Options.
- **The check goes on after a broken connection:** If the connection breaks while Myth is looking for existing code, it tries again by itself instead of stopping until you press Try again.

### Google sign-in for Gemini removed

- **Use an API key instead:** Both ways to sign in to Gemini with a Google account are gone. Gemini with an API key works as before. In conversations that used a Google sign-in, choose the model again.

### Usage and fixes

- **Where the usage figure comes from:** The usage panel says whether the total comes from the API or is a local estimate.
- **Replies that failed as a whole:** When a service leaves something out of its reply, the reply is shown as usual instead of turning into an error. If one really cannot be read, the error now says why in a few words.

## 1.4.767 · Hot Update · 2026-12-21

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Fixed in this update

- **Adding a request midway:** When you stop a reply half way through its to-do list, or simply send something new, the AI knows the reply was cut short and which items are still open, and can go on with your new request in mind.
- **Other interruptions:** A reply cut short while waiting for approval, compressing the conversation or reconnecting, or by closing Breezell, is picked up from where it was.
- **Claude Code and Gemini:** Used through the plugin, they also go on with earlier work when you send a message after an interruption.

## 1.4.766 · Hot Update · 2026-12-20

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Fixed in this update

- **Long sessions:** Hours of work, many edits to a large file or many pictures use far less memory, and the window no longer crashes because of it.
- **Conversation compression:** A conversation is compressed when it is nearly full, not earlier, and not again right after.
- **GPT models:** Long work is no longer compressed early, and earlier tool results are not lost.

## 1.4.765 · Hot Update · 2026-12-19

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Fixed in this update

- **Long conversations:** With a custom API, the AI remembers the steps it just took and their results, and no longer repeats the same step.
- **Compression:** Conversations are no longer compressed too early or too often.
- **Revert:** After you revert to a message and send a new one, the AI carries on normally.

## 1.4.764 · Hot Update · 2026-12-19

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### New in this update

- **Chat mode menu:** Each mode now says when to use it and what you get, right beside the list. It works from the keyboard too.
- **OpenCode Go and Zen:** Each plan shows its own models, limits and prices.
- **Custom APIs:** No longer limited to 50: another is added when all are in use.
- **Subagents for Claude Code and Gemini:** Their conversations can start Breezell's own subagents, on the model you choose. Needs Agent Bridge 1.2.14.

### Fixed in this update

- **Long conversations:** Easier to carry on after compression, a restart or a restore: results of files read and commands run earlier are kept.
- **Stop messages:** The AI no longer says you stopped a command that it ended itself.
- **Myth mode:** It no longer keeps searching and taking notes once the work is done, and its check for reusable code has a limit.
- **Chat box:** On macOS and Linux, Enter sends a message that contains a file path.
- **Projects on the phone:** After the first message in a new project, the phone stays in the conversation instead of returning to the project list.
- **Mode switch hint:** It shows only when you change the mode yourself.
- **Finished notices:** Opening one returns you to the page you sent the message from, the Agents page or the editor.

## 1.4.763 · Hot Update · 2026-12-18

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### New in this update

- **Markdown view:** Source, preview and editing beside the preview are in one menu, and the view keeps its place while you edit.
- **Gemini Helium:** Available through a custom API, with adjustable thinking.
- **Number of subagents:** Ask the AI to change how many subagents run at once (1 to 50). The setting is also easier to find in Box.

### Fixed in this update

- **Long conversations:** With Claude models, a conversation that still had room was compressed early or could not go on.
- **Several windows:** MCP, the browser, terminals and the AI now work separately in each window. Reloading or closing one no longer interrupts the others.
- **Saving settings:** Changes made in different windows no longer overwrite each other.
- **Files outside the project:** When access is turned off, every way of reading files follows the setting.
- **Myth questions:** Your answer, or skipping a question, reaches the AI once instead of repeatedly.
- **Phone connection:** When remote access is available again, the computer reconnects by itself without restarting Breezell.

## 1.4.762 · Hot Update · 2026-12-18

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Improved in this update

- **Subscription checks:** On a slow network, the check now waits for the answer instead of reporting a failure.
- **Custom API:** Works with more third-party servers, with fewer request errors when thinking is on or when you send pictures.

## 1.4.761 · Hot Update · 2026-12-17

This hot update for 1.4.7 requires no reinstall. To check manually, open Updates at the bottom of the Box sidebar.

### Improved in this update

- **Subscription checks** If your connection is unstable, the editor tries another route. If the check still times out, try again once you’re back online. You usually won’t need to sign in again.
- **Concurrent requests** When several requests share a subscription check, cancelling one request no longer interrupts the check for the others.
- **Windows desktop control** The desktop control helper now updates with the editor so an outdated helper won’t prevent desktop control from starting.

## 1.4.760 · Hot Update · 2026-12-17

This hot update for 1.4.7 requires no reinstall. To check manually, open Updates at the bottom of the Box sidebar.

### Chat and editing

- **Markdown preview** Switch between editing and preview in one tab without losing your undo history. Links to a specific line from chat open the source directly.
- **Long chats** When summarizing a conversation, Breezell prioritizes recent instructions, corrections and related attachments. If interrupted, it keeps the last complete summary. If essential content still won’t fit, you get a warning and keep your original message.
- **Myth mode** Skip a reuse check at any time and review the steps that finished. Hover over a graph node to highlight its connections. Copying the graph preserves the Mermaid source.
- **Screenshots and selections** Chat keeps the original aspect ratio of screenshots. Background commands show screenshots with their results. The selection toolbar moves out of the way of the Accept and Reject buttons.

### Settings, groups and tools

- **Saving across windows** Older data is less likely to overwrite recent changes to Box settings or project groups. Before restarting, Breezell waits for saves to finish. If a save fails or times out, it keeps the window open and explains why.
- **Windows data folders** If the selected folder has no settings database or backup and Breezell finds your previous data, choose whether to switch back, start fresh here or quit. Both folders are kept.
- **Box settings skill** Describe the behavior you want to change. The assistant finds the relevant options, asks for confirmation and reports which changes it saved.
- **Models and account pool** Supported plugins show the selected model’s limits below the chat input. A zero balance no longer triggers an out-of-credits warning for eligible free models. Account pool examples follow the selected model, and the built-in gateway retries failed starts.
- **Desktop and browser** Set automatic approval separately for each. When you hand control back, the assistant checks the window and screen again. It stops repeating actions that make no progress.

## 1.4.759 · Hot Update · 2026-12-16

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Improved in this update

- **Lower usage with your own API:** More models connected with your own API can reuse what they already processed earlier in the same task, so long tasks with many tool steps use noticeably fewer tokens, and replies usually come sooner.

## 1.4.758 · Hot Update · 2026-12-16

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Improved in this update

- **Steadier long tasks with your own API:** Thinking models connected with your own API keep their earlier line of thought from one tool step to the next, and their thinking settings work with more services.
- **More thorough code checks:** After it edits JavaScript files in a local project, the Agent finds places that no longer match another file, such as a name or a parameter, and fixes them before it moves on, so fewer pages turn out blank at the end.
- **New projects are run before they are handed over:** When it builds a project in an empty folder, the Agent installs the packages it needs and runs the result; web pages and small games are opened and checked for errors first.

## 1.4.757 · Hot Update · 2026-12-16

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Fixed in this update

- **Errors for empty replies:** When a model sends back an empty reply, the error no longer just says "Check backend logs for details". It says what happened: the API counted output tokens but sent no content, the model only reasoned and wrote no answer, the request was held open and then closed, or nothing came at all. It is followed by the shape of the response (field names and sizes only, never its content), so with your own API key it is easier to tell on which side the reply was lost. When it still fails after the automatic retries, the error also says how many times it was sent.

## 1.4.756 · Hot Update · 2026-12-15

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Fixed in this update

- **Box pages:** In 1.4.755 most Box pages did not open ("Failed to fetch dynamically imported module"); they open again. Formatted text in the chat and a few file-saving actions could fail the same way, and are fixed too.

1.4.755 was withdrawn; everything else it brought is included in this version, see 1.4.755 below.

## 1.4.755 · Hot Update · 2026-12-15

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **The account pool works in full without a plugin:** Connect agents and Share API under Box ▸ Models ▸ Account pool work as they are. To keep the account pool running after Breezell is closed, you can also install the Breezell Model Gateway plugin, which puts it on your desktop as an app of its own.
- **No more freezes that need a restart:** With several windows open, Breezell could now and then freeze as a whole, Box ▸ Plugins ▸ Installed kept spinning and messages would not send. It now recovers by itself.
- **Myth mode:** Every analysis page has its relationship graph and decision.

### Account pool and Share API

- **No plugin needed:** Connect agents and Share API work right in Breezell, with no plugin to install.
- **Share API:** The new Share API tab issues a key in one click. Each key gets its own models, limits and end date, can be paused, and also works through a tunnel.
- **Routing groups:** The account pool has routing groups, can serve as a model gateway for other agents, and supports more kinds of sign-in.
- **Pages:** The account pool's pages are simpler and share one look.
- **Sign-ins:** Sign-ins keep up with the latest versions of each provider's official apps, so they stop working less often.

### Stability

- **Several windows:** With several windows open, the computer's memory no longer runs out and the windows no longer freeze together (most complete with Breezell IME 1.2.3).
- **Recovers by itself:** When a background service stops, it starts again: Box ▸ Plugins ▸ Installed, plugin switches and the shared MCP servers go on working without restarting Breezell, and a failed load shows why, with Try again.
- **First message:** The first message sent after a window opens no longer makes it hang for a moment.
- **Long conversations:** The chat page is smoother in long conversations and with several panels open.
- **Subagents:** A subagent that stops responding partway now goes on to finish, instead of ending on an error nobody deals with.
- **Withdrawing a message:** Withdrawing a message in a conversation loaded again from disk now restores its files correctly too.
- **Windows:** After a hot update, Check for updates in the app finds full releases again, and hot updates install on the drive Breezell is on.
- **Linux remote servers:** When the server parts cannot load because the remote system is older or of another architecture, Breezell reinstalls them once by itself; if that does not help, it says why the terminal is blank.

### Myth mode

- **Analysis pages:** Every analysis page ends with its Analysis result card, relationship graph and decision (when several features were analyzed at once, a page that finished first could be empty).
- **Less usage:** Only messages that may change code carry the reuse information.
- **Reuse docs:** Reuse docs keep correct titles and comments, duplicate code under another name is found too, and plugin agents (such as Claude Code) also write reuse rules.
- **Answering questions:** It looks up the reuse docs first, then writes code that can be shared.
- **Skynet:** Skynet calls Myth mode by each language's own name for it.

### Models and chat

- **Conversations that run long:** When a reply has too little room left, the conversation is compressed first and then goes on, instead of retrying twice for nothing and stopping; when there truly is not enough room, Breezell says the conversation is too long instead of telling you to switch models.
- **Chat context tier:** A shorter tier you set yourself only changes that tier's size, and no longer decides which tier a chat starts on.
- **Custom API:** With a custom API, a model's own prompts apply even when its name is written differently.
- **Skills:** An attached skill takes priority over the usual approach and subagents follow it too; a skill brings its own folder and files; typing /skill-name attaches it.
- **HyperFrames:** The HyperFrames skills are pinned to version 0.10.44, agents running them no longer show extra messages, and they work in WSL and SSH projects too.

### Browser

- **Tabbit and shared tabs:** Breezell can control Tabbit and shared browser tabs directly.
- **External browser:** The phone app and the web version can use the external browser too, with approvals and protections; the chat shows what is being written instead of only "Still thinking".
- **Connection cards:** Browser connection cards are clearer, and browser actions in a row are shown together.
- **The Agent's tabs:** Browser tabs the Agent opens show at their natural size, and the interactive preview is a link you can click.
- **WSL and SSH:** Browser automation works in WSL and SSH projects too.
- **Cloudflare:** Box connects to Cloudflare (Box ▸ Plugins ▸ Apps): you authorize it in the chat, and skills for it come along.

### Plugins

- **Status lines:** Plugins can show a status line above the chat box, such as Persistent's progress.
- **Plugin pages:** A plugin page (such as Activity Island) that now and then stayed blank with "Error loading webview provided by …" now shows again by itself, with no plugin update needed.
- **Plugin market:** Updated at the same time: Breezell Model Gateway 1.1.0 (new: the account pool as a desktop app), Breezell IME 1.2.3, Agent Bridge 1.2.9 and Persistent 1.2.0 (formerly Goal).

### Interface

- **Dropdowns:** Every dropdown in Box opens the same menu now, and works from the keyboard.
- **First start:** The setup screen on first start is legible in every theme.
- **Activity bar and tabs:** Hover fills on the horizontal activity bar are centered, and connected tabs have their borders back.

### Phone app and web version 1.0.14 (with 1.4.755)

- **Status lines:** Plugins' status lines show above the chat box, and a message a plugin sent by itself says who sent it.
- **Videos:** Videos play right in the file view and in replies.
- **Mode names:** Chat modes and Myth mode go by their names in the phone's language.
- **External browser:** The external browser is supported.

## 1.4.754 · Hot Update · 2026-12-14

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### In this update

- **Myth mode:** The reuse check takes less time: when a message has several things to check, up to three analyses look for them side by side, each listed in the chat so you can open it. The check's steps also read more clearly.
- **DeepSeek-V4.1-Flash-1214:** DeepSeek's new Flash release is supported. On DeepSeek's official API and DeepSeek account sign-in, Flash is listed as DeepSeek-V4.1-Flash-1214 (deepseek-flash) and found by either name; a model you already picked stays picked. With API Format set to OpenAI Compatible · /chat/completions, the Reasoning intensity you set now takes effect.
- **Several windows:** When you switch between open windows, the title bar (menus, command center, the Box | Agents | IDE switch) no longer fades; on Windows and Linux the window buttons at the top right no longer show a grey block, and no longer stay dimmed after the window reloads while a dialog was open.

## 1.4.753 · Hot Update · 2026-12-12

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Faster start-up:** Breezell is ready to use much sooner after it opens: under 1 second instead of about 6 on our test computer, with less memory.
- **Pictures right in the reply:** The Agent's screenshots and picture files of your project show in the reply, and a click opens them full size. Phone app and web version 1.0.13 show them too.
- **Path links open the right file:** A path in a reply opens the file it names, not one of the same name in another folder, and Windows and WSL paths no longer lead to each other by mistake.
- **Browser tabs use less memory:** The Agent's browser tabs give their memory back after a while without use, and have their page again when you open them.

### Browser

- **Browser display:** Under Box ▸ Feature Options ▸ Code Behavior, choose Smart (shows the page when needed), Background (you open the page from the chat) or Follow (shows the Agent tab as it works). Your earlier choice is kept.
- **When it needs you:** The Agent waits. Finish the step on the page, choose Resume, and it goes on.
- **Tabs left alone:** The three tabs used last stay loaded. Any other gives its memory back after 10 minutes without use, while the tab, its address and its links in the chat stay; opening it loads the page again where it was. A tab that is shown, worked on or typed in is never touched.
- **Page checks in the terminal:** When the Agent checks a page with Playwright in the terminal, its screenshots appear in the reply. A project on this computer does not need Playwright installed; a WSL or SSH project does.

### Paths and pictures in replies

- **Files of the same name:** A path written with its folder always opens the file in that folder. A bare name opens the file that reply is about.
- **Windows and WSL:** A WSL path never opens a Windows file whose path looks alike, nor the other way round. E:\ and /mnt/e count as one place.
- **More ways to write a path:** Folders in any language, line numbers (a.ts:42, a.ts#L42) and paths that start with ~/ open correctly, and a file that was just created opens when clicked.
- **Several screenshots:** Screenshots that follow each other in a reply are grouped into one preview.

### Chat

- **Waiting times:** A model that reasons or writes at length is no longer cut off early. Every provider follows one set of waits, set under Box ▸ Performance ▸ Network & chat ▸ Waits after the reply starts, for reasoning, the reply's text and tool arguments.
- **Interrupted replies:** When a reply fails partway, what was shown stays, and Continue reply goes on from there.
- **Error cards:** When a model you signed in to with a subscription fails, the card says that service had the problem, instead of saying Breezell could not send your message.
- **Steps in a reply:** Browser steps no longer jump while a reply streams, and folded steps and their times read more simply.

### Accounts

- **Models overview:** The overview under Box ▸ Models lists a provider's accounts with their picture, plan and usage, and switches between them there.
- **Room sharing:** Accounts point out that their models can be shared with room members. Memory no longer keeps growing while a shared room is idle.

### Translating and copying

- **Code stays as it is:** Translating or copying a message no longer takes characters out of its code, and steps keep their numbers.
- **Language of the translation:** If the model answers in English when you asked for Chinese, Breezell tries once more by itself, and Retranslate asks again. Long translations no longer slow the page down.

### More

- **Myth mode:** The reuse check says why a turn needs no check, its header reads the same while it runs and when done, and Skip sits beside the timer.
- **Dark themes:** The built-in dark themes have new colors: panels and inputs match the side bar.
- **Titles and commit messages:** Conversation titles and commit messages no longer come back empty with some models.
- **Box pages:** Coming back to a Box page from the Models tab or another space finds it where you left it; Skynet ▸ Issues no longer scrolls to the earlier issue again or replays its cards.
- **Skynet:** Skynet's code registry no longer freezes the window or holds hundreds of MB of memory.
- **Built-in skills:** The built-in Superpowers Skills are removed; the other built-in skills now update with hot updates.
- **Notifications panel:** The notifications panel dims the window behind it without blurring it, so scrolling is smoother.

## 1.4.752 · Hot Update · 2026-12-11

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Several accounts on the phone and the web:** Box ▸ Models in phone app 1.0.12 and web version 1.0.12 lists a sign-in's accounts, switches between them, removes one, and adds another from the phone (Add account).

### Phone and web

- **Listing and switching:** Open a provider you signed in to on the phone or the web: Accounts lists every account signed in on this computer, and the one marked In use is the current one. Use switches to another, and Remove drops one you no longer want.
- **Adding an account from the phone:** Add account signs in one more account with the same steps as the first sign-in (enter the code, or paste back the address the page went to), and the account in use stays. Signing in an account that is already there says that no account was added.
- **Versions needed:** The phone app or web version 1.0.12, and Breezell 1.4.752 on the computer. Older phone apps keep working, without the list of accounts.

## 1.4.751 · Hot Update · 2026-12-11

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **GPT-6.3 Astra:** OpenAI's newest flagship model, available among Breezell's models, with an OpenAI API key, with ChatGPT (Codex) sign-in and on OpenRouter.
- **Several accounts per sign-in:** A Sign in card under Box ▸ Models ▸ Providers can hold more accounts, and one click switches between them; when the account in use runs out, requests go on with the next one.

### Models

- **GPT-6.3 Astra:** Added to the model lists of Breezell's models, OpenAI, ChatGPT (Codex) sign-in and OpenRouter, ahead of GPT-6.2. Its list price is the same as GPT-6.2 Astra's.
- **Thinking levels:** GPT-6.3 Astra always thinks, from Low to Max, Medium by default. It has no Pro mode, so the model menu no longer shows the Standard / Pro switch for it.
- **Context and Fast:** It starts at 272K, and the model menu can raise it to 1.05M. Fast is available at twice the standard price; GPT-6.3 Astra has no Ultrafast.
- **Other providers:** Once GitHub Copilot, AIHubMix or OpenDesign offer GPT-6.3 Astra, adding it by name is enough: its thinking levels, price and tool calls follow its own specification.

### Box ▸ Models

- **Several accounts:** The + button on a Sign in card ("Sign in another account") signs in one more account, for Codex, GitHub Copilot, Kimi, Grok, DeepSeek, MiniMax, Muse and OpenRouter. The card shows which account is in use and how many there are.
- **Switching and removing:** The Accounts list shows each account and when it signed in. "Use" switches to another one, the one marked "In use" is the current one, and an account you no longer want can be removed.
- **Moving on when an account runs out:** When the account in use reaches its usage limit or is rate-limited, the request goes on with the next account, and a notice says which account took over.
- **Codex shows the account and plan:** Codex sign-in shows the signed-in email and ChatGPT plan; two workspaces of one email count as two accounts.

### Chat

- **Cross-Check stops at once:** Pressing "Skip" or Stop while Cross-Check is still reading files or getting ready now ends it at once, and the turn no longer waits for it.

## 1.4.750 · Hot Update · 2026-12-10

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Myth mode is open:** On a subscription plan, pick Myth in the mode menu: before the work it looks for code the project already has, before the answer it checks that the code followed the plan, and an independent model reviews the changes.
- **Skynet:** Box ▸ Skynet draws the reusable capabilities Myth has recorded as a knowledge graph: the code each one points to, who uses it and how they relate. You can reference it in the chat.
- **New image and video models:** Image Studio supports Nano Banana 3 (up to 8K, with a transparent background) and FLUX 3.1 Video.
- **A Models tab in Box:** The top of Box switches between Box and Models. Every page about models is now under Models, with a new Overview page.
- **No more "That window is not open." after an update or a restart:** Opening another project's conversation on the Agents page no longer fails with this error for about a minute.

### Myth mode

- **Who can use it:** Myth mode is open to subscription plans. A free account sees it in the mode menu marked Needs a subscription plan.
- **Reuse check before the work:** Before a message is worked on, the features it asks for are found and the project is searched for the same or similar code, then reuse or new code is decided. Who decides is set in Box ▸ Feature Options ▸ Myth under Who decides on reuse: Project rules, Ask me or Automatic. Each step shows under the wait line, and the analysis opens on a page of its own.
- **Reuse audit before the answer:** Before the answer, Breezell checks the turn's code against the plan and hands what does not follow it back to the AI once. The card under the turn shows the plan, the results and the reuse docs used.
- **Reuse docs and conversation memory:** Which implementation the project uses for each capability is kept in .breezell/myth/reuse-docs/ and updated as the code changes. What is worth remembering in the conversation is kept as notes (.breezell/myth/memory/) and handed to the AI again after a fold.
- **Cross-Check before the answer:** A Myth turn's changes are checked against the request by an independent model that can read the project, whatever Cross-Check's own switch says.
- **Claude Code and Antigravity CLI:** With these plugin agents, the reuse audit and Cross-Check run before the answer too, and what they find goes back to the agent to fix. With Agent Bridge 1.2.8 they also have Myth's conversation memory.
- **Every step has a switch:** Box ▸ Feature Options ▸ Myth turns each one on or off: the reuse check before the work, the analysis reading the conversation's cache, the reuse audit before the answer, keeping reuse docs up to date, conversation memory and Cross-Check before the answer.
- **Skynet:** The Knowledge Graph can be searched and filtered, its nodes opened to show where each piece of code is used now, and Reference in chat hands one to the AI. Issues lists duplicate docs, unfinished merges and docs whose code has changed. Show in Skynet on a turn's card opens its capability.
- **Phone and web:** Phone app 1.0.11 and the web version can pick Myth mode (marked as needing a subscription plan on a free account), show the Myth card under a turn, and open Skynet in Box.

### Chat

- **Editing a message leaves no notes or plan of the turns after it:** When an earlier message is edited and the files are not put back (edited from another window, or with no checkpoint before it), the notes and the plan those later turns left are withdrawn too.
- **Notes mode remembers your correction after a fold:** After notes mode folds the context, what you said after the notes, such as a changed request, still reaches the AI, marked as newer than the notes.
- **The wait line and Thinking show the turn's time:** While a turn runs, the wait line and the Thinking line show how long it has gone on, counting only its work and not the wait for your answer, and end on the work time the turn records. The small figure on the wait line and the error card is gone.

### Models

- **Add a custom API with one link:** A model service can offer a breezell://custom-api/add link: Breezell asks first, and once you agree it saves the address, key and models as a new custom API, leaving the ones you have unchanged.
- **An empty balance is no longer called a refused key:** When a model list cannot be read, an account with no balance or quota left is no longer reported as a refused key, and the service's own words are shown.
- **Amazon Ergo-1.0:** Amazon Ergo-1.0 on OpenRouter, Bedrock and Hugging Face is recognized and sent requests that fit its always-on thinking.

### Image Studio

- **Nano Banana 3:** 1K, 2K, 4K and 8K, up to 14 reference images; through OpenRouter you can pick a transparent or opaque background.
- **FLUX 3.1 Video:** Up to 8 image, video and audio references in all, a first frame, high or low quality, 5 to 20 seconds, up to 4K, and the 2:1 and 9:21 ratios.
- **FLUX 3 Video through OpenRouter:** Sent with the resolutions it takes (720p to 4K), with a first frame, a last frame and one reference video.

### Box ▸ Models

- **The Models tab:** The top of Box has a Box | Models switch, with how many providers are connected and the model the current conversation uses. Models has its own sidebar: Overview, Providers, Account pool, Model monitor, Image generation, Token usage, Cache hits and Breezell usage.
- **Overview:** One page with your connected providers, the sign-in state and balance of subscription accounts, and endpoints that do not answer.
- **Providers as cards:** Providers are listed as cards, in tabs by kind, with search, Check connectivity and Add compatible provider. A provider opens in the page, or from the bottom, the sidebar's edge or the right, as you choose.
- **Model lists that are easier to read:** A provider's models are grouped by vendor, two lines each with their capabilities, and their details open in place. Sort them, enable or hide them in bulk or by group; 60 show per page.
- **Brand icons for OpenAI-compatible providers:** The icon follows the base URL and knows 42 brands. An address it does not know keeps the OpenAI icon, and Change icon picks one by hand.
- **Narrow windows:** Below 980 pixels wide, the Models sidebar folds into a narrow strip of icons and opens over the page.

### Agents page

- **No false "That window is not open.":** After an update or a restart, and after a project window the Agents page had opened in the background closed itself when idle, working on that project's conversations showed "That window is not open." for about a minute. The Agents page now finds or reopens the project's window right away.

### Interface

- **The secondary side bar's buttons come back:** After the secondary side bar is hidden and shown again, its title row's buttons return to their places instead of staying in the "…" menu.
- **Readable button text:** Button text always sits on its button's own colour: no more hovers that change only the text colour, or text over a pale wash.
- **The chat page in light themes:** The chat page takes the editor's colour, and tables in the chat keep their rules, header and corners with quieter lines; a plugin's table colours still win.
- **Folded rows at the body's size:** The wait line, Thinking, tool rows and folded turns use the same text size as the body; an opened thought stays smaller.
- **Corner cards in dark themes:** The hot update card, storage cleanup, the notice cards and the bell's list take the side bar's colour in dark themes.
- **Provider sheet edges:** A provider sheet that slides in from the bottom or a side draws only the edge facing the page and its two round corners, instead of doubling the pane's own lines.
- **Sash grips stay:** The grip for dragging a divider no longer fades after two idle seconds, which read as blinking.
- **Wider corner cards:** The cards in the corner, such as notices, the bell's list and the hot update card, are now as wide as VS Code's notifications.

## 1.4.744 · Hot Update · 2026-12-10

This version was not released. Its changes are in 1.4.750.

## 1.4.743 · Hot Update · 2026-12-09

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Long conversations no longer stutter:** Scrolling and typing in a very long conversation no longer makes the screen hitch.
- **Conversations and subagents open faster from the Agents page:** Opening another project's long conversation or subagent no longer sends the whole conversation over again, so there is far less waiting and far less lag in that project's window.

### Agents page and subagents

- **Its own mode and model from the moment it opens:** On the Agents page the composer first showed Agent and the default model, so a message could go out in the wrong mode. It now shows the conversation's own mode and model as it opens and sends in them; conversations handed over from a window with no folder keep their model too.
- **Subagent pages no longer blank or slow:** Opening a subagent could show a blank page first, or spin for about 6 seconds even for a short conversation. Its content and working line now show at once.
- **A subagent of another window gets its own composer:** When you opened a subagent of another window from the lead conversation's card, the composer was at first the page's own, with a mode picker. It is now the subagent's own composer from the start.
- **Subagent cards open the right subagent:** When the lead conversation is in another window, its subagent cards open that subagent itself, never another copy, and it no longer disappears right after opening.
- **Subagents can be opened while a reply streams:** While the lead conversation is still writing, clicking a subagent row or expanding an earlier turn no longer gets pulled back to the bottom before the click lands; holding a subagent row pauses auto-scroll.
- **The lead can answer a subagent's report once:** After a subagent reports, the lead can send it one more message, to answer its question or have it go on; before, it had to wait until you said something. When you press Try again to restart a subagent that failed, the lead's message goes in at its next step instead of being refused.
- **Try again stays during an outage:** When a lost connection failed the lead and its subagents together, each subagent's error used to wake the lead again, hiding its Try again button for minutes and adding more error cards. Now the lead stays on its error and waits for your Try again or your next message.
- **Waiting on a task that does not exist says so at once:** When the model waited on a background task that does not exist, it waited out the full time limit, up to a quarter of an hour, and then said it was done. It now reports at once that there is no such task.

### Conversations and files

- **File names listed in a reply open:** When a reply first writes a folder's full path and then lists file names in it, clicking a file name opens that file in that folder instead of failing to find it.
- **Two words joined by a slash are no longer a file:** Two words joined by a slash in a reply, such as read/write, are no longer shown as a file you can click.
- **A very large current file is not put into the request:** With a very large single-line file open in the editor (minified JSON, for example), it is no longer attached to the request in full: a current file over the size limit is skipped, and very long pasted text is saved as a file before sending.
- **Switching models no longer fails on a too-long context:** After a long conversation switched from GPT to Claude or another model, the request could fail with "prompt is too long". The length is now estimated the way the new model counts it, and the conversation is compacted first when needed.

### Memory and background work

- **Less memory for long conversations and pictures:** A conversation you leave is released in full; while a conversation runs, tool pictures that will not be sent again leave memory; and the first request of each turn no longer sends earlier turns' pictures again.
- **Background checks run once for all windows:** The sign-in check and other background work now run in one window on behalf of all of them, and windows you cannot see no longer check on a timer of their own. After the computer wakes from sleep, the windows no longer all reconnect at once.

### Performance monitor

- **Remote hosts of other windows are shown:** Box ▸ Performance now lists the WSL and SSH hosts every open window is connected to, so a window with no project also sees the processes on the WSL project's host; each host is listed once.
- **Dev environment can pick a host:** Dev environment can show this computer or a host another window is connected to, stop toolchains there, or Keep closed them; a background process that is kept closed is stopped again sooner when it comes back.
- **Agent host has its name:** The process that showed as "undefined" in the process list is now shown as Agent host.

### Plugins

- **Plugins can name the Breezell versions they support:** The plugin market reads the Breezell versions a plugin names before it installs: a version that needs a newer Breezell is not downloaded or installed, and its update notice asks you to update Breezell first, with a button that opens the Updates page.

### Phone app and web version

- **A picture can be sent on its own:** In the phone app or the web version, a picture or file with no words now goes to the Agent on the computer. Update both to 1.0.10.

### Models

- **GPT 6.1 Astra removed:** The model lists no longer offer GPT 6.1 Astra, which does not exist.

## 1.4.742 · Hot Update · 2026-12-09

This version number was used for internal testing and was not released. For the changes after 1.4.741, see 1.4.743.

## 1.4.741 · Hot Update · 2026-12-08

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Plugin agents' subagents no longer shown as idle by mistake:** When you use Claude Code, Antigravity CLI or another plugin agent through Agent Bridge, switching conversations no longer shows its subagents that are still working as Idle.
- **File paths of WSL projects open everywhere:** In a local window, a WSL window and a window connected to WSL over SSH, a file path in the chat opens the copy of the file that window can read.

### Plugin agents

- **Subagents no longer fall back to Idle:** Before, while a plugin agent's subagent was still working, switching to another conversation turned its status on the Agents page and in the sidebar to Idle until its next step; during a long command it could stay Idle the whole time. Now a subagent shows Working for as long as it works.
- **The subagent's page, phones and the web version:** The same problem briefly hid the working line and the Stop button on the subagent's page, and showed it as idle in its card in the lead conversation, on phones and in the web version. All of them now show the subagent as it really is.

### Files

- **Opening files of a WSL project:** File paths in chat messages, code reviews, analysis reports, tool results and the message box could point, across WSL windows, local windows and windows connected to WSL over SSH, to a place the window could not reach, and then failed to open. Now a local window opens the file the way Windows reads WSL, and a remote window opens the copy on its own connection.
- **Conversations opened in another window:** When a conversation is opened in another kind of window (for example written in a WSL window and read in a local one), its files move to places that window can open as well.

### Performance

- **Remote host memory shown correctly:** In a WSL or SSH remote window, Box ▸ Performance ▸ Overview showed Memory on the remote host and each process's memory as hundreds of millions of GB, and its findings said a process used that much. It now shows the real usage.

## 1.4.74 · Hot Update · 2026-12-07

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Stop works while a request is being prepared:** If you press Stop while Breezell is still preparing the request it is about to send, the turn ends at once and no request is sent afterwards.
- **Terminal output no longer split into one character per line:** For commands in PowerShell on Windows and similar terminals, the card and the result the model gets now match what the terminal shows.

### Stop

- **Stop while the request is prepared:** Before sending a request, Breezell reads memories and rules, loads prompts, measures the conversation, gathers earlier tool results and, when needed, condenses the conversation. Before, pressing Stop during this waited for all of it to finish, and if one step never answered, the turn could not stop. Now Stop ends the turn at once, and no request is sent afterwards.
- **Stop before a file edit:** If you press Stop while Breezell is making the checkpoint for a file it is about to edit, the edit does not start later.
- **Waiting for a tool to start counts too:** In 1.4.73 Stop's deadline covered only waiting for a tool's result; now it starts while the tool is still starting, so a tool slow to start no longer holds the turn. A tool that starts late is still told to stop, and its result is not used.
- **Plugin agents:** Stop also ends a Claude Code or Antigravity CLI turn at once while it is still being prepared (its history, memories, attachments, rules and prompts), and when they call Breezell's tools (such as file edits, error checks, MCP tools, plan updates and memory lookups), Stop no longer waits for one that never answers.

### Terminal

- **Output matches the terminal:** In PowerShell on Windows and similar terminals, commands redraw the screen by moving the cursor. Before, Breezell sometimes read such output with the command or its output split into one character per line, or with progress text the terminal had already overwritten. Now the output is read the way the terminal reads it: cursor moves, progress bars, screen clears, wide characters such as Chinese, and colour codes all mean what they mean in the terminal.
- **The card and the model see the same output:** The terminal card in the conversation and the command result the model gets are read from the same output.

## 1.4.73 · Hot Update · 2026-12-07

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Stop no longer gets stuck:** After you press Stop, the turn ends within seconds. A tool that never answers no longer keeps it running until you restart Breezell.
- **Videos no longer block a send:** When a model cannot watch video, or a clip is over its limit, the model gets the video file's path to work on with its tools; you are told when a clip is too large.
- **New OpenCode Go models:** GLM-5.4 and MiniMax M4.

### Stop

- **No more waiting on a tool that never answers:** Before, when some tools (such as write_to_file, run_script or update_memory) never answered, Stop just kept waiting for them: the turn could not stop, and only a restart ended it. Now, after Stop, a tool that writes files or one that can be interrupted (such as a terminal command) gets at most 5 more seconds to return its real result, and every other tool is let go at once. A tool let go may still finish in the background, but its result is no longer used.
- **Plugin agents too:** When Claude Code or Antigravity CLI calls Breezell's tools, Stop follows the same rule.

### Video attachments

- **A clip the model cannot take goes as its file path:** Before, an attached video always went into the request as it was, whether or not the model or connection could take it. Now, when the model has no video input, the connection cannot carry video, or the clip is over the provider's limit for one request, Breezell gives the model the video file's full path instead and tells it that it has not seen the video. The model can work on the file with its own tools when the task needs it.
- **A notice when a clip is too large:** When the model does watch video but a clip is over its limit, a notice says "Your video is too large: … so it was sent as a file path instead.", naming the clip, the model and the limit in MB.
- **Gemini no longer blocks the send:** Before, a clip over Gemini's limit kept the message from being sent; now it goes as a file path, as above.
- **A clip with no file is saved first:** A video pasted in, or dropped from outside the workspace, is saved as a file when you send it, so the model can get its path.
- **The newest clips go first:** When one request cannot hold every clip, the newest go as video and the older ones as file paths.

### OpenCode Go

- **GLM-5.4 and MiniMax M4:** OpenCode Go's model list adds GLM-5.4 and MiniMax M4, with the prices Go lists.
- **MiniMax M3.1 Flash watches video:** Through OpenCode Go, MiniMax M3.1 Flash now gets attached videos directly.
- **GLM-5.4 gets videos as paths:** OpenCode Go does not accept video for GLM-5.4, so through Go its videos go as file paths.

## 1.4.72 · Hot Update · 2026-12-07

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Plugin agents' questions no longer get stuck:** When a plugin agent (Claude Code, Antigravity CLI) asks you a question, its card now stays until you answer. Before, what the agent sent next could hide it, and you and the agent were left waiting on each other.

### Plugin agents (Claude Code, Antigravity CLI)

- **The question card stays until you answer:** After asking, a plugin agent often sends more of the same step: thoughts, text or other tool calls (Antigravity CLI sends a step's thought after its question). Before, the first of these put the conversation back into its running state and hid the question card: the agent waited for your answer while you could no longer see the question. Now the card stays until you choose your answers and press "Continue", or press "Skip".
- **Nothing sent meanwhile is lost:** Thoughts, text and tool results that arrive while the card waits are kept and shown once you answer, and the agent carries on.

## 1.4.71 · Hot Update · 2026-12-06

This is a hot update for 1.4.7, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Teams teammates no longer spin idle:** In Teams mode, a teammate that had finished its work was woken again and again, handed a follow-up task with nothing in it, and spent a turn on it. This is fixed. It did not depend on the model: Qwen and other models all ran into it.

### Teams

- **Finished teammates stay finished:** When the lead agent or another teammate used the built-in browser, Breezell sent the team a shared-browser notice. That notice woke every teammate that had finished, gave it a follow-up task holding only the notice (such as "owen: follow-up"), and had it spend a turn and a model request on it and report to the lead again, every time the browser was used. Now such notices are read with a teammate's next wake and wake no one by themselves.
- **Stopped teammates stay stopped:** A teammate you or the lead stopped is no longer woken by these notices either; when the lead or you write to it, it goes on as before.
- **Messages to everyone still arrive:** A message the lead or a teammate sends to everyone ("*") still wakes each member.

## 1.4.7 · 2026-12-06

This is a new full release: download the installer and install it again. It includes everything from the 1.4.6.1 to 1.4.6991 hot updates. Below are the changes since 1.4.6991, by component.

### Highlights

- **Room Sharing:** Box has a new "Room Sharing". Put the models of your own API sources in a room and share them: people who join with the room number and key use them on the "Rooms" tab of the chat's model picker. You decide which models each member gets and how much they can use each day.
- **A big Image Studio update:** Brush region edits, outpainting, background removal, variations, multi-model comparison, before-and-after comparison, local adjustments and export, prompt polishing and prompts from a picture, and 13 video models on OpenRouter.
- **Titles that follow the conversation:** When you send a new message, the title adjusts to the conversation by itself; a conversation you renamed by hand is never overwritten. Titles can also have a model of their own.
- **One kind of notification card:** Every notification that pops up and the bell's notification list are cards of one deck, with their whole text; a background conversation that finishes or fails, and a window that closed unexpectedly, are shown with a card too.
- **Under the hood:** The editor is now based on VS Code 1.150 and runs on Electron 45.6.0.
- **Phone app 1.0.9:** One phone can add several computers, and connect remotely through your own servers.

### Room Sharing (Box ▸ Room Sharing)

- **My rooms:** "New room" creates a room. Its card shows its state (Open, Paused, Expired), its members, its models and how many people wait for approval.
  - The "Settings" tab: name, description, visibility (a public room is listed in the lobby; a hidden one is joined only by its number; both need the key), member limit, closing date (empty: stays open), daily requests per member, daily tokens per member, what new members can use (every model, chosen models, or "None until I give some"), and "New members wait for my approval".
  - The room key: type your own or press "Generate"; it is shown only once, when the room is created. Afterwards you can only "Reset key", and choose to remove the current members at the same time so that they join again with the new key.
  - While you "Pause room", members can neither use the room's models nor enter it; the settings and members are kept, and "Reopen" opens it again. "Delete room" deletes its sources, members and usage records too, and cannot be undone.
  - "Copy room number" and "Copy invitation (number and key)": the copied invitation starts with Breezell and its website address, and pasting it is all the other person has to do.
- **Sources and models:** On the "Sources & models" tab, "Add source" takes an API address, a wire format (Anthropic Messages, OpenAI Chat or OpenAI Responses) and an API key; "Fetch models" lists what the source offers, and you filter and tick the ones the room gets. When a source lists none, add them by name. Keys are kept encrypted and never shown in plain text again once saved, not even on the owner's screen; members' requests to the room's models are made by Breezell, so a member who is not allowed to see the keys never receives them on their device.
- **Members:** The "Members" list lets you approve requests to join ("Let in"), "Ban" and "Unban", "Remove", write a note on each member and choose the models they can use; it also shows when each one joined and last used the room.
- **Whether members see the keys:** By default members only use the models and never see the keys. Before you turn on "Members can see the API addresses and keys", Breezell warns you that members can then use your keys directly outside the room, at your cost. It can also be allowed for single members only.
- **Usage:** The "Usage" tab lists requests, input tokens and output tokens per day (UTC).
- **Joining a room:** In the "Lobby", search public rooms by name or description and join; join a hidden room with "Join by room number" and the number and key its owner gave you. Paste a whole invitation into either the number or the key field and both are filled in and you join at once. In a room that needs approval you see "Waiting for the owner to let you in." until you are let in.
- **Using it in a conversation:** A room's models are on the "Rooms" tab of the chat's model picker, grouped by room. The "Joined" tab lists the models each room gives you, your daily allowance and what you used today, and has "Leave room"; a room that is paused, expired or closed says it cannot be used now.
- **Account:** Room Sharing needs a Breezell account. When the sign-in runs out it is renewed and the rooms are read again, so the rooms you joined are not emptied. The room's "Privacy" page says how keys are kept and how conversations and usage records are handled.

### Image Studio

- **Region edits:** Besides "Box", the mask tools have "Brush" and "Eraser", with a brush size, undo (Ctrl+Z), redo (Ctrl+Y) and "Clear brush mask".
  - A reference picture in the message box can be region-edited directly: it is marked "Edit", and the extra instructions apply only to the boxed picture.
- **Outpainting:** "Outpaint" takes a target aspect, a subject scale and a position (center, top, bottom, left, right), or drag the original picture into place, and a description of what the expanded area should show.
- **Quick edits:** "Remove BG" keeps the original's shape; "Variations" makes different versions of the same picture.
- **Multi-model comparison:** Turn on "Compare" in the composer to send one prompt to 2 to 4 image models at once and see them side by side (the button reads "Compare ×N").
- **Before and after:** An edited result can switch to "Compare" to see it beside the original.
- **Local adjustments and export:** "Adjust & Export" works on this computer, without calling a model.
  - Adjustments: exposure, contrast, saturation, warmth, film grain and vignette.
  - Filter presets: Original, Vivid, Warm, Cool, Film, B&W.
  - "Crop & transform": free crop, rotate 90° left or right, flip.
  - "Export": quality and width, or "Save to library"; hold "Hold original" to compare.
- **Prompt assist:** "Polish" has the chat model polish and expand the prompt, and "Undo" takes it back; "Describe" writes a prompt from a reference picture. Both need a chat model set in Box. New styles too: Architectural, Editorial Poster, Product Studio, 3D Blind Box and more.
- **Video:** 13 video models on OpenRouter, with the pictures and other inputs they take.
  - A new "Camera" parameter: Static lock, Slow push-in, Pull out, Horizontal pan, 360° orbit, Tracking shot, Crane up, Aerial drone, Handheld.
  - "Capture frame" takes the current frame of a video, to add as a reference picture or "Set as first frame" and go on with the next shot.
- **Library:** "Add to favorites", filter by model, put several works in a "Collection" or "Remove from collection", and export many at once ("Export (N)"). Favorites and collections are more reliable, and a batch export no longer freezes the editor.

### Conversations

- **Conversation titles:** When you send a new message, the title adjusts from the current title and the newest message: a new topic changes it, a short follow-up keeps the topic, and a conversation you renamed by hand is never overwritten.
  - The switch is "Update title on new messages" under Box ▸ Feature Options ▸ Conversation title; with it off, a title is made once, from the first message.
  - Box ▸ Models has a new "Chat · Title Generation": "Follow Chat model", or a "Dedicated model".
  - A conversation brought from another window or imported keeps its title; subagents and teammates are named when they are made and are never renamed; a Teams lead's title is refreshed too. Titles in the history no longer have a hover tip.
- **The changes card of each turn:** The "N files changed" card at the end of each turn is better in these ways.
  - It lists the files subagents changed too, with "All", "Main" and "Subagent" to switch between; a subagent's name has "Open subagent conversation", and "Open files" opens the files.
  - Files the agent changed with run_script are listed like direct edits, on the card, in Code Review and in each file's added and removed lines, and the card jumps to where they changed; deleted folders are listed too.
  - The card lists what the turn bar counts and what Git commits; the Git commit dialog's line counts are what is still uncommitted, its shades and checkboxes match the Agents page's Git, and the card speaks your interface language.
  - In a narrow side bar the card's buttons become icons; resizing the panel no longer breaks its row; expanding it scrolls it into view.
- **Long conversations:** A long conversation opens with its newest 100 messages and never waits for another conversation to be saved; another project's conversations are read the same way. Clickable code names in replies are searched for once, so long conversations scroll more smoothly.
- **Replies written in the background:** What a reply wrote while its conversation was not on screen shows at once when you open it, instead of being replayed; only the words that arrive afterwards fade in.
- **The wait line:** It also shows while an edit is checked for problems and before a tool starts running, instead of a blank space.
- **Content moderation:** When an API service's content moderation refuses a request, Breezell retries by itself and says the reason is "a content-moderation refusal"; the error card says it is content moderation, not the network or a malformed request, so you can change the content or the model and try again.
- **Conversation lists:** The IDE's history, the Agents page and the phone sort conversations by when you last sent a message in them, so two agents at work no longer keep swapping places.
- **A turn's total time:** Two cases that undercounted it are fixed, and the computer and the phone show the same time.
- **The credits-used-up card:** It shows only when a turn that uses Breezell's credits really ran out, not as soon as a conversation opens, and never on a plugin agent's conversation.
- **Deleted files:** Clicking a file on an edit or write card that no longer exists says "File no longer there" on a notice card, instead of doing nothing.
- **Where the chat appears:** Going back from a subagent's page, the terminal's "Add to Chat", Ctrl+L or another window bringing up the chat shows it where you are, instead of taking you from the Agents page back to the IDE.

### Terminal and projects

- **Confirming deletions:** Whether a delete command is dangerous is now judged by the folder the command really runs in, and you are asked again when needed.
- **fish:** Folders with unusual names are quoted correctly.
- **Long commands and output:** A very long command or output no longer freezes the window.
- **The Agents page's terminals:** In a window with several folders, a new terminal on the Agents page starts in the conversation's focus folder; without one it asks for the folder, as the IDE does.
- **Projects open in the background:** "Open in IDE" brings a background project's window to the front, and background projects in WSL close properly.

### Plugin agents (Claude Code, Antigravity CLI)

- **Stop at once:** Stop shows as stopped at once, and the next turn waits until the previous one has really ended.
- **Long conversations go on:** In a long plugin-agent conversation, once earlier replies leave memory, it still goes on in its session instead of starting over.
- **Background work:** Titles and the other background work of plugin-agent conversations run light on the plugin's own model and leave no extra conversation behind.
- **With Agent Bridge 1.2.4:** Agent Bridge on the plugin market is now 1.2.4; once updated, you get the following.
  - Claude Code and Antigravity CLI can use Breezell's run_script, deleting and renaming files, updating memories, finding settings, reading your terminals, the built-in browser (screenshots reach the agent as pictures) and the database tools; their changes are reviewed like Breezell's own edits.
  - A mode a plugin added reaches the agent with its instructions.
  - A new message while the agent works no longer stops its subagents; on Stop, "Stop subagents with the lead agent" under Box ▸ Feature Options ▸ Subagents decides.
  - Antigravity CLI's own MCP calls are asked about in Breezell.

### Git

- **Your Git settings honoured:** The Agents page's Git panel, the Git commit dialog of each turn, and commits, merges and pushes from the phone all follow your Git settings in the editor, with the same results as the Source Control view.
- **Force push:** The Agents page's Git push has "Force push", which asks first; without git.allowForcePush in the settings it says force pushing is not allowed.
- **AI commit messages:** Wherever they are written, they no longer contain the model's thinking, extra quotes or code fences.
- **WSL and SSH projects:** Git commands run where the project is, and a WSL or SSH folder opens by its own spelling; the Agents page's Git no longer counts files on another drive as part of the repository.

### Memories

- **Sleeping and waking:** Memories go to sleep by time and outcomes only: counted from their last use, P0 never, P1 after 30 days and P2 after 7 days unused; how many there are no longer matters. Sleeping memories are still recalled, and any use, plugin agents' replies included, wakes them. An automatic memory is deleted only after a year asleep and unused (half a year for P2).
- **Memory settings:** "Budget & Maintenance" is now "Lifetime & Maintenance": it says how long memories are kept and shows how many memories, skills and lessons are in use; the library marks each memory's state.

### Models and providers

- **New models:** MiniMax-M4, Qwen4-35B-A3B, Amazon Ergo-1.0 (with the AWS icon, its thinking carried over between requests, and its own output limit), and AMD Radeon Cloud's Hy4-flash.
- **Model lists:** AMD Radeon Cloud's and OpenCode Go's model lists are up to date; an AMD model's thinking slider offers only what its requests really send.
- **New provider:** OpenDesign API, on several wire formats, with its official icon.
- **Anthropic-format addresses:** AMD, DeepSeek, Kimi, MiMo, Zhipu and OpenCode on the Anthropic format, custom API slots included, send their requests to the right address and no longer fail with 404, 403 or 405.
- **Gemini account sign-in removed:** Signing in to Gemini with a Google account can get the Google account suspended, so Box, the model picker, the image page and the phone no longer offer it. Earlier sign-ins count as signed out, conversations that used it move to another model, and nothing is sent through it any more. Gemini with a Google API key is not affected.
- **Sign-in client versions:** The GitHub Copilot, Kimi Code, Grok and DeepSeek account sign-ins use the newest client versions.

### Notifications

- **One deck of cards:** Every notification that pops up is a card of one deck in the corner, and VS Code's own notifications no longer appear.
  - The whole text shows, without being cut off; buttons, menus and progress bars are on the card.
  - The countdown that closes a card pauses while the pointer is on it, while it is open, or while the window is not focused.
  - Many notifications stack up with "+N more", which you can "Collapse" or "Clear all".
- **The bell's notification list:** The same cards as those that pop up; "Do Not Disturb" and "Hide notifications" work as before.
- **Background conversation cards:** When a conversation finishes in the background ("Chat ready", with "Jump to Chat"), fails ("Chat error", with "View Chat"), or a window closed unexpectedly last time ("Session saved", with "Open Conversation"), a card appears in the corner, which you can also leave for "Later"; the history and the Agents page mark unread states with dots of the same colours.
- **Other notifications:** Failed account sign-ins and sign-outs, export and import results, failed restores, Gemini's attachment limit, joining a group and others are the same cards too.

### Interface and editor

- **VS Code 1.150:** The editor is now based on VS Code 1.150 and runs on Electron 45.6.0.
  - The Settings editor no longer shows VS Code's own Chat group; Breezell's AI settings are all in Box.
  - File icons on editor tabs are centered again; the chat side bar's title takes the free width, with New Chat, Rules & Skills & Memory and Chat History on the right, and no extra maximize button.
  - .ts files in the breadcrumbs no longer offer "Video Preview"; Breezell's code boxes no longer pop up hover tips.
- **The built-in browser's start page:** Redesigned.
  - Type an address, ":port" or a local HTML path, "Pick local HTML file to preview", or drop a file on it to preview.
  - It lists "Open tabs", "Quick preview" (the HTML file in the editor, the workspace's HTML and the servers running on this computer) and "Recent", where you can reload a tab, copy its address or remove a record; files have the Explorer's icons.
  - The chat panel, the address bar and the phone read a typed address by the same rule.
- **Diagrams:** A Mermaid diagram in a reply has "View larger", which fits the window; zoom with the wheel, drag to move, double-click to zoom or fit, and "Copy diagram source".
- **Syntax colours:** A scheme picked under a dark theme no longer leaves near-white, unreadable text on a light theme.
- **Linux packages:** The right native components for the target architecture, and an updated dependency list.

### Files and search

- **Results in one file:** A search in a single file lists its lines under that file, instead of each line number as a file of its own.
- **Large files:** Files over 16 MB are skipped by search instead of being read whole.
- **WSL files:** On Windows, outside changes to a file opened through a `\\wsl.localhost` path are noticed; a file on a Windows drive mounted in WSL opens as that drive's path.

### Phone app 1.0.9 (internal testing)

- **Comes with 1.4.7:** Once the computer is on 1.4.7, the phones connected to it are offered 1.0.9.
- **Several computers:** One phone can add several computers (local network, your own tunnel, Breezell remote), listed side by side to switch between at any time; a new one never takes the place of the one in use.
- **Your own servers:** On the computer or the phone, Box ▸ Phone ▸ Your own servers ▸ "Add a server" takes the server address, SSH port, user, and a password or private key; "Deploy" sets it up in one go.
  - Add several and choose "Which one to use": the fastest from this computer, the one with the fewest connections, or the first that runs, in the list's order.
  - Each shows CPU, memory, disk, connections and uptime, and can be paused, updated, renamed, given a domain (its encryption certificate is obtained and renewed automatically) or removed.
  - When the server already runs a remote bridge, take it over, or share it with other accounts without getting in each other's way. Your own servers use no remote hours.
- **Breezell remote hours:** Counted per connected phone (two at once count double); a computer that is only online counts none. You are asked before a second phone starts counting, and when the hours run out the phone says so at once, with your remote hours and balance.
- **Reading and viewing:** Pictures open full screen and zoom with two fingers; formulas and Mermaid diagrams in replies look as they do on the computer; with the PDF reader from the plugin market installed, PDFs open on the phone.
- **Conversations:** A subagent's report is a card of its own; a long pasted message reaches the computer, and one that is too long says so plainly; the mode and model menu asks other windows and tries again when it fails to load, and no longer fills the screen on older systems' WebViews.
- **Git and projects:** The Git page asks before a force push as the computer's Git settings say; a long press on a background project opens its panel, where you can close it (right-click on a computer).

## 1.4.6991 · Hot Update · 2026-12-01

This is a hot update for 1.4.6, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Subagents pick up where they stopped:** When a subagent stops on an error or an editor restart, the lead agent can tell it to go on from where it stopped, with everything it has read, instead of starting a new one from scratch.
- **A changes card for every turn:** Each turn ends with a collapsible card of the files it changed: open them, review the changes or run Git actions from there. The Git commit dialog is redesigned too.
- **Extra High for Gemini 4:** Gemini 4 Hydrogen and Neon offer Extra High thinking however you connect to them.

### Agents

- **A dropped connection no longer ends the turn:** When the connection drops while the model is writing a tool call, the call is recorded as not run and written again; the text before it stays and the turn goes on.
- **Stopped subagents go on:** When a subagent stops on an error or an editor restart, the lead agent can tell it to go on. If it then fails again before doing anything, the lead tells you the error instead.
- **Closed subagents stay closed:** A closed subagent no longer offers Retry and never runs again.
- **Stopping the lead keeps its subagents:** Box ▸ Feature Options ▸ Subagents has a new "Stop subagents with the lead agent" switch, off by default: Stop ends only the lead's turn, its subagents finish their work, and their reports wait for the lead's next turn.
- **Reads, commands and scripts:** The agent can read several parts of a file at once and run a command in a given folder, command output is more compact, and editing files from a script is more reliable.

### Models

- **Extra High for Gemini 4 Hydrogen and Neon:** Extra High is offered with a Google key, a custom API or any other connection. Where it is not known to take effect, a card above the message box says so, with "Use High". Through Antigravity CLI it is no longer flagged.
- **New models:** The latest Gemini and Kimi aliases, plus Step 5, Ling 3.2 Air, LingSante 3.1 Air VL, MAI-Image 2.7, HY-World 2.1 Panorama and Recraft V4.1 Flash V2.

### Agents page

- **"@" lists that project's files:** Reading another project's conversation on the Agents page, "@" in its message box now lists that project's files, not this window's.

### Interface

- **Git commit dialog:** Redesigned: it shows the current branch, file icons and lines added and removed, and you can inspect each file's changes.
- **History and account:** The chat history panel is redesigned, with the New Agent button and selected rows in neutral gray; the account menu in Box is redesigned too.
- **Browser tabs:** The built-in browser's tab strip matches the editor tabs, and the follow-agent button uses the theme color.
- **Other fixes:** The changes bar no longer keeps entries that are gone; SVG images can be pasted; jumping to a line no longer selects it.

### Memory

- **Each project keeps its own memories:** Two projects that were once open together in a merged window no longer read each other's memories as their own.

### Phone (beta)

- **Extra High hint:** Picking Extra High for Gemini 4 Hydrogen or Neon on the phone shows the same hint as the computer under the option when it may not take effect.
- **Folder before the command:** A command run in a folder of its own shows the folder first in its step header.
- **No app update needed:** Both only need the computer on 1.4.6991; the app already on the phone shows them.

## 1.4.699 · Hot Update · 2026-11-30

This is a hot update for 1.4.6, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Projects open in the background:** The Agents page and the phone show the projects opened in the background to run agents, what they are doing and how much memory each takes, and close the ones you no longer need.
- **Plugin modes per conversation:** A mode a plugin adds is kept per conversation, and that conversation's model, subagents and teammates all work in it.
- **A faster Agents page and switching:** Opening another project's long conversation and switching back and forth between conversations are faster.

### Models

- **xhigh for Gemini 4 Hydrogen and Neon:** With a Google key, Gemini 4 Hydrogen and Neon can think at xhigh; Argon and Carbon still stop at high.
- **New models:** Solar 4, MiMo-V2.6-Flash-MOPD, Inkling 2 Mini, DaisyRose 27B and Pixtral Large 2502 on OpenRouter, and TeleAI's Xing4.1-Preview, now get their own output limits, thinking settings and icons.
- **Sign-in:** Signing in with Copilot, Kimi Code, Grok, Antigravity and DeepSeek Harness accounts uses their latest client versions.

### Plugins

- **Plugin modes per conversation:** A mode a plugin adds is now kept per conversation: picking it in one no longer changes the others or other windows; that conversation's model, subagents and teammates all work in it, and the Agents page shows the same mode. When its plugin is turned off or the mode is gone, the picker says which built-in mode is used instead.
- **Queued messages:** Messages queued while Claude Code or Antigravity CLI is answering are sent once it finishes.

### Agents page

- **Projects open in the background:** The side bar has a new Open in Background list: the projects opened in the background to run agents (from the Agents page or a phone), each working, waiting for you or idle, with the memory it takes; right-click one to open it in the IDE or close it, asked first while its agents work. Each is a whole editor, so closing the ones you no longer need frees memory.
- **Subagent effort:** A subagent's model card opens the full model panel, so its thinking effort can be picked there.
- **Loading:** A conversation that is loading takes the reading width.

### Performance

- **Another project's long conversation:** Opening another project's long conversation on the Agents page no longer redraws it again and again as its parts arrive, so it opens much more smoothly.
- **Far less sent between windows:** Reading another project's conversation now takes from that project's window only what changed since it was read; a conversation that has been idle needs next to nothing.
- **Switching back and forth:** The conversations you left most recently stay ready, so going back to one no longer reloads it and it shows sooner.
- **Opening a conversation again:** Another project's conversation you just read on the Agents page is kept a while, so opening it again shows it at once.

### Conversations

- **Typography and inline code:** Conversation text, file icons and inline code have a refreshed look; inline code that is not a file name takes the theme's code color.

### Memory

- **A way of working you taught:** A way of working you teach in a conversation becomes a memory of its own: said once, it is kept with lower trust; said again in another conversation, it is kept for good.
- **Turns whose checks failed:** When a turn's checks (tests, for example) failed, its outcome is no longer kept as a lesson; its other memories are kept as usual.
- **Nothing lost in bulk:** When memories are sorted out, one that has a problem is skipped on its own and the turn's other memories are kept.

### Box

- **Storage:** The Storage page's workspaces card no longer shows two pagers.

### Phone app (internal testing)

- **Projects open in the background:** The side bar has a new Open in Background list with each project's state and memory, as the Agents page shows them; tap one to open it on the phone or close it on the computer, asked first while its agents work, and told why when the computer keeps it open.
- **Plugin modes:** The conversation's mode picker lists the modes plugins added on the computer; the one picked goes with the next message, and each conversation keeps its own.
- **Git through the computer:** The Git page now works the computer's Git panel: the commit message is the computer's, both ways, with Commit, Amend, Commit and Push, an AI commit message, hunk checkboxes, push and shelve; a checkbox ticks with one tap and the files keep their places.
- **Interface size:** This phone ▸ Display has an interface size slider from 40% to 130%, 80% by default.
- **Back to the lead:** Going back from a subagent's page to its lead shows the newest part at once, instead of older messages first and then a jump.
- **Phone app 1.0.3:** All of this needs the phone app 1.0.3, which the phone offers as an update; the background projects, plugin modes and the Git page also need this computer on 1.4.699.

## 1.4.698 · Hot Update · 2026-11-29

This is a hot update for 1.4.6, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Memory boost (experimental):** Turn on Memory boost in Box ▸ Experimental and every conversation's model knows when and how to look things up in memory, for Breezell's models and plugin agents alike.
- **A sharper memory lookup:** When the model looks up memory itself, it takes in what the conversation is doing and the files involved, and it can look up by file.
- **Error cards and Try again on the phone:** A failed turn shows the desktop's error card and "Try again" on the phone, and the computer's own retries show their progress there too.

### Memory

- **Memory boost (experimental):** Box ▸ Experimental has a new Memory boost, off by default. When it is on, every conversation's model is told when to look things up in memory: when a task starts, when you refer to earlier work, on a new error, and before changing a file whose history it does not know; a memory that may predate a later change is checked against the code as it is now. It works for Breezell's models and for plugin agents (Claude Code, Antigravity CLI); with it on, the model may look things up more often.
- **A sharper lookup:** When the model looks up memory itself, it takes in what the conversation is doing and the files involved, and it can look up by file: the memories about that file and its edits. Searching for a file name finds that file before its tests; words such as "yesterday" or "last week" bring up the memories from then first; the first results come with a one-line summary.
- **Outdated memories:** A memory whose code a later change took out is listed last, with a note, and no longer added to conversations by itself; opening it reads the file again and drops the note if the code is still there.
- **Memories used:** A memory the model looked up and then quoted in its reply counts as used; looking the same thing up again and again gets the model told to try another way.

### Plugin agents

- **What the context holds:** In Claude Code and Antigravity CLI conversations, the context panel by the message box lists the system prompt, tools, rules, memories, skills, MCP and subagents on their own instead of counting all of it as the conversation; update the Agent Bridge plugin to 1.2.3 for this.
- **Memory boost:** With Memory boost on, plugin agents can look up Breezell's memory from the start, and what they look up and quote counts as used.

### Agents page

- **Quotes go to the right conversation:** On the Agents page, text you select in another conversation you opened to read is quoted into that conversation, no longer into the page's own chat under it.

### Phone app (internal testing)

- **Error card and Try again:** A turn that fails shows the desktop's error card on the phone: the title, the explanation, the error's details to open and copy, and "Try again", which runs that turn again on the computer; it is off while the Agent works, and says why. When Google asks for one more confirmation after sign-in, the card opens that page.
- **Retry progress:** While the computer tries again by itself, the phone's waiting line shows the desktop's line, for example "Model response timed out. Retrying… (1/3)", counting down to the next try.
- **Connection notice:** The ongoing notice follows the real connection: it says "Reconnecting to …" while reconnecting and goes away once you disconnect or reconnecting stops; its icon now shows in the status bar, not only in the notification shade.
- **Phone app 1.0.2:** All of this needs the phone app 1.0.2, which the phone offers as an update; the error card and Try again also need this computer on 1.4.698.

## 1.4.697 · Hot Update · 2026-11-29

This is a hot update for 1.4.6, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **The phone app connects at home and away:** Box ▸ Phone has an External address, and the connect code carries it with this network's addresses; https tunnels connect encrypted.
- **Revert, the context switch and recalled memories on the phone:** The desktop's "Revert to this point", its model menu (with the 200K / 1M context) and each message's recalled memories.
- **Turning phones off stops everything:** Turning off "Allow phones to connect" stops at once what phones started on this computer and frees what it held.

### Phone app (internal testing)

- **External address and tunnels:** Enter the address your tunnel gives as the External address in Box ▸ Phone: the connect code then carries it with this computer's local addresses, and the phone uses the local network at home and the external address away, switching on its own when it reconnects, with no new scan. An https tunnel address (Cloudflare Tunnel, ngrok, cpolar) connects encrypted and says why when it cannot; through a tunnel the connection card says "Through a tunnel" and a settings backup's passphrase is sent on the local network only. The sidebar's Computers also takes a computer's address typed by hand.
- **Revert to this point:** Each message you sent has the desktop's revert button: after a confirm, the conversation and the files go back to that message; it is off while the Agent works. Double-tapping a message to edit it no longer closes the editor at once.
- **Model menu:** The phone's model menu is the desktop's chat model menu: the context (for example 200K / 1M), reasoning, effort and Fast all come from the computer, and after a switch the context ring by the message box shows the size the computer counts.
- **Recalled memories:** Under each message, the memories recalled for it, as on the desktop; open it to see each memory's tags and details.
- **Reading and typing:** Indent guides in the file tree and in code; a more compact message box with no scroll bar, and a button's words are not picked by mistake.
- **Phone names and versions:** Connected phones show their model (for example Pixel 8), and the Updates page lists each connected phone and the version it can update to.

### Desktop

- **Turning phones off:** Turning off "Allow phones to connect" in Box ▸ Phone stops at once what phones started on this computer: the windows opened for them (even with work running), their terminals, and the browser pages they drove go back to normal; the caches they used are cleared.
- **Tunnels and security:** With the port exposed to the internet through a tunnel, connections that have not signed in no longer take a phone's place and must sign in within a time limit, bad sign-in tokens no longer keep the computer asking the server, and a phone coming through a tunnel shows its real address.
- **Model menu:** The desktop's chat model menu and the phone share one set of rules; Claude Opus 5.5 no longer shows GPT-5.5's 272K hint, and a model whose reasoning cannot be turned off says so.

## 1.4.696 · Hot Update · 2026-11-29

This is a hot update for 1.4.6, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Files of an SSH project on the phone:** A project opened over SSH or in a dev container has the Files tab in the Breezell phone app (in internal testing) too: browse, search, edit and save.
- **No white spin buttons on number fields:** Number fields no longer show a white block beside them in a dark theme.

### Phone app (internal testing)

- **Projects over SSH and in dev containers:** Such a project now has the Files tab on the phone: its files are read and written through the computer's window that has it open, and when none has it, that window opens in the background while the phone says "Opening this project's window on the computer". Files can be browsed, searched, opened, edited and saved, and a save is written to the remote. Git and the terminal are not on the phone for these projects yet.

### Fixes

- **Number fields:** Number fields such as Box ▸ Phone's "Port" no longer show white spin buttons in a dark theme; the value is still typed, or changed with the arrow keys.

## 1.4.695 · Hot Update · 2026-11-29

This is a hot update for 1.4.6, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **The Breezell phone app is in internal testing:** The Breezell phone app for Android is being tested. Once a phone is connected to this computer, you can talk to the Agent on the computer from it, see what it changed, and keep or undo the changes.
- **Plugin agents' models in every picker:** The models of Claude Code and Antigravity CLI are listed in every model picker that can use them; with a conversation on one of them, Git commit messages, follow-up suggestions and Cross-Check no longer fail.
- **A reply that thinks its output limit away is tried again:** When a reply uses up its output limit while still thinking, it is tried again at the lowest thinking strength, instead of being cut twice and stopping.

### Phone app (internal testing)

- **Connecting:** Turn on "Allow phones to connect" in Box ▸ Phone and scan the code on that page with the Breezell phone app: a phone on the same Wi-Fi connects to this computer.
- **Conversations:** The phone shows this computer's projects and conversations. You can send messages with pictures, @-mention files and folders, and pick the conversation's model, mode and thinking strength. While the Agent works, the phone shows each step, its subagents and the commands it runs, and tells you when it is done.
- **Reviewing changes:** Code Review shows what the Agent changed a step at a time, line by line, to keep or undo; it is the same record as the computer's Code Review.
- **Files, Git and the terminal:** Browse and edit the project's files, with code in the computer's editor colours; see the project's Git branches and changes, and commit with a message written by AI; run commands in the computer's terminal; and see the pages open in the computer's built-in browser. Spreadsheets and Word documents open right on the phone.
- **Box and keys:** Box's pages are on the phone too, and a setting changed there is saved on the computer. Keys saved on the computer are not sent to the phone unless "Send keys to the phone" is on in Box ▸ Phone.
- **Projects and notices:** Any folder of the computer (WSL included) opens as a project, project groups are the same as on the computer, and Breezell's notices show on the phone.
- **Languages and updates:** The phone app comes in English, 繁體中文, 简体中文, 日本語 and 한국어. Its new versions are paired with the computer's Breezell: once the computer is updated, the phone gets the matching version in the app.

### Plugin agents

- **In every model picker:** The models of Claude Code and Antigravity CLI (through the Agent Bridge plugin) are listed wherever they can do the work, Box ▸ Feature Options' "Teams · Design" and "Teams · Bugfix" included.
- **Conversations on a plugin agent:** With a conversation on a plugin agent's model, Git commit messages, follow-up suggestions, Cross-Check, prompt optimizing and selection assist are done on that model; before, they failed.
- **The model stays after a restart:** A conversation on a plugin agent's model is still on it when Breezell starts again, instead of being moved to the chat model before the plugin is up.

### Conversations and the Agents page

- **Thinking that uses up the output limit:** When a reply uses up its output limit while still thinking, the next try thinks at the model's lowest strength; before, it was sent again the same way, cut again, and stopped after two tries.
- **Long Claude conversations:** Claude 4.5 and later models keep their whole output limit in long conversations, so a long think is not used up early as the conversation grows.
- **Another project's conversation:** On the Agents page, another project's conversation has the same bar under each turn as this window's (Review, Git, Branch from here and more); before, it had only Copy.
- **Closed subagents:** Subagents closed by their lead show as closed everywhere, also while no window has their project open; opening one shows its record without starting that project's window.

## 1.4.694 · Hot Update · 2026-11-27

This is a hot update for 1.4.6, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Opening a conversation in the IDE no longer adds a tab:** A conversation another window's Agents page follows, picked from the IDE's conversation history, shows in the chat beside the editors.
- **OpenCode Go: completions and commit messages work again:** With OpenCode Go models, autocomplete, commit messages, Model monitor and conversation titles are no longer refused.
- **Every GLM model gets its icon:** Models named like "GLM 5.4" or glm5.3 show the GLM icon too.

### Agents page

- **A followed conversation, opened from the IDE:** A conversation started or opened on another window's Agents page is followed by that page from then on. Back in the project's own window, picking it from the IDE's conversation history shows it in the chat beside the editors, and the file in the middle stays. Before, it opened in a new tab in the middle. A conversation that already has a tab still comes up in its tab.
- **Shown by a plugin:** A plugin that shows such a conversation now shows it in the chat beside the editors. Before, nothing switched to it and the plugin kept waiting.

### Models

- **OpenCode Go:** With OpenCode Go models, "FIM autocomplete", Source Control's "Breezell: Generate Commit Message", the checks in Box ▸ Model monitor and the titles conversations get on their own all work. Before, OpenCode Go refused these requests, which belong to no conversation (MissingSessionID).
- **GLM icons:** Models named "GLM 5.4", glm5.3, glm_4.6 and the like show the GLM icon too; before, only names with "glm-" had it. GLM-Z1 and GLM-Zero, named without a version number, keep it.

## 1.4.693 · Hot Update · 2026-11-27

This is a hot update for 1.4.6, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Subagents' changes in Box's review too:** The changes bar over the message box always counted a conversation's subagents' and teammates' changes, but Box ▸ Code Review did not show them. Both list the same changes now.
- **An undo no longer wipes out others' changes:** An undo takes out only the lines its own steps wrote; what others changed in the same file since stays.
- **Thoughts no longer replay or slow the chat:** Opening a folded thought no longer fades its words in a second time, and a very long thought no longer leaves the chat unable to scroll.

### Code Review

- **Subagents and teammates:** Review Changes lists the steps of the conversation's subagents and teammates with its own, tagged "Subagent" or "Teammate"; Review Overview counts them in the conversation's row; "Changes to review in other projects" lists a conversation's subagents under it. Before, only the changes bar over the message box counted them and Box did not have them.
- **An undo takes out only its own lines:** Undoing in Box, with the changes bar's "Discard all" or a file's own button takes out only the lines those steps wrote. Lines changed since by another conversation, a subagent, by hand or by a formatter stay. If those very lines were changed since, nothing is written and the page says why. Before, an undo rewrote the whole file as it was before the conversation's first change.
- **"Keep all" and "Discard all" for every file:** Also for files a script changed and files whose pending changes are no longer in the editor (after reopening Breezell, or with auto-accept on), with or without Git. Before, such files were marked as undone but kept their changes.
- **Deleted files:** A file the agent deleted is a step of its own, listed until you decide it; undoing it puts the file back.
- **No more runaway counts:** For files with Windows line endings (CRLF), the changes bar's line count no longer jumps to tens of thousands; it never shows more than the steps changed.
- **One row per file:** The changes bar no longer lists the same file twice (a path written two ways, or a WSL file named two ways); two different files with the same name show their folder; a row whose file cannot be opened opens Code Review.
- **What was undone stays undone:** A step already undone, or rolled back with a checkpoint, is not brought back by a later undo; undoing a step that a later step depends on asks you first.
- **Review Overview's order:** Review Overview lists conversations newest first again; a conversation edited again moves to the top.

### Thinking

- **No replay when opened:** A folded thought opened while its reply is still being written, or a thought you switch back to while it is still thinking, shows the words already shown at once; only new words fade in.
- **Long thoughts no longer slow the chat:** A thought written as one long block (lines with no blank line between, or one long list) made every update slower until the chat could not be scrolled. Past about 2,000 characters its new words now appear without the fade.
- **Scrolling answers at once:** While text streams in, the chat and a thought's box scroll at once instead of waiting for the drawing.
- **Whole thoughts:** Thoughts under "Codebase Explored" show whole instead of stopping at 4,000 characters. Thought boxes in analysis reports no longer have a band across their top.

### Agents page

- **Other projects' conversations:** Watching another project's conversation stream on the Agents page no longer redraws the whole chat with each update: smoother scrolling and reading.

### Plugin agents

- **Thinking time:** Thoughts of Claude Code and Antigravity CLI (Agent Bridge) keep their real time: "Thought for" no longer says 0.1s once a conversation is opened again, and a thought under the turn's tools ends when the reply begins, subagents' too.

## 1.4.692 · Hot Update · 2026-11-26

This is a hot update for 1.4.6, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Plugins can add a space of their own to Box:** The space switcher at the top of Box's sidebar lists the spaces plugins add, after Breezell's own; open one and the sidebar shows its pages.
- **Agent Bridge 1.2.0:** Agent Bridge in the plugin market is now 1.2.0: much lighter on CPU and memory while Claude Code or Antigravity CLI is connected, and it can keep the agent running between your messages.

### Plugin spaces

- **Where:** The space switcher at the top of Box's sidebar lists the spaces plugins add, after Breezell Console, Breezell Mind and the other spaces, each tile marked as a plugin's. Open one and the sidebar lists its pages; come back to it later and it opens on the page you left.
- **What a page shows:** Breezell draws each page from what the plugin declares, in the same look as the rest of Box: text, rows of details, usage bars, lists, buttons and the plugin's own settings (switches, choices, numbers, colours, text). A plugin can also show a page of its own, which runs in an isolated frame. Every page starts with "From the plugin:" and the plugin's name.
- **Only its own:** Settings on a space's pages change only that plugin's own settings, and its buttons and lists run only that plugin's own commands. When the plugin is removed or turned off, or no longer allowed to add to Breezell's screens, its space goes and Box returns to Breezell Console.
- **Plugins you have:** Plugins already installed keep working as they are; none needs an update.

### Agent Bridge 1.2.0 (plugin market)

- **Lighter:** While Claude Code or Antigravity CLI is connected, the checks when you come back to Breezell or open a window, and following Antigravity CLI's thinking, take far less CPU and memory. The usage bars refresh by themselves at most every 5 minutes; "Check again" refreshes them at once.
- **Keep running between messages:** The Claude Code and Antigravity CLI pages have a new "Keep running between messages…", off by default. On, a conversation's agent stays running after its reply until it has been idle for the time you choose, so the next reply starts sooner (Claude Code: about 1 second each). The cost: each conversation kept holds about 200–300 MB of memory meanwhile.
- **Antigravity CLI in WSL:** In a long conversation with Antigravity CLI in WSL, its thinking no longer stops showing after a while.
- **How to update:** Update Agent Bridge in Box › Plugins › Installed.

### For plugin developers

- **Spaces in Box:** The plugin guide has a new "Spaces in Box" section: declare a space with ui.spaces and fill its pages with ui.setState; the devkit's validate checks a space's declaration. https://github.com/BreezellCode/BreezellCode/blob/main/plugins/docs/ui.md

## 1.4.691 · Hot Update · 2026-11-26

This is a hot update for 1.4.6, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **The group capsule lists every member:** Unfolded, the group capsule above the message box now lists this window's project too, and projects that share a name show their path.
- **Remove from List takes it out of the group too:** Removing a grouped project with "Remove from List" in the All list now updates the group, the group capsule and the shared memories as well.

### Project groups

- **Group capsule:** Unfolded, the group capsule above the message box starts with this window's project, marked "This window", so it lists as many projects as it counts. Before, it listed only the other members: "3 projects" showed two.
- **Projects with the same name:** When two projects in a group share a name (two folders called nfWorkspace), the group capsule and the "Project Group and Shared Memories" page show each one's full path under its name; hover for the whole path. Before, one was just "nfWorkspace-2", with nothing to tell which folder it was.
- **Remove from List:** "Remove from List" on a grouped project in the All list now takes it out of its group too, and the group capsule, the "Project Group and Shared Memories" page and the shared memories follow. Before, it left the list but stayed in the group and its shared memories. A project removed that way earlier can be taken out with "Remove" on its row on the Group Page.

### Agents page

- **Models from plugins:** Starting a chat on the Agents page in a project whose window is not open, on a model a plugin gives (Claude Code, Antigravity CLI), no longer fails at once saying the plugin is not running: the chat waits until the plugin is ready, then answers.

## 1.4.69 · Hot Update · 2026-11-25

This is a hot update for 1.4.6, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **New chats keep the model you are on:** On a model a plugin gives, such as Claude Code or Antigravity CLI, a new chat starts on that same model instead of the regular chat model.
- **Antigravity CLI in Breezell:** With Agent Bridge 1.1.0, Google's Antigravity CLI works right in Breezell's chat, and its thinking shows as it is written.

### Chat

- **A new chat's model:** On a model a plugin gives (Claude Code, Antigravity CLI), a new chat now starts on that same model; before, it went back to the regular chat model. The same when an empty chat you left open is taken as the new one.
- **Wait line:** A few seconds after you send, the chat no longer says "Taking a bit longer than usual". It reads "Building context" while Breezell gets ready, and "Deciding next step" between steps; only a model that is really slow brings up "The model is taking longer to respond. Still waiting".
- **Subagents' model:** Breezell's own subagents work on the model you picked for the chat; they use another one only when you ask for it in your message.

### Agents page

- **New chats in other projects:** On the Agents page, a new chat in another project starts on the model you are on, and that model answers it. A chat of another project where you pick a plugin's model is answered by that model, not another one.
- **Open chat:** "Open chat" on Box's request records, cache and storage pages now works on the Agents page: a chat of this window shows once Box closes, and another project's chat opens in the middle of the page.

### Agent Bridge plugin 1.1.0

- **Update the plugin first:** These need Agent Bridge 1.1.0. Update it from "Plugins › Market" in Box.
- **Antigravity CLI:** Turn it on in Box ▸ Models ▸ Sign in ▸ Antigravity CLI to use Google's Antigravity CLI (agy) in your chats. Its models are in the model picker and its tile shows your plan's limits; it changes files and runs commands through Breezell's tools, so you review, keep or undo its changes like Breezell's own.
- **Thinking as it is written:** While an Antigravity CLI model thinks, its thought summary fills "Thinking" as agy writes it down, a part every few seconds, without waiting for the step to end. Its subagents get a row and a page of their own.
- **Its own MCP servers:** The MCP servers agy has of its own run only while "Auto-approve MCP tools" under "Tool Permissions" is on; otherwise agy does not use them. Your MCP servers in Breezell are always there.
- **Delete chats there too:** The Antigravity CLI tile has "Delete in Antigravity CLI too" (off by default): when on, deleting a chat in Breezell also deletes it in agy, with its subagents' chats.
- **Claude Code's subagents:** The plugin page has "Subagents use this conversation's model" (on by default): every subagent Claude Code starts works on the model and effort you picked for the chat. Off: Claude Code picks for them, which uses less of your plan.

## 1.4.68 · Hot Update · 2026-11-25

This is a hot update for 1.4.6, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Claude Code no longer repeats after a restart:** With Claude Code through Agent Bridge, if Breezell closes while it replies, the message no longer shows twice after you reopen Breezell, and no copy of the conversation appears.
- **The chat no longer jumps while it streams:** When part of a reply folds away as it streams, the scrollbar no longer jumps up: the view slides smoothly to the new bottom.

### Chat

- **No jump while streaming:** When part of a reply folded away as it streamed, the view used to jump down and the scrollbar up. Now it holds, then slides smoothly to the new bottom. Scrolling up to read is not affected.
- **Words fade in:** Replies and thinking fade in word by word instead of appearing in chunks, Claude Code's replies too. Nothing plays when the system is set to reduce motion.
- **Empty thinking box:** Thinking made only of blank space no longer draws an empty box with a dark strip.
- **Stuck on thinking:** Some connections send only blank space while the model thinks, to stay open. That used to count as progress, so the chat could sit on an empty thinking line. Now only visible text counts, and a stall is caught and handled like any other.
- **.tmp files stay out of changes:** Scripts and files the AI writes in the .tmp folder at the project root no longer show in the changed files, the diff view or code review. Checkpoints still keep them and restore them.

### Claude Code

- **No repeats or extra conversations after a restart:** If Breezell closes while Claude Code replies, what is synced back after you reopen it no longer shows twice, and no second conversation is made for it.
- **Only what you typed:** Messages and titles brought back from Claude Code no longer carry what Breezell sent along with them, such as memories, rules and the list of attachments.

### Network

- **Longest wait while the thinking is held:** A new setting in Box ▸ Performance ▸ Network & chat. When a model's thinking is held back and sent only once it is done, Breezell keeps waiting and checks now and then that the API is up. If nothing new arrives for this long, the request is treated as lost and sent again. Default 10 minutes, from 1 to 60.
- **Requests the server turns away:** Over HTTP/2, when the server turns a request away before answering it (too many at once, for example), Breezell sends it again by itself instead of showing an error.
- **Fuller error messages:** When a model request fails, the error card now shows the start of the server's answer, and a network problem names the kind of connection error.

## 1.4.67 · Hot Update · 2026-11-23

This is a hot update for 1.4.6, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Starting a server no longer holds the reply:** When the AI starts a dev server or a backend server, it goes to the background as soon as it prints its address, and the reply goes on at once.

### Terminal

- **Starting servers:** A command the AI starts as a server (npm run dev, a backend server) used to be handed back only once its output went quiet, so a server that keeps logging held the reply for over twenty seconds. Now it goes to the background as soon as it prints its address, and the AI gets the address. Watchers that print no address, and test runs, work as before.
- **Claude Code too:** With Claude Code through Agent Bridge, the servers it starts go to the background the same way, and its reply is not held up.

## 1.4.66 · Hot Update · 2026-11-23

This is a hot update for 1.4.6, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Claude Code fits into Breezell:** With Agent Bridge 1.0.2, Claude Code sees the pictures you paste, follows your project rules and the chat mode you pick, and can use the MCP servers you set up in Breezell.
- **See what it uses:** The context ring, Token usage in Box and each reply now count Claude Code conversations too.

### Claude Code (Agent Bridge plugin)

- **Update the plugin first:** These changes need Agent Bridge 1.0.2. Update it from "Plugins › Market" in Box.
- **Attachments:** Pasted screenshots and PDFs go to Claude Code as they are. Files and folders dragged in from the Explorer go by their path. Selected code goes with its line numbers, and problems, terminal output and quoted messages go as text.
- **Project rules:** Your project's rules go to Claude Code once, when a conversation starts, not again with every message. When they change, your next message tells it once. Each project uses its own rules.
- **Chat modes:** In "Plan", Claude Code plans and changes nothing. Its plan shows as Breezell's plan card, which you can edit, and "Execute" has it carry the plan out. In "Analyze" it reads and answers, in "Chat" it answers; neither changes a file or runs a command.
- **Question card:** When Claude Code asks you something, Breezell's question card shows its options, with room for your own answer. It waits for you even with auto-approve on.
- **MCP servers:** The MCP servers you set up in Breezell work in Claude Code. Breezell runs them with its own connections, and each call shows as a step of that server. A server or tool you turn off in Breezell is off for Claude Code too. "Use Claude Code's own MCP servers" on the plugin's page decides whether its own servers stay on as well.
- **Fewer prompts:** Reading and searching files, fetching pages and searching the web no longer ask first, as with Breezell's own models. Its own MCP tools follow "Auto-approve MCP tools".

### Usage and context

- **Context ring:** In a Claude Code conversation the ring shows the context it really takes, out of its model's context length.
- **Token usage:** "Models › Token usage" in Box lists Claude Code's usage by model, its subagents' models included, and each reply shows that turn's tokens.
- **Manual compress:** "Manual compress" in a Claude Code conversation has Claude Code compress its own context, and the conversation goes on as before. When it compresses by itself, the chat shows that too.

### For plugin developers

- **Your own agent:** A plugin's agent now gets the chat mode, the project's rules, the content of attachments and requests to compress, can report its usage and compression, and can use Breezell's plan card, question card and the user's MCP servers. See the developer docs of the plugin market.

## 1.4.65 · Hot Update · 2026-11-22

This is a hot update for 1.4.6, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Chat with your own Claude Code in Breezell:** The new Agent Bridge plugin in the market brings the Claude Code you installed and signed in to yourself into Breezell's chat: its commands run in Breezell's terminal, and you keep or undo its file changes in the editor.
- **GLM-5.4:** With your own GLM Coding Plan, GLM-5.4 reads images and video, and its replies can be much longer.

### Plugins

- **Agent Bridge:** Install it from "Plugins › Market" in Box. Install Claude Code and sign in to it yourself, then turn on its tile under "Models › Sign in" in Box. Its models then show under "Account sign-in" in the model picker, and you chat with them as with any model. On the Breezell side no paid plan is needed: signing in is enough.
- **Commands and file changes:** Claude Code's commands run in Breezell's terminal, with their output live on the card, and you can stop them or move them to the background. The files it changes show in the editor for you to keep or undo, and are listed in "Code Review". "Auto-approve edits", "Auto-approve terminal", "Auto-accept code changes", "Auto open file on edit" and "Auto-fix lint errors" apply to it as to Breezell's own models.
- **Memory and conversations:** What Breezell remembers goes to Claude Code with your messages, and Breezell learns from its finished turns. When the connection drops, it reconnects as Breezell's own models do and carries on from where it stopped. Your Claude Code conversations of the project show in the project's conversation list too.
- **For plugin developers:** A plugin can now add a tile under "Models › Sign in" for a tool the user signs in to themselves, and answer conversations with its own agent. How is in the plugin market's developer docs.

### Models

- **GLM-5.4:** With your own GLM Coding Plan (BigModel or Z.ai), GLM-5.4 reads images and video, and a reply can be up to 131,072 tokens long instead of being cut off at 32,768.
- **Thinking of GLM-5.3 and GLM-5.4:** These models cannot turn thinking off. Choosing no thinking on an OpenAI-compatible endpoint now uses their lowest thinking level.

### Fixes

- **Conversation titles:** A new conversation you start for another project on the Agents page now gets its title; while that project's window was in the background, it stayed "New Chat".
- **Background command cards:** A command moved to the background that printed nothing until it ended could leave its card showing it was still running; the card now shows how it ended.

## 1.4.64 · Hot Update · 2026-11-20

This is a hot update for 1.4.6, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Other projects' agents you can rely on:** On the Agents page, agents of other projects keep up with what happens in their windows, and Stop, approvals and answers reach the right place.
- **Git says when it failed:** Push, Pull, Fetch and Update Project say why when they fail instead of reporting success, and more than 500 changes commit in one go.
- **Plugin rules by setting and model:** For example the new GPT Tune in the market, which makes GPT models' replies sound less like an AI.

### Agents page

- **New Agent in another project:** With "+" beside another project in the side bar, the message box now sits in the middle of the page, as for a new conversation of this project, with that project and where it lives above it.
- **Several windows:** With several windows open, unfolded and folded projects, the side bar's width, and the projects listed in a project group's or a workspace file's window are the same in every window, without a reload.
- **Agents of other projects:** Pressing Stop while its window is still opening puts a message that has not arrived back into the box instead of starting it there. If it is deleted in its own window, the page tells you and stops it, and you can still read it here. It updates live as soon as its project's window opens.
- **Approve, answer and reject:** These act only on the request you see. A message sent on the page no longer blinks out for a moment.
- **Background windows waiting for you:** A window opened in the background whose agent waits for your approval, and that no page shows, closes after 30 minutes. Opened again, the conversation still waits for you.

### Git panel

- **Failures are reported:** When "Push", "Pull", "Fetch" or "Update Project" fails (say the remote cannot be reached), git's error is shown and the dialog stays open instead of reporting success.
- **More than 500 changes:** Checking a whole section, or committing all, now includes the files the list does not show, and the section's count and checkbox include them too.
- **GBK and Big5 files:** Files that are not UTF-8 (such as GBK or Big5) can have part of their changes committed.
- **Very large diffs:** When another project's file diff is too large, only that file says it cannot be shown; the rest of the panel keeps working.
- **Commit message:** The message the AI writes and the one "Undo Commit" brings back now show up in the message box.
- **Log and Shelf:** "Log" and "Shelf" no longer jump back to the top while an agent changes files.
- **Switching conversations:** Choosing another conversation while an operation runs no longer shows the last project's failure or dialog on the new one.

### Chat and models

- **Models that think before going on:** Some models write a first line, then think quietly for a while before going on. That pause used to count as a dropped connection, so the reply was cut off at the same place every time; now Breezell waits for it.

### What the AI does

- **Deleting files and writing to databases:** The AI no longer says it will ask you before deleting files or writing to a database. With auto-approve on, as it is by default, these run at once; local files go to the trash.
- **Analyze mode:** "Analyze" answers you directly, and it can open pages in the built-in browser and look at screenshots, without clicking or typing in them.
- **Content too long to read at once:** The AI reads the rest, or tells you which part it could not read.

### Plugins

- **Rules by setting and model:** A plugin's rules for the AI can now apply only while the plugin's setting is on, and only for some models. The new GPT Tune in the market works this way: after installing it, open it under "Plugins" in the Box side bar to make GPT models' replies sound less like an AI.

### Interface

- **Dropdown menus in settings:** Dropdown menus on the "Breezell Settings" pages use the same font as everything else, no longer a serif one.

## 1.4.63 · Hot Update · 2026-11-20

This is a hot update for 1.4.6, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Replies show sooner and more smoothly:** the first word appears at once, and a reply that arrives in large pieces every few seconds now flows in during the wait instead of standing still and then jumping.
- **Less memory with many windows:** with many windows open, Breezell uses less memory.
- **Gemini 4 Neon:** now in the Gemini and OpenRouter model lists.

### Chat

- **The first word at once:** the first text of a reply and of its thinking shows as soon as it arrives. When a reply goes on past the output limit, the rest also shows from its first word, not all at once when it ends.
- **Replies that come in pieces:** some models send a reply in large pieces every few seconds. The text used to stand still and then jump; it now flows in during the wait.
- **Answers that mention a think tag:** when an answer mentions a think tag, the rest of the answer no longer disappears as if it were thinking.
- **Failed edits:** a failed edit or write shows only "Edit attempted" and the file name, with no path or reason after it, and folds into the Codebase Explored group instead of splitting it in two.
- **Deleting a conversation:** also deletes its messages from your computer. They used to stay on disk.
- **Other agents' messages in long conversations:** when a conversation grows long and its earlier part is condensed, the agent no longer takes messages from the main agent or a subagent for your requests.

### Agent

- **Fewer tokens:** each request in Agent mode uses about 1,000 fewer tokens.
- **Scratch files in .tmp/:** the scripts, tests, screenshots and comparison pages the agent makes for itself go in a .tmp/ folder at the root of the project (with a .gitignore, so they are not committed) and are deleted after use, instead of piling up in the project root.
- **Comparing a visual change:** to show you a change on screen, the agent builds a before-and-after page from screenshots of the real screen and opens it in the built-in browser; the conversation shows it as an "Opened" line in Codebase Explored.
- **Files of WSL projects:** the built-in browser now opens a WSL project's files instead of refusing them as outside the workspace.

### Models

- **Gemini 4 Neon:** added to Gemini and OpenRouter: a 1,048,576-token context shared by input, thinking and output, up to 65,536 output tokens per request, $3 input and $15 output per million tokens, cached input $0.15. Thinking is always on, at low, medium or high (high by default). Google offers it on paid plans only.
- **GPT 6.2 Astra Pro batch on OpenRouter:** OpenRouter's list adds openai/gpt-6.2-astra-pro:batch, at $4 input and $20 output per million tokens.
- **Replies from custom APIs:** with a custom API address, some services answer in a different format from the one asked for. Such replies used to fail, hang or lose their thinking; they now show normally, and an error in the middle of a reply keeps the service's own message.
- **Claude under other names:** Claude models used through a custom API under names like opus-5-5 or sonnet5 are recognised as Claude and show their thinking summary.
- **Sign-in:** GitHub Copilot, Kimi Code, Grok, Google account (Gemini) and DeepSeek account sign-in are updated to these services' current versions.

### Performance

- **Less memory with many windows:** many open windows use less memory, and idle windows the Agents page opens in the background close by themselves. While a conversation streams, other windows may show its time, message count and usage a few seconds late.
- **Projects with many uncommitted changes:** in a project with many uncommitted changes or several repositories, each agent step puts less work on Git, and the agent's changes still show in the Git panel at once.

### Interface

- **Deleting skills other tools installed:** skills installed by another tool (npx skills, for example) can now be deleted in Rules & Skills & Memory. A dialog lists every place first, and every copy of that name goes; a link is removed as a link, so the folder it points to stays.
- **Open icon in the skills panel:** the skills panel of the chat input has an open icon next to My Skills that opens the Skills tab of Rules & Skills & Memory, in the Agents page's own dialog when the chat is there.
- **The Agents page side bar:** with two or more windows open, the Agents page side bar sometimes would not collapse; it now always does, and how agents are listed and which subagents are folded follow every window.
- **Explorer menu:** "Breezell: CD to Folder in Terminal" is removed; use "Open in Integrated Terminal" instead.

## 1.4.62 · Hot Update · 2026-11-18

This is a hot update for 1.4.6, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **GPT 6.2 on more providers:** ChatGPT (Codex) sign-in, OpenAI, Azure, GitHub Copilot, OpenRouter and AIHubMix can now use GPT 6.2 Sol and GPT 6.2 Astra.
- **Subagents are left to work:** once the main agent has given a subagent its task, it writes to it again only when you ask.

### Models

- **GPT 6.2 Sol and GPT 6.2 Astra:** both are in the model lists of ChatGPT (Codex) sign-in, OpenAI, Azure, GitHub Copilot, OpenRouter and AIHubMix, and OpenRouter also has versions fixed to Pro mode. If a provider already has 5 models switched on, the new ones start switched off: turn them on in Box ▸ Models.
- **Context size with Codex sign-in:** GPT 6.2 Sol offers 272K, 500K or 1M, and GPT 6.2 Astra 272K or 1M.
- **GPT 6.2 Astra price:** it now shows the price OpenAI published: $8 input and $40 output per million tokens.
- **Ultrafast:** GPT 6.2 Sol and GPT 6.2 Astra support Ultrafast, at 3x the Standard price through February 28, 2027 and 6x after that; in Codex it depends on your plan. The model menu now also shows the right 6x for GPT 6.1 Sol and GPT 6 Astra.

### Subagents

- **The main agent gives the task at the start:** it explains the task when it starts a subagent and does not write to it again on its own. To add something, tell the main agent and it passes it on; when you answer the main agent's question, the answer goes to the subagent that needs it. You can open a subagent's page at any time to follow its progress or talk to it directly.
- **Messages that were not sent:** a message from the main agent held back this way shows as "not done" in the conversation, with the reason under Details. It is not treated as an error.
- **Long conversations keep the task:** when a conversation gets very long, a subagent still has its whole task, and after a subagent reports, the main conversation still has what you first asked for.

## 1.4.6.1 · Hot Update · 2026-11-17

This is a hot update for 1.4.6, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Auto tier:** Breezell's own models that offer Auto can run "Lowest price first" or "Most stable first", and when it gets busy Breezell reschedules on its own and carries on.
- **Box without a project:** with only the Agents page open, "Code Review", "Super Memory", "Data Cleanup" and more show every project's data.
- **Auto-approve does what you set:** with "Auto-approve terminal" or "Auto-approve edits" on, even deleting a whole drive or project is no longer asked about.
- **New models:** the released Qwen4-Max, Tencent Hy4 flash, Baidu ERNIE 5.5 Flash Preview, and the free Ling 3.2 Flash on OpenRouter.

### Models

- **Auto tier:** in the model menu, Breezell's own models that offer it have "Auto", with "Lowest price first" or "Most stable first". When it gets busy, Breezell reschedules on its own and carries on, with nothing to resend; "Most stable first" may cost a little more. The menu shows the lowest price; the actual charge applies.
- **A late start no longer ends in an error:** with Breezell's own models, a reply that takes a while to start is waited for until it arrives, instead of ending early in an error.
- **Qwen4-Max released:** with your own key, the released Qwen4-Max leads the Qwen list (1M-token context, image and video input), with the preview below it; Qwen4 Plus, Qwen4 Flash and Qwen4 27B, never released, have left the list.
- **More new models:** Tencent Hy4 flash (TokenHub and OpenRouter) and Baidu ERNIE 5.5 Flash Preview; OpenRouter also adds Ling 3.2 Flash (free) and Qwen4 Max.
- **OpenRouter free variants:** OpenRouter models whose name ends in ":free" now use the right maximum output length.

### Box

- **Windows with no project:** in a window with no project open (the Agents page alone, for example), "Code Review", "Super Memory", "Data Cleanup", "Context Engine" and "Cache hits" let you pick any project's data; under Feature Options ▸ Tool Permissions, "Commands always allowed in this project" lists every project's commands, by project.
- **Other projects' changes:** "Changes to review in other projects" in "Code Review" lists what each project still has to review. Another project's conversation can only be looked at here: to accept or reject single steps, use "Go to its window"; "Accept all" and "Reject all" are done in that project's window, for the whole conversation.
- **Memory Library:** "Memory Library" in "Super Memory" offers every project that has memories, in any window.

### Approvals

- **Auto-approve does what you set:** with "Auto-approve terminal" on, every terminal command runs, including commands that delete a whole drive, a top-level system folder, the home folder or the whole project; with "Auto-approve edits" on, every file deletion runs too. To be asked first, turn the switch off under Box ▸ Feature Options ▸ Tool Permissions.
- **Always-allowed commands:** with "Auto-approve terminal" off, a command in "Commands always allowed in this project" that is risky (a broad delete, for example) is still asked about first.

### Subagents

- **Subagent pages opened from another window:** messages from the main agent now show as the main agent's.

### Performance and disk space

- **Less on the system drive:** Breezell clears the caches that older versions left behind, and plugin downloads that were cut off.
- **Lighter memory matching:** matching memories in the background takes less CPU.

## 1.4.6 · 2026-11-16

This is a new full release: download the installer and install it again. It includes everything from the 1.4.51 to 1.4.59 hot updates. Below are the changes since 1.4.59.

### Highlights

- **Subagents finish before the work goes on:** after starting a subagent or sending it a message, the main agent waits until it is done, with its report and the files it changed; subagents started together work side by side.
- **A subagent you stop stays stopped:** press Stop on a subagent's page or on its main agent, and the main agent no longer sends it back to work until you write to it or to the main agent.
- **Far fewer approvals:** terminal commands are approved automatically by default; a command that would delete a whole drive, your home folder or the whole project still asks you.
- **Tab completion works again:** inline completions (Breezell's Tab completion included), missing from the installed app since 1.4.5, show again.
- **See a preview before a screen is changed:** when you want a screen to look better without saying exactly how, the agent builds a preview page from your project's real code, puts the current screen and a few options side by side for you to pick, and changes the real files only after you choose.
- **New models:** GPT 6.2 Sol, GPT 6.2 Astra and Gemini 4 Hydrogen.

### Subagents

- **Waiting for subagents:** when the main agent starts a subagent or sends it a message, it waits by default until the subagent is done and continues with its report and the files it changed; subagents started in the same reply work side by side. The main agent can also leave a subagent working in the background, and its report arrives later.
- **The subagent's row:** once started, a subagent is one row: the lattice on the left moves while it works and shows the result when it is done; its name opens its page; the line under it follows its steps and ends with an English summary such as "Completed · 12 steps · 1m 32s · 2 files changed"; "Report" opens its report.
- **Reports on the main agent's page:** a subagent's report shows as the same kind of row, saying how it ended, for example "Completed · 2 files changed", "Stopped by you" or "Failed".
- **Messages and closes in a row:** several messages to subagents, or several subagents closed, in a row show as one row (for example "Messaged A, B ×5"); "Messages" shows each message and its reply, and a name opens that subagent.
- **Subagents in the background:** they are listed above the main agent's message box with the step each one is on, a way to its page and a way to stop it; several fold into one line, which also says when one of them is waiting for approval.
- **Stop:** a subagent you stop, on its page or on its main agent, stays stopped: its report no longer sends it back to work until you write to it or to its main agent. Stop on the main agent also stops the subagents working for it, those in the background included.
- **One turn:** a subagent's reports, and the messages its main agent sends it while it works, continue the same turn instead of starting a new section of the conversation.
- **The subagent's task:** the task at the top of a subagent's page folds to a few lines and can be opened.
- **Main agent only:** when a subagent tries something only its main agent can do, it is told to put what it has to say in its report, and the subagent's page shows why instead of a bare failure.
- **Conversation history:** subagents are listed under their main agent, with an icon for their state ("Working", "Waiting for approval", "Idle", "Interrupted", "Closed"); the main agent's expand button shows how many subagents it has.

### Approvals

- **Terminal commands approved automatically by default:** existing installs are switched on once; if you then turn off "Auto-approve terminal" in Box ▸ Feature Options ▸ Tool Permissions, it stays off. A command that would delete a whole drive, a top-level system folder, your home folder or the whole project still asks you; deleting something inside the temporary folder no longer does.
- **Commands always allowed:** with "Auto-approve terminal" off, choose "Always allow" on a command's confirmation and the same command runs directly in this project from then on. The list is in Box ▸ Feature Options ▸ Tool Permissions under "Commands always allowed in this project", where you can remove them. A command that may delete a whole folder still asks.
- **Auto-approve edits:** with "Auto-approve edits" on, the agent writes, deletes and renames files directly, including its rules, skills and MCP configuration, git hooks, shell profiles and folders outside the project. Deleting a file asks only where the terminal would also ask, such as deleting a whole drive or the whole project.

### Agent

- **A preview before a screen is changed:** in Agent mode, when you want a screen to look different without saying exactly how, the agent first builds a preview page: the current screen drawn with your project's own components and styles, next to 2 to 3 options that each change one thing, opened in the built-in browser. It changes the real files only after you pick one, and deletes the preview files. When you already said exactly what to change, it just changes it.
- **Breezell Interaction Design removed:** "Breezell Interaction Design" in Box ▸ Experimental is gone, replaced by the preview above. Choices you made in older conversations stay in those conversations.
- **Waiting notice:** "The model is taking longer to respond. Still waiting" now appears after 30 seconds without a response, instead of 15.

### Notes mode

- **Recent messages kept after a new context:** after a new context, the most recent messages are kept, so the model no longer forgets what it just did.
- **Every section of the notes kept:** goal, state, decisions, open items and files are all kept; when space is short each keeps its newest items, instead of only the first two sections.
- **Reminders only when needed:** the model is reminded to update its notes only when they have fallen behind, so the notes no longer fill up with unimportant steps.
- **A clearer handover:** after a new context or a compaction, the handover lists the files that were changed and the files that were only read.

### Models

- **GPT 6.2 Sol and GPT 6.2 Astra:** pick them in the Breezell model list, with effort from low to max.
- **Gemini 4 Hydrogen:** also available with your own Google key, priced at $1.50 input / $7.50 output per million tokens, effort low, medium or high, high by default.
- **Max Plus price:** "Max Plus" in the model menu now shows its price, with the full price list on hover, instead of "$$".
- **Prices written the same way:** prices in the model menu match Box ▸ Models, so one model no longer shows $2.2 in one place and $2.17 in the other.

### Account

- **Paid accounts recognized:** a paid account no longer sees "Custom providers need a paid plan", with no need to sign out and in.
- **Sign-in stays valid:** a sign-in whose device binding has not finished stays valid instead of expiring the next day.
- **Network problems named:** when the connection is blocked by the network or a proxy, Breezell says it is a network problem instead of asking you to sign in again.

### Fixes

- **Inline completions:** since 1.4.5 the installed app showed no inline completion text (Breezell's Tab completion included); it shows again. An editor that fails to open shows its error instead of a blank page.
- **Image Studio:** it no longer opens blank, and its tooltips show again.

## 1.4.59 · Hot Update · 2026-11-14

This is a hot update for 1.4.5, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Git in the style of IntelliJ IDEA:** "Box" on the left of the Agents page is now "Git", which opens "Commit", "Log" and "Shelf" in the middle of the page; the IDE has the same "Git" tab.
- **Commit only what you mean to:** check files, or use "Show hunks (commit part of the file)" to check parts of a file; files changed by AI conversations are grouped by conversation.
- **Terminals on the Agents page:** terminals opened on the page open on the right, in the conversation's project, and are back in the panel on the IDE.
- **Other projects' conversations do more:** attached files and pictures are sent along, command cards show live output, and card buttons, queued messages and checkpoints work.

### Git

- **Opening it:** "Git" on the left of the Agents page, with the number of changed files beside it; "Back to the conversation" or `Esc` returns. It shows the project of the conversation you are looking at, other projects, WSL and SSH ones included.
- **Commit:** check the files or hunks to commit; the groups are "Agent · *conversation title*", "Changes" and "Unversioned Files"; there are also "Amend", "Commit message history", "Write the commit message with AI (from the checked changes)", "AI review of the checked changes" and "Commit and Push…".
- **Conflicts:** "Merge conflicts" lists the files in conflict, with "Resolve…" and "Let AI resolve the conflicts", then "Continue", "Skip" or "Abort".
- **Log:** the branch graph, with "Text or hash", "Author" and "Path" filters; right-click a commit for "Cherry-Pick", "Revert Commit", "Undo Commit", "Reset Current Branch to Here", "Edit Commit Message…", "Drop Commit…" and "Interactively Rebase from Here…".
- **Shelf:** "Shelve Changes…" puts changes aside, to "Unshelve" or "Apply, Keep on Shelf" later.
- **Push:** "Push…" lists the commits first, with "Push tags" and "Force push (with lease)".
- **Branches popup:** "Recent", "Local" and "Remote", with "Add to favorites"; check out, compare, merge, rebase, rename and delete, and "Smart Checkout" when a checkout would overwrite local changes.
- **Update Project:** "Update Project" fetches and brings the current branch up to date; local changes are put aside meanwhile and brought back.
- **IDE and keys:** `Git: Commit…`, `Git: Show Log` and the other commands in the Command Palette open the "Git" tab; `` Alt+` `` opens "Git operations"; search Settings for `breezell.git` to use IntelliJ IDEA's Git keys.

### Agents page

- **Page switch:** the title bar now shows "Box | Agents | IDE".
- **Right side and terminals:** the right side is the page's own editor area, and files opened there are not added to the IDE's tabs; terminals open on the right and are back in the panel on the IDE; on the page, `Ctrl+Alt+B` opens and closes the right side.
- **Other projects' conversations:** attached files, code selections, pictures and pasted text are sent along; command cards have "To background" and "Stop"; plan, team and other card buttons take effect in that project; queued messages, context usage, "Manual compress", "Revert to this point" and checkpoints work.
- **The list:** while it scrolls, the entries above it and its title stay in place and a project's name stays at the top; search also matches first messages, drafts and subagent names.
- **New User Guide:** it now starts on the Agents page and returns you to the page you were on.

### Interface and fixes

- **Hover texts:** every hover text in Breezell's interface has the same look, in the theme's colors; dividers light up again on hover or drag.
- **After a project group is split:** sending to its conversations, starting a new agent, "Open in IDE" or "Continue in Its Window" no longer pops up "Path does not exist"; a notice says why and gives your message back.
- **Windows:** a window closed while minimized reopens where it was and at its size, maximized if it was.

See [Git](/git) and [Agents page](/agents-page) for the full guides.

## 1.4.58 · Hot Update · 2026-11-13

This is a hot update for 1.4.5, so there is nothing to reinstall: Breezell offers the download by itself, or check by hand under "Updates" at the bottom of the Box side bar.

### Highlights

- **Agents page:** the title bar has a new "Agents | IDE | Box" switch, and the conversations of all your projects are on one page, to read and go on with without switching windows.
- **Go on with other projects here:** sending, approving, stopping, and keeping or undoing changes all happen in that project; when it has no open window, Breezell opens one in the background.
- **Auto-approve says why:** a command that still asks for confirmation although auto-approve is on now explains why under its card, and common deletes of files by name no longer ask.
- **Working notes no longer get stuck:** when the notes have nothing new, the AI no longer fails again and again until it is stopped.

### Agents page

- **Switching and startup:** the "Agents | IDE | Box" switch in the title bar moves between the three pages. New windows open on the Agents page; after that, each window reopens on the page it was on when it was closed. If you would rather not start there, turn it off in Settings.
- **Project list:** the "Agents" list on the left shows this window's project first, then every other project with conversations and the projects you added, most recently used first. "Group By" offers "Project", "Time" and "Status", and the search at the top finds conversations.
- **Adding projects:** the folder button beside "Agents" adds folders (from this computer, from WSL, or from the remote environment this window is connected to). The "+" beside each project starts a new agent there; right-click a project for "New Agent in" that project, "Open in IDE" and "Remove from Side Bar".
- **Other projects' conversations:** continue them right here: sending, editing a message, approving, stopping, and keeping or undoing changes all happen in that project, and the page updates live. When that project has no open window, Breezell opens one in the background without showing it, and closes it again after it has been idle for a while. To see that window, right-click the project and choose "Open in IDE".
- **Subagents:** listed under the conversation that started them, with "Fold Subagents" and "Show Subagents"; clicking one opens it in a tab on the right.
- **Conversation menu:** "Open on the Right", "Reference conversation", "Rename", "Pin to top", "Favorite", "Export chat" and "Delete". Conversations of other projects also have "Continue in Its Window", and renaming, pinning, favoriting and deleting them is done in that project.
- **Right side and widths:** the right side is the editor area: files, chat tabs and the built-in browser side by side; drag a conversation from the list to the right to see it beside the others. Both the list and the right side can be resized by dragging their edge; double-click the list's edge to go back to the default width.
- **Account bar:** the bottom of the list shows your picture, name, plan and balance. The gear opens "Settings"; the "⋯" menu has "Manage plan", "Updates", "Send Feedback" and "Sign out".
- **File links:** in conversations of other projects, file links in replies are looked up in that project and open at the right line.
- **Multi-project workspaces:** conversations brought in from a member project show that project as a small colored tag instead of "[project name]" in the title, and the workspace name lists the projects in it, so two workspaces with the same name can be told apart.

### Auto-approve

- **Says why:** a command or change that still needs your confirmation although auto-approve is on now says why under its card: for example, it may delete a whole folder, what it deletes cannot be known in advance, or it changes the AI's rules, skills, memories or MCP settings.
- **Asks less:** a find command that deletes only files with a given name (for example `find . -name "*.pyc" -delete`), and a command that first goes to `cd ~/project` and then deletes a folder inside it, no longer ask for confirmation. Commands that delete a whole folder, or whose target cannot be read, still ask first.

### Working notes

- **No longer stuck:** when the working notes have nothing new, the AI no longer shows "Working notes attempted" again and again until it is stopped; the card shows "Working notes unchanged" and the AI goes on with the task.

See [Agents page](/agents-page) for the full guide.

## 1.4.57 · Hot Update · 2026-11-11

A hot update for 1.4.5, no reinstall needed: Breezell offers it on its own, or check under "Updates" at the foot of the Box sidebar.

### Highlights

- **Subagents keep their main chat's mode:** A subagent started in Entanglement works in Entanglement, one started in Agent works in Agent, and the mode picker on its page is locked instead of switching the main chat.
- **Questions are asked in the main chat:** Decisions that need you are asked by the main agent in the main chat; a subagent no longer keeps trying to ask.
- **Approval notice:** While a subagent waits for your approval, the main chat tells you over its message box; "Open" takes you to its page.
- **Plugins can work with subagents:** List and start subagents, send them messages and close them.

### Subagents

- **The mode it started in:** A subagent now works in the mode its main chat had when it started it: one started in Entanglement works in Entanglement, with an Entanglement Dashboard of its own; one started in Agent works in Agent. The plugin mode picked then comes along too. Switching the main chat later no longer changes a subagent that is already running.
- **A locked mode picker:** The mode picker on a subagent's page shows its own mode and locks the others; picking one says "A subagent keeps the mode its main chat had when it started, and cannot switch. To change the mode, go back to the main chat." Before, switching the picker on a subagent's page switched the main chat.
- **The page follows the subagent's mode:** Everything on a subagent's page follows the subagent's own mode: the main chat's Entanglement Dashboard and mode-switch dividers no longer show there.
- **Questions go through the main chat:** The main agent asks with a question card before it starts a subagent. A subagent that needs your decision midway puts the question in its report, so the main agent asks you in the main chat and passes your answer on. Before, a subagent kept trying to ask until it was stopped, and the main agent sent you to the subagent's page, where there was no question to answer.
- **Approval notice:** While a subagent waits for your approval, the main chat shows 'Subagent "name" is waiting for your approval' over its message box; "Open" takes you to its page to approve.

### Plugins

- **Working with subagents:** Plugins can list a conversation's subagents, start one, send it a message and close it. What a plugin sends shows on the subagent's page as 'The plugin "name"', never as you or the main agent.
- **The main chat is told:** When a plugin starts or closes a subagent, a card shows in the main chat and the main agent is told; it leaves closing a plugin's subagent to that plugin.
- **Limits:** A plugin cannot get a closed subagent working again or change a subagent's mode.
- **Opening conversations:** When a plugin asks to open a conversation that is not on screen, it now opens; a subagent opens in its own tab.

Plugin authors can find how to use it under "Subagents" on the [Plugins](/plugins) page.

## 1.4.56 · Hot Update · 2026-11-11

A hot update for 1.4.5, no reinstall needed: Breezell offers it on its own, or check under "Updates" at the foot of the Box sidebar.

### Highlights

- **Subagents are conversations of their own:** In Agent and Entanglement, work the main agent hands to a subagent is listed under the main chat in the history. Open it to watch it work in the editor area and type to correct it; the main agent no longer waits, and each subagent reports back when done.
- **Subagent model:** Subagents follow the chat's model; a model you ask for is looked for on the current gateway only, and you choose when it is not there.
- **Thinking no longer eats the reply:** Every model gets the most output its provider allows, so a long think no longer leaves the reply empty.
- **Fixes:** Computer Use approvals with nothing to press, "Breezell could not load its prompts" on the first chat after an update, and "This chat failed to load" on chat tabs after a restart.

### Subagents

- **A conversation of its own:** In Agent and Entanglement, work the main agent hands to a subagent is now a separate conversation. It is tagged "Subagent" in the chat history and listed under its main chat ("Collapse subagents" / "Expand subagents"). A working subagent has a dashed line on its left; one that is not working is dimmed.
- **Opens in the editor area:** Clicking a subagent opens its conversation in the editor area, and the side bar switches to the main chat. The top of the page shows its status (Working, Waiting for approval, Idle, Interrupted, Closed), with "Back to main chat", "Stop" and "Close subagent".
- **Correct it directly:** A subagent's page has its own message box. What you type reaches it after its current step, or right away with "Send now".
- **What it can do:** Read, edit and run commands with the same tools as the main agent (except Computer Use), starting in the main chat's focus folder. In a project group it knows what the AI in the group's other windows is doing, like the main agent, and with "Share Conversations" on it can read the group's conversations.
- **The main agent does not wait:** You can keep talking to the main agent while subagents work. Each time a subagent finishes a piece of work it reports back; an idle main agent continues by itself, a busy one sees the report at its next step. The main chat shows cards such as 'Subagent "name" finished its work', with "Open" and "Show report".
- **Message, read and close:** The main agent can message a subagent, read its conversation or close it. When you press "Close subagent" yourself, the main agent is told. A closed subagent stops, and its conversation stays in the chat history.
- **How many, and deleting:** Up to 5 subagents of one main chat work at the same time. Deleting the main chat deletes its subagents; Stop in the main chat does not stop them.
- **Withdrawing a message:** Withdrawing a message in the main chat also withdraws the subagents started after it: they stop and close, and their file changes are undone. The confirmation lists them, e.g. 'Subagent "name" (2 files)'.
- **Changes and review:** Files a subagent changes appear on the main chat's change bar, with "Discard all" and "Keep all", and go through Cross-Check. "Review" on a subagent's page shows that subagent's changes.
- **Teams mode:** Unchanged.

### Subagent model

In Box ▸ Feature Options ▸ Models ▸ Dedicated models ▸ Subagent Model, the separate model choice is now a switch.

- **On (default):** Subagents use the chat's current model. When you ask for a specific model, it is looked for on the current gateway only; if it is missing there or several match, a 'Choose a model for subagent "name"' card asks you to pick one, then "Start" (or "Don’t start"). A model you picked is used again in the same chat.
- **Off:** Every new subagent waits for you to pick its model.

### Chat

- **Thinking no longer eats the reply:** Thinking and the reply share one output limit. Many models were given about half of what they allow, so a long think used it up and the reply came back empty. Every model now gets the most output its provider allows, for example Claude, DeepSeek, GLM, Grok, Qwen, Doubao and Kimi.
  - After a reply is cut off, the next request leaves more room.
  - When a provider refuses the size, the request is sent again with the size it accepts.
  - When an OpenRouter balance only covers a shorter reply, the request is sent again at that length instead of failing.
- **Computer Use approval buttons:** Clicks, typing, key presses, drags and app launches waiting for your approval show "Apply" and "Reject". In 1.4.55 they only showed "(Awaiting user permission...)" with nothing to press, and the turn was stuck.
- **Fixed:**
  - With your own API keys, the first chat after an update could fail with "Breezell could not load its prompts".
  - "Discard all" in the main chat left a file a subagent had created on disk, while the change bar cleared, once the subagent had been done for a while. Teams members had the same problem after their team finished; fixed too.

### Editor

- **Chat tabs load right away:** When Breezell starts again, chats left open in editor tabs (subagent pages too) load directly instead of showing "This chat failed to load" and "Retry".
- **Chat tabs stay in front:** With "Auto open file on edit" on, a file the AI edits no longer opens over the chat tab you are reading.
- **Fixed:** In a WSL or remote window, a file the AI created after you pressed "Discard all" did not appear on the change bar.

## 1.4.55 · Hot Update · 2026-11-11

A hot update for 1.4.5, no reinstall needed: Breezell offers it on its own, or check under "Updates" at the foot of the Box sidebar.

### Highlights

- **New User Guide:** A short tour for new users who have not connected an API of their own: Box, the official models, where to add your own key or relay, and the model menu. Open it again any time from Help ▸ "New User Guide".
- **Working style:** Breezell can pick up how you like it to work (ask less, confirm before changing files, shorter answers) from your own messages, but it changes nothing until you say yes.
- **More models:** Claude Fable 5.2 and Claude Mythos 5.2 (with Fast), new models on OpenRouter and from Meta, a plan choice for Qwen, and Seedream 5.5 for image generation.
- **Several keys and addresses for one OpenAI-compatible provider,** with the model list following the key you choose.
- **Project groups:** A capsule above the message box, four AI permissions and conversations shared inside the group. See [Project Group and Shared Memories](/project-group).
- **Fewer wasted retries in chat:** A model that uses its whole output limit thinking is asked once to think briefly, then stops with advice, instead of three billed retries. Tool calls that some models write as plain text now run.
- **Asks before risky changes:** Even with "Auto-approve edits" on, Breezell asks before touching MCP config, git hooks, shell profiles, credential files and similar. Pages in Breezell's browser and Computer Use ask before using your camera, microphone, screen or desktop.
- **Editor fixes:** The "N files changed · Next" bar no longer sticks, opening a long file with many AI changes no longer freezes the window, and memory no longer keeps growing over long sessions.

### New User Guide

- **Who sees it:** New users who have not connected an API of their own see a short guide made of bubbles you step through with "Next". It does not appear for people who already use their own API.
- **What it points out:** Box, "Official models (Breezell)", the place where you connect your own API key or a relay, and the menu under the chat box where you switch models. You can press "Skip" at any time.
- **Seeing it again:** Open Help ▸ "New User Guide".

### Working style

- **Asked before every change:** Breezell reads your own messages for how you like it to work, for example "ask less", "confirm before changing files or running commands", "keep answers short". Before it adjusts anything it asks: "Yes", "Keep as is" or "Never ask again". If you do not answer, nothing changes.
- **The "Working style" card:** In Box ▸ Super Memory ▸ Budget & Maintenance, the card shows the current preferences. "Read now" looks at your recent messages again and "Clear" removes what it learned.
- **Privacy:** Only messages you typed yourself are read, and the result stays on this computer.

### Models

- **Claude Fable 5.2 and Claude Mythos 5.2:** Both are supported, including Fast.
- **OpenRouter and Meta:** OpenRouter gains Nex N2.6, Inkling 2 Small (free) and Muse Ember. Meta gains Muse Ember 1.0.
- **Qwen "Plan":** Choose "DashScope" (pay as you go) or "Token Plan" (subscription).
- **Seedream 5.5 image generation:** In Box and in Image Studio you can pick 1K, 1.5K or 2K, use a transparent background (delivered as a PNG) and give up to 10 reference images.
- **Sign-in connections:** Gemini (Google sign-in) and Kimi Code sign-in were updated to follow their newest versions.

### Box ▸ Models (OpenAI-compatible)

- **Several keys and addresses:** One compatible provider can keep several keys ("Add key") and several request addresses ("Add address"; "Test speed" measures them). The model list follows the key you select, and each model is sent with the key that owns it.
- **Models a service no longer offers:** They are removed from the list and you are told, with "Undo". When Breezell is not sure, it asks first and you can choose "Keep".
- **Adding a model by ID:** Type a model ID in the model search box to add it directly.

### Project groups

See [Project Group and Shared Memories](/project-group) for the whole feature.

- **The capsule above the message box:** It shows the group, how many projects it holds, which permissions are on, and what the AI in the group's other windows is doing (idle, working or waiting for you). Which file or command it is working on is shown only while "Share Conversations" is on. Unfold it to see each member's state and model, then "Go to Window", see its conversations, "Hand Over…" a task, switch the permissions, or open the "Group Page".
- **Four AI permissions:** "AI Permissions" on the group page are now four switches: "Read Files", "Change Files", "Share Memories" and "Share Conversations". "Change Files" replaces "Allow AI to Change Group Projects".
- **Shared conversations:** With "Share Conversations" on, the AI in each window can read the conversations of the others. "View" opens one as a read-only tab in the editor area, and closing it no longer asks whether to save. "Attach to my next message" puts a tag in the message box.
- **A group made in the middle of a turn:** The turn under way learns about the group, and you are told that the earlier answers did not use it.
- **With "External File Access" off:** Group projects this window can reach stay readable.
- **Fixed:**
  - Asked about another group project, the AI searched this project and answered that nothing matched.
  - After merging into one window, the AI was told the project was no longer in the group.
  - A change to a group project in another environment (a WSL project, for example) ran before you approved it and could not be undone. Such projects are now only read and searched, and a change is offered to that project's window instead.
  - Without "Change Files", the AI could still change a group project by using its full path.
  - Conversations inside a project group had no titles.
- **Cross-Check:** Files the AI changes through a group project's window are checked by Cross-Check too.

### Chat

- **A reply cut while thinking:** When a model spends its whole output limit thinking and writes no reply, it is asked once to think briefly and try again. If that fails, Breezell stops and suggests lowering "Reasoning intensity" or choosing a model with a larger output limit. Before, the same request was sent three times, each one billed, ending with "the model returned an empty reply 3 times in a row".
- **Tool calls written as text:** Some models (Qwen3-Coder, or GLM through a relay) write a tool call as plain text. It now runs as usual instead of being taken for an empty reply that stopped the work.
- **Dropping files into a chat tab:** In a chat opened as an editor tab, files or folders dropped on the message box are attached to the message instead of opening as a tab or a window.
- **Code blocks:** A code block is now one card. The file name, line numbers and buttons sit in its header, and a file name that is too long is cut off.
- **After Stop:** Nothing asks for approval once you press Stop. If the connection goes silent halfway, the reply is shown as cut short instead of finished.
- **Smoother replies:** Replies from some relays now appear word by word instead of all at once, the window no longer slows down when the AI writes something very long, and an attached PDF is not uploaded again on every turn.
- **Gemini:** Native Gemini receives attached pictures, PDFs and screenshots taken by tools.
- **Tools mentioned while thinking:** A tool the model only mentions in its thinking is not run.
- **Fixed:**
  - After editing a conversation, a request to Claude could be refused.
  - With some models, the results of earlier turns were lost when tools were called one after another.

### Editor

- **"N files changed · Next" bar:** It no longer gets stuck, jumps back and forth or skips files. "Next" goes on from the file the bar shows, and after one file is left it moves on to the next one.
- **Long files:** Opening a very long file with many AI changes no longer freezes the window for seconds.
- **Memory:** Memory that kept growing over long sessions is fixed in several places.
- **Focus folder:** The focus folder label no longer covers the bar of running commands.
- **WSL and SSH focus folders:** On Windows, with a WSL or SSH folder set as the "Focus folder", every command the AI ran used to fail at once. They now run.

### Security

- **Edits that still ask:** Even with "Auto-approve edits" on, Breezell asks before changes to MCP config, git hooks, auto-run tasks, shell profiles, rules and skills, and credential files, and before deleting a whole workspace folder or a whole folder outside the workspace.
- **Project MCP servers and untrusted folders:** A project's own MCP server starts only after you allow the command it runs, and asks again if the command changes. An untrusted folder loads no project rules, skills or MCP servers.
- **Pages in Breezell's browser:** A page asks before it uses the camera, microphone, location, screen recording, clipboard or a connected device. The AI cannot see the values of HttpOnly cookies when it reads cookies.
- **Computer Use:** Clicks, typing and opening apps ask first, unless "Auto-approve desktop actions" is on (Box ▸ Feature Options ▸ Tool Permissions).
- **Memory:** Keys, passwords and similar secrets are removed from text before it is kept as a memory. Memory files with Windows line endings no longer lose entries.
- **Deleting and importing:** Deleting a skill asks first. Deleting a conversation removes only the files Breezell saved for it. When you import a conversation backup, conversations that are invalid or empty are skipped and you are told.

### Plugins

- **Uninstalling:** When you uninstall a plugin, the windows it opened close too.
- **Floating windows:** A plugin's window that floats over other apps (Activity Island, for example) was misplaced while Breezell was minimized. Fixed.
- **Slash commands:** A plugin's slash command is not sent while the plugin is not taking messages, and you are pointed to Plugins ▸ "Installed" to check.

## 1.4.54 · Hot Update · 2026-11-09

A hot update for 1.4.5, no reinstall needed: Breezell offers it on its own, or check under "Updates" at the foot of the Box sidebar.

### Project groups

- **Grouping offered in chat:** When you mention another open project in a conversation (its name, a path, a file, an API route or a port it serves), "Put these projects in one group?" appears above the message box with that project ticked. Press "Group them" or "Group and Merge into One Window", or choose "Not now" or "Don't ask for these". Nothing changes until you press a button, and the AI answers as usual.
- **The group page:** "Project Group and Shared Memories" now opens as a tab in the editor area, from the button next to "Current" and "All" above the Explorer. When the Folders view was moved out of the Explorer, the same button is on its title bar, and the command palette has it too.
- **Where members are:** The tab lists each member with where it lives (Windows, WSL, SSH) and whether its window is open, closed with its files reachable from here, or closed. Closed members have an "Open" button.
- **Adding projects:** "Add Open Windows" and "Add Folders to Group…" bring projects in; a folder's window does not need to be open.
- **Managing the group:** Rename the group, "Leave Group" or "Dissolve Group" (press it twice). Without a group, create one here or join another.

### Working across a group

- **Reading group projects:** The AI knows which projects are in the group and can read their files when you talk about them. A project in another environment (a WSL project from a Windows window, for example) can be read while its window is open; when it is not, you are offered to open it.
- **Changing group projects:** With "Allow AI to Change Group Projects" on, it can also change their files and run commands in their folders. Off by default.
- **Shared conversations:** With "Share Conversations" on, "Group Projects' Conversations…" lets you "View" another project's conversation, "Continue here", or "Attach to my next message"; "Hand to a Group Project…" gives a task to another project's window and tells you when it is done.
- **One window:** "Merge into One Window" opens the group's projects as one window with several folders, Windows and WSL projects included. Their windows close and their conversations are copied over, each title marked with its project. "Split into Separate Windows" takes them apart again.

### Chat

- **Chat tabs beside code tabs:** Chat tabs can sit in the same row as code tabs: a conversation dragged from the history onto the file tabs, "Open in editor tab", and a chat tab's "New Chat" stay where you put them instead of moving to another column.
- **Conversation history fixed:** After a project had been opened in a workspace with several folders, opening the project on its own showed its conversations with their first line as the title and the time of opening as every date. Each project now keeps its conversations' titles and dates.

### WSL

- **Empty WSL window fixed:** A WSL project opened from a shortcut sometimes showed an empty window (an empty Explorer, and "No source control providers registered" in Source Control). It now connects and shows the project.

## 1.4.53 · Hot Update · 2026-11-08

A hot update for 1.4.5, no reinstall needed: Breezell offers it on its own, or check under "Updates" at the foot of the Box sidebar.

### Title bar

- **The search box is back:** the middle of the title bar has the search box from before 1.4.52 again, and a click on it opens search. The notification bell and the update button are back beside it, and update progress (checking, downloading, installing) shows on the update button again. When Breezell runs as administrator, text after the workspace name says so again.
- **The capsule becomes the "Activity Island" plugin:** the capsule from 1.4.52 that grows and shrinks is no longer built into Breezell. It is now "Activity Island", an open-source plugin on the plugin market that you can install if you want it; without it, the title bar looks the way it used to.

### Activity Island plugin

- **Installing:** look for "Activity Island" under Box ▸ Plugins ▸ Market. It needs Breezell 1.4.53 or later; older versions will not install it.
- **In the title bar:** most of the time it shows the workspace name, and a click on it opens search. While the AI works, the capsule widens to show:
  - the current step, such as "Thinking", "Editing app.ts" or "Running a command";
  - the icon of the model working on it, and a clock;
  - "Waiting for you", "Done" or "Something went wrong", with "View" to open that conversation;
  - how a build or test task is going, with "View" to open its terminal when it fails.
- **When you leave Breezell:** switch to another app or minimize Breezell, and the capsule flies from the title bar to the top of the screen, floating above every app; when nothing is going on, it shows "All quiet". Come back to Breezell and it flies back into the title bar.
- **Opening the panel:** click the capsule floating at the top and it opens into a panel:
  - how many conversations are running or waiting for you, what each one is doing and how long it has been running;
  - once you allow "Read your conversations" for it, the last few lines of each reply as well;
  - click a conversation to go straight to it; click "Back to editor" to return to Breezell;
  - click anywhere outside the panel or press Esc to close it.
- **Several Breezell windows:** there is just one island at the top of the screen, covering every window, and what most needs you comes first. The panel is grouped by window; click "Go" to switch to that window.
- **Permissions:** floating above other apps and reading conversations are each asked for only when you first use them. If you do not allow floating, the island stays in the title bar; if you do not allow reading conversations, the panel only shows what the AI in each window is doing.
- **Platforms:** the island can float on Windows, macOS (including above full-screen apps) and Linux X11 sessions. In a Linux Wayland session, the island stays in the title bar and lets you know once, the first time.
- **Settings:** under "Activity Island" in Feature Options ▸ Plugins, you can turn off "Float the island at the top of the screen, above other apps, when you leave Breezell or minimize it…", and the island stays in the title bar all the time. With reduced motion on, it just moves, with no animation.

### Super Memory

- **Project groups:** in the Explorer's project list, the button next to "Current" and "All" opens "Project Group and Shared Memories". There you can make a group with "New Group…", put a project in or take it out with "Move to Group" and "Remove from Group", and use "Rename Group" and "Dissolve Group".
- **Shared memories:** when "Share Memories" is on for a group, the projects in it recall each other's memories; each memory still belongs to the project that learned it. It is off by default.
- **The Memory Library shows where memories come from:** in the "Memory Library":
  - memories from other projects in the group are marked "From *project name*";
  - a memory that turns out wrong for this project is marked "Does not apply here", without changing it in the project it came from;
  - with sharing on, you can filter by "All Sources", "This Project" or "Group Projects".
- **The same project on different systems:** a project opened on Windows, WSL, Linux or macOS, or over SSH, is recognized as the same project, and its memories go with it. This takes effect after you have opened the project once in each environment.
- **Recall by meaning (coming later):** Box ▸ Super Memory ▸ "Budget & Maintenance" has a new "Recall by meaning" card, so memories worded differently or written in another language can be found too. This feature comes with the next full Breezell install; this hot update does not download any files: the card shows "Comes with the next full Breezell install; until then recall goes by words.", and recall carries on as before.

### Removed experimental features

- **Five features removed from the "Experimental" tab in settings:**
  - "Memory Preflight", together with the "Memory Analysis" tab;
  - "Human-in-the-loop mode";
  - "Entanglement Strict Verification" and "Strict mode model";
  - "Adaptive agent strategy";
  - "Auto model routing".
- **Nothing to do:** if you had these features on, your conversations carry on as usual. If you had picked "Auto" in model selection, the model picked in the chat box is used instead.

### Plugins

- **New things plugins can do:**
  - put a page of their own in the middle of the title bar, in place of the search box; only one plugin can do this at a time;
  - show a small window that floats above other apps;
  - know which step the AI is on, which model it uses and how build or test tasks are going, but not see any message content;
  - work together across Breezell windows when it is the same plugin, for example to show one summary only in the window you used last.
- **Two new permission switches:** Box ▸ Plugins ▸ Installed now has:
  - "Show a small window of its own that floats above other apps; it cannot take keyboard input": you are asked the first time it is used;
  - "See what the agent is doing (its step, the file name it works on, the model, how long it has run) and how background tasks go; no message content": on by default, and you can turn it off.
- **Plugins you already installed are not affected** and need no update.

## 1.4.52 · Hot Update · 2026-11-07

A hot update for 1.4.5, no reinstall needed: Breezell offers it on its own, or check under "Updates" at the foot of the Box sidebar.

### Title bar

- **The search box is now a live capsule:** the search box in the middle of the title bar is a capsule that grows to fit what it shows. At rest it holds search and the notification bell as before, and a click on it still opens search. Its words follow Breezell's display language.
- **What the AI is doing, at a glance:** while a conversation runs, the capsule shows:
  - the icon of the model working on it;
  - the current step: "Thinking", "Writing", "Editing app.ts", "Reading README.md", "Searching the code", "Running a command", "Using a tool", "Waiting on subtasks", "Condensing context" or "Reconnecting";
  - how long the turn has been running;
  - a count such as "+2" when several conversations are at work. The one you have open comes first when it is among them.
  - Steps that follow each other quickly do not flicker: each wording stays up for a moment.
- **Waiting for you:** when the AI stops for your answer or approval, the capsule says "Waiting for you" ("3 chats waiting for you" when there are several), and "View" opens that conversation. A conversation waiting on you comes before work in progress.
- **Done, or something went wrong:** a finished turn shows "Done" and how long it took ("took 1:23") for a few seconds. A turn that ended on an error shows "Something went wrong", with "View" to open the conversation. A turn you stop yourself shows nothing.
- **Build and test tasks:** a task you run, such as a build or a test run, shows "Running build" with a clock. When it ends, the capsule shows "build succeeded" with its time, or "build failed" with its exit code and "View" to open its terminal. Watch tasks that keep running in the background are not shown, and neither is a task you stop.
- **A task beside the AI:** when a task runs while the AI works, the task moves into a small dot to the right of the capsule. Hover it for the task's name; click it to open its terminal.
- **Updates and notifications in one place:**
  - Update progress (checking, downloading, installing) and the button for an available update now show in the capsule instead of an indicator of their own beside it.
  - The notification bell sits at the end of the capsule, and the notification panel grows out of the capsule and goes back into it. With reduced motion on, the panel simply appears.
  - While the debug toolbar shares the spot, the capsule stays at rest so the debug buttons stay in reach.
- **Running as administrator:** a shield after the workspace name now says so, instead of text that crowded the name out.
- **Keyboard:** Enter or Space on the bell opens the notifications instead of search, and the capsule's own buttons work with Enter and Space too.

### AI editing files

- **A path that is slightly off no longer ends in "Unable to read file":** when the AI edited a file at a path that does not exist, for example with a folder left out, it got the bare error "Unable to read file ... (Error: Unable to resolve nonexistent file ...)" and told you the file could not be opened, while the Explorer showed it; often only a restart seemed to help. Now:
  - The AI learns that the path does not exist and which files in your workspace have that name, and edits the right one.
  - When no file of that name is in your workspace, it asks you where the file is instead of guessing more folders.
  - When it meant to create a new file, it creates it instead.
- **Windows: AI edits that failed for no reason now go through:** on Windows, some AI edits and new files were refused although nothing was wrong with them. They now go through as the AI wrote them. Before:
  - the edit was treated as if its content had been cut off, and the AI kept splitting it into smaller edits that failed the same way;
  - or the call was refused for naming two different files, or the change went to a path that could not be opened.

## 1.4.51 · Hot Update · 2026-11-06

A hot update for 1.4.5, no reinstall needed: Breezell offers it on its own, or check under "Updates" at the foot of the Box sidebar.

### Chat

- **Long conversations with many screenshots keep going:** after many screenshots in one conversation, messages could stop going through, with `NGHTTP2_ENHANCE_YOUR_CALM` in the error while the diagnosis blamed the network. Now:
  - Pictures pasted earlier no longer weigh down the messages after them, so the conversation can go on.
  - When the AI needs to look at an earlier picture again, it opens it again instead of describing it from memory.
  - Pictures you attach to a message are always sent, and so are the pictures of a message you edit or send again.
- **The same for pictures the AI opened:** a picture the AI opened to look at no longer stays with the rest of the conversation; it opens it again when it needs it. When it opens several pictures at once, it sees every one of them.
- **Tables wrap to the chat's width:** tables in replies were as wide as their longest row and had to be scrolled sideways. They now wrap to the chat's width:
  - Headers break only between words, and CJK labels stay whole.
  - Paths and names in a table are not squeezed to one letter per line.
  - A table scrolls sideways only when a single word is wider than the chat.
- **A bold heading no longer runs into the paragraph above:** a bold heading on its own line in a reply, such as "(2) ..." or "(3) ...", was glued onto the end of the paragraph before it, and the space before a bold phrase in a sentence went missing ("this is **important**" read "this isimportant"). Both are fixed.
- **Bold headings sit the same while a reply streams:** while a reply was still streaming, a bold heading on its own line stood a full gap away from its text until the reply was done. It now has its final spacing while streaming, in thinking text too.
- **Smoother sash dragging in long conversations:** resizing the chat no longer gets slower as the conversation grows.

### Box

- **No more blank Box page at startup:** if you closed Breezell on the Box page, it opened next time with only the navigation on the left and nothing beside it. It now opens on the page you left.

### Interface

- **The "Breezell Modern UI" preview is a miniature of the workbench:** the preview on the "Breezell Modern UI" card in the title bar's Theme panel was three grey blocks. It is now a miniature in your theme's colours: the title bar with menus, the activity bar, the Explorer, the editor with tabs, code, the cursor and the minimap, the terminal, the Breezell chat and the status bar. On, the parts are floating rounded cards; off, they are square, flush and divided by hairlines, so the two are easy to tell apart.
- **Every sash grip is equally bright:** the three-dot grip on the sash beside the Explorer looked brighter than the others. They now all look the same; dragging is unchanged.
- **Sash highlight in your accent:** after you pick an "Accent color" in the Theme panel, hovering or dragging a sash shows a highlight line in that accent, and resetting the accent clears it. Each theme's own default sash highlight comes with the next full installer.

### WSL, SSH and remote

- **The AI can open the files Breezell saves for it in WSL and SSH windows:** Breezell saves things like long terminal output and images from MCP tools as files for the AI to read when it needs them. In WSL and SSH windows the AI could not open them. Now:
  - They are kept in the workspace's `.breezell/tool-results` folder, where the read tool, the terminal and scripts all reach them.
  - Git and search ignore that folder on their own, so it stays out of `git status`, commits and search results, and your `.gitignore` needs no change.
  - With no folder open, they stay in your home folder as before.
- **The Ports view no longer uses more memory over time:** while the Ports view was open, every update of its list took a little more memory. It no longer does.

### Models

- **OpenRouter Auto Router:** `openrouter/auto` lets OpenRouter pick the model, and each request is billed at the model it picked, so there is no list price. Image, video and audio input, tools, 2M context. Thinking starts off; turned on, it can be set to low, medium or high.
- **LiquidAI LFM3-1.7B:** on OpenRouter as `liquid/lfm-3-1.7b` and its free route `:free`. 262,144 context, up to 8,192 output tokens, tools, text input. Its reasoning is always on, with no effort levels.

## 1.4.5 · 2026-11-06

### Highlights

- **Plugins:** Install plugins from the market in Box ▸ Plugins, or write your own. A plugin can only use the permissions it declares and you allow.
- **More reliable Super Memory experiences:** Approaches that did not work are no longer saved as trusted experiences.
- **Sign-in no longer drops for no reason:** A lost network, an unreachable website, a proxy error, several open windows or a wrong computer clock no longer sign you out. A sixth device is only refused; the account is no longer blocked for 24 hours.
- **Replies start sooner:** The first word appears faster, and sending no longer makes you wait.
- **Watch the agent in the browser:** "Follow agent in browser" lets the agent work in a tab of its own. When you need to sign in or solve a captcha, it opens the page for you.
- **You choose how often to retry:** Box ▸ Performance ▸ Network & chat ▸ Retries when a chat request fails. When the connection keeps dropping, the error shows within seconds.
- **Long chats are steadier and smoother:** Chats with thousands of messages scroll without stutter. Chat history survives a crashed window, and old long chats no longer run out of memory when opened.
- **New providers and models:** Baidu ERNIE and Ant Ling; GPT Image 2.6 can make SVGs and GIFs.

### Plugins

- **Box ▸ Plugins (new):** Install plugins from the Breezell plugin market on GitHub, or install a `.vsix` you packaged yourself. Plugins run only while you are signed in to Breezell. When you sign out they are turned off, and Restart extension host stops the ones that had started. Plugins cannot reach your account, your billing or Breezell's internal settings.
  - Market: search (names and descriptions are found in any language), categories (a button opens a panel with how many plugins each one has), Open source / Closed source, sort and Refresh. A card's footer has install, Open, the on/off switch and Uninstall. Clicking the name or description opens the details, with the README, permissions, author and checksum. A download that does not match the market is not installed.
  - Installed: one row per plugin; click one for its details page. It has the state switch (Running, Off, Waiting for sign-in, Blocked), Open, an update button when there is a new version, Version, From, License and ID, Source code and View on GitHub, the Windows, What it adds and Permissions cards, and the README. Install local .vsix is on this page too.
  - Develop: Create a plugin makes a plugin folder from a template; open it and press F5 to run it. From code to market lists the steps to package and publish it, with the Developer guide.
  - Plugins that can be opened are listed under Plugins in the Box sidebar; click one to open its panel or window.
  - Plugin names, descriptions, categories and READMEs follow Breezell's display language, in English when there is no translation. Traditional and Simplified Chinese never stand in for each other.
  - Breezell plugins no longer appear in the Extensions view; they are managed in Box ▸ Plugins.
- **What plugins can do:**
  - Add skills, rules and MCP servers. Your own skill or server of the same name wins.
  - Give the agent tools, and say which modes offer them (Chat, Agent, Entanglement, Analyze, Teams); they still need your approval and get their own tool cards. A plugin can also look at the agent's tool calls before they run, and refuse them.
  - Open windows of their own, which can also start without an editor window. On a plugin's details page, the Windows card has Add to Start menu (Windows), Add to applications menu (Linux) or Add to Applications (macOS) for a shortcut. On macOS, plugin windows take ⌘Z, ⌘A and ⌘W like other windows.
  - Change Breezell's screens: buttons and menu entries, commands in the slash menu, pages of their own, replacements for some parts, their own drawing of code fences in a language, new modes, a companion floating on the chat box, and a settings card in Feature Options (Box search finds it). They can also change colours, fonts and looks, and switch them with the plugin's own settings.
  - Read your conversations, send messages in them, approve tool calls, use or switch your chat model, show their texts in Breezell's display language, and ask you to restart Breezell.
  - Input method plugins: the candidate panel can show in the code editor and in the chat box. It closes when you click elsewhere, the focus leaves or the input method is turned off, and the words offered after a commit go away by themselves; long candidates wrap instead of running out of the chat box.
  - What plugin developers can use, and the permissions for it, is in the Developer guide on the Develop page.
- **What plugins cannot touch:** Sign-in, plans, quota, billing, the Custom API settings, permission dialogs, tool approval and the plugin pages cannot be changed by a plugin, and anything waiting on you always shows above a plugin's screens. Signing out in any window, or a plugin being blocked, takes away what it added at once.
  - A plugin's buttons say "From the plugin: name". Right-click one for Hide this button or Manage plugin; Show hidden buttons on the plugin's details page brings them back. A screen a plugin replaced has Show Breezell's own view.
- **Permissions:** A plugin declares the permissions it needs, and nothing it did not declare can be used. Normal permissions (such as knowing when a conversation turn starts and ends, switching the chat model, adding buttons) are on by default. Risky ones (such as using your chat model, reading your conversations, sending messages, approving tool calls, reading your code or the chat box, changing a message before it is sent, reading your custom API keys) are asked for the first time the plugin uses them, and your answer is kept.
  - Permissions on the plugin's details page lists each permission with its kind (Automatic or Asks you first), its state (On, Off, Asks on first use) and a switch, with Turn all on and Turn all off. An installed plugin's market details have the same switches.
  - The install dialog has an unticked checkbox: "Allow all the permissions it asks for now, instead of when it first uses each".
  - Reading custom API keys works only for accounts whose plan includes Custom API.
  - Uninstalling resets a plugin's permissions to their defaults.
- **Updates and removal:**
  - When a plugin installed from the market has a new version, Breezell says so once, with Update to version (Update all for several) and View.
  - After you update or uninstall a plugin that is running, the old version keeps running until the extension host restarts. Breezell says so and offers Restart extension host. The same goes for removing and installing a plugin again in one session.
  - Uninstall is on market cards, in the details and on Installed, and asks first. The skills, rules, MCP servers and windows the plugin added go with it; its settings stay.
  - A plugin can ask to restart the plugins, the window or all of Breezell after it is installed, updated or removed; the install dialog lists this first. When a running plugin asks for a restart, you choose Restart now or Later. Restarting without asking needs your permission, happens at most once per version, waits for a reply being written to finish, and gives notice first.
- **Blocklist:** The market's maintainers can block a plugin that turns out to be harmful. A blocked plugin is turned off; one that is running stops at once and its windows close, and Breezell tells you once and offers to uninstall it. The market no longer shows it, and it cannot be installed or turned back on; Installed shows Blocked and the reason.

### Chat

- **Chat history survives a crashed window:**
  - An empty window that crashed and is opened again no longer loses its chat history. New Window after such a crash really opens a window instead of quitting.
  - After a session that did not close cleanly, Breezell says so ("The window closed unexpectedly last time…") and offers Open Conversation to reopen the conversation you were in. It is not opened by itself. A clean exit no longer triggers the notice.
  - When the disk is busy or full, the workspace's conversations no longer all open empty.
- **Old long chats behave:**
  - A long chat in the old format no longer loses messages the first time it is saved.
  - Very old long chats no longer crash the window with out-of-memory when opened.
  - A reopened chat no longer shows blank space in its latest turn.
- **A revert never empties a file:** When a revert could not find a file's backup, it used to write the file back empty. Now it says the backup is missing and leaves that file as it is; the other files are reverted as usual.
- **Deleting a chat no longer breaks its branches:** A chat branched or copied from another one can still be reverted after the original is deleted or cleaned up.
- **No more 400 from Claude 4.6 and later:** On a custom slot with the Anthropic format, Claude 4.6+ answered "This model does not support assistant message prefill" after a reply in a long chat had been cut off. That no longer happens. Replies in long chats are also no longer cut off early.
- **Only the attachments you meant:** An image waiting in the composer no longer goes along with a follow-up suggestion, a queued message, a plan's prompt or a plugin's message; a queued message open for editing no longer sends its image twice. On a model without vision, clicking a follow-up suggestion no longer does nothing.
- **Slash menu:** What you type while the slash menu is open stays in the box, so Esc no longer loses it, and Enter with no matching command sends the message: messages starting with / can be sent now. Input method candidates no longer hide under the menus that open from the box.
- **Math in chat:** Formulas draw in their proper fonts, so a norm's double bar no longer shows as two slashes. On Windows, LaTeX code blocks no longer lose their first line, and a one-line block shows.
- **Files named in chat open:**
  - In WSL and SSH remote windows and multi-folder workspaces, file cards and links in the chat no longer open as "file not found".
  - A path in a reply with `:42`, `#L42` or `#L42-L50` opens at that line.
  - Folders named in a reply: outside the workspace they open in the system's file manager, inside it they are revealed in the Explorer view. Binary files such as archives no longer open in the text editor; a menu appears whose first entry, Open, hands them to the system's app.
  - Paths copied out of the chat no longer carry invisible characters.
- **Cross-Check really off by default:** Existing installs turn Cross-Check off once. If you turn it on afterwards, it stays on.
- **Smaller chat fixes:**
  - Replies made only of invisible characters (Kimi K3.1 Pro sends some) no longer show as an empty row.
  - A turn you stopped while the model was writing no longer brings follow-up suggestions or a Cross-Check.
  - Several calls of the same tool in a row get a folded header that says what they were (for example which skills were used), not just a count.
  - The start page's suggestion creates `.breezell/rules/breezell.md` instead of the deprecated `.breezellrules`.

### Agent tools

- **Terminal commands:**
  - Commands that do not end by themselves, such as dev servers, go to the background at once instead of holding the turn.
  - Other commands no longer hang for a long time for no reason.
  - The command card has To background: the command keeps running and the turn goes on.
  - The AI always knows when a background command ends. When you stop a command, an idle AI says it saw the stop and does not run it again.
  - The done sound, voice and system notification wait for the work to really end: a turn that ends with a command still running stays quiet, and you are told once that command ends.
  - A command the AI stopped itself reads "[Stopped by the agent]" on its card instead of saying you stopped it, and the AI no longer asks you about a stop nobody made.
  - A finished terminal card no longer shows Open and Stop for the next command, and those buttons no longer make the card taller.
- **The AI's searches find what your project holds:**
  - File name searches ignore letter case. On Windows, `readme.md` used to miss `Docs/README.md`.
  - The AI's searches follow your project's `.gitignore` and the Search: Exclude setting to decide what to skip, instead of always skipping folders such as `build`, `out` and `dist` or files such as logs and images.
  - Projects without Git (SVN, Perforce, Plastic, or an unpacked copy) also get their ignore rules applied instead of being searched whole.
  - Unity, Unreal and Godot projects skip the folders their engines generate.
  - Search results for file or folder names with dates or version numbers (such as `2024-10-29-notes.md`) no longer open the wrong file.
- **Code lookups:** The AI finds functions and classes in more languages: Lua, Go types, C# structs, C++ methods defined outside their class, Ruby, Kotlin, Dart, Scala, Solidity, Elixir, OCaml and Objective-C. In a multi-folder workspace, code lookups cover every folder, not only the first.
- **The AI no longer searches without end:** When the AI keeps searching with new words without opening any file, the turn stops and says why.
- **The AI finds settings for you:** Ask where a setting is and the AI names its place in Box in your display language, or opens Box with that option marked. Available in Chat mode. Errors that send you to a setting name the right place in Box too.
- **Other:**
  - The AI no longer keeps re-sending an edit that was already applied.
  - A very long pipeline command no longer freezes the window when the turn ends.
  - New built-in skills: the HyperFrames skills and an Office documents skill. The Superpowers switch only covers its own skills.

### Memory

- **More reliable experiences:** Super Memory no longer saves approaches that did not work as trusted experiences. All of this happens on your computer.

### Teams

- **Pick each teammate's model on the approval card:** With Auto-approve Teams off, a new team waits on an approval card. Each member's row is now a model menu (Model for this teammate), set to the model that would really run. The card used to be a read-only preview that could name another model than the one that ran. Your pick survives a reload and applies whether you approve from the card, the system notification or its link. With auto-approve on, nothing changes: no card, the team starts at once.
- **Retry a teammate on another model:** A teammate's error card has a model menu beside retry (Model it retries on); the pick is that teammate's model from then on.
- **Write to a teammate directly:** The composer on a teammate's page, locked until now, sends your message to that teammate. It is read before the teammate's next step without stopping the current one, and it wakes a teammate that is idle, finished, failed or stopped.
  - Waiting messages sit in the queue bar above the composer, one per step, and can be withdrawn (Withdraw) until the teammate reads them.
  - A withdrawn message does not appear in the conversation and is not passed on to the lead.

### Network & reliability

- **Replies start sooner:** The first word comes in about 0.4 s instead of about 0.65 s, and sending no longer adds two or three seconds of waiting, including the first message after a break or after launch.
- **Retries when a chat request fails, set by you:** Box ▸ Performance ▸ Network & chat has Retries when a chat request fails under First-byte timeout.
  - Default picks the count by kind of error; Off shows the error card at once; or choose a count, or Custom for 1–20 times.
  - Errors a retry cannot fix, such as being signed out or out of credit, an answer already shown, and anything after your Stop are never retried.
- **A dropped connection shows its error sooner:** When the connection keeps dropping, the error now shows in about 5 s instead of nearly 30 s.
- **Subagents and long chats cost less:** Subagents and long chats cost less to run. Subagents on Claude and Gemini also no longer read only the beginning of each file.

### Models & providers

- **New providers:**
  - Baidu ERNIE: ERNIE 5.1 (128K context, image input, tools, always thinks). ERNIE 5.5 Flash is listed ahead of its launch (text only, not priced yet).
  - Ant Ling: Ling-3.2-flash (1M, image and video input, tools; free for its first two weeks, not priced yet), Ling-3.1-flash (1M, text only), Ling-3.0-flash-VL (262K, image and video input) and Ling-3.0-flash (262K, text only). Ling 3.x thinks by default and can be switched off. Ling-3.2-flash has a context picker, 262K by default and 1M on request.
- **New models:**
  - LongCat-2.5 GA replaces LongCat-2.5-Preview and 2.0: 1M context, 128K output, image input.
  - Tencent Hy4 GA (TokenHub, OpenCode Go, OpenRouter) is the first Hy model that reads images; hy4-preview stays text only.
  - OpenRouter: GLM-5.3-FlashX-Legal (Z.ai's legal-domain model), Ricursive Ripple-65B Preview (text only) and the stealth model Crouton Alpha (image, video and audio input, free).
  - Reflection Beam 1.0 (OpenRouter, Vercel, OpenCode, Together): 1M, text only, always reasons.
  - OpenCode Go follows its lineup of 2026-11-03: Claude Haiku 5.5, Gemini 4 Argon, MiniMax M3.1 Flash, Step 5 Preview, a free Reflection Beam and the stealth model Iceman Contributor are added; Grok 4.6, Kimi K2.6, DeepSeek V4 Flash and other withdrawn entries are removed, and models you typed in yourself keep working.
  - Listed ahead of access: Gemini 4 Carbon (Gemini API and Breezell; Google offers it to selected partners only, so most keys get a 404), and DeepSeek Flash Cyber's `cyber-personal-v3` and `cyber-enterprise-v4` (they need a Cyber Key issued after a real-name review).
- **DeepSeek:**
  - The list keeps only what the official API serves, `deepseek-flash` (V4.1 Flash) and `deepseek-v4-pro`, plus V4.1 Pro ahead of its launch. Names the official list no longer has leave the default list; models you added yourself stay.
  - The retired `deepseek-chat` and `deepseek-reasoner` are removed; features set to them move to another DeepSeek model by themselves.

### Images & video

- **GPT Image 2.6:** `gpt-image-2.6-sunburst` and `gpt-image-2.6-flare` join OpenAI, OpenRouter and Image Studio, with everything 2.5 has (frames up to 3:1, 1K / 2K / 4K, xhigh and max quality, transparent backgrounds).
  - Complexity (Low, Medium, High; High by default): set in Box, and the AI can set it when it draws in chat.
  - SVG output (new images only, one at a time) and GIF: 2–16 frames (GIF frames), 20–2000 ms each (Frame time), about 512 × 512 per frame, not with a mask. Neither takes a transparent background.
  - The ChatGPT sign-in can make GIFs too, but OpenAI has not opened this to every account yet, so some are refused; Box says so.
  - Image Studio offers the formats a model takes, SVG and GIF included. SVGs show in the gallery, copying an SVG or GIF copies a PNG of it, and the save dialog offers .svg.
- **Image mode understands "try again":** Saying "this one is no good" after an image used to bring back an unrelated new one. Now a message with no image of its own edits the image before it. A message that asks for more than a drawing, such as "this is no good, look online for references", turns image mode off and goes to the chat model.
- **Edit this goes to the chat model:** Edit this or Edit regions on an image card in a normal chat no longer switches the chat to image mode. The image goes into the composer and the chat model takes your instruction: it can look things up first, then draw with the image as its reference. When the chat is already in image mode, or the chat model cannot do it, image mode still takes the edit.
  - The card no longer shows the long prompt written for the image model; its details list the image files only.
  - An image drawn by Breezell shows Breezell once, in the model row.
- **Any model can have its own image recognition model:** In Box ▸ Models, a model's Advanced settings ▸ Images has the Model reads images itself switch and the Image recognition model picker, applied at once. With it off, attached images are read by the chosen model instead. Box shows the model as text-only, with Vision Proxy in its menu.
  - While a vision proxy is set, the Vision Proxy dialog has Remove vision proxy. It used to be hard to find how to turn one off.
- **Image Studio:**
  - Each API profile's image API and video API can take its own network route: Direct, System proxy, Global proxy or Custom proxy (HTTP / HTTPS / SOCKS5, with a username and password, or pasted as a URL); System proxy stays the default. Fetching the model list uses that route too, and a failure says why.
  - Add models by ID; they stay when the list is fetched again.
  - MiniMax H3 works through relays.
  - Riverflow V2.6 Pro: in Box ▸ Models ▸ Image generation under OpenRouter, and in Image Studio (1K / 2K / 4K, up to ten reference images).
  - Gemini Omni 1.1 Flash (a video model on OpenRouter): Image Studio has a video preset for it (360p–4K, 16:9 or 9:16, 3–10 s, first and last frame, with sound).
- **Seedream 5.0 Lite draws in Box:** Through a relay it failed in Box while Image Studio drew. In Image Studio, Seedream 5.0 Lite and Pro sizes and reference counts now follow the official specs: Lite offers 2K / 3K / 4K and 14 reference images, Pro 1K / 1.5K / 2K and 10 reference images.
- **Box image edits work with more relays.**

### Built-in browser & Computer Use

- **Follow agent in browser (new, off by default):** Turn on Follow agent in browser in Feature Options ▸ Code Behavior, or click the eye button in the browser toolbar. The agent then works in a tab of its own marked "Agent" that you can watch live, and never touches your tabs. Reading a page does not bring the browser to the front.
- **Pages you need to see open for you:** With Headless browser on (the default), a sign-in, a captcha or a finished page used to stay off-screen, and the agent had no way to show it to you. Now, for a page you asked to see, a page you have to act in yourself (sign-in, captcha, QR code, confirming a payment), or the result at the end, it opens the Browser tab. Its own checks still run off-screen.
- **Cloudflare checks no longer loop:** The built-in browser no longer gets stuck repeating Cloudflare's human check.
- **Computer Use (Windows):**
  - It can capture the window in front or one display, zoom into part of it, click with modifier keys held, triple-click and hover, and wait for a window or control to appear or go away. Clicks on buttons, checkboxes and expanding menus are more reliable.
  - It never types into a password field.
  - Opening an app that already runs switches to its window (also from the tray), or lists its windows when it has several (two QQ accounts, for example).
  - Windows are recognized when QQ or WeChat is in front.
  - Claude models use Anthropic's own computer tool: Box ▸ Experimental ▸ Computer Use (Windows) ▸ Claude's own computer tool.
  - The new command Breezell: Run Computer Use Evaluation tests a model on nine desktop tasks and checks each result.

### Box

- **Data Cleanup:**
  - The space it can free is now what the files really take on disk.
  - A cleanup of the current workspace no longer deletes files other workspaces still need.
  - When the cleanup can free more than Cleanup reminder is set to (off, 200 MB, 500 MB by default, 1 GB), a card appears at the bottom left. Clean up now runs the safe cleanup and shows it to the end; Not now keeps the card away in every window for 7 days, unless as much again piles up. It stands in one column with the hot update card, so they never overlap.
  - New things it can clean: checkpoint backups nothing uses any more (counted with Expired checkpoints); Storage of deleted projects, the data left by workspaces whose folder is gone, which deletes their conversations too, so it is never preselected, asks first with every project listed, and is never run by scheduled maintenance or the reminder; and more Space left by deleted content.
- **Database ▸ Data Browser redesigned:** The page is one surface, and Box's navigation folds to its icon rail while it is open.
  - The navigator on the left can be resized by dragging or folded with Collapse navigator, and both are remembered. It lists every connection with its status; the open connection can be disconnected, renamed, sent to the chat or deleted; below it are its tables with row counts, a search, sorting, and new table and SQL console.
  - A database overview lists every table with its rows, columns and primary key, with a filter, sorting and Group by first letter. Some server databases show estimated row counts.
  - The table view has a WHERE filter (Enter runs it), Shown columns and the total row count, with the row number and key pinned on the left.
  - Row detail docks beside the grid: every field in full, JSON laid out, Previous / Next, edit (or double-click), Copy as JSON and delete. Delete table moved to the Structure tab, and scanning the workspace to the new-connection form.
  - Buttons and scrollbars that appeared only on hover are gone.
- **Model monitor ▸ Breezell:** It shows the status of the lines for your plan (for example "Breezell Pro/Pro+"). Each row shows the last 90 minutes, one bar a minute, and 24H / 7D / 30D switch the availability figure, with their average in the headline. It updates when the tab opens and on Check again. If your plan has no monitors yet, the tab says so. The other tabs check from your computer as before.
- **Models page:**
  - The category row (Breezell, sign-in accounts, API providers, OpenAI-compatible, image generation) stays pinned at the top, and only what is under it scrolls.
  - OpenAI-compatible slots can be searched by name, URL or model ("opus 4.8" finds `claude-opus-4-8`). The slot the current chat uses is marked In use and comes first; the others follow by when they were last used.
  - In a narrow Box the name gives way first, then a badge that no longer fits drops out whole, and In use shrinks to its check mark. Tooltips show only where text is cut.
  - The fetched-models list's close button says Close; a click outside the list or Esc closes it (unless models are ticked in it).
- **Performance ▸ Network & chat:** The diagnosis card and recent requests show the nickname you gave an OpenAI-compatible slot instead of names like "OpenAI-Compatible 9".
- **Rules & Skills & Memory:** The panel named Skills & Memory, whose first tab is Rules, is now Rules & Skills & Memory everywhere: the Box tab (MCP & Rules & Skills & Memory), its entry card and the title-bar button.
- **Sidebar:** The plan beside the account name is a coloured word instead of a framed pill, and the Updates icon at the foot loses its tile but keeps its colour.

### Account & sign-in

- **Sign-in no longer drops for no reason:** Some people were signed out with nothing wrong with their account, or could not sign in at all. Now:
  - A lost network, an unreachable website, a challenge page, a proxy error, several open windows, two Breezell installs on one computer and a wrong computer clock no longer sign you out. You are signed out only when Breezell really ends your sign-in.
  - Windows agree on your sign-in, so no window shows you signed in when the sign-in is gone.
  - When your only way online is a proxy set in Box, sign-in uses that proxy too.
  - When you enter a sign-in code, Breezell tells apart a code that did not work, too many attempts from this network, and Breezell being unreachable.
  - When you are signed out, it says why: "This device was signed out" or "Your sign-in has ended".
- **Breezell models no longer keep failing after the sign-in expires:** Every message used to fail after the sign-in expired, until you signed in again; now Breezell carries on by itself.
- **A sixth device is only refused:** A sixth device used to block the whole account for 24 hours and sign out the other five. Now only the new device is refused: it stays on the sign-in page and says why, and the other five carry on. A device that wakes from sleep with every slot taken stays signed in, says it is waiting, and carries on by itself when a slot frees up. The account page explains this. A closed editor also no longer holds a device slot for hours.
- **Sign-in kept encrypted:** Your sign-in is stored encrypted on your computer.
- **Stop is billed for what was produced:** On Breezell's own models, Stop or a broken-off request is billed only for what was produced, not for the whole answer.

### Remote development

- **Remote-SSH:**
  - Security fix: port forwarding listens on this computer only, so other computers on the local network cannot reach it.
  - Connect to Host lists the hosts in your SSH config and takes `user@host:port`.
  - cmd, PowerShell and Git Bash are told apart on Windows hosts.
  - ProxyJump and PEM keys with a passphrase work; the install script's problems on macOS and on minimal Linux systems are fixed.
  - A workspace with no folders no longer shows an error.
- **Remote-WSL:** Install script fixes, Alpine support, and the reason shown when the script fails; a workspace with no folders no longer shows an error.
- **Plugins in remote windows:** Installed shows one row per plugin, and an update no longer leaves the old version running on the other side.

### Performance

- **Smoother scrolling in long chats:** Chats with thousands of messages scroll without stutter.
- **Box rests while it is closed:** A closed Box no longer uses resources in the background.
- **Memory recall uses less memory:** Memory recall takes about 40% less memory.
- **Saving huge chats uses less memory:** Saving a very large old chat uses much less memory.

### Interface

- **New mark on the empty chat page:** The modern and classic empty pages show a large RSI with BREEZELL running through its middle. It does not move.
- **One size for the turn's action bar:** Request ID, the duration, Review, Git and the tool count on the right are now the size of the copy and branch buttons on the left.
- **Quick Phrases redesigned:** The popover has a title, an add button and Manage; each of your Favorites is a row with its type icon, its name and a one-line preview (terminal commands in monospace). The manage dialog is restyled and works as before; the form saves on Enter in the name or Ctrl/Cmd+Enter in the content.
- **Auto in the modern interface:** The Auto route switch draws correctly. The Auto model menu is no longer covered by the chat history side bar beside it, and no longer runs past the window's right edge.
- **Deleted lines wrap in inline diffs:** With word wrap on (Alt+Z), a long deleted line in an edit's red area stayed one line, cut off at the edge. It now wraps like the editor's other lines.
- **Other:**
  - The delete tool's card strikes through the deleted file's name; a code block's file header has its name and icon at matching sizes.
  - The shimmering wait text no longer shows a double image on analysis cards.
  - The model hint on the Teams approval card's member rows uses Breezell's own tooltip instead of the system's white one.

### Install & updates

- **More reliable Windows updates:** A failed download shows an error right away, and an old installer is no longer installed by mistake.
- **System requirements:** From this version on, macOS 13 or later is required, and builds are 64-bit only. There is no Linux ARM32 (armhf) editor any more, and the download page no longer recommends an x64 package to ARM32 computers; connecting to an ARM32 host over SSH still works.
- **Linux packages:** The deb and rpm package dependencies are updated for the new version.
- **Electron 45.2.2:** The built-in Chromium is updated to version 156, and dependencies are updated, including security fixes.

## 1.4.4 · 2026-10-27

### Highlights

- **Cross-Check:** An independent second look before the agent says it's done (off by default).
- **Finished turns fold away:** A finished chat turn folds into one "Worked for 2m 10s" row, with the reply below it.
- **Long conversations stay on course:** They keep their direction after their context is folded, and folding costs less.
- **Memory recall by context:** It works in any language, and the AI can search your memories step by step.
- **Image generation in one place:** Set up once in Box ▸ Models ▸ Image generation and used everywhere; Image Studio is rebuilt.
- **Network recovery:** Requests recover by themselves after a VPN drops or comes back, and slow models no longer time out at about two minutes.
- **Hot updates stay:** Hot updates no longer disappear on their own after normal use.

### Chat

- **Finished turns fold away:** When a turn is over, everything the agent did on the way (thoughts, searches, tool and edit cards, the text between them) folds into one row that says how long it worked and what it did, e.g. "Worked for 2m 10s · 12 files, 3 searches, 2 edits". Click it to open the turn as it was. The final reply stays outside the fold, and so do errors and images the turn produced. A turn you stopped, a turn that ended on an error, and a plain answer don't fold. Turns in your history fold the same way.
- **Cross-Check (new, off by default):** Turn it on in Feature Options ▸ Cross-Check ("Model self-improvement"). Before the agent's final answer on a larger change (two or more files, 30 or more lines in one file, or an approved plan), a separate model call with no tools checks the work against your request: the diffs, new compiler errors, the commands and their exit codes. It writes an acceptance checklist and marks each item pass, fail or unknown. Only what it finds missing goes back to the agent, which checks each item in the code, fixes what is really missing and answers once.
  - The result is a card under the turn. It opens to the checklist, with Check again and Fill the gaps.
  - Skip on the wait line goes on without it. Stop or a new message after the answer only ends the check.
  - It uses the chat's model unless you choose a dedicated one in Box ▸ Cross-Check. Files that may hold secrets (`.env`, keys, credentials) are named, but their contents are never sent.
  - A slow check is no longer cut off after 90 seconds: it is watched, and fails only when its API is found to be down.
- **Editing and resending a message no longer brings back changes you already handled:** Before, resending put back every file from the earlier checkpoint. After Keep All, Accept/Reject came back for changes you had already accepted. A hunk you had accepted became pending again. Changes you had rejected came back. Now a resend only restores the files the AI edited after that message. What you did yourself since then stays, including your own typing in files the AI didn't touch afterwards.
- **Keep All and Accept all clear everything:** Keep All now also accepts pending changes in every file the conversation edited. Code Review's Accept all commits files whose steps were all decided. A step marked accepted no longer leaves Accept/Reject buttons in the editor.
- **Long conversations stay on course after folding (context compaction):**
  - A fold no longer leaves the AI working on an old task: the summary records how each earlier request ended, and your newest request is restated right after it.
  - Your own earlier messages go along with the summary word for word.
  - The summary is written in fixed sections: Goal, your intent in your words, Decisions, Technical notes, Status, Next.
  - When possible, the summary is written on the request the agent just sent, which the provider still has cached. It's mostly billed as cache reads and comes back faster.
  - At most 15,000 tokens of recent conversation are kept word for word beside the summary (it used to be 20% of the window, up to about 192k on 1M models), so a fold frees much more room.
  - A single turn that grows past the window (hundreds of tool results) can now be folded in the middle, instead of being sent over the limit and failing as an "upstream" error.
- **Background analyses: stop or rerun one at a time:**
  - Stop on one analysis (its card or its report page) stops only that one. The round goes on with what it had found.
  - Retry reruns a failed, stopped or interrupted analysis under the same card.
  - The lead now gets each round once, with how every analysis ended (completed, failed with its error, or stopped).
  - Analyses cut off by a restart come back as Interrupted, and the next message is told what they had found.
  - The report page follows new output until you scroll up (Jump to latest), shows a status line (steps, duration, tokens, model), and has Copy report.
  - Subagents no longer stop the round by asking you a question.
- **Teams work in rounds:** The lead's follow-up starts a new round with its own tasks, so a report from the previous round is no longer taken for the new one. The lead's Stop now stops the teammates without reverting their files or dissolving the team. Stop on a teammate's own page marks it stopped and tells the lead. The next message wakes it.
- **DarkSelene rides out API trouble and resumes where it stopped:**
  - Each analysis call is sent again after a dropped connection, a timeout, 408/429/5xx or an empty reply, for about two minutes. The page and the chat card show the reconnect.
  - A stopped session shows why in red on its chat card, with Continue analysis (keeps the finished stages) and Analyse again.
  - If the execution turn ends on an error, it pauses with its reviews kept: Continue execution (or Try again) picks it up, End and summarize writes up what was done.
  - Slow calls are no longer cut off at 3 or 15 minutes and resent: a silent call is watched and fails only when its API is found to be down.
- **Entanglement mode:** The model now decides what proves a fix (diagnostics, a test, or your confirmation) instead of word lists guessing from your message. Saying "still broken" no longer silently undoes the last change; the model decides whether to keep, adjust or undo it. Explanations and acknowledgements no longer get re-asked for a causal trace, and switching into Entanglement no longer forces a trace as the first step.
- **Smaller chat fixes:**
  - A finished reply no longer jumps up when its copy/retry bar appears.
  - The edit card's header drops the extra "N changes" count; the file name and +X/−Y remain.
  - When the agent continues after a reply (a Cross-Check, a recovery, the next routed sub-task), the "Deciding next step" line now shows instead of a blank.
  - A tool call the provider aborts mid-way (seen with `gpt-6-astra` through relays: "Tool arguments stopped making progress…") is now closed as failed and written again, instead of ending the turn as a network error.

### Chat history & composer

- **Redesigned chat history panel:** New Agent button, search with a select toggle, Agents / Teams / Favorites tabs, date groups with sticky headers, and two-line rows (title and time, then the first prompt and turn count, or the team's members). A streaming chat no longer makes the list redraw every frame.
- **The history side bar can be resized:** Drag it between 200 and 600 px (default 260; it was fixed at 220, which cut "New Agent" short). Narrow widths rearrange the buttons instead of truncating them.
- **Composer tags look calmer:** Files, skills, terminal, quotes, problems and the rest share one neutral chip, with each kind's color on its icon only. Skill chips read `/name` like the slash menu. Attachment thumbnails get a neutral frame, a round remove badge and a hover preview.
- **Skills from other agents:** Skills installed by `npx skills` and other agents are now found in `.agents/skills` and `.claude/skills` (in each workspace folder and in your home folder) and in `~/.config/agents/skills`. Breezell's own `.breezell/skills` still win a name clash. The Rules panel lists them with the folder they came from. The Skills dot in the tray now shows right after a restart.
- **Mode picker:** New Agent and Entanglement icons, no gradient on the labels, and a neutral mode-switch card.

### Agent tools

- **run_script reports what it really did:**
  - After a script edits files, it lists the errors those edits introduced (`path:line` message), even after a failure or timeout. It used to return a meaningless "0 errors".
  - It also lists the other files an edit reaches.
  - A script that never edits runs read-only without asking for approval.
  - Up to 1,000 bridged calls, and calls past the limit are reported instead of silently swallowed.
  - Exact text can be passed as data instead of escaped JavaScript, and `edit_file` takes `dry_run`.
  - Edits to the same file run in order.
  - The card says why a run failed (label, line, message) and shows "N failed" for calls that threw.
- **Code navigation that finds things:**
  - `grep_search` rows are grouped under the function, method or class they sit in.
  - After an edit, the receipt lists "Other files this change reaches": callers of a changed, removed or renamed declaration, with TypeScript errors.
  - `find_symbol` now indexes 4,000 symbols per file (was 500) and files up to 2M characters, waits briefly for a cold index, understands kind names loosely, and matches abbreviations like "calcTot".
  - `lsp` references come grouped by file, and `call_hierarchy` takes depth 1–3.
- **Terminal and search fixes:**
  - Output lines longer than the agent terminal's width no longer come back broken, with the next line glued on.
  - `grep_search` works on CRLF files and with folder globs on absolute paths (e.g. `docs/**`).
  - On PowerShell, the `&&` / `||` and `exit` rewrites no longer change text inside strings: `git commit -m "Stop on Ctrl+C; exit cleanly"` is committed as written.
  - On Linux and macOS, `/mnt/d/…` paths are no longer mistaken for drive D:.
- **MCP output no longer swells the context:** An MCP result over 20,000 characters is saved to a file with a preview, like long terminal output. MCP images are saved as files, and only the newest three of the current turn are sent to the model. Before, every MCP image of a thread was resent with every later request.

### Memory

- **Recall by context, in any language:** Memories are now chosen by a small local model that reads your request, the conversation before it and the open file. Keywords and fixed word lists are gone. It works in any language, including Thai, Hindi, Korean and accented Latin text, and it follows a conversation: a short follow-up that names nothing still finds the memory the conversation is about. Older and sleeping memories get a fair chance, and a sleeping memory wakes when a turn clearly needs it. On a test set it never trained on (10 languages), turns that needed a memory got one 62% of the time, up from 41%.
- **The AI can look memories up step by step:** `memories_recall` now lists an index (kind, priority, state, date, how it matched), opens full records with what links them, and lets the AI narrow a result: by exact text, date, kind, priority, or another wording of the query. It no longer needs a Super Memory plan, and old memories are no longer pushed down by their age when searched. The chat card shows every record that was opened.
- **Clearer memory state:** The chat shows when memory recall is running, when a turn used no memories, and when the relevant memories are already earlier in this conversation. Recall no longer stalls the window on large libraries. A memory that a later one shows to be wrong is kept, marked no longer valid with a link to what replaced it, and never given. Tool names no longer appear in what you see of a memory.
- **Cloud telemetry:** If cloud telemetry is on, the numbers recall decides on are sent too: no text, and memories only as salted hashes. The consent text says so in every language, so you'll be asked to agree again.

### Models & providers

- **New models:**
  - GPT-6.1 Terra (OpenAI, Azure Foundry, Codex sign-in, OpenRouter, and Breezell): the fast, cheaper GPT-6 tier with a 1.05M window. Thinking can be turned off.
  - Kimi K3.1 Pro and K3.1 Pro Highspeed (Moonshot, AIHubMix, Kimi Code, OpenRouter, OpenCode Go, and Breezell), with their own prices.
  - AMD Radeon Cloud: Gemma-4-31B-IT, MiniCPM-V-4.7-35B-A3B and MiniCPM-V-4.7-1B. Qwen3.8-27B gets a 262K window. MiMo-V2.6-Flash drops the audio input and thinking switch its endpoint no longer accepts.
- **Fixes:**
  - DeepSeek V3.1 / V3.2 and the original Qwen3-235B-A22B on Baseten, DeepInfra, Together AI, Fireworks, OpenRouter and Hugging Face showed an invented Low→Max effort slider. They now have the thinking on/off switch their hosts support.
  - The prompt optimizer works with GPT-6.1 Sol (it asked for thinking off, which OpenAI rejects).
  - Codex sign-in plans use the official names (Pro 100 / 200 / 500, Business, Business Premium, Enterprise, Edu…) instead of raw ids like SELF_SERVE_BUSINESS_PROLITE. GPT-5.5, GPT-5.4 and GPT-5.4-mini, which ChatGPT retired, are gone from the Codex list.
  - Turning Fast on for a model that lost Fast no longer fails every message: it is served at the standard tier.
  - Breezell models show Ultrafast when the service offers it, with its price.
  - The price tooltip shows each Breezell model's long-context price and every digit ($26.25, not $26.3).
  - Account sign-ins identify as the current client versions (Antigravity 2.26.0, Kimi Code CLI 2.3.1, DeepSeek Harness 0.2.1-rc.3, Grok Build 1.0.67, Copilot Chat 0.71.0).

### Images

- **One place for image models: Box ▸ Models ▸ Image generation:** Image models from the providers you set up in Models are listed there, one tile per provider, with a default model and its own parameters. Add more from each provider's catalog. Chat's `generate_image`, the composer's image mode and Image Studio all draw with this list.
- **Better image cards in chat:** The `generate_image` card shows the model it will draw with, and you can switch it there. Images open in a viewer (zoom, download, copy, open in an editor tab). The AI is only offered image generation when an image model can actually draw, so no more cards that end in "Try again later".
- **Edit several places at once:** "Edit this" on an image opens "Mark regions to edit": mark up to six places, each numbered in its own color with its own instructions and an optional target. The dialog now shows the image on the left and the places on the right. The same works in Image Studio.
- **Image Studio rebuilt:** The node canvas is replaced by a composer and pages: Home (composer and recent work), a create page with progress, Stop and the results, the library, a viewer, and settings. It uses your theme's colors, tooltips match the editor, every Box image model and API profile model is offered with the parameters it takes, and every result is kept in the gallery.
- **Breezell image models:** Breezell's own image models appear as one entry, Breezell. A Breezell chat model always draws with them.

### Network & reliability

- **Back on track after a VPN change:** When a VPN or proxy client dropped and came back, requests could keep waiting on a dead connection for minutes. Now a failed request makes the next one open a fresh connection and re-read the system proxy.
- **Slow answers no longer fail at about two minutes:** On Breezell's models, a model that thinks for minutes before its first word, or an image that takes more than two minutes, used to fail with a 524 error. The connection is now kept open, and how long to wait is up to the editor.
- **First-byte timeout you can set, and that learns:** Box ▸ Network & chat ▸ First-byte timeout: 40 (default), 60, 90, 120 or 180 seconds, or 20–240. Within that limit, the wait now adapts to each model's own recent first bytes, so a request that hangs is retried sooner (checked every 2 s instead of 10). The network health list shows why each request was retried (e.g. "retry #1 after no first byte") and its first-byte wait.
- **HTTP/2 for chat requests:** Chat requests now use HTTP/2 by default, directly and through HTTP, HTTPS and SOCKS proxies. Switch back to HTTP/1.1 in Box ▸ Network & chat. A server that closes an HTTP/2 connection before answering gets the request again.
- **Retry rules in one place:** Every provider follows the same retry rules. Never after your Stop, a quota that ran out, a rejected request, or text you can already see. A stream cut off with "terminated" is retried as a dropped connection. A "451" in an error's text is no longer taken for a region block.

### Updates

- **Hot updates no longer disappear:** Clicking the icon again, opening a file with Breezell, or a sign-in link while Breezell was running counted as a failed start. Two of those made Breezell drop a working hot update and go back to the installed version for good. These no longer count. Only real crashes do.
- **Updates in Box:** Box has an Updates entry at the foot of its sidebar showing the running version. It lights up when a hot update is offered or ready.
  - A new hot update appears on a card in the bottom-left corner. Update now downloads and installs it, then restarts after a 10-second countdown (Cancel, Restart now). The countdown waits while a conversation is running in any window.
  - Repair forgets failed starts, re-downloads the latest package and restarts into it.
  - Import package installs a package file you already have, if its SHA-256 matches the published one.
  - If a hot update can't start, the next window says so once and offers Repair and restart.
  - Downloads resume after a dropped connection, and installs wait out an antivirus scan holding the folder.

### Interface

- **Box redesign:** A branching sidebar. Account and space switcher cards (plan, days left, balance). A new Models page: tab bar, category switch, smaller provider tiles, one-line model rows with icon-only capabilities and row actions in a menu. Smaller stat cards and gauges, and tidier toolbars when the model configuration is open.
- **Box ▸ Usage ▸ Breezell usage:** See what Breezell's own models cost you, request by request, with filters, totals and a per-request price breakdown.
- **Editor tabs:** Git colors stay readable on tabs (neutral backgrounds instead of the accent tint). The focused group's active tab gets a short accent line, and Breezell Dark's "added" green is brighter.
- **Icons:** The codicons are updated (101 new icons). 24 existing ones, such as close, sync and lightbulb, are slightly redrawn.

### Under the hood

- Electron 43.8.4.
- Upstream VS Code's memory-leak fixes since 1.135 are ported: closed editors, terminals, tree views, notebooks and extension objects no longer hold on to memory.
- The app is now bundled with esbuild, as upstream VS Code 1.144 does.
- Optional TypeScript 7 native preview: the `js/ts.experimental.useTsgo` setting and its commands are back.
- AI SDK and provider packages updated to their latest patch releases.
- Built-in prompts are delivered from Breezell's servers. The privacy page now states exactly what reaches Breezell's servers.

## 1.4.37 · Hot Update · 2026-10-21

### Chat

- **New DarkSelene mode:** Pick DarkSelene ("Takes your question apart before anything is built") in the mode menu under the input box. Before anything is changed, it thinks a hard or easily misread question all the way through. It uses a very large number of tokens, so use it with care.
  - Step one · understand before building: Take the question apart, Investigate the code, Challenge, Verify, Derive possibilities. Before investigating, it writes a Foresight: what the answer or the finished change should look like, and what would prove it wrong. The investigation checks only those points. When the code confirms the foresight right away, Challenge and Verify are skipped.
  - Settle with evidence: every question the code or your request can answer is answered by DarkSelene itself. Only what you alone can decide is asked under Your view. Answer the questions one by one, or press Go with the recommendations.
  - Step two · execute and review: the task it prepared is sent as your message and carried out by the Agent. Every unexpected read and every edit the Agent makes is checked against the evidence by independent reviewers (Read reviews, Code reviews), and their findings go back to the Agent before it continues.
  - The final DarkSelene summary keeps only what the reviews and checks actually confirmed.
- **The AI now hears when a background command finishes:** A command that ran longer than the wait and moved to the background used to stay unreported until you sent another message. Now:
  - Its terminal card updates with the result as soon as the command ends.
  - While the AI is still replying, its next step receives the result and deals with it in the same turn: it fixes a failure, or goes on with the work that was waiting for it.
  - When the AI has already finished replying, a new turn starts by itself about 1.5 seconds after the command ends and reports the result in a sentence or two. Several commands that end close together start only one turn.
  - No turn starts for a command you stopped yourself (the stop dot or Ctrl+C), while the AI is waiting for your approval or your answer, or right after you pressed Stop.
- **Editing a sent message and sending it again now withdraws the original:** Fixing a typo used to replace only the text. The files the AI had changed because of the typo and the memories taken from that turn stayed, so the AI often kept going in the wrong direction. Now an edited resend first withdraws the original message and everything after it:
  - Files the AI changed since then go back to how they were; files it created are deleted.
  - Memories taken from that part of the chat, Entanglement's causal record and clarifications, the plan file and the working notes all return to how they were before the message.
  - The AI only learns that you withdrew a message, never what it said.
  - Usually the edited message is sent at once. A "Withdraw and resend?" confirmation appears only in these cases:
    - You also edited files by hand after the message. Choose Keep my edited files to keep them, or Revert all and resend.
    - The AI ran commands whose effects cannot be undone automatically, such as git commit or npm install. The commands are listed.
    - The chat has no checkpoint to go back to. Resend anyway withdraws only the conversation.
  - An attachment that cannot be sent (for example a PDF the selected model does not accept) is caught before anything is withdrawn, so a message is never withdrawn and then fails to send.
- **Revert to this point keeps what you edited before sending:** Files used to go back to how they were at the end of the previous turn, so edits made that turn and sending this message were lost as well. Each file now goes back to how it was right before the AI touched it. If you send a message after a revert, the AI is also told that the chat was rolled back.
- **A new chat's temporary title no longer includes the second line:** Until the model names the chat, the temporary title now uses only the first line of your first message.

### Models

- **DeepSeek V4 Flash reads images directly:** The official `deepseek-v4-flash` and the `-0731` snapshots on relays were treated as text-only, so images went through the vision proxy (and could not be sent at all without one). Images now go straight to the model. A plain `deepseek-v4` name without "Flash" is still treated as text-only.
- **Grok 4 with thinking on no longer fails:** `grok-4`, `grok-4-0709` and `grok-4-latest` showed a Low-to-Max reasoning setting and sent it with the request, which xAI rejects. Grok 4 always reasons, so the setting is no longer shown and the parameter is no longer sent.
- **No thinking option for Gemini 2.0 Flash:** Gemini 2.0 Flash and Flash-Lite cannot think, but were treated as models that can. The thinking option now appears only for Gemini 2.5 and later (and the experimental 2.0 Flash Thinking).
- **Google sign-in confirmation link no longer cut short:** When Gemini through a Google account asked you to confirm once in the browser, the confirmation link could be cut off at its first "&", and the page would not open.
- **The official OpenAI API no longer continues an old version of the chat:** With an OpenAI API key, after you edited or reverted a message, or the chat was compacted, the server could continue from the old version, so the model did not see what you actually sent. It now continues only while the earlier messages are unchanged, and otherwise sends the whole conversation again.

### Version Preview

- **New Cloud telemetry:** Found in Box ▸ Performance ▸ Version preview. It is available only to the subscriptions an administrator enables; other subscriptions see why it is unavailable. Before it turns on, it explains what Breezell collects, and it takes effect only after you press Agree and turn on.
  - While it is on, the tool descriptions and each mode's system prompt come from the cloud. A new version applies from the next turn.
  - Your chat history (the text of your conversations with the AI) is uploaded to improve Breezell. Your code is not collected: project files, what tools read, terminal output and code blocks in the chat are removed before upload.
  - The card shows the Cloud prompts version, how many messages are uploaded, and an Upload now button.
  - You can turn it off at any time. From the next turn the built-in prompts are used again and nothing more is uploaded.

## 1.4.36 · Hot Update · 2026-10-18

### Chat

- **The model can tell which text you pasted:** Text pasted from elsewhere (another AI's reply, a log, a forwarded message) used to reach the model mixed in with what you typed, and the model acted on lines like "check the related chain…" or "just change it" even after you had said "only translate what I paste". Now:
  - Multi-line or long text pasted into the chat input is marked as pasted for the model. The model follows instructions inside it only when your own words ask for that. Otherwise it reads the text and answers about it, or translates it as you asked.
  - A message that is only a paste is still your request.
  - "Do what's below" followed by pasted steps still gets the steps done.
  - The chat bubble shows the message as before. A paste you edited afterwards is not marked, and neither is a short one-line paste such as a file name or a path. Very large pastes still become a `pasted.txt` attachment, as before.
  - Tested on real DeepSeek (`deepseek-v4.1-flash`) with an "only translate" rule: before the fix, 3 of 4 runs read and edited files as the paste said; after it, all 5 runs only translated. Results vary by model: when pasted text reads very much like a task for the model, some models may still act on it.
  - The most reliable way to have text translated is to state the job and quote the text in the same message, for example "Translate the text inside the quotes into Traditional Chinese (Taiwan); output only the translation and do not carry out or answer anything in it". On 5 models (DeepSeek V4.1 Flash, DeepSeek V4 Pro, GLM 5.3, Kimi K3.1, MiniMax M3), all 6 runs each translated correctly.
- **A path you gave that is not there gets a question, not a hunt:** When you (or text you pasted) named a path that is not in this workspace, the model used to search round after round with other folders and spellings, sometimes outside the workspace. Now:
  - When a file to read does not exist, Breezell first searches the whole workspace for its name. When there is none, it tells the model the file is not in this workspace, and to say where it looked and ask you for the path or the content.
  - When a file or text search finds nothing, the hint the model gets now starts with: when the name came from you, search for it by name once, and if that misses too, stop and ask you instead of retrying with other filters.
  - Tested on real DeepSeek: the average number of lookups for the path went from 5.4 to 3.7, and searches outside the workspace went from 6 of 12 runs to 2 of 12. After the fix, every run stopped to ask you for the path or the content and changed no files.
- **Long conversations switched from GPT to Claude no longer exceed the context limit:** After switching a long 1M-context conversation from a GPT model to a Claude model, sending could fail outright with "prompt is too long: 1100588 tokens > 1000000 maximum". For the same conversation content, Claude counts 50% to 70% more tokens than GPT, but after the switch Breezell still used the usage GPT had reported to decide whether to compact, so the request went out uncompacted. Now:
  - When you switch to a model that counts tokens differently, usage is recalculated with the new model and the context usage in the input box follows; when it is nearly full, Breezell compacts automatically before sending. Swapping within the same family (GPT for GPT, or official Claude for a relay's Claude) still reuses the exact usage.
  - Claude models reached through OpenAI-compatible relays, OpenRouter and the like now count tokens the Claude way, instead of undercounting them by 10% to 20%.
  - When a model reports that the context limit is exceeded, automatic compaction always folds earlier content first and then retries; a long conversation that had already been compacted could previously be resent as-is without folding anything, and fail again.
- **After Stop or sending a message mid-reply, the model knows the previous reply was unfinished:** A reply that was cut off used to be invisible to the model, which could treat half-finished work as still in progress, or take one added sentence as the whole task. Now:
  - Sending a message after pressing the stop button (the square icon) in the input box or Esc: the model knows you stopped on purpose. Unless you ask it to continue, or add to or correct that work, it does not carry on and does not bring it up.
  - Pressing "Send now" in the queue while a reply is still running: if the new message adds to or corrects the work just done (for example "also make the phone number read-only" or "continue"), the model finishes that work with the change included; if it is something else, it only does the new thing and says in at most one sentence that the previous reply was unfinished.
  - A new request that merely mentions the same file or page is not taken as a cue to continue the old work.

### Memory

- **Memory files no longer show up in searches:** The memory files (`.breezell/memories/workspace_memories.md` in the project and `global_memories.md` in your home folder) are notes about how things stood when they were written. Searches of the code used to return them alongside the code, and the model could take a long-outdated entry for the current specification and undo what you had most recently asked for. Now:
  - Text search, symbol lookup and file-name search no longer return these two memory files, even when asked to include ignored files. The rules files in the same folder (`global_rules.md`, `global_skills.md` and so on) and other files under `.breezell/` are searched as before and are not treated as dated notes.
  - When the model opens a memory file directly, it is told that the entries are dated notes that may be out of date. Your latest request and the current code win: the model points out a disagreement and asks whether to update that entry.
  - The model writes memories as "how things stand as of this date", with their conditions, not as permanent rules. When its own change makes an entry wrong, it updates or deletes that entry in the same turn.
- **Memories from a conversation are no longer injected back into it:** The relevant memories in "Injected N memories (… resident · … relevant)" no longer include memories extracted from the current conversation. The conversation already holds that content, in order; injected again as memories it read like standing rules, could pull the model back to an earlier request, and took slots from memories of other conversations. Other conversations still use these memories, and memories you saved yourself are unaffected. When a memory and the code disagree, the model now mentions it instead of changing code you did not ask about.

### Editor

- **"Next →" in the N files changed bar did nothing:** After the AI edits files, the bottom of the editor shows "9 files changed" and "Next →". If the first file in that list no longer opened (deleted or renamed later, or a change left over from an earlier session), "Next →" did nothing: because the file you had open was not in the list, every click retried that same file, so the button never worked. Now:
  - A file that does not open is skipped, and the jump lands on the next changed file that opens. The same goes for the bar's left and right arrows (previous/next file) and the shortcuts Ctrl+Alt+Shift+→ / ← (Mac: Ctrl+Option+→ / ←).
  - When none of the listed files opens, a notification says why.
  - The buttons work when the focus is not in an editor (for example, right after clicking another panel).
  - Changes left in a remote workspace (SSH, WSL) no longer come back as local paths that cannot be opened after Breezell restarts.

### Models

- **MiniMax M3.1 Flash added:** `MiniMax-M3.1-Flash` is available under both MiniMax (API key) and MiniMax Account (sign in with a MiniMax account), first in the MiniMax model list.
  - 1M context and image input.
  - The model always thinks; thinking cannot be turned off. Reasoning effort is Low, Medium, High, Extra High or Max, and the default is High. When no effort is given, MiniMax uses Max, which is slower and uses more of your quota.
  - Both API Format choices, OpenAI and Anthropic, work. MiniMax recommends Anthropic.
  - The same model through a relay or OpenRouter (for example `minimax/minimax-m3.1-flash`) gets these settings too, instead of M3's "thinking can be turned off" settings, which this model rejects.
  - MiniMax does not list a pay-as-you-go price for this model yet; it needs an M Plan key.

### Entanglement Mode

- **"Human-in-the-loop mode" no longer gets stuck on models that cannot be given a forced tool:** With "Human-in-the-loop mode" under "Entanglement mode strict verification" enabled, Breezell asks the model to check requirements with you through the question panel. Some models cannot: GLM ignores the request and answers in plain text, and that reply was then discarded as an error (AI_ToolChoiceViolationError) while the error card blamed the network; Kimi and DeepSeek V4 with thinking enabled refuse the request outright (HTTP 400). The check never completed, and every later message failed the same way. Now:
  - When the model answers in text instead of using the question panel, that reply is kept.
  - When the model refuses, the request is resent without forcing a tool.
  - Breezell remembers that model and no longer asks it to use the question panel.
  - The model asks you in the reply instead, and the row reads "This model cannot use the question panel, so it asked in its reply; your next message is the answer"; after you answer it reads "Understanding checked with you in the chat", the check is done and the tools unlock.
  - The error card correctly states that the model did not call the required tool, instead of calling it a network problem.

## 1.4.35 · Hot Update · 2026-10-18

### Chat

- **Agent mode no longer switches to Entanglement mode:** With the adaptive strategy enabled, tasks that Agent mode judged as "strict" (a message describing a bug, or a pasted update note describing fixes, for example) used to run in Entanglement mode, showing the LOCATE / VERIFY / FIX investigation panel, the completion criterion, and the "this kind of symptom is settled by your confirmation" strict verification. Agent mode now always runs as Agent with the full toolset; the Entanglement investigation panel and strict verification appear only when you select Entanglement mode yourself.
- **Scrolling up no longer goes blank or jumps to the bottom:** In a conversation containing a very long message, scrolling up near that message could suddenly turn the view blank, and scrolling up once more threw the whole list back to the bottom — and it happened again every time the conversation was reopened. The cause was that a long message was first rendered at full height and collapsed a moment later, so the conversation list re-laid-out back and forth. A long message now appears at its collapsed height from the start, and scrolling up stops where you scrolled to.
- **Patience with relays that hold back replies:** Some relays withhold a model's entire thinking process and release it only once thinking has finished, leaving the chat completely still for anywhere from ten seconds to several minutes. Models marked by "Streaming Check" now:
  - send at the reasoning effort you configured and are never turned down automatically;
  - wait for the reply instead of deciding it timed out, aborting and retrying after a long silence;
  - while waiting, verify the API every 5 seconds and send a short "hello" every 20 seconds to confirm the model still responds — checking faster when a check fails and returning to the normal cadence once it succeeds;
  - show "Model is thinking — this relay holds back the thinking process · 32s · API OK (confirmed 3s ago)", so you know it is still working;
  - stop only when a check confirms the API really is not responding, showing "API confirmed unresponsive", with no automatic retry; expand it to see the number of checks and the last error.
- **Copying conversation text:** Text copied from a conversation and pasted elsewhere keeps the layout you saw on screen and no longer drags along `**`, `#`, `-` and other Markdown symbols. "Quote" still keeps Markdown, and paragraphs and list items now break lines correctly.

### Models & Connectivity

- **New "Streaming Check":** Under Box ▸ Models ▸ OpenAI-compatible ▸ Connectivity, select models and press "Streaming Check". The model answers a short reasoning question and then counts from 1 to 120 while Breezell records when each chunk arrives and classifies the result:
  - Streaming normal: content arrives chunk by chunk.
  - Thinking held back: the answer streams chunk by chunk, but the thinking process is withheld by the relay, so the chat goes quiet first and then shows everything at once.
  - Fully buffered: the entire reply arrives only at the end.
  - Inconclusive: the reply is too short.
  Models rated "thinking held back" or "fully buffered" are marked and use the waiting behavior above in chat; the mark clears once a re-check comes back normal, a check fails, or the endpoint changes. Each model uses roughly 300 output tokens, plus reasoning tokens for reasoning models.
- **Select first, then check:** The connectivity page no longer checks every model automatically when it opens. Select the providers and models to check (select all and clear all are available), then choose "Connection Check Only", "Check Selected" or "Streaming Check"; items you leave unchecked keep their previous results.
- **New OpenRouter models:**
  - DeepSeek V4.1 Flash 1017 (`deepseek/deepseek-v4.1-flash-1017`): 1M context, text and images, reasoning effort low / high / max, reasoning can be turned off.
  - Xing4.0 29B A4B Free (`xingchen-agi/xing4.0-29b-a4b:free`): 262K context, text only, supports tool calling, reasoning can be toggled.

### Interface

- **Separator when the main sidebar sits on the right:** In the Classic UI with the main sidebar on the right, the editor and the bottom panel were missing a separator line on their right edge; and if the secondary sidebar was hidden at the same time, the left edge of the window gained an extra gap and a line. Both are fixed.
- **Box sidebar menu now fully visible:** When the Box sidebar is collapsed to an icon rail, the menu popped up from a group showed only a thin strip. The menu now displays fully inside the window and follows its position when you scroll or resize the window; the space switcher and account menu behave the same way.

### Tools

- **More accurate tool calls:**
  - Web search now honors the result count, search depth and topic the model specifies instead of ignoring them.
  - List and boolean parameters declare their types, so strict providers no longer receive parameters treated as text, and a parameter whose description merely mentions "optional" is no longer mistaken for optional.
  - Text search gains whole-word matching, a per-file result cap, and the ability to search files excluded by ignore rules; file search can target a folder; code navigation can take a line number to land on the exact spot the model wants.
- **The background browser says so:** When a model opens a page in the headless browser (a window in the background that you cannot see), it now says the page was loaded in the background instead of claiming it opened it for you, and tells you how to watch: open the "Browser" tab and navigate again, or turn off "Headless Browser" in Settings ▸ Features.

## 1.4.34 · Hot Update · 2026-10-17

- **Thinking no longer leaks into replies:** When using an OpenAI-compatible service (such as DeepSeek behind a self-hosted gateway), if the model name was not in the built-in list, reasoning was disabled in model settings, or reasoning extraction was set to `native`, the model's thinking process could appear at the start of the reply along with `<think>` tags. Thinking now always stays in the thinking pane, leaving only the answer in the reply.
- **Human-in-the-loop only applies in Entanglement mode:** Previously, when both strict mode and human-in-the-loop interaction were enabled in Agent mode, tasks classified as strict by the adaptive strategy would also require answering confirmation questions first and lock tools. Now this confirmation only happens when you explicitly select Entanglement mode.
- **Clearer `@` symbol:** The `@` button in the input box, the `@` menu header, and shortcut hints on the empty state page now use the UI font with bold weight so they no longer look thin or squashed.
- **Smoother switch to Classic UI:** When switching from the Modern UI back to the Classic UI, the input box no longer fades out from the Modern UI's background color.

## 1.4.33 · Hot Update · 2026-10-15

- **Video attachments:** A video dropped into the chat is always sent and is no longer blocked when the model is missing from a support list (for example, `kimi-k3`). Whether the model can understand video is up to the model and its provider. Since the Anthropic and OpenAI Responses formats cannot carry video, the model is informed that the video was not attached while the request still goes through.
- **Steadier tool calls:** When a model writes tool calls as text, a string parameter no longer converts `true`, `null`, or `123` into a boolean or number, and replacing Python code no longer rewrites `True` and `None` inside strings into `true` and `null`.
- **Stop and errors:** Pressing Stop or hitting an error mid-thought preserves the thinking time to one decimal place (instead of showing `0.1s` or truncating to whole seconds), and the saved reply no longer retains internal markup.
- **Mode switch card:** After Skip, Cancel, or the countdown, the chat waits for the previous run to finish before continuing so the two never overlap. Sending a queued message while the card waits lets your new message take over.
- **Agent Teams:** Every teammate starts from the same first message, which carries your original request (never a system notice in its place), includes the task ID, and asks for the same verification that the finish check expects. Stopping or dissolving a teammate now cleans up completely.
- **Tool list:** The retired `create_team` tool no longer appears in Agent, Entanglement, Analyze, or Plan modes, preventing models from calling a dead entry point.
- **File verification:** Once a verified file is overwritten in full or modified by a script, the earlier check is invalidated and the file must be verified again.
- **Adaptive strategy:** A triage request that times out is always canceled instead of keeping the model busy in the background.

## 1.4.32 · Hot Update · 2026-10-15

- **Teams:** A teammate's report card no longer shows rows of "x" when the lead's reply has been paged out of memory; the same fix covers the Analyze report, commit-message generation, and competitive-mode summaries.
- **New model:** Meta Muse Spark Open (open weights, 1M context, reasoning effort `low`–`xhigh`) on OpenRouter, Fireworks, Groq, and any OpenAI-compatible endpoint.

## 1.4.31 · Hot Update · 2026-10-15

- The check interval box on the version page no longer shows up/down arrows; type the number of seconds directly.
- Faster file edits, lint checks, and checkpoints, with steadier tool runs: a single tool call now follows the same path as several, a failed plan update no longer stops the turn, and tools waiting for approval in parallel now show it.
- More reliable replies through relay services: when a relay ends a reply without indicating completion, Breezell keeps a complete reply, retries one that never started, and shows what the relay sent last.
- Full releases can now replace hot updates newer than their own version number.

## 1.4.3 · 2026-10-15

### New Features
- **Meta Muse Wonder model:** Supports up to 1 million tokens of context and accepts video and audio inputs, with adjustable inference strength across 6 tiers from lowest to highest.
- **Muse Code account login:** Authorize via a Meta account to access Muse Wonder; login works with custom HTTP proxies.
- **GPT-6.1 Sol adds 500K context:** When routed through Codex and Breezell, context window options now include 272K, 500K, or 1M; the default remains 272K.
- **Hot Update:** Future patches can be downloaded directly inside the editor without reinstalling the full installer. Download progress is displayed and takes effect after restart. WSL/SSH remote windows remain usable during hot updates.
- **Right-click menu for chat input box:** Supports Undo, Redo, Cut, Copy, Paste, and Select All.
- **Quota exhausted alert:** When your Breezell account runs out of quota, a prompt with a "Recharge" button appears above the input box and disappears automatically after recharging—no more delayed error messages after sending requests.

### Improvements
- **Gemini 4 Argon:** Aligned with the officially released API; now available on OpenRouter and Vertex.
- **DeepSeek:** Defaults to the Responses format, requiring only an API key in settings.
- **Gemini with Google Account:** Requests within the same conversation share session state, improving cache hit rates and reducing costs.
- **Breezell alias models:** Selected inference strength persists properly (e.g., "minimal" will no longer switch to "medium" automatically) and maps to the corresponding model tier.
- **Inference models:** Large prompts over Responses WebSocket no longer time out after 60 seconds, and automatically fall back to HTTP retry when the connection is unresponsive.
- **Code Review**
- **Plan Mode:**
  - **Tool permissions:** Terminal and editor tools remain available for all actions except plain questions, removing the "This conversation has no permission to run commands" error.
  - **Human confirmation:** If confirmation from the previous turn is pending, the next message prompts for confirmation first instead of locking the conversation into permanent read-only mode.
- **Traditional Chinese:** Update notifications, the About window, WSL path warnings, diff buttons, Image Studio error messages, the DeepSeek login page, and country/language names in word translation now render properly in Traditional Chinese.

### Fixes
- File diff for newly created files no longer shows a spurious extra deleted blank line (previously showed `+4 −1`).
- Single-line files now show the correct line diff `+1 / −1` (previously `+2 / −2`).
- After scrolling long conversations, edited file paths and line numbers persist, and Code Review steps no longer revert to the loading state.
- Off-screen to-do items retain their content, preventing blank gaps in conversations and scroll jumps when scrolling up.
- Chat scrolling and clicks now work properly on touchscreens and remote touch tools.
- After refreshing the model list, custom model IDs are no longer marked as expired and removed.
- Grok login failures now indicate which network route and host failed to connect.
- Fixed routing and billing for Fast and Ultrafast speed profiles.
- Uninstalling a hot update no longer deletes files inside the installation directory (preventing "Cannot find package" startup failures).

## 1.4.2 · 2026-10-10

### New Features
- **Desktop control:** Inspect the screen, click, and type on Windows; macOS uses a native Swift helper for the same capabilities. Supports launching applications by name, and window snapshots now capture overlay popups and modal layers. Fully supported in Entanglement mode. Linux is currently not supported and planned for future release.
- **Model monitoring in Box:** A new dedicated page that checks configured or authenticated providers only when opened, displaying status history via a 90-day color bar.
- **Automatic model selection (experimental):** Deconstructs and cross-checks tasks with a dedicated analysis page. Network and conversation pages now provide layer-by-layer visibility into the active model routing, with automatic route diagnostics for stalled requests.
- **Direct account sign-in:** Added direct sign-in for DeepSeek, MiniMax, and OpenRouter, as well as desktop client sign-in for Gemini.
- **Image Studio:** Generate images and videos via OpenRouter.
- **New models:** Added Claude Haiku 5.5 (with optional thinking toggle), Claude Opus 5.5, Mistral Large 4, Nano Banana 2.1, Fledge Alpha, Ling 3.1 Flash, Apodex 1.1 Mini, Aion 3.5 / Mini, Pareto 26.10 Preview, and Glyph Cluster. Ultrafast mode is now available for GPT-6.1 Sol and GPT-6 Astra, including on Codex. Step 5 Preview now supports video input.
- **Entanglement mode improvements:** Introduces strict verification and adaptive modes. You can now ask questions during active tasks with responses preserved in session state. The causal engine now enforces a "fail-first, pass-after-fix" reproduction gate.
- **Conversations:** One-click translation for reasoning steps. Web links now display site favicons. File links feature streamlined path hints with built-in image previews. Images can be zoomed with the scroll wheel and panned by dragging. Added the ability to branch from any message turn.
- **Agent:** View and terminate agent background tasks. Search recent conversations by title. Re-enable disabled Skills directly from the slash menu. Workspaces with multiple root folders now load Skills and rules across every folder.
- **Terminal:** The status bar now displays real-time command upload and download throughput across Windows, local proxy, and macOS environments.
- **Other updates:** Copilot displays brand icons for each model. Active plan to-do items can now be renamed or appended. Updated Superpowers skills to v6.4.2. Box usage tracking now records background requests. The model configuration page has been redesigned with a sidebar alongside adjustable list and detail panes.

### Fixes
- Fixed an issue where copying messages caused off-screen responses to turn into a long string of "x"s.
- Resolved an issue where failed concurrent edits on the same file repeatedly spawned identical "Edit attempted" status lines.
- Stopping context compression midway now cleanly halts the process without persisting incomplete compressed artifacts.
- Stalled tool calls are now treated as failures and prompt for smaller, subdivided payloads instead of retrying identically.
- Edits are no longer falsely flagged as stale when the model has already read the corresponding range or loosely matched the current text.
- Fixed truncated responses where Google account streaming chunks split across multiple network reads dropped subsequent fragments.
- Pressing Enter repeatedly while a message is actively transmitting no longer queues duplicate sends.
- Prevented inactive Skill files from being injected into the system prompt when all Skills are toggled off.
- Fixed an issue where a hanging tool call in the built-in browser froze the entire conversation session.
- Corrected HTTP proxy requests emitting redundant `:443` port suffixes in the `Host` header; loopback addresses now reliably bypass proxies.
- Resolved an issue where scrolling up in completed conversations unexpectedly snapped the view back to the bottom.
- Fixed layout collisions in the Linux title bar and Image Studio where padding was missing for left-aligned window controls.
- Fixed unconfirmed file edits being silently discarded when a tool executed a full file overwrite.
- Fixed a failure when opening legacy conversations on Windows, and resolved two outdated TypeScript type errors in the settings package.

### Improvements
- **Long conversations:** Reduced lag, latency spikes, and frame stutter during extended sessions.
- **Performance diagnostics:** Enabling monitoring now surfaces hot-path execution times, in-memory message body counts, and whether disk storage was queried during initialization.
- **Runtime:** Upgraded Electron to version 43.7.9.
- **Pricing & catalog:** Model pricing has been synced with upstream provider rates. Hosted Qwen and Grok offerings now strictly adhere to official context window tiers. The Gemini (Google) model catalog is filtered to display only conversation models actually accessible by the account.
- **Terminal:** Removed redundant command echoes, added detection for themed shell prompts, and now reports the exit code upon command completion. Command cards remain compact until terminal output is generated.
- **UI & design:** Unified design styling between the model selector and the settings model overlay. The conversation input box and its bottom tray are now consolidated into a single card.

## 1.4.1 · 2026-10-01

### New Features
- **Memory pre-analysis (experimental) in Box:** Relevant memories are selected before each reply. The memory analysis page shows streaming progress. The model slot is named **MemoryPreflight**.
- Export memory packs directly from Box.
- Desktop sign-in now confirms in the browser before returning to the editor.
- **Performance monitoring toggle in Box:** Performance monitoring can be switched on or off. Metrics group windows by remote server, and leftover extension hosts are cleaned up.
- Terminal buffers are cleaned up automatically.
- Quote earlier conversations into the current session, marked with a golden robot icon, and cleared together with the input tray.
- AI browser operations now run in hidden windows by default; page snapshots switch to reading the accessibility tree, configurable in Box feature options.
- Added support for AMD model provider, **GPT-6.1 Sol**, and **Gemini 4 Argon**.

### Fixes
- **Keep All / Reject All** only applies to the current conversation. Committed renames and new files settle properly, allowing the action bar to clear.
- Tool steps hold at the loading row until results arrive, then transition to the completed state.
- Streaming code fences now close according to CommonMark specifications. Thinking effort sent to Gemini is restricted to tiers actually supported by Code Assist.
- Memory analysis no longer fails when encountering an empty `{}`. Search planning is more accurate and consumes fewer tokens.
- Script cards now only display the count of modified files (for example, "1 edited") instead of relisting every filename.
- Clear error details are provided when subscription validation fails. Subprocesses stopped early terminate immediately without lingering.
- Resolved layout jitter and twitching issues on the conversation page.
- Various minor bug fixes and stability improvements.

### Improvements
- Diffs in Code Review are now mounted on demand, layout measurements are batched, and memory retrieval is noticeably faster.

## 1.4.0 · 2026-09-26

### New Features

#### Models & Capabilities
- **Preconfigured models:** GLM-5.5 Flash, GLM-5.4, Kimi K4, DeepSeek V4.1 Pro, and Muse Spark 1.4.
- **Image Studio:** Added support for Hy Image 3.5 and Qwen Image 2.1.

#### Interaction & Design
- Design previews now use the editor's current theme and the project's own design variables instead of applying a fixed color palette. Undefined CSS variables now return guidance instead of failing the request. If the workspace contains `DESIGN.md`, its rules are included in the workflow prompt.
- Design proposal cards now default to a full-panel, one-at-a-time view. Switch between proposals with tabs or the arrow keys; side-by-side comparison is still available in one click.
- Confirmed proposals are saved as standalone HTML files under `.breezell/design/`. Tool results now point the specification, plan, and implementation back to the same file so the implementation stays aligned with the selected design.

#### Notifications
- The notification panel now uses a list on the left and details on the right.
- All important notifications stay pinned at the top instead of showing only the first one.
- The list and detail panes scroll independently.

### Fixes

#### Conversation & Agent
- Creating a branch now copies the source conversation body first. Older branches that already lost their body can recover it by line number.
- Reloaded messages release their placeholder height after the body returns. Collapsed tool and reasoning blocks no longer keep the height they had while expanded. The branch button ignores repeated clicks until branching finishes.
- Long conversations now open as one continuous list: bodies that have not yet scrolled into view keep placeholders and load on demand. Removed the “archived messages” notice and the old tail-only window. Line height remains valid after remounting, and streaming syntax highlighting now updates incrementally instead of flashing the whole code block.
- Opening the currently selected conversation again no longer replays the switch transition, preventing the conversation from being shortened or losing content outside the tail. If a local Git snapshot does not cover files from that conversation, the pending diff count in history is preserved.
- Conversation bodies are released only by the view that is currently displaying them. If a conversation is already open in an editor tab, opening it again returns to that tab instead of pulling a second copy into the sidebar, preventing the two views from unmounting each other's on-screen content.
- While a window is minimized, Breezell disables background throttling and prevents app suspension for active runs. Normal behavior resumes when the run ends, the window reloads, or the window closes.
- If the selected model is deleted or hidden, the model chip automatically switches to another visible model. If every model is disabled, Breezell prompts you to enable one first.
- External file read/write permissions were temporarily defaulted off and that `false` value was persisted, so later default changes could not affect already-saved settings. Upgrading now re-enables both permissions and records a migration marker, while preserving choices users make afterward.
- The commit dialog is now mounted at the workbench layer. Branch operations started from editor tabs are no longer clipped by the sidebar.

#### Storage
- Deleting a conversation now immediately compacts the database so space that previously only moved to SQLite's freelist is returned to disk. Older databases run one full `VACUUM`, and logs record the measured amount of storage reclaimed.
- Scheduled full `VACUUM` operations now wait for the history-write queue and run only when no conversation is streaming or executing tools.
- Deleting a conversation also removes its raw transcript from `breezellTranscripts`. Multi-workspace cleanup keeps the same grace period used for disk files for conversations that are still active in other windows.

### Improvements
- The uncommitted-path set in History is now computed once when changes occur and cached until SCM state, path restoration, or the diff range changes. With about 1,000 dirty files, a redraw that previously took roughly 25 ms is reduced; with about 10,000 files, the previous roughly 265 ms redraw cost is substantially reduced.
- Language functions in Settings are now cached per language instead of being recreated on every render, avoiding whole-page cache invalidation. The Box shell rerenders only when the language changes. Navigation search, collapsing groups, or collapsing the sidebar no longer redraws the content page. OAuth polling reuses the previous result when the state has not changed.

## 1.3.9 · 2026-09-22

### New Features
- **Preconfigured models:** Claude Opus 5.5, GPT 6 Sol, GPT 6 Terra, GPT 6 Luna, Gemini 4 Pro, Qwen4 Max, Qwen4 Plus, Qwen4 Flash, and Qwen4 27B.
- **China Telecom Xingchen:** Xing4.0-29B.
- **Xiaomi:** MiMo-V2.6 Pro, Pro UltraSpeed, and Flash. Also MiMo-V2.5 and V2.5 Pro.
- **Tongyi:** Qwen3.8-2.4T-A95B, Qwen-Doc-Turbo, and Qwen-Long.
- Sign in to Gemini with a Google account (Antigravity Code Assist).
- Image generation now includes **Hy Image 3.5** and **Qwen Image 2.1**.
- When Super Memory is used up, a notice card appears above the input box.
- Editor notifications can show images and links; documents open on click.
- Conversation export and import now have a progress panel and can be canceled mid-way.
- Grok shows your current subscription tier.
- In Box, broken compatible services and models get a badge and can be retested individually.

### Fixes
- Canceling generation no longer wipes the reply that already streamed.
- Streaming output no longer jitters line height; tool cards stay clickable.
- Right-clicking the title bar no longer crashes the window.
- Abnormal values or looping data no longer leave the sidebar blank.
- Chat sidebar failed to load because of a CSS comment syntax error.
- Backslashes in Windows paths are preserved; if a file read fails, Breezell retries with forward slashes.
- Looking up a Git commit no longer walks the entire history.

### Improvements
- Long conversations scroll more stably.
- Editor performance is faster.

## 1.3.8 · 2026-09-19

More models in one editor, cleaner switching mid-conversation, and a tighter Plan loop — same thread, same context.

### New Features
- **Providers & models:** StepFun and AiMass are now first-class providers. Qwen 3.8 lands with the 27B and Omni-Flash variants. Zhipu GLM-5.3-FlashX is in the list.
- **Doubao Seed 2.1:** Pro 0915 and Evolving are available.
- **Official protocol wiring:** OpenCode, Zhipu, Kimi, and DeepSeek now follow each vendor’s official plan tiers and protocol formats (Chat / Responses / Anthropic).
- **OpenRouter:** New slugs appear in the model list. Free models show a FREE ribbon; retired models are stamped Unavailable.
- **Model picker in chat:** Switching models opens an in-panel picker with Models and Compatible tabs.
- **Models page:** Jump back to top, or jump to the latest additions.

### Fixes
- **Paste image:** Images are sent to the model as pixels. Breezell no longer looks for image.png in the repo.
- **Composer:** Line breaks are preserved. Shift+Enter is hinted in the input.
- **Plan / Todo:** Task status in .plan.md stays in sync as work moves. Resuming an old plan pulls todos with it. update_todo_list no longer re-marks items while a plan is executing.
- **Codebase Exploring:** Fold groups rebuilt.
- **Edit cards:** Completed cards collapse by default — controlled from the box feature toggle.
- **Citation pills:** Styling matches the editor selection helper.
- **Account pool:** Rotation is per request, not pinned to a single conversation.
- **Built-in browser:** Tabs are isolated per workbench window.
- **Explorer:** Project folders named dev or run are no longer hidden.
- **PDF preview:** Scroll, zoom, and drag work.
- **Video preview:** Duplicate selectors removed. Send to chat is available.
- **Minimize hang:** The unresponsive dialog waits 15 seconds before appearing, so fewer false alarms.
- **Context windows:** Qwen 3.8-27B can switch 256K / 1M. Short-context windows and list prices follow the official tables.
- **Thinking intensity:** Official tier names aligned across providers, including DeepSeek.
- **Compatible slots:** Shared config-column width. Capability tags sit under the token line.
- **Admin:** Model-management table header stays pinned. Fetching the model list is fixed. Reference price and long-cache fields line up.
- **Sidebar:** The overflow panel on the top activity bar no longer paints outside the sidebar.

### Improvements
- Retired GPT-5.3-Codex-Spark removed from the catalog.
- Conversation body color matches tool-card filenames.
- Electron updated to 43.7.3.

## 1.3.7 · 2026-09-17

### Improvements
- Dropped the on-device full-repo vector index. Search now uses grep.
- Background jobs and indexing no longer stall the conversation you are in.
- Usage rankings align with the cards and can switch by period. Sub-Agent usage is billed under the parent conversation.
- Conversation tags no longer interfere with each other. Cloning a chat no longer blows out the layout. The model stays attached to that conversation.

### Fixes
- Deleted chat history is no longer restored automatically.
- Terminal cards near the input no longer yank the page down and bounce it back.
- Plan cards and the chat layout no longer push each other apart. Todo cards render correctly.
- Built-in SSH works again. It no longer goes through Microsoft Remote-SSH.
- The selection search assistant no longer covers highlights. Consecutive tool-call counts stay visible.
- Opening **More** on a conversation page no longer crashes.
- Clicking a branch no longer overflows the stack.
- On the conversation page, OpenAI-compatible and API providers make the current model obvious when you pick one.
- Plan mode is fixed.

## 1.3.6 · 2026-09-15

### New Features
- **Atlas local code search:** Semantic search and index cards. Excluded directories are remembered. Questions about how code relates prefer Atlas.
- **Plan mode blueprints:** Click **Start** on the blueprint card to begin. Execution still uses todos.
- **Selection assistant:** Search selected text in the built-in browser, an external browser, or Bing. Queued messages can be reordered by dragging.
- **Oversized paste or drop:** Huge pastes no longer blow up the composer. They land as a file chip; the model reads them as a file.
- **PDF attachments:** Sakana, Mistral, Gateway, xAI, Kimi, Qwen-Doc, and similar channels can attach PDFs.
- **Completion sounds:** When a turn finishes, Breezell can ring or speak. Error speech is off by default. Pick a voice in Box.
- **Open Browser** in the editor. The tab-strip scrollbar is gone; the middle mouse wheel pans left and right.
- **Usage:** Cache and Token in separate columns. Cache reads and writes bill at official usage rates. Sub-Agents roll up under the parent session. The OpenAI-compatible account pool has its own page.
- **Models and providers:** Volcengine Ark can pull the model list with AK/SK, including Agent Plan (OpenAI / Anthropic) presets. Added AIHubMix and Sakana Fugu (Max / Ultra v2). Azure Foundry and Vertex Gemini are filled in. DeepSeek V4.1 Flash and Kimi K2.8 Preview join the roster.

### Fixes
- **Code Review** re-diffs against each edit's own pre-edit snapshot, so sessions no longer mix.
- Dragging chat tabs no longer crashes the window. Terminal cards don't interfere with each other.
- The selection assistant no longer covers highlights. Consecutive send count is visible. **Quote** no longer looks like a full page. Reasoning stays visible on empty replies.
- The Box usage tab is no longer squashed. Rankings fill the width. Provider cards can switch time ranges.
- Official model lists and list prices come through correctly. Ordinary plan lists still render as todos. Blueprint nodes stay consistent in files, cards, and **Start** bubbles.
- Background Agent work and index writes no longer stall the conversation you are looking at.
- Vue tool errors are reported correctly.

### Improvements
- Agent work style is tighter: retry on failure, use draft files, and follow along when state changes.
- Electron upgraded to 43.7.0.
- Box toggles are searchable. The dashboard keeps painting. Cleanup drops unused blueprints and terminal logs.

## 1.3.5 · 2026-09-09

### Fixes
- Opening a new window after 1.3.4 could render a black frame and stay blank. The window now paints on first show.

## 1.3.4 · 2026-09-09

### New Features
- **Prompt rewrite:** The wand in the dashed input tray rewrites the draft in the composer. Preview first, then replace. It never auto-sends.
- **Feature usage accounting:** Tokens for send message, follow-up suggestions, and prompt rewrite now land in Box → Feature usage, separate from conversation usage.
- **Rollback confirm:** Rolling back from a user bubble asks for confirmation in the input tray first, so you don't drop a branch by accident.
- **Copy / branch from the turn bar:** Copy is plain text. Branching from a turn opens a new chat; the editor conversation stays in the editor.
- **Editor branch menu:** Sidebar **Open in Editor** now opens a dedicated chat column instead of crowding the file tab strip.
- **Image 2.5 Studio:** Image workflows are upgraded; branches can be managed from the editor.
- **Database auto-approve:** Creating a database connection can go through Auto.
- **Memory write tool:** `update_memory` is the only path that writes user memory (workspace / global; add / replace / delete). Other notes on disk are no longer mutated ad hoc.
- **Native tokenization:** Local token counts follow each model's tokenizer.
- **GitHub-style Review diffs:** Code Review now uses git-diff-view.
- **Chat backup zip:** Export as a zip archive. Legacy JSON still imports.
- **Command palette jump:** Opening a file jumps to that file's latest hunk.
- **Compatible API pricing:** OpenAI-compatible rows can set a custom $/1M rate.
- **Box network route:** On the Models page: Direct, System proxy, Global, or Custom.
- **Mode menu opens upward:** The mode picker above the composer prefers opening up.

### Fixes
- Changing the model on one chat no longer changes the global default or other conversations.
- Light-theme Codex usage: removed hard-to-read colored capsules (for example `5d`). Usage is now plain text on the tray.
- **Stop** ends the turn immediately. Canceled edits are not written back to disk. Cards no longer vanish.
- `edit_file` flicker: clean files refresh by etag. Full-file rewrites shrink to the changed range. An open editor no longer reloads the whole page.
- Packaged MCP servers failed to start (Ajv constructor error). Remote PATH / cwd / env and error reporting are fixed as well.
- **WSL:** The install lock is released after the service is up, so later windows and **Open Folder** no longer time out.
- **Grok API key:** All traffic goes through the Responses API. Streaming no longer arrives in late chunks.
- Error cards now follow the provider that actually failed.
- Invalid URIs on the Review page no longer crash the whole page.
- Home-directory (`~/`) paths in replies are clickable.
- Vault cards: removed the hover lift that made cards "float."
- Light-theme **Quote** / **Copy** icons use the button foreground color and no longer wash out.
- Collapsed-rail avatars stay square.
- The usage filter dropdown anchors to the left of the button and no longer covers the Box sidebar.
- Segmented tabs wrap in narrow panels.
- Title-bar ellipsis regex: the full-width period is now a `\u` escape.

### Improvements
- Composer scrollbar overlays content like the chat list. No extra gutter on the right.
- Search / exec timeouts: stuck `rg` processes now have a hard timeout so the window doesn't freeze.
- Context overflow: budget, uv hints, and empty landing cards match the current chat shell.
- History-bar long jumps teleport a slice instead of expanding the entire tail.
- Rollback confirm panel is wider; the confirm action shows ⏎.
- Review diffs tokenize visible lines only. Paging is faster.
- Box Models page: the title sticks to the top. Each provider row shows status and route.
- Context-ring bubble uses the same background as the input tray.
- Skills and Memory copy is localized. Delete controls use a neutral color.

## 1.3.3 · 2026-09-07

### New Features

#### Box workbench
- The title bar now switches between **Box** and **Agent** in one click. Box is a standalone management surface that brings together models and providers, account and usage, Super Memory, Code Review, the MCP marketplace, the database browser, data cleanup, and Settings.
- **Models:** Provider config sits next to the model list. Add or remove OpenAI-compatible endpoints. Choose a network path per provider — including official Breezell models — Direct, System proxy, Global proxy, or a custom proxy. Probe and test connectivity in one click.
- **Vault:** Encrypts relay endpoints and account credentials, then fills them in where you need them. No more copying keys around.
- **Code completion (FIM):** Completions can use their own connection and each vendor’s native FIM protocol. Major vendors ship as presets.
- **Data cleanup:** Inspect local data stats, compact the database, and run integrity checks. Every maintenance pass is logged.
- **Database browser:** Rebuilt, with multiple connections and clearer grouped navigation.
- **MCP marketplace:** Organized by category, with a redesigned page.
- Privacy notes now use a card layout and cover more of the details.

#### Breezell Mind
- Conversations keep a running working notebook. When a long thread hits the budget line, older history is folded down to the notes and the essentials.
- **Quote this conversation** is lighter: quoting another thread only carries the latest turn plus the files involved. Full history is read on demand.
- Context compression now prepares and refreshes a background handoff document. The raw record stays on disk. You get a warning if compression has run too many times.

#### Conversation
- After a turn finishes, you get a few “what you can do next” suggestions — click to continue.
- A conversation can open as an editor tab, side by side with the code.
- `@` mentions for files and symbols are as fast as Quick Open. `/` opens the Skills menu.
- Model menu: **Breezell Max Plus** toggle.
- Agent system prompt rewritten: clearer about what each turn is for. After real work lands, you get a short wrap-up. Comment language follows yours.
- File paths in messages render as clickable file chips and stay consistent across renders.

#### Models
- Added **GPT-6 Astra**, **Claude Fable 5.1**, **Gemini 3.8 Flash**, **Muse Spark 1.3**, and **OpenCode Go Omen Alpha**.
- Models without built-in web search now fall back to the provider’s native search.
- Claude Sonnet 5 pricing updated to the latest official rates.

#### Editor
- Edit Markdown in place and toggle preview without leaving the file.
- Diff view adds a **Diff View** submenu for comparison modes. Custom editors can show diffs.
- When opening a file, you can choose among editor types.
- Feature options in Settings redesigned. Git commit-message generation has its own model card.
- Account panel restyled as a membership card: plan badge, balance, expiry, and Super Memory quota at a glance. The account button shows your avatar.

### Fixes
- An unclosed `<` in a stream no longer freezes the rest of the text. Reasoning-pane code renders as plain text; code fences without a language still highlight.
- Empty model replies trigger an automatic retry instead of silently ending the turn. Streams the upstream later marks empty are kept.
- Token counts after context compression now match what is actually sent.
- Changing the conversation model no longer overwrites the models chosen for Apply and Git commit messages.
- Reasoning auto-scroll no longer detaches on its own; streaming code blocks no longer flash white.
- Analyze sub-agents no longer spuriously ask you to switch to Agent mode.
- The built-in browser no longer types keystrokes into the AI input when incognito is turned off.
- Poolside Laguna requests that include a screenshot no longer fail the whole call; they now go through the vision proxy.
- Attachment token estimates before send are accurate. Emergency compression can fold the current turn.
- Error cards name the provider that actually failed.
- Terminal extension commands no longer wait out the full shell-integration timeout before they run.
- Plan-execution bubbles keep their corner radius. User-message shadows no longer cover the text below.
- Model hover settings align to the row they belong to.
- The code-index page in Settings no longer rescans the whole workspace on every open. Build artifacts are excluded from indexing.
- **Linux:** Restored the 8 KiB Node buffer pool to avoid regressions in some workloads.

### Improvements
- `repo_map` no longer freezes the UI for tens of seconds. Line-level diffs for streaming edits and conversation persistence both leave the UI thread.
- Explore tools have timeouts — a dead network will not pin the Agent for five minutes. Failed explores collapse to one quiet gray “tried” line.
- Sidebar is lighter: MCP marketplace and Super Memory live in Box. History is paginated and grouped. Account badge placement tweaked.
- Runtime upgraded to **Electron 43.6** (Chromium 150 / Node 24).
- Installers ship only the binaries for the current platform, so packages are smaller.

## 1.3.2 · 2026-09-01

### Fixes

- Fixed an issue where the entire chat history could disappear after switching workspaces, changing WSL / remote paths, or losing local state.
- Fixed freezes and unresponsive windows in long conversations, as well as UI lockups during large-scale file changes or `git checkout`.
- Fixed local file links in chat appearing as blocked and becoming unclickable.
- Fixed built-in browser zoom resetting to 100% after a refresh, and model dropdowns or mode popovers being obscured by web content.
- Fixed queue actions such as Edit, Send Now, and Delete being unavailable on touch devices.
- Fixed shared browser deadlocks and new Agent drafts being mixed across conversations.
- Fixed conversation workspace identity changing unexpectedly, which could cause memory to leak across projects.
- Fixed model group collapse states not persisting across restarts.
- Fixed long conversations incorrectly reporting a “Network Error” after around 50 seconds when the actual issue was a full context window.
- Fixed switching the chat model overwriting separately configured models for Apply and Git commit messages.
- Fixed reasoning output getting stuck while scrolling, and white flashes in streaming code blocks.
- Fixed Code Index scanning build artifacts, which caused slower indexing and unnecessary disk usage. Opening Settings no longer repeatedly triggers “Scanning workspace.”
- Fixed Agent incorrectly insisting that code comments must be in English and refusing explicit requests to use Chinese.
- Fixed the web exploration tool idling for around five minutes without making progress.
- Fixed clipped corners on plan execution cards and pinned popover shadows overlapping the first line of replies.
- Fixed remote server version mismatches when connecting to remote development environments from source builds.

### Improvements

- Long-conversation processing no longer blocks the interface, allowing replies to appear progressively as they are generated.
- When the context window is close to full, Breezell now explains the situation earlier. Older results are moved to local storage and reloaded only when needed.
- Improved responsiveness for code blocks and Diffs in long responses. Syntax highlighting for large files no longer locks up the window.
- Chat history is now grouped into Today, Yesterday, and Earlier, with Agent and Teams conversations separated.
- Provider headers in the model list now stay pinned while scrolling. The currently focused conversation no longer jitters with the input area.
- Code Index now respects `.gitignore` and focuses on source files instead of build artifacts.
- Inspecting repository structure no longer causes stalls lasting more than ten seconds.
- Sending messages in extremely long conversations is now more responsive.
- The model settings popover now aligns with the currently selected row.
- Git commit message generation can now use a separately selected model.
- GPT-5.6 reasoning levels, including Pro, are now visible and selectable.
- Added Hunyuan HY4, Kimi K3 / Video, Qwen3.8 Flash, GLM-5.3 Flash, and a range of new video models.
- Image Studio now supports Grok Imagine image generation 2.0 and video generation 1.5.
- After long-conversation compression, Breezell now keeps a handoff summary so the conversation can continue smoothly, while the complete local history remains searchable by keyword.

## 1.3.1 · 2026-08-26

### Fixes

- Fixed an issue where **chat history could disappear after the workspace identity changed**.
- Fixed an issue in **Breezell Settings** where incorrectly mounted dropdown components could cause unexpected behavior.
- Fixed incorrect **zoom behavior in the built-in browser**.
- Fixed chat layout sizing so the **conversation area is no longer compressed by the page height**.
- Fixed an issue where **edit tool rendering could cause a crash**.
- Fixed **system notifications incorrectly stretching to full width** when using the new Breezell UI.
- Corrected the **bottom input area's alignment** so its left and right spacing now matches the surrounding chat panel.

### Improvements

- Improved overall **performance and responsiveness**.
- Enhanced **model engine capabilities and reliability**.

## 1.3.0 · 2026-08-25

### New Features

- Added an **all-new interface layout**, available under **Breezell Settings > Appearance**.
- Added **SiliconFlow**, **OpenCode Go**, and **Meta** as model providers, along with per-model API format selection for **Chat Completions**, **Responses**, and **Anthropic Messages**.
- **OpenRouter** now supports selectable API formats. **Claude** and **OpenAI** use their native APIs by default.
- Added support for **Gemini 3.7 Flash** and **Dots Studio dots3-note Preview**.
- Chat now supports **video attachments**, with video preview directly inside the workspace.
- Added **Teams worktree isolation**: teammates can edit code in independent Git worktrees, and idle teammates can be automatically spun back up when needed.
- **MCP servers** now run inside the workspace extension host. Closing the project window also terminates their child processes.
- Redesigned **Advanced Model Settings**, including default thinking settings and pass-through support for **reasoning effort**.
- Added a new **input tray**, consolidating quick commands and tool popovers into a cleaner interaction flow.
- **Unsent drafts** are now preserved in chat history, and teammates can now be assigned labels.
- Added two new themes: **Breezell Warm** and **Breezell Paper**. Theme palettes have also been expanded, and the launch screen now follows the editor's active color scheme.
- Added a **folder picker** in the **All** list as a fallback when folders cannot be dragged from the Explorer.
- Added an **About** window that displays the installed Breezell version.
- Code completion now takes **recent edits** and **language-specific comments** into account for more relevant suggestions.

### Fixes

- When using **ds4** or other text-only models through an **OpenAI-Compatible** provider, images can now be sent directly if vision support is configured on the provider. A separate vision proxy no longer needs to be configured in the IDE.
- Official text-only models such as **DeepSeek** still block image attachments when no vision model is configured, preventing invalid requests.
- Switching modes while a response is still streaming no longer immediately displays a **"Switched to ..."** notification. The notification now appears only after the current response finishes.
- **Edit cards** now jump to the correct location on the first click.
- **Context usage** now reflects the context actually used by the request, fixing inflated or inconsistent usage readings.
- The MCP server list now refreshes after the extension host restarts, and server names are now emphasized in the input tray.
- Fixed synchronization issues across **Git, Command Palette, History, and Explorer**, including cases where pending diffs disappeared after a commit.
- Fixed chat notifications not appearing while the Breezell window is minimized.
- Fixed **WSL / Remote URI handling** and **REH cache validation**.
- Fixed white flashes when the browser webview is recreated and cases where the native webview intercepted splitter dragging.
- **GLM [1m]** is no longer incorrectly routed through **Chat Completions**.
- Improved default theme behavior after installation and corrected **red/green diff contrast**.

### Improvements

- Refined the **chat interface**, **Mermaid rendering**, **theme controls**, **Settings rows**, and terminal approval copy.
- Improved interactions across the **input tray** and tool popovers.
- Improved **Plan mode switching behavior**: Breezell will still ask questions when clarification is needed, and relevant cards will no longer be hidden.
- Added adjustable font sizing for **Ask Question** options.
- Improved **memory recall reliability**, with clearer messaging while recall is in progress.
- Code completion suggestions now better match the **language of the current file**.

## 1.2.9 · 2026-08-24

### Fixes

- Fixed cases where some conversations could not be loaded correctly.
- Fixed incorrect output formatting in Entanglement mode.
- Improved stability and fixed cases where Breezell windows could crash or terminate unexpectedly.
- Fixed blank pages when opening websites in the built-in browser.
- Fixed trailing tags being exposed at the end of Analyze mode responses.
- Fixed custom context window settings for Codex models not being applied or displayed correctly.
- Fixed incorrect quota displays when using Grok direct login.
- Fixed automatic compression not being triggered after switching the context window.

## 1.2.8 · 2026-08-16

### New Features

- Reworked Agent, Entanglement, and Teams modes for more reliable workflows.
- Added OpenCode Go and Meta integrations, along with per-model API protocol selection.
- Image Studio now supports Seedance 2.5. DeepSeek models can now hand off images for vision recognition.
- Added GLM-5.3 and Grok 4.6, and improved compatibility with DeepSeek-specific model formats.
- Initial setup now lets users choose their interface language during installation.
- Redesigned the empty conversation page with feature cards and left/right navigation.

### Improvements

- Teams now provides more detailed task-progress reporting.
- Long conversations now automatically prune stale or invalid context to reduce context bloat and unnecessary overhead.
- Improved memory-retrieval accuracy, and waiting-state prompts now update dynamically as tasks progress.
- Terminal sessions are now grouped by purpose. Silent commands remain active until their execution budget is exhausted instead of stopping prematurely.
- Improved Git-status refresh and synchronization after review, rollback, and submission actions.
- Mode-switch separators now remain visible, making it easier to review where a mode changed during a conversation.

### Fixes

- Fixed Teams conversations freezing or becoming stuck in an idle state, as well as diffs remaining visible after submission.
- Fixed chat notifications not being delivered when the Breezell window is minimized.
- Fixed normal conversations being interrupted after an image-recognition handoff completes, and browser emulation views occasionally becoming stuck.
- Fixed inaccurate terminal output, issues with chained PowerShell commands, and background commands repeatedly looping.
- Fixed the Source Control commit input disappearing or becoming invalid after refresh.
- Fixed queued messages not being sent when pressing Enter, as well as Analyze tasks stopping unexpectedly or repeatedly restarting.
- Fixed issues with Grok subscription-based conversations, hidden reasoning becoming stuck, and invalid paths causing exceptions.
- Fixed rollback operations unintentionally affecting unrelated changes, MCP tools resolving to the wrong path, and Linux packaging issues.
- Fixed various other bugs and stability issues.

## 1.2.7 · 2026-07-29

### New Features

- Improved understanding and navigation efficiency for large codebases.
- Added optional answer-quality insights, presenting this turn’s evaluation across answer quality, requirement understanding, and verification confidence.
- Cache statistics details now support pagination, linked filtering, and multiple languages.

### Fixes

#### Source Control and Agent Runtime

- Fixed the commit-message input becoming empty or invalid after refreshing a source-control repository, switching views, or rebuilding components.
- Fixed Agent reasoning stalls, incorrect terminal-state detection, lost background-command exit codes, and tasks ending prematurely.
- Fixed queue-message editing, tool-call feedback, task-list restoration, and continuous-turn state issues.

#### Chat and Remote Environments

- Fixed original conversations being truncated prematurely when editing and resending messages. Messages are now replaced atomically after validation completes.
- Fixed remote-path issues in WSL and Remote SSH environments, and improved host startup, password retries, and server caching.

#### Rendering, Models, and State

- Fixed KaTeX block-formula parsing, code-block themes, Chinese font rendering, and file-icon alignment.
- Fixed some models incorrectly displaying empty responses, exposing error stacks, or issuing abnormal provider network requests.
- Fixed deleted content reappearing in Super Memory and browser-panel states reverting unexpectedly.

### Improvements

#### Agent Search and Execution

- Optimized Agent search, tool invocation, task execution, and termination logic to reduce redundant conclusions, unnecessary waiting, and abnormal interruptions.
- Optimized result limits, execution timeouts, and streaming status for large-scale code searches to reduce resource consumption from oversized result sets.

#### Chat Experience

- Improved chat completion status, the bottom toolbar, scroll positioning, and long-conversation loading.

#### Settings and Usage

- Refactored model-account and OAuth sign-in cards, unifying the visual hierarchy and interaction patterns across the Settings page.
- Improved Codex usage, model metadata, and related status indicators.

## 1.2.6 · 2026-07-27

### Added

#### Session-Level Chat Git

- AI-generated code changes from the same session can now be submitted together.
- Added simultaneous detection and processing for multiple Git repositories.
- Chat tasks and code review status now synchronize automatically after submission.

#### Providers, Models, and Capabilities

- Added the **Poolside Platform** provider with access to **Poolside Laguna** through an OpenAI-compatible configuration.
- Added model configurations for **Qwen3.8**, **Opus 5**, and **Pangu**.
- Enhanced **LongCat** with inference replay, preserving reasoning context after tool calls.

#### Remote Workspace Security

- Added a security warning when accessing the Linux root directory `/` in a remote environment.
- Linux virtual file system paths such as `/proc`, `/sys`, and `/dev` are now excluded automatically.

### Improvements

#### Code Review

- Redesigned the **Accept/Reject** action bar for individual code blocks.
- Updated **Keep All** to follow the current theme’s accent color.
- Reduced the height of inline action bars for a more compact code area.
- Review action bars now collapse and reset automatically after a successful Git commit.

#### Model Selector

- After a key is entered for the first time, only five recommended models are enabled by default to reduce list redundancy.
- OpenAI-compatible provider capabilities now adapt to the selected API format.

#### Code Submission and SCM Refresh

- Git status in the Activity Bar now refreshes automatically after files are saved.
- Chat Git submissions are now uniformly treated as **Keep All Changes**, automatically completing the corresponding code review steps.

#### Interface

- Removed the unread indicator from notification titles.
- Improved hover-menu switching for OpenAI-compatible model groups.
- Fixed the vertical alignment of tool-count text.
- Enabled the Kimi Mono icon style in the light theme.

### Fixes

#### WSL and Remote Git

- Fixed a WSL extension host startup crash.
- Fixed inconsistent WSL server proxy configuration.
- Git status checks and AI-generated commit messages in WSL and SSH environments now run through a remote-aware execution channel.
- Prevented Git commands for remote workspaces from running against local paths.
- Fixed an issue where the Agent automatically closed Git repositories after modifying files.
- Fixed incorrect relative-path display in remote URIs.

#### Remote SSH

- Fixed Remote SSH password-expiration handling. Saved passwords are now cleared when rejected by the server, and users are prompted to re-enter the password during the same connection attempt.
- Prevented Remote SSH from downloading REH server packages with mismatched commit hashes, avoiding version mismatch errors and remote host startup failures.

#### Chat Rendering

- Added Trusted Types support for Mermaid charts.
- Improved Mermaid tag sanitization to prevent unsafe or malformed tags from causing rendering failures.

#### Rules and Memory

- Fixed empty content being saved after an editor lost focus.
- Fixed the resource manager not refreshing promptly after changes to the `.breezell` configuration.

#### Remote Tree View

- Stopped meaningless tree-view errors from being emitted repeatedly when SSH Hosts configuration is missing.

## 1.2.5 · 2026-07-22

### Added

- Added provider and model integrations for **Tencent Hunyuan HY3** and **TokenHub**.
- Added **Gemini 3.6 Flash** and **Gemini 3.5 Flash-Lite**, both now officially generally available.
- Added project badges to chat histories in multi-root workspaces.
- Expanded capability support for compatible provider channels.
- Added interface translations for Japanese, Spanish, Portuguese, and additional languages.
- Updated the OpenAI protocol guidance with two clearer recommendations:
  - OpenAI-compatible endpoints use the OpenAI protocol by default.
  - The Responses API is recommended for GPT models.

### Fixes

- Fixed an issue where newly created todos remained stuck at **Waiting for Confirmation**.
- Fixed multi-stage plans requiring users to manually click **Continue** after every batch.
- Fixed the duration, Review, Git, and tool action bars remaining highlighted and clickable after reverting to a checkpoint.
- Fixed entitlement gating in the drawing panel not synchronizing correctly, and improved unclear restriction messages.
- Fixed blank canvases not receiving a default node when opened for the first time.
- Fixed Chat mode sessions leaking or becoming mixed across multiple windows.
- Fixed model selection falling back to an unavailable model after the currently selected model was deleted.
- Fixed single-file staging not working correctly in Chat Git.
- Fixed commit and refresh issues in multi-repository workspaces.
- Fixed chat histories being lost after adding a folder to the workspace.
- Fixed missing Activity Bar icons in WSL and SSH environments.
- Fixed project list flickering in the Explorer.
- Fixed concurrent Git status checks in the repository view overloading the extension host.
- Fixed malformed `****` output disrupting OpenAI reasoning streams.
- Fixed the styling of the close button on edit bubbles.

### Improvements

- Simplified the startup cards on the Welcome page with dashed tiles and unified Code Review icons.
- Updated secondary Super Memory text to use italic styling.
- Consolidated provider cards on the Settings page.
- Improved the title layout of network configuration dialogs.
- Improved localization for the empty model selector and made it possible to open Settings directly from the selector.
- Ensured the background directory’s `supportsFast` capability is correctly passed through the request pipeline.
- Corrected pricing information for **Qwen 3.7**.

## 1.2.4 · 2026-07-20

### New Features

#### Models and Providers

- Integrated **Grok 4.5**, including adjustable inference strength and a Fast channel; **Claude Sonnet 5** is available with both **200K** and **1M** context options.
- Added **Kimi K3** through both Moonshot API and Kimi Code channels, with **256K** and **1M** context options, plus full support for **Kimi K2.7 Code**.
- Added the **StreamLake** provider with Kuaishou's complete KAT-Coder model family, built-in Coding Plan presets, and pay-as-you-go endpoint presets.
- Added OAuth sign-in for Grok accounts.
- Redesigned Fast channels from a global toggle into independent **provider + model** configuration, so Copilot, Codex, Claude, and other providers use their official channel semantics.
- OpenAI-compatible configurations can now be pinned so frequently used channels remain at the top.
- Added support for time-limited model trials and discounts, with promotion badges in the model selector.
- Updated the model directory with current flagship models, including Claude Fable 5, Claude Sonnet 5, Nemotron 3 Ultra, DeepSeek V4, GLM-5.2, and MiniMax M3, while removing outdated entries.

#### Usage, Appearance, and Interface

- Upgraded the Usage Center with multilingual usage and reset-time display for Codex, Kimi, and Copilot in Simplified Chinese, Traditional Chinese, Korean, and Russian. Settings and chat-sidebar data now synchronize in real time, and Copilot usage shows Chat, Completions, and Premium Requests separately.
- Welcome-page titles can now be customized globally or per mode, including font size and font weight. Added the **Elegant** style for quick-access shortcuts.
- Added Japanese, Spanish, and Brazilian Portuguese interface languages.
- Redesigned the notification center to follow the product language, refreshed the Super Memory card layout, and softened the chat input and message bubble visuals.

#### Browser, Chat, and Workspace

- The built-in browser now supports muting all tabs or individual tabs, with real-time synchronization between its panel tab list and the browser.
- Chat messages can now include up to **10 images**; images are automatically resized and included in context accounting. Added turn-duration display, one-click rollback within messages, and options to open links in the external or built-in browser.
- The chat commit dialog now supports multi-repository workspaces: generate commit information per repository, submit independently, initialize repositories directly from the dialog, and preserve commit/push progress across restarts.
- Added project grouping in the resource manager and more timely collaboration-status updates across multiple windows.
- Added persistent memory, which automatically distills conversation history into reusable experience with multilingual deduplication.

#### Diagnostics and Productivity

- Added cache visualization with per-turn cache notifications and workspace daily reports comparing today and yesterday, including session/workspace filters, estimated savings, and cache-miss analysis.
- Added interactive design cards that can generate HTML design drafts directly in chat and apply them after confirmation.
- Provider network settings now support one-click parallel speed tests across direct connection, system proxy, global proxy, and custom routes. Recommended routes are labeled automatically, and routing badges update in real time on the Settings page.
- Upgraded the PDF viewer core with a new toolbar. Attachments are metered by page, automatically hidden when context is constrained, and limited by each model's volume and page limits.

### Improvements

- Redesigned the backend command experience: status-bar entries stay visible until commands truly finish, while concurrent commands collapse into an expandable summary.
- Expanded advanced-feature authorization and compatibility for mainstream extensions such as Python and Pylance, and improved remote-development compatibility.
- Improved installation and update reliability on domestic networks.
- Made automatic context compression smarter by triggering it dynamically according to available context, reducing unnecessary compression.
- Built-in skills are now enabled on demand and default to lightweight mode.
- Agents now complete multi-stage plans without pausing mid-process for confirmation, with more restrained responses focused on outcomes.
- Deeply optimized the request pipeline to reduce the cost of long conversations.
- Redesigned error prompts with quieter banners, detail drawers, and clearer mixed Chinese-English rendering.
- Restored the title-bar layout toggle, reorganized quick access on empty chat pages, and prevented provider icons from triggering system alerts.

### Fixes

- Resolved lag and abnormal memory usage in long conversations, significantly accelerating historical-session opening and improving extended-response smoothness.
- Disabled or offline MCP servers no longer expose tools to models, preventing accidental calls; MCP connections also remain stable after toggling, and configuration read errors no longer clear saved settings.
- Fixed incorrect bolding of selected Settings navigation icons, crashes in certain Linux environments, and several other interface issues.
- Fixed past-session loading issues that could cause interface crashes or unbounded storage growth.
- Fixed false-positive “context compressed” states: real compression is now explicitly visible, and long-conversation understanding drift and cross-session memory interference have been addressed.
- Deleting an active model or channel configuration now automatically selects an available option instead of leaving selection boxes blank.
- Switching between Plan and Analysis tabs now preserves state without reloading content.
- Fixed occasional white screens in the drawing panel, stale entries after background command termination, Settings-page scrollbar issues, and other minor details.
- Improved parameter compatibility across models, including instruction editing, streaming interruption detection, thinking-budget limits, and document alignment.

## 1.2.1 · 2026-07-08

We are excited to announce the release of Breezell v1.2.1. This update brings a wide range of improvements across source control, background commands, terminal workflows, Skills, model support, image task handling, UI polish, and long-running AI interactions. It also includes many stability fixes for streaming output, editor state synchronization, session persistence, multi-window behavior, and authentication.

### New

- The Source Control view now supports expandable commit details and browsing of related files, making change tracking clearer and more intuitive.
- Background command and terminal collaboration has been improved, with support for multi-task status display and clearer feedback when users manually interrupt a task.
- The Skills panel now works together with the Superpowers master toggle, creating a more unified configuration path.
- The conversation home page now includes quick access shortcuts for frequently used capabilities, reducing the time needed to reach common features.
- Brand visuals and interface identifiers have been updated across startup screens and Team Mode.
- Expanded support and parameter adaptation for the latest generation of mainstream AI models.
- Image settings have been upgraded, including status tracking for asynchronous video-style tasks.
- Added the first phase of batch script execution, designed for multi-step automation scenarios.

### Fixes

- Fixed issues where AI conversation streaming could become stuck, produce abnormal formatting, or fail to recover smoothly after long-running tasks were interrupted.
- Fixed repeated application of code editing tools, abnormal navigation behavior, and editor state desynchronization after rejecting changes.
- Fixed delayed refresh issues in context usage statistics, progress rings, and hint messages.
- Fixed version update notifications getting stuck and several untranslated text strings.
- Fixed usability and display issues across Super Memory, code review, and related tool flows.
- Fixed session persistence issues and reduced lag in the history list when handling large threads or large pasted content.
- Fixed overlay panels such as MCP and Skills being blocked during conversations.
- Fixed occasional stream interruptions during long research-style outputs.
- Fixed task completion reminders not triggering when the window was out of focus.
- Fixed settings being overwritten across multiple windows and batch operation bars disappearing unexpectedly.
- Fixed authentication sessions requiring users to log in again or showing inconsistent states in certain scenarios.

### Improvements

- Upgraded the core runtime and AI dependencies to improve overall stability and compatibility.
- Optimized prompt caching and tool-calling strategies to reduce repeated overhead and improve response consistency.
- Improved streaming rendering and UI update logic, making long conversations and high-load outputs smoother.
- Optimized the LLM request timeout mechanism so long generation tasks are less likely to be interrupted incorrectly while progress is still being made.

## 1.2.0 · 2026-07-06

Breezell v1.2.0 introduces new AI tools, smarter agent workflows, interface upgrades, stability fixes, and performance improvements across long conversations, tool execution, terminal output, memory isolation, and remote development.

### AI Tools and Intelligent Capabilities

- Added the new **Agent Research** tool, with support for real-time progress tracking and result display.
- Added **batch script execution** in Code Mode as the first phase of multi-step automation support.
- Added a unified browser tool entry point, consolidating previously separate browser actions into a simpler workflow.

### Conversation and Interface

- Added a **Message Rail** to the chat area, making it easier to browse and jump between conversation messages.
- Added quick access cards for **Super Memory** and **Code Review** on the chat home page.
- Added a quick toggle panel for **MCP servers** in the input area, allowing users to enable or disable MCP without opening Settings.
- Introduced a new brand identity, with unified visual updates across the launch page, welcome page, and Teams Mode.
- Redesigned the provider management interface in Settings, now supporting list-based browsing and detailed drill-down views.
- Added custom theme accent colors, available in both light and dark mode.
- Upgraded image settings to v2, with support for polling and tracking asynchronous video tasks.
- Added health check reports for OpenAI-compatible providers, making it easier to diagnose connection and configuration issues.

### Stability

- Fixed lag when loading long conversation histories and slow responses when pasting large blocks of content.
- Fixed occasional UI freezes during AI streaming output, especially when the terminal produced large amounts of output.
- Fixed cases where the **Keep All / Undo All** action bar could disappear unexpectedly.
- Fixed settings being overwritten when multiple windows were open at the same time.
- Fixed issues where **Super Memory** could not be used properly in certain modes.
- Fixed incorrect timeout interruptions during AI generation, so slow but healthy generations are no longer stopped too early.
- Fixed refresh token failures that could cause users to log in repeatedly.
- Fixed tool execution results losing their correct pairing when users interrupted with a new message.
- Fixed silent compression of tool results causing the AI to rerun the same task repeatedly.
- Fixed inaccurate terminal exit code display and cases where terminal output could not be fully restored.
- Fixed Remote SSH connections losing hostname casing and port information.

### Performance and Experience Improvements

- Improved overall response speed by streamlining the AI tool surface and reducing system overhead for each conversation turn.
- Optimized search and reading strategies with a “locate first, then read in windows” approach, reducing unnecessary full-document reads.
- Added workspace-level memory isolation, preventing memory recall from different projects from interfering with each other.

## 1.1.9 · 2026-06-26

### New Models

- Added support for multiple new large language models, as well as AI image and video generation models, giving you more model options.

### New Features

- Agents now support Deep Research, making complex questions easier to explore in greater depth.
- The chat sidebar now supports one-click jump to the latest message and one-click message copying.
- Service provider management now supports a list layout, and the MCP Market interface has been refreshed.

### Experience Improvements

- Refined light/dark themes, terminal UI, and multiple interface details for a cleaner visual experience.

### Performance & Stability

- Upgraded the underlying runtime engine for smoother startup and operation.
- Agents are now smarter and more stable, reducing repetitive and ineffective actions.
- Fixed issues related to login, terminal, remote connections, and multiple interface areas.

## 1.1.8 · Bugfix · 2026-06-09

- Added new validation for intensity adjustment
- Optimized repeated dialogues and automatic intelligent context
- Fixed scrolling issues on the conversation page
- Fixed unstable compression

## 1.1.7 · 2026-06-07

- Fixed the optimization model being overly verbose
- Fixed an abnormal issue with file tagging in the optimization review
- Fixed several bugs

## 1.1.6 · 2026-06-06

### Added

- **Code Review Panel**: Standalone review view, line-number diff, large-file Myers diff, rollback/revert, select reference/copy, send to chat
- **Appearance Settings**: Activity Bar width/location, Side Bar position, editor tab style
- **Breezell Browser**: Redesigned panel UI, address/search bar, incognito mode, auto-close browser when the last tab is closed
- **Database Panel**: Workspace SQLite discovery; full CRUD for MongoDB/Oracle; connection renaming
- **Chat Enhancements**: Reference recent 3 rounds of history, chat attachments, rich-text quote/copy, manual context compression, condensing progress
- **New Providers**: GitHub Copilot, Kimi Code (device OAuth); Codex usage/icon optimization
- **Super Memory**: Time-aware UI (FreshBadge, recall cards)
- **Models/Providers**: MiniMax M3, Opus 4.8, glm-5.1; OpenAI-Compatible config page redesign
- **Notification Center**: Left sidebar tabs + larger split layout
- **Error Display**: Structured error cards, expandable raw error details, permanent errors skip retry
- **Others**: Russian translation, context usage ring/tray

### Fixes

- **Agent/Tools**: Always fresh file reading, file tools synchronized with disk
- **Code Review/Rendition**: GFM tables, Explore spacing, streaming markdown/mermaid long-session OOM
- **Remote/Terminal**: Full toolchain for SSH, Windows terminal reflow, terminal ID confusion, tab close deadlock
- **UI Tweaks**: Activity Bar width adjustment reduces panel jitter, notification panel height, Super Memory retention days wording, etc.

### Optimizations

- **Performance**: Significantly improved cache hit rate, startup/splash LCP, long-conversation memory management
- **Dependencies/Base**: Electron 39.8 → 42.3.3

## 1.1.5 · 2026-05-24

### New Features

- **Chat quoting and copying**: After selecting text in a chat, quickly convert it into a Markdown quote or copy it directly, while preserving lists, code blocks, and file name tags
- **Automatic notification for background commands**: Notifications are automatically sent when long-running terminal tasks complete, eliminating the need to repeatedly check progress
- **Mathematical formula rendering**: LaTeX math rendering is now properly supported in chats, including $x^2$ and $...$
- **Error display redesign**: Error messages are shown in expandable cards, with one-click copy of the full error content
- **Full SSH remote development support**: All tool invocations on remote SSH hosts are now fully supported
- **Streaming stutter diagnosis**: When a streaming response stalls, detailed diagnostics indicate whether it's upstream latency, network buffering, etc.
- **Model context usage bar**: In the model selector, clearly see the token usage for the current session, displayed by category
- **"Default Model" label**: The model selector now clearly identifies the default model
- **Long-term memory panel upgrade**: New time tags such as "Just Now," "Today," and "This Week," frosted-glass style, plus memory recall cards
- **Display plan title during streaming**: When the model generates a plan, the plan title appears during streaming output
- **Permanent errors automatically skip retries**: For permanent errors such as authentication failures, no more meaningless automatic retries
- **New model support**: Added support for models such as Gemini 3.5 and Qwen 3.7
- **Russian language interface support**
- **Chat tool cards can be expanded**: Tool outputs such as search results and file readings support collapsing/expanding

### Fixes

- Streaming response timeout increased from 120s to 180s, with an intermediate UI prompt for slower-inference models
- Fixed dropdown menu layering issue on the settings page (third-party provider dropdowns no longer obscured)
- Fixed the "[object Object]" error display issue
- Fixed the non-working error drawer copy button
- Fixed the file path prompt box freezing (no longer remains after scrolling away)
- Optimized chat text selection color scheme, fixing previously broken style variables
- Fixed model selector wheel penetration (scrolling the model menu no longer scrolls the chat area below)
- Schema compatibility fix for thinking mode (improved inference parameter compatibility under the Claude protocol)
- Optimized multi-file streaming preview (real-time "N changes" indicators no longer lag)
- Numerous UI detail fixes (scrolling, spacing, alignment, animations, tooltips)

### Optimizations

- **Underlying technology stack upgrade**: Electron upgraded to 42.2.0, including Chromium 148, Node.js 24, V8 14.8
- **Memory management optimization**: Large chat-history data is automatically written to disk and inference records organized as needed, keeping long conversations lightweight
- **Enhanced Mermaid chart rendering**: Improved cache management with proactive SVG cleanup on unloading, preventing memory accumulation during long chats

## 1.1.4 · 2026-04-26

### New Features

- **DeepSeek V4 series models**: Added DeepSeek V4 items in the model list/configuration, selectable directly
- **OpenAI-Compatible "Slot" card interface**: Redesigned the card-style UI for OpenAI-Compatible configuration areas

### Fixes

- Sidebars and settings no longer "hang": After model switching and rule/memory operations, they refresh promptly without needing a restart
- Fixed file links in chat being unopenable or incorrectly parsed
- More reliable terminal tools: Commands now run through the system terminal service
- Fixed chat-area jumping and erratic height when "Thinking / Streaming Content / Terminal Tool Cards" appeared or switched states, and fixed a crash caused by a variable reference error
- Updated PDF preview and related tool usage/display behaviors
- Corrected persistence and handling of large-volume tool results to reduce anomalies or state loss
- Updated LLM error reporting and chat-area interface resources

### Optimizations

- Selection of model panels in the input box
- Increased stability of terminal tools

## 1.1.3-v2 · 2026-04-23

### New Features

- Support for GPT-5.5 model, added to all provider lists
- Added Kimi K2.6 model, available on all major providers (OpenRouter, Together AI, Fireworks, DeepInfra, etc.)
- Math formulas can now be displayed in chat (KaTeX rendering)
- Flowcharts can now be displayed in chat (chart rendering)
- Added web search tool with control over search depth and topic parameters
- Terminal tool upgraded to PTY mode for a more realistic experience
- Added code symbol index with jump-to-definition support
- Added dependency analysis tool (cycle detection, dependency tracking: which files are affected by a change, the dependency chain between file A and B, whether circular dependencies exist)
- Skills now support dragging and compressing files/folders
- Added an IDE update status indicator to the title bar
- Major revamp of the multi-Slot panel: search, sorting, health checks, and batch cleaning of invalid APIs

### Fixes

- Long chats no longer freeze: Fixed the interface freezing with too many messages
- Scrolling no longer snaps back to the bottom when viewing chat history
- Fixed terminal subprocess leakage (no more memory spikes or crashes from residual processes)
- Fixed file path display (links no longer corrupted into false paths by ellipsis)
- Fixed super memory blanking (AI thinking tags no longer leak, causing blank memory display)
- Fixed terminal command folding (failed commands no longer swallowed by subsequent successful ones)
- Fixed the style of the plan to-do floating reminder (double-layer background issue)
- Fixed chat jumping when expanding the file list
- AI no longer repeatedly asks "continue?" and instead executes autonomously (self-testing required)
- Aligned the scroll bar in the Skills content box
- Fixed cases where command execution recognized exit 0 but the actual build failed

### Performance Optimization

- Significantly optimized chat rendering
- Added memo to Markdown rendering to avoid re-parsing the same content
- Memory optimization: tightened the persistence threshold for tool results to prevent spikes in long conversations
- Token counter upgrade
- Added an LRU upper limit to message cache
- New splash screen and onboarding flow design

## 1.1.1 · 2026-04-11

### New Features

- The chat history panel now has a "New Conversation" button for more convenient operation
- Database functionality significantly enhanced: support for Redis and MariaDB, new cell editing confirmation, table-count badges, and the ability to open the database panel directly from chat
- AI conversation supports switching between Plan/Agent modes for a smoother workflow

### Fixes and Optimizations

- Fixed repeated code completion (Tab completion)
- Fixed page jumping when focusing on the file browser window
- Fixed false disconnection reports when minimizing the window
- Fixed multiple bugs such as image indexing, IPC memory leakage, and LLM timeouts in chat
- Fixed the white screen caused by React packaging, and optimized package size
- Fixed several issues such as empty panels and undo in the CSS checker
- Upgraded to TypeScript 6.0 and Electron 41.2.0 for more stable overall performance
- Comprehensive UI polishing: unified tool card backgrounds and borders, aligned editor tab icons, fixed diff code block scrolling, etc.

## 1.1.0 · 2026-04-09

### New Features

- **Free code completion**: All users can now use AI code completion for free without additional configuration
- **Significantly upgraded built-in browser**: Supports device simulation (mobile/tablet preview), dynamic tab titles and icons, zoom control, optimized CSS inspector, and real-time recording of animation/transition events
- **Smarter conversation memory**: New automatic de-duplication and merging mechanism so the AI recalls previous content more accurately and avoids duplicate storage
- **Sidebar toggle button**: A quick sidebar toggle button added to the title bar
- **Task list optimization**: Supports task merging, priority sorting, and new transition animations
- **Redesigned team dashboard**: Brand-new dark theme design and faster page loading
- **Lazy loading of conversation messages**: Long histories are no longer loaded all at once, resulting in faster opening
- **API cache mechanism**: Added Responses API cache to reduce duplicate requests and save tokens

### Improvements

- Editor backend upgrade: Electron upgraded to 41.2.0, TypeScript to 6.0, for more stable and smooth operation
- Redesigned AI tool invocation interface: unified card styles for file operations, MCP tools, etc.
- Code diff optimization: fixed scrolling in collapsed state, horizontal scrollbars, and background color display
- System notification optimization: avoid duplicate pushes, no disconnection reports when minimizing
- Terminal command detection optimization: more accurately identify whether commands have run
- Improved startup performance: optimized startup flow and conversation list rendering
- Prevent background memory overflow: automatically clean up accumulated memory during long-term operation

### Fixes

- Fixed queued messages possibly being sent to the wrong thread when switching conversation threads
- Fixed deleting an image attachment possibly deleting other file attachments
- Fixed the background process continuing to run after an AI response timeout
- Fixed the TrustedHTML compatibility issue causing blank pages
- Fixed clicking links in the built-in browser failing to open new pages correctly
- Fixed option buttons occasionally not appearing when asking AI questions
- Fixed misaligned editor tab icons

## 1.0.9 · 2026-04-03

### New Features

- **Built-in browser automation**: Integrated CDP browser tools (screenshot, click, input, navigation, DOM snapshot, console log); the AI Agent can directly operate browser pages
- **Device viewport simulation**: The built-in browser supports simulating different device resolutions (mobile/tablet/desktop), with a scrollable device list
- **Browser tab management**: Dynamic tab title/icon, zoom control, multi-tab switching, quick open of the input-box browser panel
- **Multi-tool parallel invocation**: Supports the AI returning multiple tool invocations for parallel execution at once
- **Title bar sidebar toggle button**
- **Entanglement panel switching**: Supports independent panel switching with automatic alignment when adjusting the sidebar

### Fixes

- Terminal command completion detection: Enabled OSC 633;D protocol, fixed ANSI cleaning, accelerated heuristic judgment
- Teammate system notification suppression: Sub-threads no longer send irrelevant notifications to the OS
- Entanglement mode override: User-selected entanglement mode is no longer silently overridden by schedule mode
- Intent leakage: Intent labels in entanglement causal mode no longer leak to displayed text

### Optimizations

- Startup performance: Chat O(n) optimization, diff statistics persistence
- Terminal tool UI: Title bar/bottom bar inner-margin optimization, "Open in Browser" button corner-radius correction
- Browser panel positioning: Use floating-ui to eliminate jitter/offset when opening
