import { randomUUID } from 'node:crypto';

const seed = [
  ['CV-001', 'INCOMING', 'Kế hoạch tổ chức hội thảo khoa học', 'Phòng Khoa học và Công nghệ', 'RECEIVED'],
  ['CV-002', 'OUTGOING', 'Đề xuất mở lớp chuyên đề trí tuệ nhân tạo', 'Khoa Công nghệ thông tin', 'DRAFT'],
  ['CV-003', 'INTERNAL', 'Thông báo họp bộ môn tháng 12', 'Văn phòng khoa', 'RECEIVED'],
  ['CV-004', 'INCOMING', 'Hướng dẫn đăng ký đề tài nghiên cứu', 'Phòng Đào tạo', 'RECEIVED'],
];

export function createStore() {
  const documents = seed.map(([number, direction, title, department, status], i) => ({
    id: String(i + 1), number, direction, title, department, status,
    updatedAt: '2026-12-15T08:00:00.000Z',
    history: [{ action: 'Khởi tạo dữ liệu mẫu', at: '2026-12-15T08:00:00.000Z' }],
  }));
  return {
    list({ q = '', direction = 'ALL' } = {}) {
      const query = q.trim().toLocaleLowerCase('vi');
      return documents.filter(d => (direction === 'ALL' || d.direction === direction) &&
        (!query || [d.title, d.number, d.department].some(v => v.toLocaleLowerCase('vi').includes(query))));
    },
    get(id) { return documents.find(d => d.id === id); },
    create(input) {
      const { title, department, direction, number } = input ?? {};
      if (![title, department, number].every(v => typeof v === 'string' && v.trim().length > 0 && v.trim().length <= 250) ||
          !['INCOMING', 'OUTGOING', 'INTERNAL'].includes(direction)) return null;
      if (documents.some(d => d.number === number.trim())) return null;
      const at = new Date().toISOString();
      const doc = { id: randomUUID(), number: number.trim(), title: title.trim(), department: department.trim(),
        direction, status: 'DRAFT', updatedAt: at, history: [{ action: 'Tạo bản nháp', at }] };
      documents.unshift(doc);
      return doc;
    },
    submit(id) {
      const doc = this.get(id);
      if (!doc || doc.status !== 'DRAFT') return null;
      const at = new Date().toISOString();
      doc.status = 'SUBMITTED'; doc.updatedAt = at;
      doc.history.push({ action: 'Gửi xử lý', at });
      return doc;
    },
  };
}
