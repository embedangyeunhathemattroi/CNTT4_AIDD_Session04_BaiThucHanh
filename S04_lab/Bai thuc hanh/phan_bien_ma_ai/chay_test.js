// Chạy bộ test cho repo phản biện: 25 test của lab (lần 0 đến 3), 3 test của lệnh clear, 4 test của lệnh due.
// Đứng trong thư mục todo-ai rồi gõ:  node ../chay_test.js
// Không sửa tệp này.
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const app = path.resolve(process.argv[2] || process.cwd());
const them = ['clear.test.js', 'due.test.js'].map(t => path.join(__dirname, 'kiem_thu', t)).join(path.delimiter);
const kq = spawnSync(process.execPath, [path.join(__dirname, '..', 'starter', 'kiem_thu', 'chay.js'), '3', app], {
  env: { ...process.env, TODO_TEST_THEM: them },
  stdio: 'inherit',
});
process.exit(kq.status === null ? 1 : kq.status);
