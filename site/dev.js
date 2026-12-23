// Run via `npm run dev`: `node --watch-path` restarts this process (and so
// rebuilds) whenever src/ or content/ changes. Open pages reload when they
// reconnect to a restarted server.
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

await import('./build.js');

const buildDir = fileURLToPath(new URL('./build/', import.meta.url));
const port = Number(process.env.PORT ?? 3000);
const serverId = String(Date.now());
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
};
const reloadScript = `<script>
  let id;
  new EventSource('/__reload').onmessage = (event) => {
    if (id && id !== event.data) location.reload();
    id = event.data;
  };
</script>`;

createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');

  if (pathname === '/__reload') {
    res.writeHead(200, { 'content-type': 'text/event-stream' });
    res.write(`retry: 200\ndata: ${serverId}\n\n`);
    return;
  }

  let file = join(buildDir, decodeURIComponent(pathname));
  if (!file.startsWith(buildDir)) {
    return res.writeHead(403).end();
  }
  if (!extname(file)) {
    file = join(file, 'index.html');
  }

  try {
    let body = await readFile(file);
    const type = types[extname(file)];
    if (extname(file) === '.html') {
      body = String(body).replace('</body>', `${reloadScript}</body>`);
    }
    res.writeHead(200, type && { 'content-type': type }).end(body);
  } catch {
    res.writeHead(404).end('Not found');
  }
}).listen(port, () => console.log(`Dev server: http://localhost:${port}`));
