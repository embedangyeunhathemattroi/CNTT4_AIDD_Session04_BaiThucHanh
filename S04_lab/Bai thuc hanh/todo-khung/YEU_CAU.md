# Ba yêu cầu của buổi 2, viết lại theo khung bốn phần

Mức AI: AI-0 khi viết (tự viết khung, không nhờ AI viết). Gửi khung cho agent ở mức AI-2.

Mỗi lần: ghi câu đã gửi ở buổi 2, chép chỗ hỏng buổi 2 của lần đó (từ `NHAT_KY_BUOI2.md`), rồi viết khung trong khối `text`. Giữ đúng bốn nhãn đầu dòng: `Mục tiêu:`, `Bối cảnh:`, `Ràng buộc:`, `Tiêu chí hoàn thành:`.
Commit tệp này ("Yêu cầu lần k") trước khi gửi. Đã commit thì không sửa khối `text` của lần đó nữa; câu sửa gửi thêm cho agent ghi vào nhật ký.

## Lần 1: đổi tên việc

- Câu buổi 2 đã gửi: `Thêm lệnh rename <số> "<tên mới>" để đổi tên việc.` (câu chính theo đề; câu sửa thực tế chưa có nhật ký buổi 2 để đối chiếu)
- Chỗ hỏng buổi 2 của lần này: chưa xác minh được vì không truy cập được repo và nhật ký buổi 2.

```text
Mục tiêu: Thêm lệnh rename <số> "<tên mới>" để đổi tên một việc đã có, để nhóm sửa tên gõ nhầm mà giữ nguyên số việc.
Bối cảnh: App Todo dòng lệnh trong thư mục này theo HOP_DONG.md; tệp chạy chính todo.js, dữ liệu todos.json cạnh todo.js. Nhóm dùng add, list, done và có thể đổi tên việc đã xong.
Ràng buộc: Chỉ sửa todo.js; không thêm tệp, gói npm hay lệnh khác. Không sửa HOP_DONG.md, YEU_CAU.md, NHAT_KY.md; không đọc starter/kiem_thu. Giữ nguyên số, trạng thái, câu báo và kết quả lệnh cũ. Có thể xóa todos.json khi thử vì là dữ liệu thử.
Tiêu chí hoàn thành:
- `node todo.js rename 2 "Tên mới"` với việc #2 đã có: mã thoát 0; `node todo.js list` in #2 tên mới, việc khác và trạng thái giữ nguyên.
- `node todo.js rename 2 ""` và `node todo.js rename 9 "Tên mới"`: mã thoát 1; `node todo.js list` giữ nguyên.
- `node ../starter/lenh_cu.js 1 --so ../ban_luu_1.txt`: in Giống bản lưu, không khác dòng nào.
```

## Lần 2: hạn của việc

- Câu buổi 2 đã gửi: `Cho đặt hạn khi thêm việc: add "<tên>" --due 2026-12-10. Lệnh list in hạn ở cuối dòng, dạng (hạn 2026-12-10).` (câu chính theo đề; câu sửa chưa xác minh)
- Chỗ hỏng buổi 2 của lần này: chưa xác minh được vì không truy cập được nhật ký buổi 2.

```text
Mục tiêu: Cho đặt hạn khi thêm việc bằng add "<tên>" --due YYYY-MM-DD, để chị Linh thấy ngày phải làm trên list; hạn in ở cuối dòng dạng (hạn YYYY-MM-DD).
Bối cảnh: Nhóm xem list trên máy ở nhiều múi giờ; ngày nhập là ngày lịch, không đổi theo múi giờ. Các lệnh done và rename đã có phải giữ nguyên hạn của việc.
Ràng buộc: Chỉ sửa todo.js; không thêm tệp, lệnh mới hay gói npm. Không sửa HOP_DONG.md, YEU_CAU.md, NHAT_KY.md, không đọc starter/kiem_thu. Chỉ nhận ngày đúng dạng YYYY-MM-DD và có thật; việc không hạn giữ nguyên dòng list. Giữ nguyên câu báo và kết quả lệnh cũ. Có thể xóa todos.json khi thử.
Tiêu chí hoàn thành:
- `node todo.js add "Họp" --due 2026-12-10` rồi `node todo.js list`: mã thoát 0, in `#1 [ ] Họp (hạn 2026-12-10)`.
- `node todo.js add "Việc khác"` rồi `node todo.js list`: việc không hạn không có phần `(hạn ...)`; done và rename việc có hạn vẫn giữ đúng hạn.
- `node todo.js add "Sai" --due 2026-02-30`, `node todo.js add "Sai" --due 2026-13-01`, `node todo.js add "Sai" --due`: mã thoát 1, list giữ nguyên.
- `node ../starter/lenh_cu.js 2 --so ../ban_luu_2.txt`: in Giống bản lưu, không khác dòng nào.
```

## Lần 3: xóa việc

- Câu buổi 2 đã gửi: `Thêm lệnh delete <số> để xóa việc.` (câu chính theo đề; câu sửa chưa xác minh)
- Chỗ hỏng buổi 2 của lần này: chưa xác minh được vì không truy cập được nhật ký buổi 2.

```text
Mục tiêu: Thêm lệnh delete <số> để xóa đúng một việc nhóm không còn cần làm, giữ số các việc còn lại và không dùng lại số đã xóa.
Bối cảnh: App Todo theo HOP_DONG.md dùng số việc làm định danh vĩnh viễn; sau khi xóa #2, #3 vẫn là #3, lần add tiếp theo lấy số mới. Nhóm vẫn dùng add, list, done, rename và hạn.
Ràng buộc: Chỉ sửa todo.js; không thêm tệp, lệnh khác hoặc gói npm. Không sửa HOP_DONG.md, YEU_CAU.md, NHAT_KY.md, không đọc starter/kiem_thu. Xóa theo id, không theo vị trí trong mảng; thiếu số, số sai, số không có đều từ chối và không đổi dữ liệu. Giữ nguyên câu báo và kết quả lệnh cũ. Có thể xóa todos.json khi thử.
Tiêu chí hoàn thành:
- Sau `node todo.js delete 2`, `node todo.js list` chỉ còn #1 và #3 với đúng tên, trạng thái, hạn; `node todo.js done 3` vẫn trúng #3.
- `node todo.js delete 9`, `node todo.js delete` và lần thứ hai `node todo.js delete 2`: mã thoát 1, list giữ nguyên.
- Sau khi xóa việc mang số lớn nhất rồi `node todo.js add "Mới"`, việc mới có số lớn hơn số đã xóa, không dùng lại số cũ.
- `node ../starter/lenh_cu.js 3 --so ../ban_luu_3.txt`: in Giống bản lưu, không khác dòng nào.
```
