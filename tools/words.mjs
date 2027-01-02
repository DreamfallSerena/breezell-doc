// node tools/words.mjs <key> ...: copies these texts of Breezell's own screens, in every language, into wenben.json (what <BzWenben jian="key" /> shows).
// BREEZELL_REPO: the Breezell sources, by default ~/xiangmu/breezellkuozhan/breezell. Texts already there are brought up to date.
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const repo = process.env.BREEZELL_REPO ?? `${process.env.HOME}/xiangmu/breezellkuozhan/breezell`, util = `${repo}/src/vs/workbench/contrib/breezell/browser/react/src/util`;
const table = path.join(path.dirname(fileURLToPath(import.meta.url)), '../docs/.vitepress/theme/components/byok/wenben.json'), words = JSON.parse(fs.readFileSync(table, 'utf8'));
const files = { en: 'en', 'zh-hans': 'zh', 'zh-hant': 'zhTW', ja: 'ja', ko: 'ko', es: 'es', 'pt-br': 'ptBR', ru: 'ru' }, ts = createRequire(`${repo}/package.json`)('typescript');
for (const [language, file] of Object.entries(files)) {
	const texts = new Map(), read = node => { if (ts.isPropertyAssignment(node) && ts.isStringLiteralLike(node.name) && ts.isStringLiteralLike(node.initializer)) texts.set(node.name.text, node.initializer.text); ts.forEachChild(node, read); };
	read(ts.createSourceFile(file, fs.readFileSync(`${util}/i18n.${file}.ts`, 'utf8'), ts.ScriptTarget.ESNext));
	for (const key of process.argv.slice(2)) { if (!texts.has(key)) throw new Error(`${language} has no text ${key}`); words[language][key] = texts.get(key); }
}
fs.writeFileSync(table, `${JSON.stringify(words, null, 1)}\n`);
console.log(`${process.argv.length - 2} texts in ${Object.keys(files).length} languages`);
