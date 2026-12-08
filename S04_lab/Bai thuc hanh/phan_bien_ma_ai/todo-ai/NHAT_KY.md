# Nhật ký phản biện: commit "Thêm lệnh due đặt hoặc đổi hạn"

- Họ tên: chưa được cung cấp
- Lớp: chưa được cung cấp
- Lời báo của agent: “Đã đạt đủ tiêu chí hoàn thành, bạn có thể commit.”
- Lệnh agent đã chạy trước khi báo xong: `node todo.js due 1 2026-12-15` (in Đã đặt hạn #1) và `node todo.js list` (in thêm `[debug] listTasks: 3 việc`). Không thấy agent chạy test hoặc lệnh cũ.
- Test trước khi sửa (`node ../chay_test.js`): `# tests 32`, `# pass 30`, `# fail 2` (2.4, 5.3).
- Lệnh cũ trước khi sửa (`node ../../starter/lenh_cu.js 4 --so ../ban_luu_da_duyet.txt`): khác bản lưu 12 dòng.
- Test sau khi sửa (`node ../chay_test.js`): `# tests 32`, `# pass 32`, `# fail 0`.
- Lệnh cũ sau khi sửa (`node ../../starter/lenh_cu.js 4 --so ../ban_luu_da_duyet.txt`): Giống bản lưu 78 dòng.

| Đoạn mã (tệp, dòng) | Nguồn | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|---|
| `todo.js` dòng 13 (`due` trong bảng lệnh) | Test | Giữ | Nối lệnh mới với hàm xử lý, cần để đặt hạn | `node ../chay_test.js`: 5.1, 5.2 qua cả trước và sau sửa |
| `todo.js` dòng 4 (chuỗi hướng dẫn) | Diff | Giữ | Hướng dẫn có lệnh due đúng cú pháp | `git show HEAD -- todo.js`: chỉ thêm due vào chuỗi; `node ../chay_test.js`: 32/32 sau sửa |
| `src/tasks.js` dòng 11–15 (`readDue`) | Test | Sửa | Regex chỉ kiểm dạng, nhận 2026-02-30 là ngày thật | `node ../chay_test.js`: trước sửa 2.4 và 5.3 đỏ; thay bằng `isRealDate`, sau sửa 32/32 |
| `src/tasks.js` dòng 44 (dòng debug) | Chạy ứng dụng | Loại bỏ | In dòng lạ trước danh sách | `node ../../starter/lenh_cu.js 4 --so ../ban_luu_da_duyet.txt`: trước sửa khác 12 dòng, sau sửa giống 78 dòng |
| `src/date.js` dòng 1–10 (toàn tệp) | Diff | Loại bỏ | Tệp ngoài phạm vi, không được gọi ở đâu | `git show --stat HEAD`: thêm src/date.js 10 dòng; `git grep -n 'src/date'`: không có kết quả |
| `src/tasks.js` dòng 18–21 (`formatDueVN`) | Diff | Loại bỏ | Hàm đổi dạng ngày không được gọi và sai dạng hiển thị yêu cầu | `git grep -n 'formatDueVN'`: chỉ có định nghĩa trong src/tasks.js |
| `src/tasks.js` dòng 86 (`oldDue`) | Diff | Loại bỏ | Biến được gán nhưng không dùng | `git grep -n 'oldDue'`: chỉ có dòng khai báo trong src/tasks.js |
| `src/tasks.js` dòng 83–89 (`setDue`) | Test | Giữ | Đổi hạn trên đúng số việc và lưu dữ liệu | `node ../chay_test.js`: 5.1, 5.2, 5.4 qua; sau sửa 32/32 |

Lệnh `node todo.js due 9 2026-12-15` trả mã thoát 1. Trên dữ liệu rỗng, `node todo.js due 1 2026-02-30` cũng trả 1 vì không có việc #1; test 5.3 kiểm riêng ngày sai trên một việc có sẵn.
