// Dựng repo todo-khung cho lab Session 04: cùng điểm xuất phát với buổi 2 (sau commit "Lần 0").
// Đứng ở thư mục chứa starter (ví dụ D:\aidd-s04) rồi gõ:
//
//   node starter/tao_repo.js ../aidd-s02/todo-vibe     lấy "Lần 0" và nhật ký từ repo buổi 2 của bạn
//   node starter/tao_repo.js                           không còn repo buổi 2: dùng bản dựng lại cố định
//   node starter/tao_repo.js ../aidd-s02/todo-vibe --ten todo-checklist   dựng repo khác tên (phần Nâng cao)
//
// Repo mới có 2 commit: "Chuẩn bị: ..." và "Lần 0: điểm xuất phát ...". Không sửa tệp này.
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync, spawnSync } = require('node:child_process');

const STARTER = __dirname;
const MAU = path.join(STARTER, 'mau_repo');
const BO_RA = new Set(['HOP_DONG.md', 'NHAT_KY.md', '.gitignore', 'SO_SANH.md', 'YEU_CAU.md', 'NHAT_KY_BUOI2.md', 'todos.json']);

const doiSo = process.argv.slice(2);
let ten = 'todo-khung';
const conLai = [];
while (doiSo.length) {
  const a = doiSo.shift();
  if (a === '--ten') ten = doiSo.shift() || ten;
  else conLai.push(a);
}
const nguon = conLai[0] ? path.resolve(conLai[0]) : null;
const dich = path.resolve(path.dirname(STARTER), ten);

function git(cwd, args, nhiPhan = false) {
  return execFileSync('git', ['-c', 'core.autocrlf=false', '-c', 'core.quotepath=false', ...args], {
    cwd, encoding: nhiPhan ? 'buffer' : 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
  });
}
function dung(loi) {
  console.log(loi);
  process.exit(1);
}

if (fs.existsSync(dich)) dung(`Đã có ${dich}. Muốn dựng lại từ đầu thì đổi tên hoặc xóa thư mục đó trước.`);

// Đọc repo buổi 2: cây của commit "Lần 0" và NHAT_KY.md ở commit cuối.
let lan0 = null;
let tepLan0 = [];
let nhatKyBuoi2 = null;
if (nguon) {
  if (!fs.existsSync(path.join(nguon, '.git'))) dung(`Không thấy repo git ở ${nguon}. Kiểm lại đường dẫn tới repo buổi 2 (thư mục todo-vibe).`);
  const commit = git(nguon, ['log', '--first-parent', '--reverse', '--format=%H%x1f%s']).trim().split('\n')
    .map(d => d.split('\x1f')).map(([sha, tieuDe]) => ({ sha, tieuDe: (tieuDe || '').normalize('NFC') }));
  lan0 = commit.find(c => /^l(?:ầ|a)n\s*0\b/i.test(c.tieuDe));
  if (!lan0) dung(`Repo ${nguon} không có commit "Lần 0". Dùng bản dựng lại: node starter/tao_repo.js`);
  tepLan0 = git(nguon, ['ls-tree', '-r', '--name-only', lan0.sha]).split('\n').filter(Boolean)
    .filter(t => !BO_RA.has(t) && !t.startsWith('node_modules/'));
  if (!tepLan0.includes('todo.js')) dung(`Commit "Lần 0" của ${nguon} không có todo.js ở thư mục gốc. Dùng bản dựng lại: node starter/tao_repo.js`);
  try { nhatKyBuoi2 = git(nguon, ['show', 'HEAD:NHAT_KY.md']); } catch { nhatKyBuoi2 = null; }
}

fs.mkdirSync(dich, { recursive: true });
try {
  git(dich, ['init', '-q', '-b', 'main']);
  for (const t of ['HOP_DONG.md', 'NHAT_KY.md', 'YEU_CAU.md', 'SO_SANH.md', '.gitignore']) fs.copyFileSync(path.join(MAU, t), path.join(dich, t));
  if (nhatKyBuoi2 !== null) fs.writeFileSync(path.join(dich, 'NHAT_KY_BUOI2.md'), nhatKyBuoi2);
  git(dich, ['add', '-A']);
  git(dich, ['commit', '-q', '-m', 'Chuẩn bị: hợp đồng, nhật ký, khung yêu cầu']);

  let tieuDe;
  if (nguon) {
    for (const t of tepLan0) {
      const dichTep = path.join(dich, t);
      fs.mkdirSync(path.dirname(dichTep), { recursive: true });
      fs.writeFileSync(dichTep, git(nguon, ['show', `${lan0.sha}:${t}`], true));
    }
    tieuDe = `Lần 0: điểm xuất phát từ buổi 2 (commit ${lan0.sha.slice(0, 7)})`;
  } else {
    fs.copyFileSync(path.join(STARTER, 'lan0_dung_lai', 'todo.js'), path.join(dich, 'todo.js'));
    tieuDe = 'Lần 0: điểm xuất phát dựng lại (bản cố định)';
  }
  git(dich, ['add', '-A']);
  git(dich, ['commit', '-q', '-m', tieuDe]);
} catch (e) {
  const loi = String((e.stderr && e.stderr.toString()) || e.message);
  if (/tell me who you are|user\.email|user\.name/i.test(loi)) {
    fs.rmSync(dich, { recursive: true, force: true });
    dung('git chưa biết bạn là ai: đặt git config --global user.name và user.email của chính bạn rồi chạy lại.');
  }
  throw e;
}

console.log(`Đã dựng repo ${dich}`);
console.log(git(dich, ['log', '--oneline']).trim());
if (nguon) {
  console.log(`Lần 0 lấy từ ${nguon}, commit ${lan0.sha.slice(0, 7)} "${lan0.tieuDe}": ${tepLan0.length} tệp (${tepLan0.join(', ')}).`);
  console.log(nhatKyBuoi2 !== null ? 'Nhật ký buổi 2 chép vào NHAT_KY_BUOI2.md.' : 'Repo buổi 2 không có NHAT_KY.md ở commit cuối: xem mục "Mất nhật ký buổi 2" trong lab_guide.md.');
} else {
  console.log('Dùng bản dựng lại cố định của Lần 0. Chưa có NHAT_KY_BUOI2.md: xem mục "Mất nhật ký buổi 2" trong lab_guide.md.');
}
const kq = spawnSync(process.execPath, [path.join(STARTER, 'kiem_thu', 'chay.js'), '0', dich], { encoding: 'utf8' });
const m = /# tests (\d+)\s+# pass (\d+)/.exec(kq.stdout || '');
console.log(`Test lần 0 trên điểm xuất phát: ${m ? `${m[2]}/${m[1]}` : 'không chạy được'}.`);
if (m && m[1] !== m[2]) console.log('Điểm xuất phát chưa qua hết test lần 0: ghi vào nhật ký; hỏi giảng viên có nên dùng bản dựng lại không.');
