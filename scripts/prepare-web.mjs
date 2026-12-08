import { mkdir, copyFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const run = promisify(execFile);
await mkdir('www', { recursive: true });
await copyFile('index.html', 'www/index.html');
await run('npx', ['esbuild', 'scripts/notifications-bridge.js', '--bundle', '--format=esm', '--outfile=www/notifications.js']);
console.log('Prepared DevFund Monitor web assets and bundled local notifications.');
