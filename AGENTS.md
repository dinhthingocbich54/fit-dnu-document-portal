# FIT DNU Document Portal

## Phạm vi
- `be/` chứa API Node.js, nghiệp vụ và kiểm thử.
- `fe/` chứa giao diện React, TypeScript và Vite.
- Đọc skill phù hợp trong `.agents/skills/` trước khi sửa nghiệp vụ hoặc giao diện.

## Quy ước
- Giữ tiếng Việt có dấu trong giao diện. Tên mã và API dùng tiếng Anh.
- API kiểm tra dữ liệu và trạng thái ở phía máy chủ.
- Chỉ dùng dữ liệu giả lập. Không đưa khóa, tài liệu thật hoặc dữ liệu cá nhân vào kho.
- Hiện là bản thử nghiệm cục bộ, chưa có xác thực hay phân quyền thực. Không triển khai công khai khi chưa bổ sung các cơ chế này.
- Chọn skill theo bảng trong README, chỉ đọc SKILL.md liên quan. Phối hợp portal-api với portal-ui khi đổi hợp đồng giữa hai phía.
- Chạy `node script/portal.mjs test` khi sửa BE và `node script/portal.mjs build` khi sửa FE. Khi sửa script hoặc tích hợp, kiểm tra cả hai và thử /healthz qua cổng 5173.
- Báo thay đổi, kết quả kiểm tra và giới hạn còn lại. Phân biệt chức năng dự kiến với chức năng đã chạy được.
