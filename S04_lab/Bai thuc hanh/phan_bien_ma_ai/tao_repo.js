// Dựng repo todo-ai cho bài phản biện mã AI. Đứng trong thư mục phan_bien_ma_ai rồi gõ:  node tao_repo.js
// Repo có 3 commit; commit cuối là phần agent làm theo yêu cầu của Nam (yeu_cau_cua_nam.txt, phien_agent.txt).
// Script cũng ghi ban_luu_da_duyet.txt: kết quả lệnh cũ trên bản đã duyệt (commit thứ hai). Không sửa tệp này.
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const day = __dirname;
const dich = path.resolve(process.argv[2] || path.join(day, 'todo-ai'));
const banLuu = path.join(path.dirname(dich), 'ban_luu_da_duyet.txt');
if (fs.existsSync(dich)) {
  console.log(`Đã có ${dich}. Muốn dựng lại từ đầu thì đổi tên hoặc xóa thư mục đó trước.`);
  process.exit(1);
}

function chep(nguon, toi) {
  for (const ten of fs.readdirSync(nguon)) {
    const a = path.join(nguon, ten);
    const b = path.join(toi, ten);
    if (fs.statSync(a).isDirectory()) {
      fs.mkdirSync(b, { recursive: true });
      chep(a, b);
    } else fs.copyFileSync(a, b);
  }
}

function git(args, nguoi, ngay) {
  const env = { ...process.env };
  if (nguoi) {
    Object.assign(env, {
      GIT_AUTHOR_NAME: nguoi, GIT_AUTHOR_EMAIL: 'khong-dung@vi-du.invalid', GIT_AUTHOR_DATE: ngay,
      GIT_COMMITTER_NAME: nguoi, GIT_COMMITTER_EMAIL: 'khong-dung@vi-du.invalid', GIT_COMMITTER_DATE: ngay,
    });
  }
  return execFileSync('git', ['-c', 'core.autocrlf=false', ...args], { cwd: dich, env, encoding: 'utf8' });
}

fs.mkdirSync(dich, { recursive: true });
git(['init', '-q', '-b', 'main']);
git(['config', 'core.autocrlf', 'false']);

fs.copyFileSync(path.join(day, '..', 'starter', 'mau_repo', 'HOP_DONG.md'), path.join(dich, 'HOP_DONG.md'));
fs.copyFileSync(path.join(day, '..', 'starter', 'mau_repo', '.gitignore'), path.join(dich, '.gitignore'));
git(['add', '.']);
git(['commit', '-q', '-m', 'Chuẩn bị: hợp đồng app Todo'], 'Nam', '2026-12-15T08:30:00+07:00');

chep(path.join(day, 'nguon', 'ban_da_duyet'), dich);
git(['add', '.']);
git(['commit', '-q', '-m', 'Lần 0 đến 3 và clear: đã duyệt, 28/28 test'], 'Nam', '2026-12-15T09:00:00+07:00');

execFileSync(process.execPath, [path.join(day, '..', 'starter', 'lenh_cu.js'), '4', '--luu', banLuu, dich], { stdio: 'ignore' });

chep(path.join(day, 'nguon', 'ban_agent'), dich);
git(['add', '.']);
git(['commit', '-q', '-m', 'Thêm lệnh due đặt hoặc đổi hạn', '-m',
  'Lệnh due <số> YYYY-MM-DD đặt hoặc đổi hạn của một việc; phần đọc ngày dùng chung với add --due.\nCác lệnh cũ giữ nguyên. Đã đạt đủ tiêu chí hoàn thành.'],
'Agent (minh họa)', '2026-12-15T09:20:00+07:00');

console.log(`Đã dựng repo ${dich}`);
console.log(`Đã ghi bản lưu lệnh cũ của bản đã duyệt: ${banLuu}`);
console.log(git(['log', '--oneline']).trim());
