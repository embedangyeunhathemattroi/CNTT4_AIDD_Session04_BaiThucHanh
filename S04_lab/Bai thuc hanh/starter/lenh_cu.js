// Chạy lại các lệnh cũ của app theo một kịch bản cố định, trên bản sao tạm (không đụng todos.json của bạn).
// Dùng để lưu kết quả lệnh cũ trước khi giao việc (bản lưu) và so lại sau khi agent làm xong. Không sửa tệp này.
//
//   node ../starter/lenh_cu.js 1                       in kết quả kịch bản trước lần 1 (lệnh của lần 0)
//   node ../starter/lenh_cu.js 1 --luu ../ban_luu_1.txt   ghi kết quả ra tệp bản lưu
//   node ../starter/lenh_cu.js 1 --so ../ban_luu_1.txt    so kết quả bây giờ với bản lưu
//
// Số sau lenh_cu.js là lần sắp giao: 1 (lệnh của lần 0), 2 (thêm rename), 3 (thêm hạn), 4 (thêm delete, clear).
// Mặc định chạy app ở thư mục đang đứng; thư mục khác thì ghi đường dẫn ở cuối lệnh.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const KICH_BAN = {
  1: [
    ['list'],
    ['add', 'Đặt phòng họp'],
    ['add', 'Gửi lịch demo cho khách'],
    ['add', 'In tài liệu'],
    ['done', '2'],
    ['list'],
    ['done', '9'],
    ['add', ''],
    ['add', '   '],
    ['list'],
  ],
  2: [
    ['rename', '3', 'In tài liệu bản cuối'],
    ['rename', '1', ''],
    ['rename', '9', 'Việc lạ'],
    ['list'],
  ],
  3: [
    ['add', 'Gọi điện cho khách', '--due', '2026-12-10'],
    ['add', 'Chuẩn bị máy chiếu', '--due', '2026-02-30'],
    ['add', 'Đặt xe', '--due'],
    ['list'],
  ],
  4: [
    ['delete', '1'],
    ['delete', '1'],
    ['done', '4'],
    ['clear'],
    ['list'],
  ],
};
const MO_TA = { 1: 'lệnh của lần 0', 2: 'lệnh của lần 0, 1', 3: 'lệnh của lần 0, 1, 2', 4: 'lệnh của lần 0 đến 3 và clear' };
const BO_QUA = new Set(['.git', 'node_modules', 'todos.json']);

function huongDan(loi) {
  if (loi) console.log(loi);
  console.log('Cách dùng: node lenh_cu.js <1|2|3|4> [--luu <tệp> | --so <tệp>] [thư mục app]');
  process.exit(2);
}

const doiSo = process.argv.slice(2);
const k = Number(doiSo.shift());
if (!KICH_BAN[k]) huongDan(`Không hiểu số lần "${process.argv[2] || ''}". Sau lenh_cu.js ghi một trong: 1, 2, 3, 4.`);
let che = null;
let tep = null;
const conLai = [];
while (doiSo.length) {
  const a = doiSo.shift();
  if (a === '--luu' || a === '--so') {
    che = a.slice(2);
    tep = doiSo.shift();
    if (!tep) huongDan(`Sau ${a} ghi tên tệp bản lưu.`);
  } else conLai.push(a);
}
const app = path.resolve(conLai[0] || process.cwd());
if (!fs.existsSync(path.join(app, 'todo.js'))) {
  console.log(`Không thấy todo.js trong ${app}. Chạy lệnh từ thư mục app (ví dụ todo-khung).`);
  process.exit(2);
}

function chep(nguon, dich) {
  fs.mkdirSync(dich, { recursive: true });
  for (const ten of fs.readdirSync(nguon)) {
    if (BO_QUA.has(ten)) continue;
    const a = path.join(nguon, ten);
    const b = path.join(dich, ten);
    if (fs.statSync(a).isDirectory()) chep(a, b);
    else fs.copyFileSync(a, b);
  }
}

const goc = fs.mkdtempSync(path.join(os.tmpdir(), 'todo-lc-'));
const banSao = path.join(goc, 'app');
chep(app, banSao);
const anDuong = s => s.split(banSao).join('<app>').split(banSao.replace(/\\/g, '/')).join('<app>');
const trich = a => (a === '' || /\s/.test(a) ? `"${a}"` : a);

const dong = [`# kịch bản ${k} (${MO_TA[k]})`];
for (let i = 1; i <= k; i++) {
  for (const lenh of KICH_BAN[i]) {
    const kq = spawnSync(process.execPath, [path.join(banSao, 'todo.js'), ...lenh], { cwd: banSao, encoding: 'utf8', timeout: 10000 });
    dong.push(`$ node todo.js ${lenh.map(trich).join(' ')}`);
    for (const d of (kq.stdout || '').split(/\r?\n/)) if (d.trim()) dong.push(anDuong(d.trimEnd()));
    for (const d of (kq.stderr || '').split(/\r?\n/)) if (d.trim()) dong.push(`(stderr) ${anDuong(d.trimEnd())}`);
    dong.push(`(mã thoát ${kq.status})`);
  }
}
fs.rmSync(goc, { recursive: true, force: true });

// So hai danh sách dòng theo dãy con chung dài nhất, trả về các dòng chỉ có ở một bên.
function soDong(a, b) {
  const n = a.length;
  const m = b.length;
  const L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const khac = [];
  let i = 0;
  let j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) { i++; j++; } else if (j < m && (i === n || L[i][j + 1] >= L[i + 1][j])) { khac.push(`  + dòng ${j + 1} bây giờ:  ${b[j]}`); j++; } else { khac.push(`  - dòng ${i + 1} bản lưu:  ${a[i]}`); i++; }
  }
  return khac;
}

if (che === 'luu') {
  fs.writeFileSync(path.resolve(tep), dong.join('\n') + '\n', 'utf8');
  console.log(`Đã ghi bản lưu ${tep}: kịch bản ${k} (${MO_TA[k]}), ${dong.length - 1} dòng.`);
} else if (che === 'so') {
  if (!fs.existsSync(path.resolve(tep))) {
    console.log(`Không thấy tệp bản lưu ${tep}. Ghi bản lưu trước khi giao việc: node lenh_cu.js ${k} --luu ${tep}`);
    process.exit(2);
  }
  const luu = fs.readFileSync(path.resolve(tep), 'utf8').replace(/^﻿/, '').split(/\r?\n/).filter(d => d !== '');
  if (luu[0] !== dong[0]) {
    console.log(`Bản lưu ${tep} ghi bằng "${luu[0]}", lệnh này chạy "${dong[0]}": gõ lại đúng số lần.`);
    process.exit(2);
  }
  const khac = soDong(luu.slice(1), dong.slice(1));
  if (khac.length === 0) {
    console.log(`Giống bản lưu ${tep}: ${dong.length - 1} dòng, không khác dòng nào.`);
  } else {
    console.log(`Khác bản lưu ${tep} ở ${khac.length} dòng (- chỉ có trong bản lưu, + chỉ có bây giờ):`);
    for (const d of khac) console.log(d);
    process.exitCode = 1;
  }
} else {
  console.log(`Kịch bản lệnh cũ trước lần ${k} (${MO_TA[k]}), chạy trên bản sao tạm của ${app}`);
  for (const d of dong.slice(1)) console.log(d);
}
