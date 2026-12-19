---
name: document-workflows
description: Use when changing document API, document state transitions or document history in this portal.
---

# Quy trình văn bản

1. Kiểm tra `be/src/documents.js` và `be/src/app.js` trước khi thay đổi hợp đồng API.
2. Giữ loại INCOMING, OUTGOING, INTERNAL thống nhất với giao diện.
3. Bản nháp được gửi một lần. Ghi lịch sử khi tạo và chuyển trạng thái.
4. Kiểm tra đầu vào ở API và bổ sung kiểm thử cho đường lỗi.
5. Khi tích hợp thật, thiết kế xác thực, phạm vi đơn vị, quyền theo văn bản và nhật ký kiểm toán trước khi mở truy cập.
