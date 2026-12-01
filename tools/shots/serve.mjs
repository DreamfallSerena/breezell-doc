// Static server for the studio: / = studio.html, /repo/... = the Breezell repository.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const repo = process.env.BREEZELL_REPO || path.join(os.homedir(), 'xiangmu/breezellkuozhan/breezell');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.json': 'application/json' };
export const serve = (port = 0) => new Promise(resolve => {
	const server = http.createServer((req, res) => {
		const url = decodeURIComponent(req.url.split('?')[0]);
		const file = url === '/' ? path.join(here, 'studio.html') : url === '/studio.js' ? path.join(here, 'dist/studio.js')
			: url.startsWith('/repo/') ? path.join(repo, url.slice(6)) : path.join(here, url);
		fs.readFile(file, (err, data) => {
			if (err) { res.writeHead(404); res.end('not found'); return; }
			res.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' });
			res.end(data);
		});
	});
	server.listen(port, '127.0.0.1', () => resolve({ server, port: server.address().port }));
});
