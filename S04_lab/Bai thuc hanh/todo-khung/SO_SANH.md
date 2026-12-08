# So sánh buổi 2 và buổi 4

Chưa thể tính bảng so sánh theo đề: không có `NHAT_KY_BUOI2.md` của app `todo-vibe`; tệp nộp Session 02 tìm thấy trên máy là dự án web `todo-sprint`, không cùng app hoặc điểm xuất phát. Claude Code 2.1.207 báo “Not logged in”, nên lần 1–3 dưới đây do Codex triển khai thủ công, không có thời điểm “agent báo xong”. Không suy diễn các ô thiếu thành 0.

## 1. Bảng số liệu

| Tiêu chí (đếm như buổi 2) | Buổi 2 | Buổi 4 |
|---|---|---|
| Chỗ hỏng, lần 1 | chưa đo | chưa đo theo phiên agent |
| Chỗ hỏng, lần 2 | chưa đo | chưa đo theo phiên agent |
| Chỗ hỏng, lần 3 | chưa đo | chưa đo theo phiên agent |
| Chỗ hỏng, cộng | chưa đo | chưa đo theo phiên agent |
| Test đỏ ngay sau khi agent xong, lần 1 | chưa đo | không áp dụng |
| Test đỏ ngay sau khi agent xong, lần 2 | chưa đo | không áp dụng |
| Test đỏ ngay sau khi agent xong, lần 3 | chưa đo | không áp dụng |
| Test đỏ ngay sau khi agent xong, cộng | chưa đo | không áp dụng |
| Lượt gửi cho agent, cộng | chưa đo | 0 |
| Lần quay lui, cộng | chưa đo | 0 |
| Lần agent báo xong khi test còn đỏ | chưa đo | không áp dụng |

## 2. Từng chỗ hỏng

Không có nhật ký buổi 2 của đúng app để liệt kê chỗ hỏng. Bản triển khai thủ công lần 1–3 không phát hiện lỗi qua bộ test và lệnh cũ sau khi viết mã; điều này không thay thế phép đo agent của đề.

## 3. Kết luận

- Bản app sau lần 1 qua 12/12 test và khớp 34 dòng lệnh cũ.
- Bản app sau lần 2 qua 19/19 test và khớp 48 dòng lệnh cũ.
- Bản app sau lần 3 qua 25/25 test và khớp 63 dòng lệnh cũ.
- Có 0 lượt gửi Claude Code ở buổi này, nên không có số hợp lệ về giảm chỗ hỏng hoặc test đỏ ngay sau khi agent báo xong. Kết quả agent không cố định; một lần so cũng chưa đủ kết luận chung.
