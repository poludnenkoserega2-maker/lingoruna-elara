import { mkdir, writeFile } from 'node:fs/promises';

await mkdir('dist/server', { recursive: true });
await writeFile(
  'dist/server/index.js',
  `export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/') url.pathname = '/index.html';
    let response = await env.ASSETS.fetch(new Request(url, request));
    if (response.status === 404) {
      url.pathname = '/index.html';
      response = await env.ASSETS.fetch(new Request(url, request));
    }
    return response;
  },
};
`,
  'utf8',
);
