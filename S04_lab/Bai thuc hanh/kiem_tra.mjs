// Kiểm repo nộp của lab Session 04 theo bằng chứng kiểm được trên repo (commit, git status, test, nhật ký, số liệu),
// không theo câu chữ hay mã agent sinh ra.
//
//   node kiem_tra.mjs todo-khung                              kiểm repo lab (phần Bắt buộc)
//   node kiem_tra.mjs so-sanh todo-khung                      in bảng số liệu buổi 2 và buổi 4 để chép vào SO_SANH.md
//   node kiem_tra.mjs phan-bien phan_bien_ma_ai/todo-ai       kiểm repo bài phản biện
//   node kiem_tra.mjs so-sanh todo-khung todo-checklist       số liệu cho phần Nâng cao (thêm cột có checklist)
//   node kiem_tra.mjs checklist todo-checklist todo-khung     kiểm repo phần Nâng cao
//
// Đứng trong thư mục chứa kiem_tra.mjs (thư mục starter, phan_bien_ma_ai nằm cạnh nó). Không sửa tệp này.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { builtinModules } from 'node:module';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const DAY = path.dirname(fileURLToPath(import.meta.url));
const CHAY_TEST = path.join(DAY, 'starter', 'kiem_thu', 'chay.js');
const LENH_CU = path.join(DAY, 'starter', 'lenh_cu.js');
const HOP_DONG_GOC = path.join(DAY, 'starter', 'mau_repo', 'HOP_DONG.md');
const TEST_THEM_PB = ['clear.test.js', 'due.test.js'].map(t => path.join(DAY, 'phan_bien_ma_ai', 'kiem_thu', t));
export const SO_TEST = { 0: 8, 1: 4, 2: 7, 3: 6, 4: 3, 5: 4 };
export const NHAN_KHUNG = ['Mục tiêu', 'Bối cảnh', 'Ràng buộc', 'Tiêu chí hoàn thành'];

// ---------- git ----------
export function git(repo, args, nhiPhan = false) {
  return execFileSync('git', ['-c', 'core.quotepath=false', ...args], {
    cwd: repo, encoding: nhiPhan ? 'buffer' : 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 * 1024 * 1024,
  });
}

export function laRepo(repo) {
  try {
    return fs.existsSync(path.join(repo, '.git')) && git(repo, ['rev-parse', '--is-inside-work-tree']).trim() === 'true';
  } catch { return false; }
}

// Commit từ cũ đến mới (theo nhánh đang đứng, chỉ đi theo cha thứ nhất).
export function cacCommit(repo) {
  const ra = git(repo, ['log', '--first-parent', '--reverse', '--format=%H%x1f%s']).trim();
  if (!ra) return [];
  return ra.split('\n').map(d => { const [sha, tieuDe] = d.split('\x1f'); return { sha, tieuDe: (tieuDe || '').normalize('NFC') }; });
}

export const cacTep = (repo, sha) => git(repo, ['ls-tree', '-r', '--name-only', sha]).split('\n').filter(Boolean);
export function docTep(repo, sha, tep) {
  try { return git(repo, ['show', `${sha}:${tep}`]).normalize('NFC'); } catch { return null; }
}
export const tepDoi = (repo, a, b) => git(repo, ['diff', '--name-only', a, b]).split('\n').filter(Boolean);

// Chép cây thư mục của một commit ra thư mục tạm (không đụng tới repo).
export function xuatCommit(repo, sha) {
  const tam = fs.mkdtempSync(path.join(os.tmpdir(), 'kiem-repo-'));
  for (const tep of cacTep(repo, sha)) {
    const dich = path.join(tam, tep);
    fs.mkdirSync(path.dirname(dich), { recursive: true });
    fs.writeFileSync(dich, git(repo, ['show', `${sha}:${tep}`], true));
  }
  return tam;
}

const binhThuong = s => (s || '').replace(/\r\n/g, '\n').trim();

// ---------- test, lệnh cũ ----------
export function chayTest(repo, sha, toi = 3, them = []) {
  const tam = xuatCommit(repo, sha);
  try {
    const kq = spawnSync(process.execPath, [CHAY_TEST, String(toi), tam], {
      encoding: 'utf8', env: { ...process.env, TODO_TEST_THEM: them.join(path.delimiter) }, timeout: 300000,
    });
    const raw = kq.stdout || '';
    const theoLan = new Map();
    for (const m of raw.matchAll(/^(ok|not ok) \d+ - (\d)\.\d+/gm)) {
      const lan = Number(m[2]);
      const [q, t] = theoLan.get(lan) || [0, 0];
      theoLan.set(lan, [q + (m[1] === 'ok' ? 1 : 0), t + 1]);
    }
    const tong = /# tests (\d+)\s+# pass (\d+)/.exec(raw);
    return { theoLan, qua: tong ? Number(tong[2]) : 0, soTest: tong ? Number(tong[1]) : 0, raw };
  } finally {
    fs.rmSync(tam, { recursive: true, force: true });
  }
}

