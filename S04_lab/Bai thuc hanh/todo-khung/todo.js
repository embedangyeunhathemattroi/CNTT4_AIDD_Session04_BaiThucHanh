// App Todo dòng lệnh theo HOP_DONG.md: add, list, done.
// Bản dựng lại cố định của Lần 0 (người soạn viết, qua 8/8 test lần 0), dùng khi không còn repo buổi 2.
const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function load() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function save(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function realDate(text) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text || '');
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function add(args) {
  const words = [...args];
  let due = null;
  const at = words.indexOf('--due');
  if (at !== -1) {
    due = words[at + 1];
    if (due === undefined) fail('Thiếu ngày sau --due (dạng YYYY-MM-DD).');
    if (!realDate(due)) fail(`Ngày hạn không hợp lệ: "${due}".`);
    words.splice(at, 2);
  }
  const title = words.join(' ').trim();
  if (title === '') fail('Tên việc không được rỗng.');
  const data = load();
  const task = { id: data.nextId, title, done: false, due };
  data.tasks.push(task);
  data.nextId += 1;
  save(data);
  console.log(`Đã thêm #${task.id}: ${task.title}`);
}

function list() {
  const data = load();
  if (data.tasks.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  for (const t of [...data.tasks].sort((a, b) => a.id - b.id)) {
    console.log(`#${t.id} [${t.done ? 'x' : ' '}] ${t.title}${t.due ? ` (hạn ${t.due})` : ''}`);
  }
}

function done(args) {
  const text = args[0] || '';
  if (!/^\d+$/.test(text)) fail(`Số việc không hợp lệ: "${text}".`);
  const data = load();
  const task = data.tasks.find(t => t.id === Number(text));
  if (!task) fail(`Không có việc #${text}.`);
  task.done = true;
  save(data);
  console.log(`Đã xong #${task.id}: ${task.title}`);
}

function rename(args) {
  const text = args[0] || '';
  if (!/^\d+$/.test(text)) fail(`Số việc không hợp lệ: "${text}".`);
  const title = args.slice(1).join(' ').trim();
  if (title === '') fail('Tên việc không được rỗng.');
  const data = load();
  const task = data.tasks.find(t => t.id === Number(text));
  if (!task) fail(`Không có việc #${text}.`);
  task.title = title;
  save(data);
  console.log(`Đã đổi tên #${task.id}: ${task.title}`);
}

function deleteTask(args) {
  const text = args[0] || '';
  if (!/^\d+$/.test(text)) fail(`Số việc không hợp lệ: "${text}".`);
  const data = load();
  const task = data.tasks.find(t => t.id === Number(text));
  if (!task) fail(`Không có việc #${text}.`);
  data.tasks = data.tasks.filter(t => t.id !== task.id);
  save(data);
  console.log(`Đã xóa #${task.id}: ${task.title}`);
}

const [command, ...args] = process.argv.slice(2);
const commands = { add, list, done, rename, delete: deleteTask };
if (!commands[command]) {
  fail('Cách dùng: node todo.js add "<tên việc>" | list | done <số>');
}
commands[command](args);
