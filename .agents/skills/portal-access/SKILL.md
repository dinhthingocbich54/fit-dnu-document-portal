---
name: portal-access
description: Khi thiết kế đăng nhập, quyền theo đơn vị, truy cập hồ sơ hoặc nhật ký kiểm toán.
---

# Phân quyền văn bản

1. Hiện chưa có xác thực. Lập bảng vai trò × đơn vị × thao tác đọc, tạo, gửi. Đánh dấu quyền chưa được xác nhận.
2. Lấy danh tính từ phiên đã xác minh. Áp dụng phạm vi ngay khi truy vấn danh sách, tổng số, chi tiết, lịch sử và khi gửi.
3. Thử truy cập chéo đơn vị bằng hai tài khoản giả. Kiểm tra từ chối không đổi trạng thái, không lộ nội dung và không ghi bí mật vào log.
