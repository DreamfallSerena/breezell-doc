// Bundles the real Breezell React components (from the Breezell repository) with faked services, for the doc screenshots.
// BREEZELL_REPO points at the repository (default: ~/xiangmu/breezellkuozhan/breezell).
import { createRequire } from 'node:module';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
export const repo = process.env.BREEZELL_REPO || path.join(os.homedir(), 'xiangmu/breezellkuozhan/breezell');
const esbuild = createRequire(path.join(repo, 'package.json'))('esbuild');
const B = 'src/vs/workbench/contrib/breezell';
await esbuild.build({
	entryPoints: [path.join(here, 'entry.tsx')], bundle: true, outfile: path.join(here, 'dist/studio.js'),
	platform: 'browser', format: 'iife', target: 'es2022', jsx: 'automatic', logLevel: 'error', sourcemap: false,
	define: { 'process.env.NODE_ENV': '"production"' },
	loader: { '.css': 'empty', '.svg': 'text', '.png': 'dataurl', '.ttf': 'dataurl', '.woff2': 'dataurl', '.woff': 'dataurl' },
	external: ['electron'],
	alias: { '@b': path.join(repo, B), '@vs': path.join(repo, 'src/vs') },
	nodePaths: [path.join(repo, 'node_modules')],
});
console.log('built');
