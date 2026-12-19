---
name: portal-testing
description: Khi tái hiện lỗi, viết test nghiệp vụ hoặc kiểm tra tích hợp FE và BE.
---

# Kiểm thử hồi quy

1. Tái hiện bằng dữ liệu giả. Tách test `createStore()` và test HTTP trong `be/test/documents.test.js`. Mỗi ca dùng kho riêng và đóng server bằng `t.after`.
2. Với thao tác gửi, xác nhận lần hai trả 409 và lịch sử không tăng. Với bộ lọc, kiểm tra cả kết quả rỗng và tổng số.
3. Chạy test và build. Khi sửa UI, thử qua cổng 5173 và báo riêng các bước đã kiểm tra thủ công.
