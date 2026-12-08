import { cp, copyFile, mkdir, rm } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await mkdir('dist/vendor', { recursive: true });
await copyFile('index.html', 'dist/index.html');
await copyFile('node_modules/chart.js/dist/chart.umd.js', 'dist/vendor/chart.umd.js');
await copyFile('node_modules/lucide/dist/umd/lucide.min.js', 'dist/vendor/lucide.min.js');
await cp('assets', 'dist/assets', { recursive: true });
