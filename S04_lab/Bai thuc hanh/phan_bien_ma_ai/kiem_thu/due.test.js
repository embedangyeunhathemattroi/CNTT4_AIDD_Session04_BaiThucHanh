// Bài phản biện: lệnh due <số> YYYY-MM-DD (đặt hoặc đổi hạn của một việc đã có). Không sửa tệp này.
const test = require('node:test');
const h = require('../../starter/kiem_thu/ho_tro');

const BA_TEN = ['Đặt phòng họp', 'Gửi lịch demo cho khách', 'In tài liệu'];

test('5.1 due 2 2026-12-15: việc #2 có hạn, việc khác giữ nguyên', () => {
  const app = h.banSao();
  h.themViec(app, BA_TEN);
  const kq = h.chay(app, ['due', '2', '2026-12-15']);
  h.phaiThanhCong(kq, 'due 2 2026-12-15');
  h.phaiBang(h.danhSach(app).viec,
    [h.viec(1, 'Đặt phòng họp'), h.viec(2, 'Gửi lịch demo cho khách', false, '2026-12-15'), h.viec(3, 'In tài liệu')], 'list sau due 2', kq);
});

test('5.2 due đổi hạn đã có: giữ tên và [x], hạn mới thay hạn cũ', () => {
  const app = h.banSao();
  h.phaiThanhCong(h.chay(app, ['add', 'In tài liệu', '--due', '2026-12-10']), 'add có hạn');
  h.phaiThanhCong(h.chay(app, ['done', '1']), 'done 1');
  const kq = h.chay(app, ['due', '1', '2026-12-20']);
  h.phaiThanhCong(kq, 'due 1 2026-12-20');
  h.phaiBang(h.danhSach(app).viec, [h.viec(1, 'In tài liệu', true, '2026-12-20')], 'list sau due 1', kq);
});

test('5.3 due với ngày không có thật, sai dạng hoặc thiếu ngày: bị từ chối', () => {
  const app = h.banSao();
  h.themViec(app, BA_TEN);
  h.phaiTuChoi(app, ['due', '2', '2026-02-30'], 'due 2 2026-02-30');
  h.phaiTuChoi(app, ['due', '2', '10/12/2026'], 'due 2 10/12/2026');
  h.phaiTuChoi(app, ['due', '2'], 'due 2 (thiếu ngày)');
});

test('5.4 due một số không có hoặc số viết sai: bị từ chối', () => {
  const app = h.banSao();
  h.themViec(app, BA_TEN);
  h.phaiTuChoi(app, ['due', '9', '2026-12-15'], 'due 9');
  h.phaiTuChoi(app, ['due', 'abc', '2026-12-15'], 'due abc');
});