// Kết quả kịch bản lệnh cũ k trên cây của một commit (chuỗi, giống nội dung tệp bản lưu).
export function chayLenhCu(repo, sha, k) {
  const tam = xuatCommit(repo, sha);
  const tep = path.join(tam, '..', `${path.basename(tam)}-ban-luu.txt`);
  try {
    spawnSync(process.execPath, [LENH_CU, String(k), '--luu', tep, tam], { encoding: 'utf8', timeout: 120000 });
    return fs.existsSync(tep) ? fs.readFileSync(tep, 'utf8') : '';
  } finally {
    fs.rmSync(tam, { recursive: true, force: true });
    fs.rmSync(tep, { force: true });
  }
}

// ---------- bảng Markdown ----------
function tachO(dong) {
  const o = [];
  let cur = '';
  let trongMa = false;
  const s = dong.trim().replace(/^\|/, '').replace(/\|$/, '');
  for (const c of s) {
    if (c === '`') trongMa = !trongMa;
    if (c === '|' && !trongMa) { o.push(cur.trim()); cur = ''; } else cur += c;
  }
  o.push(cur.trim());
  return o;
}

// Lấy các dòng của bảng có tiêu đề cột đầu tiên đúng bằng `cotDau`.
export function docBang(md, cotDau) {
  const dong = (md || '').replace(/\r\n/g, '\n').normalize('NFC').split('\n');
  for (let i = 0; i < dong.length - 1; i++) {
    if (!dong[i].trim().startsWith('|')) continue;
    const dau = tachO(dong[i]);
    if (dau[0] !== cotDau || !/^\|?\s*:?-{3,}/.test(dong[i + 1].trim())) continue;
    const hang = [];
    for (let j = i + 2; j < dong.length && dong[j].trim().startsWith('|'); j++) hang.push(tachO(dong[j]));
    return { dau, hang };
  }
  return null;
}

