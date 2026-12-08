# Nhật ký chỗ hỏng: ba yêu cầu viết lại theo khung bốn phần

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: ...
- Lớp: ...
- Bản Claude Code (`claude --version`): ...
- Chế độ đã dùng: ...
- Ngày làm: ...
- Điểm xuất phát (dòng "Lần 0" trong `git log --oneline`): ...

## 1. Nhật ký

Cách ghi giống buổi 2. Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.
Mỗi lần có ít nhất một bằng chứng chạy bộ test (`chay.js`) và một bằng chứng chạy lệnh cũ (`lenh_cu.js`).

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 1 | ... | ... | ... |
| 2 | ... | ... | ... |
| 3 | ... | ... | ... |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì. Cột test ghi dạng `# pass/# tests`, ví dụ `12/12`.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 1 | ... | ... | ... | ... | ... |
| 2 | ... | ... | ... | ... | ... |
| 3 | ... | ... | ... | ... | ... |
