import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

type Direction = 'INCOMING' | 'OUTGOING' | 'INTERNAL';
type DocumentItem = { id: string; number: string; title: string; department: string; direction: Direction; status: 'DRAFT' | 'SUBMITTED' | 'RECEIVED'; updatedAt: string; history: { action: string; at: string }[] };
const directions: Record<Direction, string> = { INCOMING: 'Văn bản đến', OUTGOING: 'Văn bản đi', INTERNAL: 'Văn bản nội bộ' };
const statuses = { DRAFT: 'Bản nháp', SUBMITTED: 'Đã gửi', RECEIVED: 'Đã tiếp nhận' };
const date = (value: string) => new Intl.DateTimeFormat('vi-VN', { dateStyle: 'short' }).format(new Date(value));
async function api(path: string, options?: RequestInit) {
  const response = await fetch('/api/documents' + path, options);
  if (!response.ok) throw new Error('Không thể hoàn tất thao tác. Kiểm tra dữ liệu và thử lại.');
  return response.json();
}

function App() {
  const [items, setItems] = useState<DocumentItem[]>([]);
  const [direction, setDirection] = useState<Direction | 'ALL'>('ALL');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<DocumentItem | null>(null);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');
  const [revision, setRevision] = useState(0);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [sort, setSort] = useState('newest');
  const [detailTab, setDetailTab] = useState<'info' | 'history'>('info');
  useEffect(() => {
    let active = true;
    setLoading(true); setError('');
    api('').then(data => { if (active) setItems(data.items); })
      .catch(() => { if (active) setError('Không kết nối được API. Kiểm tra máy chủ và tải lại.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [revision]);
  const visible = items.filter(d => (direction === 'ALL' || d.direction === direction) &&
    [d.title, d.number, d.department].some(v => v.toLocaleLowerCase('vi').includes(query.trim().toLocaleLowerCase('vi'))))
    .sort((a, b) => sort === 'title' ? a.title.localeCompare(b.title, 'vi') : sort === 'oldest' ? a.updatedAt.localeCompare(b.updatedAt) : b.updatedAt.localeCompare(a.updatedAt));
  async function create(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError('');
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const doc = await api('', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) });
      setCreating(false); setSelected(doc); setDirection('ALL'); setQuery(''); setRevision(v => v + 1);
    } catch (e) { setError((e as Error).message); } finally { setBusy(false); }
  }
  async function submit() {
    if (!selected) return;
    setBusy(true); setError('');
    try {
      setSelected(await api('/' + selected.id + '/submit', { method: 'POST' }));
      setRevision(v => v + 1);
    } catch (e) { setError((e as Error).message); } finally { setBusy(false); }
  }
  function close() { setSelected(null); setCreating(false); setError(''); }
  return <div className="shell">
    <header className="top">
      <div className="brand"><img className="university-logo" src="/dnu-logo.svg" alt="Đại học Đại Nam" /><div><strong>Đại học Đại Nam</strong><small>Khoa Công nghệ thông tin</small></div></div>
      <span className="badge">Dữ liệu minh họa</span>
    </header>
    <div className="workspace">
      <aside className="sidebar">
        <div className="navlabel">Không gian làm việc</div>
        <div className="workspace-name"><span aria-hidden="true">▤</span> Quản lý văn bản</div>
        <div className="navlabel">Danh mục văn bản</div>
        <nav aria-label="Danh mục văn bản">
          {(['ALL', 'INCOMING', 'OUTGOING', 'INTERNAL'] as const).map((key, i) =>
            <button key={key} aria-current={direction === key ? 'page' : undefined} className={direction === key ? 'nav active' : 'nav'} onClick={() => { setDirection(key); close(); }}>
              <span className="navicon" aria-hidden="true">{['▤', '↓', '↑', '▧'][i]}</span>{key === 'ALL' ? 'Tất cả văn bản' : directions[key]}
            </button>)}
        </nav>
      </aside>
      <main>
        <div className="breadcrumb">Quản lý văn bản <span>/</span> {direction === 'ALL' ? 'Tất cả văn bản' : directions[direction]}</div>
        <section className="content">
          <div className="heading"><div><h1>{direction === 'ALL' ? 'Danh sách văn bản' : directions[direction]}</h1><p>Tra cứu và theo dõi văn bản của khoa.</p></div>
            <button className="primary" onClick={() => { setError(''); setCreating(true); }}>＋ Tạo văn bản</button></div>
          <section className="register">
            <div className="tabs" aria-label="Loại văn bản">
              {(['ALL', 'INCOMING', 'OUTGOING', 'INTERNAL'] as const).map(key => <button key={key} className={direction === key ? 'tab active' : 'tab'} onClick={() => setDirection(key)}>{key === 'ALL' ? 'Tất cả' : directions[key]}</button>)}
            </div>
            <div className="toolbar">
              <input aria-label="Tìm văn bản" placeholder="Tìm số, trích yếu, đơn vị..." value={query} onChange={e => setQuery(e.target.value)} />
              <div className="tools"><select aria-label="Sắp xếp văn bản" value={sort} onChange={e => setSort(e.target.value)}><option value="newest">Mới cập nhật</option><option value="oldest">Cũ nhất</option><option value="title">Theo trích yếu</option></select>
              <button className="refresh" onClick={() => setRevision(v => v + 1)} aria-label="Tải lại văn bản" title="Tải lại">↻</button></div>
            </div>
            {error && !selected && !creating && <p role="alert" className="error">{error} <button onClick={() => setRevision(v => v + 1)}>Tải lại</button></p>}
            <div className="tablewrap"><table><thead><tr><th>Số văn bản</th><th>Trích yếu</th><th>Loại</th><th>Trạng thái</th><th>Cập nhật</th></tr></thead>
              <tbody>{visible.map(d => <tr key={d.id}><td className="number">{d.number}</td><td><button className="link" onClick={() => { setError(''); setDetailTab('info'); setSelected(d); }}>{d.title}</button><small>{d.department}</small></td><td>{directions[d.direction]}</td><td><span className={'status ' + d.status}>{statuses[d.status]}</span></td><td>{date(d.updatedAt)}</td></tr>)}</tbody></table></div>
            {loading ? <p className="empty">Đang tải văn bản…</p> : visible.length === 0 && <p className="empty">Không có văn bản phù hợp. Hãy thay đổi từ khóa hoặc danh mục.</p>}
            <div className="count">Hiển thị {visible.length} văn bản</div>
          </section>
        </section>
      </main>
    </div>
    {(creating || selected) && <div className="overlay" onClick={close}><section className="dialog" role="dialog" aria-modal="true" aria-label={creating ? 'Tạo văn bản' : 'Chi tiết văn bản'} onClick={e => e.stopPropagation()}>
      <div className="dialoghead"><h2>{creating ? 'Tạo văn bản' : 'Chi tiết văn bản'}</h2><button aria-label="Đóng" onClick={close}>×</button></div>
      {creating ? <form onSubmit={create}>
        <label>Số văn bản<input name="number" required maxLength={250} /></label>
        <label>Trích yếu<input name="title" required maxLength={250} /></label>
        <label>Đơn vị<input name="department" required maxLength={250} /></label>
        <label>Loại văn bản<select name="direction" defaultValue={direction === 'ALL' ? 'OUTGOING' : direction}>{Object.entries(directions).map(([k,v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        {error && <p role="alert" className="error">{error}</p>}
        <button className="primary" disabled={busy}>Lưu bản nháp</button>
      </form> : selected && <>
        <div className="tabs detail-tabs"><button className={detailTab === 'info' ? 'tab active' : 'tab'} onClick={() => setDetailTab('info')}>Thông tin</button><button className={detailTab === 'history' ? 'tab active' : 'tab'} onClick={() => setDetailTab('history')}>Tiến trình</button></div>
        {detailTab === 'info' ? <><h3>{selected.title}</h3><p>{selected.number} · {directions[selected.direction]}</p><p>Đơn vị: {selected.department}</p>
        <p>Trạng thái: {statuses[selected.status]}</p></> : <ul>{selected.history.map((h,i) => <li key={i}>{h.action} · {date(h.at)}</li>)}</ul>}
        {error && <p role="alert" className="error">{error}</p>}
        {selected.status === 'DRAFT' && <button className="primary" disabled={busy} onClick={submit}>Gửi xử lý</button>}
      </>}
    </section></div>}
  </div>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
