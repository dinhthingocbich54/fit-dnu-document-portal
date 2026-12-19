---
name: portal-storage
description: Khi thay kho trong bộ nhớ bằng cơ sở dữ liệu, thiết kế schema hoặc migration.
---

# Lưu trữ và chuyển đổi dữ liệu

1. Đọc `be/src/documents.js` và các chỗ gọi qua `createApp(store)`. Nếu chuyển sang bất đồng bộ, cập nhật toàn bộ nơi gọi và test.
2. Ghi trạng thái và lịch sử trong cùng giao dịch. Dùng cập nhật có điều kiện từ DRAFT và kiểm tra hai yêu cầu gửi đồng thời.
3. Thử migration và khôi phục trên dữ liệu giả. Kiểm tra đọc lại sau khởi động, thứ tự lịch sử và bộ lọc tiếng Việt.
