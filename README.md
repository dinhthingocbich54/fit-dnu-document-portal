# FIT DNU Document Portal

Nền tảng thử nghiệm quản lý văn bản cho Khoa Công nghệ thông tin, Đại học Đại Nam.

## Cấu trúc

- `be/` API Node.js, dữ liệu mẫu trong bộ nhớ và kiểm thử.
- `fe/` React, TypeScript, Vite và giao diện sổ văn bản.
- `.agents/skills/` hướng dẫn nghiệp vụ và giao diện cho agent.
- `AGENTS.md` quy ước làm việc trong dự án.

## Chạy cục bộ

Dùng Node.js 22.12+ và npm khi cài mới. Mở terminal tại thư mục chứa README này. Chọn một trong hai cách dưới đây. Nếu đã có `fe/node_modules` đúng phiên bản, bỏ qua bước install. Lệnh install dùng `npm ci` để cài lại thư viện frontend theo lockfile. Backend chỉ dùng thư viện tích hợp của Node.

### Windows PowerShell

```powershell
Set-Location D:\Workspace\dnu\datn-k17\fit-dnu-document-portal
node script/portal.mjs install
node script/portal.mjs dev
```

### Git Bash, Linux hoặc macOS

```sh
sh script/install.sh
sh script/dev.sh
```

Mở [sổ văn bản](http://127.0.0.1:5173). API chạy tại [cổng 4100](http://127.0.0.1:4100/healthz). Kiểm tra [kết nối qua Vite](http://127.0.0.1:5173/healthz) nếu trang không tải dữ liệu. Dùng **Ctrl+C** để dừng cả hai trước khi chuyển chế độ. Khởi động lại sẽ mất dữ liệu vừa nhập.

| Shell | PowerShell | Tác dụng |
| --- | --- | --- |
| `sh script/install.sh` | `node script/portal.mjs install` | Cài thư viện FE |
| `sh script/dev.sh` | `node script/portal.mjs dev` | Chạy API và FE, tự cập nhật khi sửa FE. Khởi động lại khi sửa BE |
| `sh script/test.sh` | `node script/portal.mjs test` | Chạy test BE |
| `sh script/build.sh` | `node script/portal.mjs build` | Kiểm tra TypeScript và tạo fe/dist |
| `sh script/start.sh` | `node script/portal.mjs start` | Chạy API và xem trước bản build cục bộ |

Để xem bản đóng gói, chạy lần lượt **test → build → start**. Build lại sau mỗi lần sửa FE nếu dùng start. Nếu báo `EADDRINUSE`, kiểm tra ứng dụng đang giữ cổng 4100 hoặc 5173. Nếu thiếu npm khi cài mới, cài Node.js kèm npm và mở lại terminal.

## Dùng Codex để phát triển

Mở thư mục `fit-dnu-document-portal` làm workspace để Codex đọc `AGENTS.md` và tìm skill trong `.agents/skills/`. Gõ `$` để chọn skill hoặc ghi tên skill trong yêu cầu. Nếu danh sách chưa cập nhật, mở phiên mới tại thư mục dự án hoặc yêu cầu đọc trực tiếp file `.agents/skills/<tên>/SKILL.md`.

| Skill | Khi nào dùng |
| --- | --- |
| `$document-workflows` | Luồng tạo, gửi, chuyển trạng thái và lịch sử |
| `$portal-ui` | Sổ văn bản, biểu mẫu, giao diện điện thoại |
| `$portal-api` | Endpoint, dữ liệu JSON, bộ lọc và mã lỗi |
| `$portal-testing` | Tái hiện lỗi, test hồi quy, kiểm tra tích hợp |
| `$portal-access` | Thiết kế quyền theo đơn vị và kiểm toán |
| `$portal-storage` | Thiết kế dữ liệu bền vững, giao dịch và migration |
| `$portal-tooling` | Script, Vite, cài đặt và build |

### Ví dụ giao việc

> Dùng $portal-ui thêm nút xóa bộ lọc trên sổ văn bản. Giữ màu và bố cục hiện có. Khi bấm, xóa từ khóa, chọn tất cả loại và tải lại danh sách. Kiểm tra màn hình hẹp và chạy build.

> Dùng $portal-api và $portal-testing thêm bộ lọc trạng thái DRAFT, SUBMITTED cho GET /api/documents. Khi bỏ trống, giữ kết quả cũ. Kiểm thử kết hợp với direction, cập nhật README và báo các file đã sửa.

> Dùng $portal-access lập bảng quyền dự kiến cho giảng viên và văn thư khoa. Liệt kê quyết định cần xác nhận. Chỉ phân tích, chưa sửa mã.

Để tiết kiệm quota, giao mỗi lần một thay đổi có tiêu chí đạt rõ ràng. Nêu phạm vi file, yêu cầu chạy kiểm tra liên quan và báo ngắn gọn phần chưa xác minh.

## Chức năng

Tra cứu theo số, trích yếu, đơn vị; lọc văn bản đến, đi, nội bộ; tạo bản nháp, gửi xử lý và xem lịch sử. Dữ liệu mẫu được đặt lại khi khởi động lại API.

## API

| Phương thức | Đường dẫn | Chức năng |
| --- | --- | --- |
| GET | /healthz | Kiểm tra API |
| GET | /api/documents | Danh sách, hỗ trợ q và direction |
| POST | /api/documents | Tạo bản nháp |
| GET | /api/documents/:id | Chi tiết và lịch sử |
| POST | /api/documents/:id/submit | Gửi bản nháp |

## Giới hạn

Chỉ dùng trên máy phát triển với dữ liệu giả lập. Chưa có đăng nhập, phân quyền, cơ sở dữ liệu, đính kèm, ký số hoặc quy trình phê duyệt. Trước khi dùng thực tế cần thiết kế các chức năng này và kiểm thử bảo mật.
