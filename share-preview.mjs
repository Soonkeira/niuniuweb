// Temporarily share only the Liyuxuan page and its read-only dependencies.
// Start the normal local preview first, then point cloudflared at this port.
import http from 'node:http';

const PREVIEW_ORIGIN = String(process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:3002').replace(/\/+$/, '');
const PORT = Number(process.env.SHARE_PORT) || 3003;
const ROOM_IDS = new Set(['25294100']);

function isAllowedPath(pathname) {
  let decoded;
  try { decoded = decodeURIComponent(pathname); } catch { return false; }
  if (decoded.includes('\\') || decoded.includes('//') || /%2f|%5c/i.test(pathname)) return false;
  if (decoded.split('/').some((part) => part === '..' || part === '.')) return false;
  if (decoded === '/star/liyuxuan' || decoded === '/star/liyuxuan/') return true;
  if (decoded.startsWith('/stars/liyuxuan/')) return true;
  if (decoded === '/assets/star-modules.css' || decoded === '/assets/star-modules.js') return true;
  if (decoded === '/api/cosmos/star/liyuxuan' || decoded === '/api/cosmos/star/liyuxuan/songs') return true;
  const roomAvatar = decoded.match(/^\/api\/room-avatar\/(\d{1,12})$/);
  return Boolean(roomAvatar && ROOM_IDS.has(roomAvatar[1]));
}

function collectRoomIds(value) {
  if (typeof value === 'string') {
    for (const match of value.matchAll(/\/api\/room-avatar\/(\d{1,12})(?=$|[/?#"'\s])/g)) {
      ROOM_IDS.add(match[1]);
    }
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectRoomIds(item);
    return;
  }
  if (value && typeof value === 'object') {
    if (/^\d{1,12}$/.test(String(value.room_id || ''))) ROOM_IDS.add(String(value.room_id));
    for (const item of Object.values(value)) collectRoomIds(item);
  }
}

try {
  const profileResponse = await fetch(`${PREVIEW_ORIGIN}/api/cosmos/star/liyuxuan`);
  if (profileResponse.ok) collectRoomIds(await profileResponse.json());
} catch (error) {
  console.warn(`Could not load the page-specific avatar allowlist: ${error.message}`);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', 'http://127.0.0.1');
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end('Read-only preview');
    return;
  }
  if (!isAllowedPath(url.pathname)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end('Not Found');
    return;
  }

  try {
    const upstream = await fetch(`${PREVIEW_ORIGIN}${decodeURIComponent(url.pathname)}${url.search}`, {
      method: req.method,
      headers: { 'User-Agent': 'niuniu-share-preview/1.0' },
    });
    const headers = { 'Cache-Control': 'no-store' };
    const contentType = upstream.headers.get('content-type');
    if (contentType) headers['Content-Type'] = contentType;
    res.writeHead(upstream.status, headers);
    res.end(req.method === 'HEAD' ? undefined : Buffer.from(await upstream.arrayBuffer()));
  } catch (error) {
    res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify({ error: 'Preview service unavailable', detail: error.message }));
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Read-only Liyuxuan share preview: http://127.0.0.1:${PORT}/star/liyuxuan`);
  console.log(`Proxying approved resources from ${PREVIEW_ORIGIN}`);
});
