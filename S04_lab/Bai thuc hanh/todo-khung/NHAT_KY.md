# Nhật ký chỗ hỏng: ba yêu cầu viết lại theo khung bốn phần

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: ...
- Lớp: ...
- Bản Claude Code (`claude.cmd --version`): 2.1.207; không thể dùng vì chưa đăng nhập.
- Chế độ đã dùng: Codex triển khai thủ công; không phải phiên Claude Code Manual.
- Ngày làm: 08/12/2026.
- Điểm xuất phát (dòng "Lần 0" trong `git log --oneline`): e7a0e10 Lần 0: điểm xuất phát dựng lại (bản cố định).

## 1. Nhật ký

Cách ghi giống buổi 2. Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.
Mỗi lần có ít nhất một bằng chứng chạy bộ test (`chay.js`) và một bằng chứng chạy lệnh cũ (`lenh_cu.js`).

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 1 | Không thấy chỗ hỏng trong bản triển khai thủ công; không có lần agent báo xong để đo | `node ../starter/kiem_thu/chay.js 1`: 12/12; `node ../starter/lenh_cu.js 1 --so ../ban_luu_1.txt`: Giống bản lưu 34 dòng | Giữ: triển khai thủ công |
| 2 | Không thấy chỗ hỏng trong bản triển khai thủ công; không có lần agent báo xong để đo | `node ../starter/kiem_thu/chay.js 2`: 19/19; `node ../starter/lenh_cu.js 2 --so ../ban_luu_2.txt`: Giống bản lưu 48 dòng | Giữ: triển khai thủ công |
| 3 | Không thấy chỗ hỏng trong bản triển khai thủ công; không có lần agent báo xong để đo | `node ../starter/kiem_thu/chay.js 3`: 25/25; `node ../starter/lenh_cu.js 3 --so ../ban_luu_3.txt`: Giống bản lưu 63 dòng | Giữ: triển khai thủ công |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì. Cột test ghi dạng `# pass/# tests`, ví dụ `12/12`.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 1 | todo.js | không áp dụng (không có phiên agent) | 12/12 | 0 | 0 |
| 2 | todo.js | không áp dụng (không có phiên agent) | 19/19 | 0 | 0 |
| 3 | todo.js | không áp dụng (không có phiên agent) | 25/25 | 0 | 0 |
