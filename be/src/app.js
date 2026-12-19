import { createServer } from 'node:http';
import { createStore } from './documents.js';

export function createApp(store = createStore()) {
  return createServer(async (req, res) => {
    const send = (status, body) => {
      res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
      res.end(JSON.stringify(body));
    };
    try {
      const url = new URL(req.url, 'http://localhost');
      if (req.method === 'GET' && url.pathname === '/healthz') return send(200, { status: 'ok', mode: 'local-demo' });
      if (req.method === 'GET' && url.pathname === '/api/documents') {
        const items = store.list({ q: url.searchParams.get('q') ?? '', direction: url.searchParams.get('direction') ?? 'ALL' });
        return send(200, { items, total: items.length });
      }
      if (req.method === 'POST' && url.pathname === '/api/documents') {
        let body = '';
        for await (const chunk of req) {
          body += chunk;
          if (Buffer.byteLength(body) > 16384) return send(413, { code: 'BODY_TOO_LARGE' });
        }
        let input;
        try { input = JSON.parse(body); } catch { return send(400, { code: 'INVALID_JSON' }); }
        const doc = store.create(input);
        return doc ? send(201, doc) : send(400, { code: 'INVALID_DOCUMENT' });
      }
      const match = url.pathname.match(/^\/api\/documents\/([\w-]+)(\/submit)?$/);
      if (match && req.method === 'GET' && !match[2]) {
        const doc = store.get(match[1]);
        return doc ? send(200, doc) : send(404, { code: 'NOT_FOUND' });
      }
      if (match && req.method === 'POST' && match[2]) {
        if (!store.get(match[1])) return send(404, { code: 'NOT_FOUND' });
        const doc = store.submit(match[1]);
        return doc ? send(200, doc) : send(409, { code: 'INVALID_STATE' });
      }
      return send(404, { code: 'NOT_FOUND' });
    } catch {
      if (!res.headersSent) send(500, { code: 'INTERNAL_ERROR' });
    }
  });
}
