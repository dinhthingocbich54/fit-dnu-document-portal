import test from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from '../src/documents.js';
import { createApp } from '../src/app.js';

test('lọc, tạo và gửi văn bản', () => {
  const store = createStore();
  assert.equal(store.list({ direction: 'INCOMING' }).length, 2);
  assert.equal(store.create({ title: '' }), null);
  const doc = store.create({ number: 'TEST-01', title: 'Hồ sơ', department: 'Khoa', direction: 'OUTGOING' });
  assert.equal(doc.status, 'DRAFT');
  assert.equal(store.submit(doc.id).status, 'SUBMITTED');
  assert.equal(store.submit(doc.id), null);
  assert.equal(doc.history.length, 2);
});

test('API trả lỗi khi dữ liệu không hợp lệ', async t => {
  const server = createApp();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const base = `http://127.0.0.1:${server.address().port}`;
  assert.equal((await fetch(base + '/healthz')).status, 200);
  assert.equal((await fetch(base + '/api/documents', { method: 'POST', body: '{' })).status, 400);
  assert.equal((await fetch(base + '/api/documents/missing')).status, 404);
});