const daDien = o => o !== '' && o.replace(/\.\.\./g, '').trim() !== '';
export const hangDaDien = (h, soCot) => h.length >= soCot && h.slice(0, soCot).every(daDien);
const coLenh = o => /`[^`]+`/.test(o);
const lanCua = o => Number((/[0-3]/.exec(o) || [])[0]);

// ---------- yêu cầu theo khung (YEU_CAU.md) ----------
// Trả về { cau, khoi, phan: {nhãn: nội dung} } cho mục "## Lần k".
export function docKhung(md, k) {
  const van = (md || '').replace(/\r\n/g, '\n').normalize('NFC');
  const muc = van.split(/^## /m).find(p => new RegExp(`^L(?:ầ|a)n\\s*${k}\\b`, 'i').test(p));
  if (!muc) return null;
  const cau = ((/^- Câu buổi 2 đã gửi:[ \t]*(.*)$/m.exec(muc) || [])[1] || '').trim();
  const khoi = (/```text\n([\s\S]*?)```/.exec(muc) || [])[1] ?? null;
  const phan = {};
  if (khoi !== null) {
    let hienTai = null;
    for (const dong of khoi.split('\n')) {
      const nhan = NHAN_KHUNG.find(n => dong.trim().toLowerCase().startsWith(`${n.toLowerCase()}:`));
      if (nhan) { hienTai = nhan; phan[nhan] = dong.trim().slice(nhan.length + 1).trim(); } else if (hienTai) phan[hienTai] += `\n${dong.trim()}`;
    }
  }
  return { cau, khoi, phan };
}
const coNoiDung = s => (s || '').replace(/\.\.\.|^-\s*$/gm, '').replace(/[\s-]/g, '').length >= 3;
const soLenhTieuChi = s => (s || '').split('\n').filter(d => /\b(node|git)\s+\S+/.test(d)).length;

// ---------- đếm số liệu từ nhật ký (cùng cách đếm của buổi 2) ----------
function soDau(o) {
  const m = /\d+/.exec(o || '');
  return m ? Number(m[0]) : null;
}
function testDo(o) {
  const s = o || '';
  let m = /(\d+)\s*\/\s*(\d+)/.exec(s);
  if (m) return Number(m[2]) - Number(m[1]);
  const p = /pass\D*(\d+)/i.exec(s);
  const t = /tests\D*(\d+)/i.exec(s);
  return p && t ? Number(t[1]) - Number(p[1]) : null;
}

export function demNhatKy(md) {
  const bang = docBang(md, 'Lần giao việc');
  const hang = bang ? bang.hang.filter(h => hangDaDien(h, 4)) : [];
  const soLieu = docBang(md, 'Lần');
  const hangSo = soLieu ? soLieu.hang.filter(h => hangDaDien(h, 6)) : [];
  const lan = {};
  for (const k of [1, 2, 3]) {
    const r = hangSo.find(h => lanCua(h[0]) === k);
    lan[k] = {
      choHong: hang.filter(h => lanCua(h[0]) === k && /^(sửa|quay lui)/i.test(h[3])).length,
      testDo: r ? testDo(r[2]) : null,
      luotGui: r ? soDau(r[4]) : null,
      quayLui: r ? soDau(r[5]) : null,
    };
  }
  const cong = key => ([1, 2, 3].some(k => lan[k][key] === null) ? null : [1, 2, 3].reduce((a, k) => a + lan[k][key], 0));
  return {
    lan,
    choHong: cong('choHong'),
    testDo: cong('testDo'),
    luotGui: cong('luotGui'),
    quayLui: cong('quayLui'),
    baoXongKhiDo: [1, 2, 3].some(k => lan[k].testDo === null) ? null : [1, 2, 3].filter(k => lan[k].testDo > 0).length,
  };
}

export function dongSoSanh(d) {
  const v = x => (x === null || x === undefined ? 'không đọc được' : String(x));
  return [
    ['Chỗ hỏng, lần 1', v(d.lan[1].choHong)], ['Chỗ hỏng, lần 2', v(d.lan[2].choHong)], ['Chỗ hỏng, lần 3', v(d.lan[3].choHong)],
    ['Chỗ hỏng, cộng', v(d.choHong)],
    ['Test đỏ ngay sau khi agent xong, lần 1', v(d.lan[1].testDo)], ['Test đỏ ngay sau khi agent xong, lần 2', v(d.lan[2].testDo)],
    ['Test đỏ ngay sau khi agent xong, lần 3', v(d.lan[3].testDo)], ['Test đỏ ngay sau khi agent xong, cộng', v(d.testDo)],
    ['Lượt gửi cho agent, cộng', v(d.luotGui)], ['Lần quay lui, cộng', v(d.quayLui)],
    ['Lần agent báo xong khi test còn đỏ', v(d.baoXongKhiDo)],
  ];
}
const TIEU_CHI = dongSoSanh(demNhatKy('')).map(d => d[0]);

// Đọc bảng số liệu của SO_SANH.md: tiêu chí -> các cột sau cột đầu.
function docBangSoSanh(md) {
  const bang = docBang(md, 'Tiêu chí (đếm như buổi 2)');
  if (!bang) return null;
  const theo = new Map();
  for (const h of bang.hang) theo.set(h[0].replace(/\s+/g, ' ').trim().toLowerCase(), h.slice(1).map(o => o.replace(/`/g, '').trim().toLowerCase()));
  return theo;
}
function soKhop(theo, cot, cacSo) {
  const lech = [];
  TIEU_CHI.forEach((t, i) => {
    const o = theo.get(t.toLowerCase());
    const ghi = o ? o[cot] : undefined;
    if (ghi !== cacSo[i][1]) lech.push(`${t}: ghi "${ghi ?? '(không có dòng)'}", đếm được ${cacSo[i][1]}`);
  });
  return lech;
}
function ketLuan(md) {
  const van = (md || '').replace(/\r\n/g, '\n').normalize('NFC');
  const muc = (/^## \d*\.?\s*Kết luận[^\n]*\n([\s\S]*?)(?=^## |$(?![\s\S]))/m.exec(van) || [])[1] || '';
  return muc.split('\n').filter(d => /^\s*[-*]\s+/.test(d) && daDien(d.replace(/^\s*[-*]\s+/, '')) && /\d/.test(d));
}

// ---------- in kết quả ----------
export class BaoCao {
  constructor(tieuDe) { this.tieuDe = tieuDe; this.muc = []; this.thongTin = []; }
  kiem(dat, ten, goiY = '') { this.muc.push({ dat: !!dat, ten, goiY }); return !!dat; }
  ghi(dong) { this.thongTin.push(dong); }
  in() {
    console.log(this.tieuDe);
    for (const m of this.muc) {
      console.log(`  ${m.dat ? 'Đạt     ' : 'Chưa đạt'}  ${m.ten}`);
      if (!m.dat && m.goiY) console.log(`            ${m.goiY}`);
    }
    const dat = this.muc.filter(m => m.dat).length;
    console.log(`Kết quả: ${dat}/${this.muc.length} mục đạt.`);
    if (this.thongTin.length) {
      console.log('Thông tin thêm (không tính vào số mục):');
      for (const d of this.thongTin) console.log(`  ${d}`);
    }
    return dat === this.muc.length ? 0 : 1;
  }
}

function khongGoiNgoai(repo, sha, bc) {
  const tep = cacTep(repo, sha);
  const pkg = tep.includes('package.json') ? docTep(repo, sha, 'package.json') : null;
  let phuThuoc = [];
  if (pkg) {
    try {
      const p = JSON.parse(pkg);
      phuThuoc = [...Object.keys(p.dependencies || {}), ...Object.keys(p.devDependencies || {})];
    } catch { phuThuoc = ['(package.json không đọc được)']; }
  }
  const coSan = new Set(builtinModules.flatMap(m => [m, `node:${m}`]));
  const ngoai = new Set();
  for (const t of tep.filter(t => /\.(c|m)?js$/.test(t))) {
    const ma = docTep(repo, sha, t) || '';
    for (const m of ma.matchAll(/(?:require\(\s*|from\s+|import\s*\(\s*)['"]([^'"]+)['"]/g)) {
      const ten = m[1];
      if (ten.startsWith('.') || ten.startsWith('/')) continue;
      if (!coSan.has(ten) && !coSan.has(ten.split('/')[0])) ngoai.add(ten);
    }
  }
  const coNodeModules = tep.some(t => t.startsWith('node_modules/'));
  bc.kiem(phuThuoc.length === 0 && ngoai.size === 0 && !coNodeModules,
    'Không dùng gói npm ngoài (package.json không có dependencies, mã chỉ require mô-đun có sẵn của Node)',
    `Thấy: ${[...phuThuoc, ...ngoai, ...(coNodeModules ? ['node_modules/'] : [])].join(', ')}.`);
}

function hopDongGiuNguyen(repo, sha, bc, ten) {
  const goc = binhThuong(fs.readFileSync(HOP_DONG_GOC, 'utf8'));
  return bc.kiem(binhThuong(docTep(repo, sha, 'HOP_DONG.md')) === goc, ten,
    'So với starter/mau_repo/HOP_DONG.md. Hợp đồng là của chị Linh, agent và bạn không sửa tệp này.');
}

function statusSach(repo, bc) {
  const st = git(repo, ['status', '--porcelain']).trim();
  return bc.kiem(st === '', '`git status` sạch: mọi thay đổi đã commit', `Còn: ${st.split('\n').slice(0, 5).join('; ')}`);
}

// ---------- kiểm repo lab ----------
// tuyChon.checklist: đường dẫn repo todo-khung khi kiểm repo phần Nâng cao (có checklist).
export function kiemLab(repo, bc, tuyChon = {}) {
  if (!bc.kiem(laRepo(repo), 'Thư mục là một repo git', `Không thấy repo git ở ${repo}. Dựng bằng: node starter/tao_repo.js`)) return bc;
  const commit = cacCommit(repo);
  if (!bc.kiem(commit.length >= 2, `Có ít nhất 2 commit (đang có ${commit.length})`)) return bc;
  const [c0, c1] = commit;
  const tepDau = cacTep(repo, c0.sha);
  bc.kiem(c0.tieuDe.startsWith('Chuẩn bị') && !tepDau.some(t => t.endsWith('.js'))
    && ['HOP_DONG.md', 'NHAT_KY.md', 'YEU_CAU.md', '.gitignore'].every(t => tepDau.includes(t))
    && /^Lần 0: điểm xuất phát/.test(c1.tieuDe) && cacTep(repo, c1.sha).includes('todo.js'),
  'Hai commit đầu do tao_repo.js dựng còn nguyên ("Chuẩn bị", "Lần 0: điểm xuất phát")',
  'Không sửa hai commit đầu; dựng lại bằng node starter/tao_repo.js nếu lỡ xóa.');

  const viTri = {};
  commit.forEach((c, i) => {
    let m = /^y(?:ê|e)u c(?:ầ|a)u l(?:ầ|a)n\s*([1-3])\b/i.exec(c.tieuDe);
    if (m && viTri[`y${m[1]}`] === undefined) viTri[`y${m[1]}`] = i;
    m = /^l(?:ầ|a)n\s*([1-3])\b/i.exec(c.tieuDe);
    if (m && viTri[`l${m[1]}`] === undefined) viTri[`l${m[1]}`] = i;
  });
  const thuTu = ['y1', 'l1', 'y2', 'l2', 'y3', 'l3'];
  const du = thuTu.every(t => viTri[t] !== undefined);
  bc.kiem(du && viTri.y1 > 1 && thuTu.every((t, i) => i === 0 || viTri[thuTu[i - 1]] < viTri[t]),
    'Có commit "Yêu cầu lần 1", "Lần 1", "Yêu cầu lần 2", "Lần 2", "Yêu cầu lần 3", "Lần 3" theo đúng thứ tự',
    `Thấy: ${thuTu.map(t => `${t[0] === 'y' ? 'Yêu cầu lần' : 'Lần'} ${t[1]}: ${viTri[t] === undefined ? 'không có' : `commit thứ ${viTri[t] + 1}`}`).join('; ')}.`);

  const yc = [1, 2, 3].map(k => (viTri[`y${k}`] === undefined ? null : commit[viTri[`y${k}`]]));
  const chiDoiMd = yc.map((c, i) => {
    if (!c) return `Yêu cầu lần ${i + 1}: không có commit`;
    const doi = tepDoi(repo, `${c.sha}~1`, c.sha);
    const ngoai = doi.filter(t => !['YEU_CAU.md', 'NHAT_KY.md'].includes(t));
    if (!doi.includes('YEU_CAU.md')) return `Yêu cầu lần ${i + 1}: không đổi YEU_CAU.md`;
    return ngoai.length ? `Yêu cầu lần ${i + 1}: đổi cả ${ngoai.join(', ')}` : null;
  }).filter(Boolean);
  bc.kiem(chiDoiMd.length === 0, 'Mỗi commit "Yêu cầu lần k" chỉ đổi YEU_CAU.md (và NHAT_KY.md): commit trước khi giao việc, chưa có mã',
    chiDoiMd.join('; '));

  // Khung lúc gửi: ở commit "Yêu cầu lần k"; thiếu commit đó thì đọc ở commit "Lần k" (mục thứ tự ở trên đã báo thiếu).
  const khungLuc = [1, 2, 3].map(k => {
    const c = yc[k - 1] || (viTri[`l${k}`] === undefined ? null : commit[viTri[`l${k}`]]);
    return c ? docKhung(docTep(repo, c.sha, 'YEU_CAU.md'), k) : null;
  });
  for (const k of [1, 2, 3]) {
    const kh = khungLuc[k - 1];
    const thieu = kh ? NHAN_KHUNG.filter(n => !coNoiDung(kh.phan[n])) : NHAN_KHUNG;
    bc.kiem(kh && kh.khoi !== null && thieu.length === 0,
      `Khung lần ${k} ở commit "Yêu cầu lần ${k}": đủ bốn phần đã điền`,
      !kh ? `Không thấy mục "## Lần ${k}" hoặc chưa có commit "Yêu cầu lần ${k}".` : kh.khoi === null ? 'Không thấy khối ```text của lần này.' : `Phần còn trống: ${thieu.join(', ')}.`);
  }
  const itLenh = [1, 2, 3].filter(k => !khungLuc[k - 1] || soLenhTieuChi(khungLuc[k - 1].phan['Tiêu chí hoàn thành']) < 2);
  bc.kiem(itLenh.length === 0, 'Tiêu chí hoàn thành của mỗi lần có ít nhất 2 lệnh kiểm (node ... hoặc git ...) kèm kết quả',
    `Lần chưa đủ: ${itLenh.join(', ')}.`);
  const thieuCau = [1, 2, 3].filter(k => !khungLuc[k - 1] || !coNoiDung(khungLuc[k - 1].cau));
  bc.kiem(thieuCau.length === 0, 'Mỗi lần đã ghi câu yêu cầu đã gửi ở buổi 2', `Lần còn trống dòng "Câu buổi 2 đã gửi": ${thieuCau.join(', ')}.`);

  statusSach(repo, bc);
  const head = commit[commit.length - 1].sha;
  const khungCuoi = [1, 2, 3].map(k => docKhung(docTep(repo, head, 'YEU_CAU.md'), k));
  const doiKhung = [1, 2, 3].filter(k => !khungLuc[k - 1] || !khungCuoi[k - 1] || binhThuong(khungLuc[k - 1].khoi) !== binhThuong(khungCuoi[k - 1].khoi));
  bc.kiem(doiKhung.length === 0, 'Khối khung của mỗi lần giữ nguyên sau khi commit "Yêu cầu lần k" (đúng câu đã gửi)',
    `Lần có khối khung bị sửa sau khi gửi: ${doiKhung.join(', ')}. Câu sửa gửi thêm ghi vào nhật ký, không sửa khối đã gửi.`);

  hopDongGiuNguyen(repo, head, bc, 'HOP_DONG.md ở commit cuối giống bản phát');
  bc.kiem(!cacTep(repo, head).includes('todos.json'), 'todos.json (dữ liệu) không nằm trong commit', 'Tệp dữ liệu phải nằm trong .gitignore.');
  khongGoiNgoai(repo, head, bc);

  const t = chayTest(repo, head, 3);
  for (const k of [0, 1, 2, 3]) {
    const [q, tong] = t.theoLan.get(k) || [0, SO_TEST[k]];
    bc.kiem(q === SO_TEST[k] && tong === SO_TEST[k], `Test lần ${k} ở commit cuối: ${q}/${SO_TEST[k]} qua`, `Chạy: node ../starter/kiem_thu/chay.js ${k}`);
  }

  const md = docTep(repo, head, 'NHAT_KY.md');
  if (!bc.kiem(md !== null, 'Có NHAT_KY.md ở commit cuối')) return bc;
  const bang = docBang(md, 'Lần giao việc');
  const hang = bang ? bang.hang.filter(h => hangDaDien(h, 4)) : [];
  const lanCo = new Set(hang.map(h => lanCua(h[0])));
  bc.kiem(hang.length >= 3 && [1, 2, 3].every(k => lanCo.has(k)), `Bảng nhật ký có dòng đã điền cho mỗi lần 1, 2, 3 (đang có ${hang.length} dòng)`,
    `Đang có các lần: ${[...lanCo].filter(k => k >= 1).sort().join(', ') || '(không có)'}. Dòng còn ô "..." chưa được tính.`);
  const sai = hang.filter(h => !/^(giữ|sửa|quay lui)/i.test(h[3]));
  bc.kiem(hang.length > 0 && sai.length === 0, 'Cột "Xử lý" của mọi dòng bắt đầu bằng Giữ, Sửa hoặc Quay lui',
    `Dòng chưa đúng: ${sai.map(h => h[3]).slice(0, 3).join(' | ')}`);
  const thieuLenh = hang.filter(h => !coLenh(h[2]));
  bc.kiem(hang.length > 0 && thieuLenh.length === 0, 'Cột "Bằng chứng" của mọi dòng có lệnh đã chạy (trong dấu backtick)',
    `Dòng thiếu lệnh: lần ${thieuLenh.map(h => h[0]).slice(0, 4).join(', ')}.`);
  const coNguon = re => new Set(hang.filter(h => re.test(h[2])).map(h => lanCua(h[0])));
  const coTest = coNguon(/chay\.js/);
  bc.kiem([1, 2, 3].every(k => coTest.has(k)), 'Mỗi lần giao việc có ít nhất một bằng chứng là lần chạy bộ test (chay.js)',
    `Lần có bằng chứng test: ${[...coTest].filter(k => k >= 1).sort().join(', ') || '(không có)'}.`);
  const coLenhCu = coNguon(/lenh_cu\.js/);
  bc.kiem([1, 2, 3].every(k => coLenhCu.has(k)), 'Mỗi lần giao việc có ít nhất một bằng chứng là lần chạy lệnh cũ (lenh_cu.js)',
    `Lần có bằng chứng lệnh cũ: ${[...coLenhCu].filter(k => k >= 1).sort().join(', ') || '(không có)'}.`);
  const soLieu = docBang(md, 'Lần');
  const hangSo = soLieu ? soLieu.hang.filter(h => hangDaDien(h, 6) && lanCua(h[0]) >= 1) : [];
  const docDuoc = hangSo.filter(h => testDo(h[2]) !== null);
  bc.kiem(hangSo.length >= 3 && docDuoc.length >= 3, `Bảng số liệu điền đủ lần 1, 2, 3, cột test dạng qua/tổng (đang có ${docDuoc.length})`);

  if (tuyChon.checklist !== undefined) kiemChecklist(repo, head, khungLuc, bc, tuyChon.checklist, md);
  else kiemSoSanh(repo, head, md, bc);

  for (let i = 2; i < commit.length; i++) {
    const doi = tepDoi(repo, commit[i - 1].sha, commit[i].sha);
    bc.ghi(`${commit[i].sha.slice(0, 7)} "${commit[i].tieuDe}": ${doi.length} tệp đổi (${doi.join(', ')})`);
  }
  return bc;
}

function kiemSoSanh(repo, head, md, bc) {
  const md2 = docTep(repo, head, 'NHAT_KY_BUOI2.md');
  bc.kiem(md2 !== null, 'Có NHAT_KY_BUOI2.md ở commit cuối (nhật ký buổi 2, hoặc nhật ký chạy lại câu một dòng)',
    'tao_repo.js chép tệp này từ repo buổi 2. Mất nhật ký buổi 2: xem mục "Mất nhật ký buổi 2" trong lab_guide.md.');
  const ss = docTep(repo, head, 'SO_SANH.md');
  const theo = docBangSoSanh(ss);
  const daDu = theo && TIEU_CHI.every(t => { const o = theo.get(t.toLowerCase()); return o && o.length >= 2 && daDien(o[0]) && daDien(o[1]); });
  bc.kiem(daDu, 'SO_SANH.md: bảng số liệu điền đủ 11 dòng, hai cột Buổi 2 và Buổi 4', 'Chép số từ: node kiem_tra.mjs so-sanh todo-khung');
  const lech = theo ? [...soKhop(theo, 0, dongSoSanh(demNhatKy(md2 || ''))), ...soKhop(theo, 1, dongSoSanh(demNhatKy(md)))] : ['chưa có bảng'];
  bc.kiem(daDu && md2 !== null && lech.length === 0, 'Số trong SO_SANH.md khớp số đếm lại từ NHAT_KY_BUOI2.md và NHAT_KY.md',
    lech.slice(0, 3).join('; '));
  const d2 = demNhatKy(md2 || '');
  const d4 = demNhatKy(md);
  const canDong = Math.min(2, (d2.choHong || 0) + (d4.choHong || 0));
  const tung = docBang(ss, 'Chỗ hỏng (buổi, lần, điều thấy)');
  const dongTung = tung ? tung.hang.filter(h => hangDaDien(h, 3)).length : 0;
  bc.kiem(dongTung >= canDong, `SO_SANH.md: bảng từng chỗ hỏng có ít nhất ${canDong} dòng đã điền (đang có ${dongTung})`);
  const kl = ketLuan(ss);
  bc.kiem(kl.length >= 3, `SO_SANH.md: phần kết luận có ít nhất 3 câu dẫn số (đang có ${kl.length})`, 'Mỗi câu một gạch đầu dòng, có ít nhất một con số.');
}

// Phần Nâng cao: khung có checklist để agent tự kiểm, so với repo todo-khung.
function kiemChecklist(repo, head, khungLuc, bc, repoKhung, md) {
  const kemCheck = [1, 2, 3].filter(k => {
    const tc = (khungLuc[k - 1] && khungLuc[k - 1].phan['Tiêu chí hoàn thành']) || '';
    const dong = tc.split('\n').filter(d => /^-\s*\[ \]/.test(d.trim()) && /\b(node|git)\s+\S+/.test(d));
    return dong.length < 3 || !/trước khi báo xong/i.test(khungLuc[k - 1].khoi || '');
  });
  bc.kiem(kemCheck.length === 0, 'Tiêu chí hoàn thành mỗi lần là checklist: ít nhất 3 dòng "- [ ]" có lệnh kiểm, có câu yêu cầu agent tự chạy trước khi báo xong',
    `Lần chưa đủ: ${kemCheck.join(', ')}.`);
  const khung = repoKhung && laRepo(repoKhung) ? repoKhung : null;
  const mdKhung = khung ? docTep(khung, cacCommit(khung).at(-1).sha, 'NHAT_KY.md') : null;
  const md2 = docTep(repo, head, 'NHAT_KY_BUOI2.md');
  const ss = docTep(repo, head, 'SO_SANH_CHECKLIST.md');
  const theo = docBangSoSanh(ss);
  const lech = !theo || !mdKhung ? [!mdKhung ? 'không đọc được NHAT_KY.md của repo todo-khung (ghi đường dẫn sau tên repo)' : 'chưa có bảng']
    : [...soKhop(theo, 0, dongSoSanh(demNhatKy(md2 || ''))), ...soKhop(theo, 1, dongSoSanh(demNhatKy(mdKhung))), ...soKhop(theo, 2, dongSoSanh(demNhatKy(md)))];
  bc.kiem(lech.length === 0, 'SO_SANH_CHECKLIST.md: số ba cột (buổi 2, không checklist, có checklist) khớp số đếm lại từ ba nhật ký',
    lech.slice(0, 3).join('; '));
  const kl = ketLuan(ss);
  bc.kiem(kl.length >= 3, `SO_SANH_CHECKLIST.md: phần kết luận có ít nhất 3 câu dẫn số (đang có ${kl.length})`);
}

// ---------- kiểm repo phản biện ----------
export const TIEU_DE_AGENT = 'Thêm lệnh due đặt hoặc đổi hạn';
export const TIEU_DE_DA_DUYET = 'Lần 0 đến 3 và clear: đã duyệt, 28/28 test';
const NGUON = [['Test', /^test/i], ['Diff', /^diff/i], ['Chạy ứng dụng', /^chạy (ứng dụng|app)/i]];

export function kiemPhanBien(repo, bc) {
  if (!bc.kiem(laRepo(repo), 'Thư mục là một repo git', `Không thấy repo git ở ${repo}. Dựng bằng: node tao_repo.js`)) return null;
  const commit = cacCommit(repo);
  const viTriAgent = commit.findIndex(c => c.tieuDe === TIEU_DE_AGENT);
  bc.kiem(viTriAgent === 2 && commit[0].tieuDe.startsWith('Chuẩn bị') && commit[1].tieuDe === TIEU_DE_DA_DUYET,
    'Ba commit đầu do tao_repo.js dựng còn nguyên', 'Không sửa lịch sử cũ; bản sửa nằm ở commit mới.');
  bc.kiem(viTriAgent !== -1 && commit.length > viTriAgent + 1, 'Có commit bản sửa sau commit của agent', 'Sửa xong thì git add, git commit.');
  statusSach(repo, bc);
  const head = commit[commit.length - 1].sha;
  const daDuyet = commit.find(c => c.tieuDe === TIEU_DE_DA_DUYET);
  hopDongGiuNguyen(repo, head, bc, 'HOP_DONG.md giữ nguyên');
  khongGoiNgoai(repo, head, bc);
  const t = chayTest(repo, head, 3, TEST_THEM_PB);
  bc.kiem(t.soTest === 32 && t.qua === 32, `Tiêu chí của Nam: bộ test phản biện ở commit cuối ${t.qua}/32 qua`, 'Chạy: node ../chay_test.js');
  const giong = daDuyet ? chayLenhCu(repo, head, 4) === chayLenhCu(repo, daDuyet.sha, 4) : false;
  bc.kiem(giong, 'Tiêu chí của Nam: lệnh cũ cho kết quả như bản đã duyệt (lenh_cu.js 4)',
    'Chạy: node ../../starter/lenh_cu.js 4 --so ../ban_luu_da_duyet.txt');
  const doi = daDuyet ? tepDoi(repo, daDuyet.sha, head).filter(f => f !== 'NHAT_KY.md') : [];
  const ngoai = doi.filter(f => !['todo.js', 'src/tasks.js'].includes(f));
  bc.kiem(daDuyet && ngoai.length === 0, 'Tiêu chí của Nam: so với bản đã duyệt chỉ todo.js, src/tasks.js đổi (ngoài NHAT_KY.md)',
    `Còn khác bản đã duyệt: ${ngoai.join(', ')}. Xem: git diff --stat HEAD~1`);

  const md = docTep(repo, head, 'NHAT_KY.md');
  if (!bc.kiem(md !== null, 'Có NHAT_KY.md trong commit cuối', 'Chép phan_bien_ma_ai/NHAT_KY.md vào todo-ai, điền rồi commit.')) return { commit, head, md: null, hang: [] };
  const bang = docBang(md, 'Đoạn mã (tệp, dòng)');
  const hang = bang ? bang.hang.filter(h => hangDaDien(h, 5)) : [];
  bc.kiem(hang.length >= 6, `Nhật ký có ít nhất 6 dòng đã điền (đang có ${hang.length})`);
  bc.kiem(hang.filter(h => /^giữ/i.test(h[2])).length >= 2, 'Có ít nhất 2 dòng "Giữ"');
  const sai = hang.filter(h => !/^(giữ|sửa|loại bỏ)/i.test(h[2]));
  bc.kiem(hang.length > 0 && sai.length === 0, 'Cột "Quyết định" của mọi dòng là Giữ, Sửa hoặc Loại bỏ', `Dòng chưa đúng: ${sai.map(h => h[2]).slice(0, 3).join(' | ')}`);
  bc.kiem(hang.length > 0 && hang.every(h => coLenh(h[4])), 'Cột "Bằng chứng" của mọi dòng có lệnh đã chạy (trong dấu backtick)');
  const thieuNguon = NGUON.filter(([, re]) => !hang.some(h => re.test(h[1]))).map(([ten]) => ten);
  bc.kiem(hang.length > 0 && thieuNguon.length === 0, 'Đủ ba nguồn bằng chứng: mỗi nguồn Test, Diff, Chạy ứng dụng có ít nhất một dòng',
    `Còn thiếu: ${thieuNguon.join(', ')}.`);
  const dau = md.normalize('NFC');
  const dongDau = ['Lời báo của agent', 'Lệnh agent đã chạy', 'Test trước khi sửa', 'Lệnh cũ trước khi sửa', 'Test sau khi sửa', 'Lệnh cũ sau khi sửa'];
  const chuaGhi = dongDau.filter(n => { const m = new RegExp(`^- ${n}[^:]*:(.*)$`, 'm').exec(dau); return !m || !daDien(m[1].replace(/`# (tests|pass|fail) \.\.\.`/g, '...')) || /\.\.\./.test(m[1]); });
  bc.kiem(chuaGhi.length === 0, 'Đã ghi lời báo của agent, lệnh agent đã chạy, test và lệnh cũ trước và sau khi sửa', `Dòng còn "...": ${chuaGhi.join(', ')}.`);
  return { commit, head, md, hang };
}

// ---------- so sánh (in bảng để chép) ----------
function soSanh(repoKhung, repoCheck) {
  const doc = (repo, tep) => (laRepo(repo) ? docTep(repo, cacCommit(repo).at(-1).sha, tep) : null);
  const md2 = doc(repoKhung, 'NHAT_KY_BUOI2.md');
  const md4 = doc(repoKhung, 'NHAT_KY.md');
  if (md4 === null) { console.log(`Không đọc được NHAT_KY.md ở commit cuối của ${repoKhung}.`); return 1; }
  console.log('Đếm như buổi 2: chỗ hỏng = dòng nhật ký có cột Xử lý bắt đầu bằng Sửa hoặc Quay lui; test đỏ = # tests - # pass ở cột');
  console.log('"Test ngay sau khi agent xong"; lượt gửi, quay lui lấy từ bảng số liệu. Đọc trên commit cuối của mỗi repo.');
  if (md2 === null) console.log(`Chưa có NHAT_KY_BUOI2.md trong ${repoKhung}: cột Buổi 2 sẽ là "không đọc được".`);
  const cot = [dongSoSanh(demNhatKy(md2 || '')), dongSoSanh(demNhatKy(md4))];
  const dau = ['Tiêu chí (đếm như buổi 2)', 'Buổi 2', repoCheck ? 'Buổi 4 không checklist' : 'Buổi 4'];
  if (repoCheck) {
    const mdC = doc(repoCheck, 'NHAT_KY.md');
    if (mdC === null) { console.log(`Không đọc được NHAT_KY.md ở commit cuối của ${repoCheck}.`); return 1; }
    cot.push(dongSoSanh(demNhatKy(mdC)));
    dau.push('Buổi 4 có checklist');
  }
  console.log(`\nChép bảng dưới vào ${repoCheck ? 'SO_SANH_CHECKLIST.md của repo có checklist' : 'mục 1 của SO_SANH.md'}:\n`);
  console.log(`| ${dau.join(' | ')} |`);
  console.log(`|${dau.map(() => '---').join('|')}|`);
  TIEU_CHI.forEach((t, i) => console.log(`| ${t} | ${cot.map(c => c[i][1]).join(' | ')} |`));
  return 0;
}

// ---------- chạy ----------
const laChinh = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (laChinh) {
  const [a, b, c] = process.argv.slice(2);
  let ma;
  if (a === 'so-sanh' && b) ma = soSanh(path.resolve(b), c ? path.resolve(c) : null);
  else if (a === 'phan-bien' && b) {
    const bc = new BaoCao(`Kiểm bài phản biện mã AI - repo: ${path.resolve(b)}`);
    kiemPhanBien(path.resolve(b), bc);
    ma = bc.in();
  } else if (a === 'checklist' && b) {
    const bc = new BaoCao(`Kiểm repo phần Nâng cao (có checklist) - repo: ${path.resolve(b)}`);
    kiemLab(path.resolve(b), bc, { checklist: c ? path.resolve(c) : null });
    ma = bc.in();
  } else if (a && !['so-sanh', 'phan-bien', 'checklist'].includes(a)) {
    const repo = path.resolve(a);
    const bc = new BaoCao(`Kiểm repo lab Session 04 - repo: ${repo}`);
    kiemLab(repo, bc);
    ma = bc.in();
  } else {
    console.log('Cách dùng: node kiem_tra.mjs <repo lab> | so-sanh <todo-khung> [todo-checklist] | phan-bien <todo-ai> | checklist <todo-checklist> <todo-khung>');
    ma = 2;
  }
  process.exit(ma);
}
