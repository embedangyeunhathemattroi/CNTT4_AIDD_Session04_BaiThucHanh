# So sánh buổi 2 và buổi 4: cùng ba yêu cầu, cùng điểm xuất phát

Mức AI: AI-0 (tự viết, không nhờ AI).

Nguồn buổi 2: `NHAT_KY_BUOI2.md`. Nguồn buổi 4: `NHAT_KY.md`. Lấy số bằng lệnh `node kiem_tra.mjs so-sanh todo-khung` (đứng ở thư mục chứa `kiem_tra.mjs`), chép đúng số vào bảng.

## 1. Bảng số liệu

Đếm như buổi 2: chỗ hỏng là dòng nhật ký có cột Xử lý bắt đầu bằng Sửa hoặc Quay lui; test đỏ là `# tests` trừ `# pass` ở cột "Test ngay sau khi agent xong".

| Tiêu chí (đếm như buổi 2) | Buổi 2 | Buổi 4 |
|---|---|---|
| Chỗ hỏng, lần 1 | ... | ... |
| Chỗ hỏng, lần 2 | ... | ... |
| Chỗ hỏng, lần 3 | ... | ... |
| Chỗ hỏng, cộng | ... | ... |
| Test đỏ ngay sau khi agent xong, lần 1 | ... | ... |
| Test đỏ ngay sau khi agent xong, lần 2 | ... | ... |
| Test đỏ ngay sau khi agent xong, lần 3 | ... | ... |
| Test đỏ ngay sau khi agent xong, cộng | ... | ... |
| Lượt gửi cho agent, cộng | ... | ... |
| Lần quay lui, cộng | ... | ... |
| Lần agent báo xong khi test còn đỏ | ... | ... |

## 2. Từng chỗ hỏng

Mỗi chỗ hỏng của buổi 2 và của buổi 4 một dòng (ít nhất 2 dòng nếu hai buổi cộng lại có từ 2 chỗ hỏng). Cột cuối gọi tên một phần của khung (Mục tiêu, Bối cảnh, Ràng buộc, Tiêu chí hoàn thành) đã chặn chỗ hỏng đó, hoặc nói vì sao khung chưa chặn được (model làm sai dù đủ thông tin, yêu cầu còn thiếu, hay thiếu cách kiểm).

| Chỗ hỏng (buổi, lần, điều thấy) | Buổi 4 còn không | Phần khung đã chặn, hoặc vì sao còn |
|---|---|---|
| ... | ... | ... |
| ... | ... | ... |

## 3. Kết luận

Từ 3 đến 5 câu, mỗi câu một gạch đầu dòng và dẫn ít nhất một con số trong bảng mục 1. Có một câu nêu giới hạn: kết quả agent không cố định, một lần so chưa đủ để kết luận chung.

- ...
- ...
- ...
