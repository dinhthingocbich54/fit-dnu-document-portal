---
name: portal-tooling
description: Khi sửa script shell, lệnh Node, cấu hình Vite hoặc hướng dẫn cài và chạy.
---

# Công cụ phát triển

1. Giữ logic chung trong `script/portal.mjs`, các file `.sh` dùng POSIX và LF. Đồng bộ cổng với `fe/vite.config.js`.
2. Chạy test, build rồi start. Kiểm tra `/healthz` và `/api/documents` qua 5173. Dừng trước khi thử dev.
3. Thử từ thư mục khác và kiểm tra mã thoát khi lệnh lỗi. Cập nhật cả lệnh PowerShell và shell trong README.
