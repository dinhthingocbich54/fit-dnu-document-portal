---
name: portal-api
description: Khi thêm endpoint, bộ lọc, mã lỗi hoặc đổi JSON giữa API Node và React.
---

# API và hợp đồng dữ liệu

1. Đối chiếu `be/src/app.js` với nơi gọi trong `fe/src/main.tsx`. Ghi mẫu request và response trước khi đổi.
2. Giữ `{ items, total }` cho danh sách, `{ code }` cho lỗi. Kiểm tra kiểu dữ liệu, JSON sai, giới hạn 16 KiB và ID không tồn tại.
3. Thêm test HTTP bằng `createApp()` trên cổng 0. Cập nhật bảng API trong README và nơi gọi cùng lúc.
