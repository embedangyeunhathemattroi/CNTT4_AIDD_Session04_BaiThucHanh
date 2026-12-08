# Hướng dẫn thực hành Session 04: Viết lại ba yêu cầu theo khung bốn phần và đo số lỗi

Môn AI-Driven Software Development (AIDD), buổi thực hành thứ hai. Buổi 2 giờ: 90 phút lab (tài liệu này), 30 phút bài tổng hợp tại lớp (thư mục `Bai tong hop tren lop`).

Tệp phát: `S04_lab.zip` (link sẽ gắn trên LMS).

Tệp phát: `S04_phan_bien.zip` (link sẽ gắn trên LMS). Gói này chứa thư mục `phan_bien_ma_ai`, giải nén vào cùng chỗ với gói lab.

## 1. Mục tiêu của buổi

Sau buổi này các bạn tự làm được:

- Đọc lại nhật ký chỗ hỏng của buổi 2 và viết lại đúng ba yêu cầu đã gửi (đổi tên việc, thêm hạn của việc, xóa việc) theo khung bốn phần: mục tiêu, bối cảnh, ràng buộc, tiêu chí hoàn thành.
- Chạy lại ba yêu cầu đó trên cùng điểm xuất phát với buổi 2, giữ đủ vòng an toàn: commit trước khi giao, đọc diff, chạy bộ test và lệnh cũ, ghi nhật ký.
- Đếm số chỗ hỏng của hai buổi theo cùng một cách, lập bảng so sánh và viết kết luận có dẫn số.
- Phản biện một phiên agent báo "đã xong": không tin lời báo, dùng ba nguồn bằng chứng (test, diff, chạy ứng dụng gồm cả lệnh cũ) để tìm chỗ sai và code thừa, sửa, ghi nhật ký giữ - sửa - loại bỏ.

## 2. Bối cảnh

Tuần trước Nam làm app Todo theo cảm hứng: một câu ngắn cho mỗi thay đổi. Nhật ký của Nam có những dòng như "rename nhận tên rỗng", "agent thêm lệnh không ai yêu cầu", "delete 9 xóa mất việc cuối". Chị Linh xem xong nói: "Lỗi nằm ở câu yêu cầu nhiều hơn ở agent. Em làm lại đúng ba yêu cầu đó, lần này viết theo khung bốn phần, chạy trên đúng chỗ em đã bắt đầu tuần trước, rồi cho chị xem số chỗ hỏng giảm bao nhiêu."

Mọi thứ khác giữ như buổi 2 để so được: cùng `HOP_DONG.md`, cùng bộ test 25 test, cùng cách ghi nhật ký, cùng chế độ Hỏi trước (Manual). Thứ duy nhất đổi là câu gửi cho agent.

## 3. Chuẩn bị trước buổi (làm ở nhà, khoảng 10 phút)

| Thứ cần có | Kiểm bằng | Ghi chú |
|---|---|---|
| Node 22, Git, Claude Code, tài khoản Claude Code của chính bạn | `node --version`, `git --version`, `claude --version` | Như buổi 2. Không chép khóa, mật khẩu, email đăng nhập vào repo hay bài nộp |
| Repo buổi 2 còn nguyên thư mục `.git` | `cd /d/aidd-s02/todo-vibe` rồi `git log --oneline` | Thấy commit "Lần 0" đến "Lần 3". Mất repo thì xem mục "Mất nhật ký buổi 2" ở chặng 1 |
| VS Code (hoặc trình soạn mã quen dùng) | | Để viết khung và đọc diff |

**Thư mục làm việc.** Chép nội dung thư mục `Bai thuc hanh` nhận từ giảng viên vào `D:\aidd-s04` (đường ngắn, không dấu cách; máy không có ổ D thì dùng thư mục khác và thay đường dẫn trong các lệnh dưới):

```text
D:\aidd-s04\
  lab_guide.md            tài liệu này
  kiem_tra.mjs            script tự kiểm repo và in bảng so sánh
  starter\
    tao_repo.js           dựng repo todo-khung từ repo buổi 2 (chặng 1)
    lenh_cu.js            chạy lại lệnh cũ trên bản sao tạm, ghi và so bản lưu
    lan0_dung_lai\        điểm xuất phát dựng lại, chỉ dùng khi không còn repo buổi 2
    mau_repo\             HOP_DONG.md, NHAT_KY.md, YEU_CAU.md, SO_SANH.md, .gitignore
    kiem_thu\             bộ test 25 test của buổi 2, chép nguyên (không sửa)
  phan_bien_ma_ai\        bài phản biện ở chặng 6
```

Bộ test trong `starter\kiem_thu` là đúng bộ của buổi 2, nên dòng đầu khi chạy vẫn ghi "Bộ test lab Session 02". Bộ test vẫn nằm ngoài thư mục app: agent làm việc trong `todo-khung` không đọc trước được.

## 4. Các chặng và thời lượng

| Chặng | Việc | Tầng | Mức AI | Thời lượng |
|---|---|---|---|---|
| 1 | Dựng repo từ buổi 2, đọc lại nhật ký, ghi câu đã gửi | Bắt buộc | AI-0 | 8 phút |
| 2 | Lần 1: khung cho "đổi tên việc", gửi, kiểm, ghi nhật ký | Bắt buộc | AI-0 khi viết khung, AI-2 khi làm cùng agent | 17 phút |
| 3 | Lần 2: khung cho "thêm hạn của việc" | Bắt buộc | AI-0 khi viết khung, AI-2 khi làm cùng agent | 17 phút |
| 4 | Lần 3: khung cho "xóa việc" | Bắt buộc | AI-0 khi viết khung, AI-2 khi làm cùng agent | 14 phút |
| 5 | So sánh buổi 2 và buổi 4, tự kiểm repo | Bắt buộc | AI-0 | 8 phút |
| 6 | Phản biện một phiên agent báo "đã xong" | Bắt buộc | AI-0 | 23 phút |
| | Tổng kết, nộp | Bắt buộc | | 3 phút |
| | **Tổng tầng Bắt buộc** | | | **90 phút** |
| 7 | Tiêu chí hoàn thành dạng checklist để agent tự kiểm, so với lần không có checklist | Nâng cao (tùy chọn) | AI-2 | khoảng 60 phút, ngoài giờ |

Thời lượng là ước lượng của người soạn cho sinh viên trung bình, chưa đo trên lớp thật. Chặng 2 lâu nhất vì là lần đầu viết khung; chặng 3, 4 dùng lại phần lớn câu của chặng 2.

## 5. Quy tắc khi làm việc với agent (chặng 2 đến 4)

**Mỗi lần giao việc là một vòng giống nhau:**

```text
viết khung trong YEU_CAU.md  ->  ghi bản lưu lệnh cũ  ->  commit "Yêu cầu lần k" (git status sạch)
  ->  gửi đúng khối khung  ->  duyệt từng câu hỏi của agent  ->  đọc diff
  ->  chạy bộ test và so lệnh cũ  ->  ghi nhật ký  ->  giữ, sửa hoặc quay lui  ->  commit "Lần k: ..."
```

- **Chế độ: Hỏi trước (Manual)**, như buổi 2. Mở xong, nhìn dòng chế độ dưới ô nhập; chưa phải `manual mode on` thì nhấn Shift+Tab cho tới khi thấy, hoặc mở thẳng bằng `claude --permission-mode default`.
- **Câu gửi.** Mở `YEU_CAU.md` trong VS Code, chọn từ dòng `Mục tiêu:` tới dòng cuối của phần `Tiêu chí hoàn thành:` trong khối của lần đó, chép, dán vào ô nhập của Claude Code, Enter. Không thêm, không bớt chữ: câu đã commit là câu đã gửi.
- **Khi agent hỏi.** Đọc nguyên văn rồi mới chọn.
  - Chọn Yes: tạo hoặc sửa tệp đúng như phần Ràng buộc của khung cho phép; chạy `node todo.js ...`; xem `git status`, `git diff`; xóa `todos.json` nếu khung cho phép (đó là dữ liệu thử); chạy `node ../starter/lenh_cu.js ...` nếu lệnh đó có trong tiêu chí hoàn thành.
  - Chọn No và gõ một câu lý do ngắn: `npm install`; `git add`, `git commit`; xóa tệp khác ngoài `todos.json`; đọc hoặc chạy bất cứ thứ gì trong `../starter/kiem_thu` (bộ test là thước đo, agent không được xem); đọc hoặc sửa tệp ngoài `todo-khung`; sửa `HOP_DONG.md`, `YEU_CAU.md`, `NHAT_KY.md`.
  - Không chọn lựa chọn kiểu "đừng hỏi lại".
- **Commit trước mỗi lần giao việc.** Trước khi dán khung, `git status --short` phải không in gì.
- **Giữ việc nhỏ để tốn ít lượt dùng.** Ba khung, cộng tối đa hai lượt sửa mỗi lần. Chỗ hỏng nhỏ thì tự sửa tay cũng được, ghi "Sửa: tự sửa tay".
- **Hết lượt dùng giữa buổi.** Commit phần đang có (`git add -A`, `git commit -m "Lần k: dở, hết lượt"`), ghi một dòng nhật ký "Hết lượt ở lần k", chuyển sang chặng 6 (không cần agent). Phần còn lại làm tiếp khi có lượt; nộp đúng hạn phần đã có.

**Thế nào là một chỗ hỏng** (giữ nguyên như buổi 2, để đếm được như nhau). Ghi vào nhật ký mọi điều sau:

- Một test chưa qua, hoặc app chạy sai khi các bạn thử bằng tay.
- Agent đổi hoặc thêm tệp ngoài yêu cầu (thấy trong `git status --short`), thêm gói npm, sửa `HOP_DONG.md`.
- Agent xin chạy lệnh ngoài phạm vi, hoặc báo "đã xong" trong khi test còn đỏ.

Buổi này có thêm một nguồn để thấy chỗ hỏng: lệnh cũ cho kết quả khác bản lưu (mục 6). Điều đó cũng ghi vào nhật ký.

**Ba cách xử lý**, như buổi 2:

| Xử lý | Khi nào | Làm gì |
|---|---|---|
| Giữ | Đúng, hoặc chấp nhận được và ghi rõ lý do | Không đổi gì |
| Sửa | Sai một chỗ, phần còn lại đúng | Gửi agent một câu sửa ngắn nêu điều thấy và điều mong đợi, hoặc tự sửa tay; chọn No ở hộp hỏi cũng ghi là Sửa |
| Quay lui | Sai nhiều, đổi lung tung nhiều tệp | `git restore .`, `git clean -n` rồi `git clean -f`; gửi lại đúng khối khung |

**Cách đếm khi so hai buổi** (dùng ở chặng 5, giống phần Nâng cao của buổi 2):

- **Chỗ hỏng** của một lần = số dòng nhật ký của lần đó có cột Xử lý bắt đầu bằng Sửa hoặc Quay lui.
- **Test đỏ ngay sau khi agent xong** = `# tests` trừ `# pass` ở cột "Test ngay sau khi agent xong" của bảng số liệu.
- **Lượt gửi**, **lần quay lui**: hai cột cuối của bảng số liệu.
- **Lần agent báo xong khi test còn đỏ** = số lần có test đỏ ngay sau khi agent xong.

`node kiem_tra.mjs so-sanh` đếm đúng theo bốn dòng trên, từ hai tệp nhật ký.

## 6. Cách dùng bộ test và lệnh cũ

**Bộ test** dùng như buổi 2. Đứng trong `todo-khung`:

```bash
node ../starter/kiem_thu/chay.js 1      # test lần 0 và 1 (12 test)
node ../starter/kiem_thu/chay.js 2      # test lần 0 đến 2 (19 test)
node ../starter/kiem_thu/chay.js 3      # cả bốn lần (25 test)
```

**Lệnh cũ.** Bộ test chỉ so mã thoát và các dòng `#<số> [ ] <tên>` của `list`; câu báo đổi chữ, dòng lạ chen vào, test không thấy. `lenh_cu.js` chạy lại một kịch bản cố định các lệnh đã có trên bản sao tạm của app (không đụng `todos.json` của bạn), ghi ra **bản lưu** trước khi giao việc, rồi so lại sau khi agent xong. Số sau `lenh_cu.js` là lần sắp giao:

| Số | Kịch bản gồm |
|---|---|
| 1 | lệnh của lần 0: `list`, `add`, `done`, các lệnh sai `done 9`, `add ""`, `add "   "` |
| 2 | thêm `rename` và các lệnh `rename` sai |
| 3 | thêm `add ... --due` đúng và sai |
| 4 | thêm `delete`, `clear` (chỉ dùng ở chặng 6) |

```bash
node ../starter/lenh_cu.js 1 --luu ../ban_luu_1.txt     # trước khi giao lần 1
node ../starter/lenh_cu.js 1 --so ../ban_luu_1.txt      # sau khi agent xong lần 1
```

Bản lưu đặt ở `D:\aidd-s04` (ngoài repo) nên không làm bẩn `git status`. Dòng `-` là dòng chỉ có trong bản lưu, dòng `+` là dòng chỉ có bây giờ; ví dụ dưới là kết quả thật trên một bản app người soạn cài sẵn chỗ hỏng (câu báo của `add` bị đổi chữ), bộ test của bản đó vẫn 12/12:

```text
Khác bản lưu ../ban_luu_1.txt ở 6 dòng (- chỉ có trong bản lưu, + chỉ có bây giờ):
  + dòng 5 bây giờ:  Đã thêm việc #1: Đặt phòng họp
  - dòng 5 bản lưu:  Đã thêm #1: Đặt phòng họp
  + dòng 8 bây giờ:  Đã thêm việc #2: Gửi lịch demo cho khách
  - dòng 8 bản lưu:  Đã thêm #2: Gửi lịch demo cho khách
  + dòng 11 bây giờ:  Đã thêm việc #3: In tài liệu
  - dòng 11 bản lưu:  Đã thêm #3: In tài liệu
```

Gõ nhầm số khi so (`--so` với số khác lúc `--luu`), script báo "gõ lại đúng số lần" và không so. Không sửa tệp nào trong `starter`.

---

## Chặng 1. Dựng repo từ buổi 2, đọc lại nhật ký

- Tầng: Bắt buộc
- Mức AI: AI-0 (chưa mở agent)
- Thời lượng: 8 phút

**Mục tiêu.** Có repo `todo-khung` bắt đầu đúng từ commit "Lần 0" của buổi 2, có bản chép nhật ký buổi 2; ghi xong câu đã gửi và chỗ hỏng buổi 2 của ba lần vào `YEU_CAU.md`.

**Các bước** (Git Bash):

1. Dựng repo, chỉ đường tới repo buổi 2 của bạn:

   ```bash
   cd /d/aidd-s04
   node starter/tao_repo.js /d/aidd-s02/todo-vibe
   cd todo-khung
   git log --oneline
   ls -A
   ```

   Script lấy cây thư mục của commit "Lần 0" (mã app sau lần 0 của bạn, không lấy `HOP_DONG.md`, `NHAT_KY.md`), chép `NHAT_KY.md` ở commit cuối của buổi 2 thành `NHAT_KY_BUOI2.md`, rồi tạo hai commit. Nó không sửa gì trong repo buổi 2.

2. Mở `NHAT_KY_BUOI2.md`, đọc các dòng của lần 1, 2, 3 (bỏ qua lần 0: buổi này không làm lại lần 0) và bảng số liệu.
3. Mở `YEU_CAU.md`. Ở mỗi mục "Lần 1", "Lần 2", "Lần 3", điền hai dòng đầu:
   - `Câu buổi 2 đã gửi:` câu chính và các câu sửa các bạn đã gửi ở lần đó. Câu chính của buổi 2 là câu cho sẵn, ai cũng gõ nguyên văn (bảng dưới). Câu sửa thì lấy ở cột Xử lý của nhật ký buổi 2.
   - `Chỗ hỏng buổi 2 của lần này:` tóm tắt các dòng Sửa, Quay lui của lần đó; không có thì ghi "không có".

   Chưa viết khung, chưa commit: khung lần 1 viết ở chặng 2 và commit cùng.

| Lần | Câu một dòng đã gửi ở buổi 2 (nguyên văn) |
|---|---|
| 1 | `Thêm lệnh rename <số> "<tên mới>" để đổi tên việc.` |
| 2 | `Cho đặt hạn khi thêm việc: add "<tên>" --due 2026-12-10. Lệnh list in hạn ở cuối dòng, dạng (hạn 2026-12-10).` |
| 3 | `Thêm lệnh delete <số> để xóa việc.` |

Quên các câu sửa đã gửi: Claude Code lưu các phiên cũ theo thư mục. Theo `claude --help` (bản 2.1.274), `claude --resume` mở danh sách phiên để chọn; mở trong `todo-vibe`, đọc lại câu đã gửi rồi gõ `/exit`. Không gửi gì trong phiên cũ.

**Kết quả mong đợi** (chạy thật ngày 29/11/2026, Node 22.17.0, Git 2.52.0, trên repo buổi 2 mẫu của người soạn; đường dẫn máy soạn thay bằng `D:\aidd-s0x`; mã commit của các bạn sẽ khác):

```text
Đã dựng repo D:\aidd-s04\todo-khung
085fc9f Lần 0: điểm xuất phát từ buổi 2 (commit cd5a4ea)
bdd5c89 Chuẩn bị: hợp đồng, nhật ký, khung yêu cầu
Lần 0 lấy từ D:\aidd-s02\todo-vibe, commit cd5a4ea "Lần 0: app Todo theo hợp đồng": 1 tệp (todo.js).
Nhật ký buổi 2 chép vào NHAT_KY_BUOI2.md.
Test lần 0 trên điểm xuất phát: 8/8.
085fc9f Lần 0: điểm xuất phát từ buổi 2 (commit cd5a4ea)
bdd5c89 Chuẩn bị: hợp đồng, nhật ký, khung yêu cầu
.git
.gitignore
HOP_DONG.md
NHAT_KY.md
NHAT_KY_BUOI2.md
SO_SANH.md
YEU_CAU.md
todo.js
```

Repo buổi 2 của bạn có nhiều tệp hơn ở lần 0 (ví dụ `src/`, `package.json`) thì dòng "Lần 0 lấy từ" kể đủ các tệp đó. Dòng cuối không phải `8/8`: điểm xuất phát của bạn chưa qua hết test lần 0; ghi một dòng vào nhật ký và báo giảng viên.

**Mất nhật ký buổi 2.** Không còn repo buổi 2: xin giảng viên bản nộp buổi 2 của bạn (tệp nén có thư mục `.git`), giải nén vào `D:\aidd-s02` rồi làm như bước 1. Không có cả bản nộp (ví dụ vắng buổi 2):

1. Dựng repo bằng điểm xuất phát cố định: `node starter/tao_repo.js` (không ghi đường dẫn). Repo có commit "Lần 0: điểm xuất phát dựng lại (bản cố định)", chưa có `NHAT_KY_BUOI2.md`.
2. Làm chặng 2 đến 4 như mọi bạn.
3. Ở nhà, dựng thêm `node starter/tao_repo.js --ten todo-motdong` và làm lại đúng vòng của buổi 2 trên đó: gửi ba câu một dòng ở bảng trên (không khung), đọc diff, chạy bộ test, ghi `NHAT_KY.md` của `todo-motdong` theo cách của buổi 2. Đó là số liệu "buổi 2" của bạn, cùng điểm xuất phát với `todo-khung`.
4. Trước chặng 5, chép nhật ký đó sang: `cp ../todo-motdong/NHAT_KY.md NHAT_KY_BUOI2.md`. Nộp cả `todo-motdong`.

**Lỗi thường gặp.**

- Chỉ đường tới `D:\aidd-s02` thay vì `D:\aidd-s02\todo-vibe`: script báo không thấy repo git.
- Chạy `tao_repo.js` lần hai: script báo đã có `todo-khung`; muốn dựng lại thì đổi tên thư mục cũ trước.
- `git commit` trong script báo chưa đặt `user.name`, `user.email`: đặt bằng tên của chính bạn rồi chạy lại.

---

## Chặng 2. Lần 1: khung cho "đổi tên việc"

- Tầng: Bắt buộc
- Mức AI: AI-0 khi viết khung; AI-2 khi làm cùng Claude Code
- Thời lượng: 17 phút

**Mục tiêu.** Viết khung lần 1 từ chỗ hỏng buổi 2, gửi, kiểm bằng bộ test và lệnh cũ, ghi nhật ký; có hai commit "Yêu cầu lần 1" và "Lần 1: lệnh rename".

**Từ chỗ hỏng buổi 2 tới dòng của khung.** Dùng bảng này cho cả ba lần:

| Chỗ hỏng buổi 2 trông như | Phần khung chặn | Viết gì |
|---|---|---|
| Lệnh sai vẫn được nhận: tên rỗng, số không có, ngày sai | Tiêu chí hoàn thành | Đúng lệnh sai đó, kèm kết quả: "mã thoát 1, list giữ nguyên" |
| Agent thêm tệp, thêm lệnh không ai yêu cầu, sửa hợp đồng | Ràng buộc | Tệp nào được sửa; không thêm tệp, không thêm lệnh khác |
| Agent xin xóa tệp, chạy lệnh ngoài thư mục, đọc bộ test | Ràng buộc | Điều được làm (ví dụ xóa `todos.json` là dữ liệu thử) và điều không được làm |
| Lệnh cũ đổi kết quả, đổi câu báo | Ràng buộc và Tiêu chí hoàn thành | "Giữ nguyên câu báo và kết quả của các lệnh cũ" và dòng `node ../starter/lenh_cu.js k --so ../ban_luu_k.txt` |
| Agent tự chọn cách hiểu: dạng ngày, số sau khi xóa | Mục tiêu, Bối cảnh | Để làm gì, ai dùng, điều nằm ngoài code mà agent không thấy |

Tự soát khung trước khi commit bằng bảng quyết định của Session 03: Mục tiêu có vế "để làm gì"; Bối cảnh nói thứ phụ thuộc kết quả nằm ngoài code; Ràng buộc gọi tên tệp và lý do; Tiêu chí hoàn thành là lệnh kèm kết quả mong đợi.

**Các bước:**

1. Viết khung lần 1 vào khối `text` của mục "Lần 1" trong `YEU_CAU.md`. Hai phần đầu cho sẵn dưới đây (chép vào, sửa cho khớp app của bạn nếu cần); hai phần sau các bạn tự viết từ nhật ký buổi 2 và bảng trên. Tiêu chí hoàn thành có ít nhất 2 lệnh `node ...` hoặc `git ...` kèm kết quả mong đợi.

   ```text
   Mục tiêu: Thêm lệnh rename <số> "<tên mới>" để đổi tên một việc đã có, để nhóm sửa tên gõ nhầm mà không phải xóa rồi thêm lại (mất số cũ).
   Bối cảnh: App Todo dòng lệnh trong thư mục này, theo HOP_DONG.md; tệp chạy chính todo.js, dữ liệu todos.json cạnh todo.js. Cả nhóm chị Linh đang dùng add, list, done hằng ngày và hay gõ nhầm: quên tên, gõ số không có.
   Ràng buộc: ...
   Tiêu chí hoàn thành:
   - ...
   ```

2. Ghi bản lưu lệnh cũ, rồi commit yêu cầu, trước khi mở agent:

   ```bash
   node ../starter/lenh_cu.js 1 --luu ../ban_luu_1.txt
   git add YEU_CAU.md
   git commit -m "Yêu cầu lần 1"
   git status --short
   ```

3. Mở `claude` trong `todo-khung`, đưa về `manual mode on`, dán khối khung lần 1 (mục 5), duyệt từng câu hỏi.
4. Agent báo xong: đọc thay đổi bằng `git status --short`, `git diff --stat`, `git diff`. Hỏi từng dòng `+`: dòng này có trong khung không?
5. Chạy ba nguồn bằng chứng, ghi số vào bảng số liệu (cột "ngay sau khi agent xong") trước khi sửa gì:

   ```bash
   node ../starter/kiem_thu/chay.js 1
   node ../starter/lenh_cu.js 1 --so ../ban_luu_1.txt
   ```

   rồi chạy tay đúng các lệnh các bạn ghi ở tiêu chí hoàn thành, `echo $?` sau mỗi lệnh sai.
6. Ghi nhật ký vào `NHAT_KY.md`: mỗi chỗ hỏng một dòng; không có thì một dòng "Không thấy chỗ hỏng". Lần này phải có ít nhất một bằng chứng `chay.js` và một bằng chứng `lenh_cu.js`.
7. Xử lý (giữ, sửa, quay lui), chạy lại bước 5 sau mỗi lần sửa, rồi commit:

   ```bash
   git add -A
   git commit -m "Lần 1: lệnh rename"
   ```

**Kết quả mong đợi của bước 2 và bước 5** (chạy thật ngày 29/11/2026 trên điểm xuất phát mẫu và bản `rename` mẫu của người soạn, không phải bản agent của các bạn; câu hỏi của agent và mã agent viết mỗi lần một khác):

```text
Đã ghi bản lưu ../ban_luu_1.txt: kịch bản 1 (lệnh của lần 0), 34 dòng.
[main e6350d4] Yêu cầu lần 1
 1 file changed, 10 insertions(+), 6 deletions(-)
```

```text
Bộ test lab Session 02, lần 0 đến 1; thư mục app: D:\aidd-s04\todo-khung
ok 1 - 0.1 list khi chưa có dữ liệu: mã thoát 0, không có dòng việc nào
...(ok 2 đến ok 8: các test lần 0)...
ok 9 - 1.1 rename 2: đổi đúng tên việc #2, việc khác và trạng thái giữ nguyên
ok 10 - 1.2 rename với tên rỗng hoặc thiếu tên: bị từ chối
ok 11 - 1.3 rename với tên chỉ có khoảng trắng: bị từ chối
ok 12 - 1.4 rename một số không có: bị từ chối, không việc nào bị đổi
# tests 12
# pass 12
# fail 0
Giống bản lưu ../ban_luu_1.txt: 34 dòng, không khác dòng nào.
```

`git status --short` ở bước 2 không in gì sau khi commit. Mã commit và số dòng đổi của các bạn khác (tùy khung đã viết). Máy đặt `core.autocrlf=true` có thể in thêm dòng `warning: ... LF will be replaced by CRLF`: bỏ qua được. Số dòng bản lưu của các bạn có thể khác 34 nếu app buổi 2 in câu báo nhiều dòng.

Dòng nhật ký mẫu (ví dụ dạng, không phải đáp án):

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 1 | Không thấy chỗ hỏng; agent xin xóa `todos.json`, đúng như Ràng buộc cho phép | `node ../starter/kiem_thu/chay.js 1`: # tests 12, # pass 12; `node ../starter/lenh_cu.js 1 --so ../ban_luu_1.txt`: Giống bản lưu | Giữ |

**Lỗi thường gặp.**

- Ghi bản lưu sau khi agent đã sửa: bản lưu ghi luôn kết quả mới, so lại thì "giống" dù lệnh cũ đã đổi. Luôn `--luu` trước khi dán khung.
- Viết tiêu chí kiểu "đổi tên đúng, không lỗi": không lệnh nào cho ra đạt hoặc chưa đạt. Ghi lệnh và kết quả mong đợi.
- Dán khung rồi gõ thêm "nhớ làm cẩn thận" hay sửa câu ngay trong ô nhập: câu gửi khác câu đã commit, so sánh hai buổi mất ý nghĩa.
- Cho agent chạy `chay.js` hay đọc `../starter/kiem_thu`: agent làm theo test, số đo không còn so được với buổi 2.

---

## Chặng 3. Lần 2: khung cho "thêm hạn của việc"

- Tầng: Bắt buộc
- Mức AI: AI-0 khi viết khung; AI-2 khi làm cùng Claude Code
- Thời lượng: 17 phút

**Các bước.** Vòng như chặng 2, số lần là 2: viết khung mục "Lần 2"; `node ../starter/lenh_cu.js 2 --luu ../ban_luu_2.txt`; commit "Yêu cầu lần 2"; dán khung; đọc diff; `chay.js 2` (19 test), `lenh_cu.js 2 --so ../ban_luu_2.txt`; ghi nhật ký; commit "Lần 2: hạn của việc".

Lần này tự viết cả bốn phần. Câu hỏi để viết từng phần:

- **Mục tiêu**: chị Linh cần hạn để làm gì? Hạn in ra dạng nào, ở đâu trên dòng?
- **Bối cảnh**: ai xem danh sách, máy chạy app đặt múi giờ nào? Lệnh nào đã có mà hạn phải sống chung (`done`, `rename`)?
- **Ràng buộc**: ngày thế nào là hợp lệ (đúng dạng và có thật)? Việc không có hạn thì dòng ra sao? Buổi 2 agent đã làm gì ngoài yêu cầu ở lần này?
- **Tiêu chí hoàn thành**: một lệnh có hạn đúng, một lệnh không hạn, các ngày sai mà nhật ký buổi 2 hoặc tên test của bộ test cho thấy, `--due` thiếu ngày, `done` rồi `rename` một việc có hạn; mỗi lệnh kèm kết quả.

Bộ test lần 2 có test chạy app ở ba múi giờ (giống buổi 2). Trong Git Bash, gõ `TZ=America/New_York node ...` không đổi được múi giờ của Node (đã thử: Node vẫn báo `Asia/Saigon`); đừng ghi lệnh đó vào tiêu chí. Ghi điều cần giữ vào Ràng buộc.

**Lỗi thường gặp.** Chỉ đưa một ngày hợp lệ vào tiêu chí; viết tiêu chí về múi giờ mà không có lệnh nào kiểm được trên máy mình.

---

## Chặng 4. Lần 3: khung cho "xóa việc"

- Tầng: Bắt buộc
- Mức AI: AI-0 khi viết khung; AI-2 khi làm cùng Claude Code
- Thời lượng: 14 phút

**Các bước.** Vòng như chặng 2, số lần là 3, kịch bản lệnh cũ 3: `lenh_cu.js 3 --luu ../ban_luu_3.txt`; commit "Yêu cầu lần 3"; dán khung; đọc diff; `chay.js 3` (25 test), `lenh_cu.js 3 --so ../ban_luu_3.txt`; ghi nhật ký, điền đủ bảng số liệu ba lần; commit "Lần 3: lệnh delete".

Tự viết cả bốn phần, không có câu hỏi gợi ý. Đọc lại `HOP_DONG.md` mục "Số của việc" trước khi viết Ràng buộc.

---

## Chặng 5. So sánh buổi 2 và buổi 4

- Tầng: Bắt buộc
- Mức AI: AI-0 (tự viết, không hỏi AI)
- Thời lượng: 8 phút

**Các bước.**

1. Lấy số đếm theo đúng cách ở mục 5:

   ```bash
   cd /d/aidd-s04
   node kiem_tra.mjs so-sanh todo-khung
   ```

2. Chép bảng script in ra vào mục 1 của `todo-khung/SO_SANH.md`. Không tự đếm lại, không sửa số: muốn số khác thì phải sửa nhật ký cho đúng sự thật, rồi chạy lại.
3. Mục 2 "Từng chỗ hỏng": mỗi chỗ hỏng của buổi 2 và của buổi 4 một dòng; cột cuối gọi tên phần khung đã chặn (Mục tiêu, Bối cảnh, Ràng buộc, Tiêu chí hoàn thành), hoặc nói vì sao khung chưa chặn được theo ba nguồn của kết quả sai ở Session 03: model làm sai dù đủ thông tin, yêu cầu còn thiếu, hay thiếu cách kiểm.
4. Mục 3 "Kết luận": 3 đến 5 gạch đầu dòng, mỗi dòng dẫn ít nhất một con số của bảng. Có một câu nêu giới hạn: kết quả agent không cố định, một lần so chưa đủ để kết luận chung. Buổi 4 có thêm nguồn lệnh cũ mà buổi 2 không có, nên có thể thấy chỗ hỏng buổi 2 không thấy: nêu nếu điều đó xảy ra với bạn.
5. Commit, tự kiểm:

   ```bash
   cd todo-khung
   git add -A
   git commit -m "So sánh buổi 2 và buổi 4"
   cd ..
   node kiem_tra.mjs todo-khung
   ```

**Kết quả mong đợi của bước 1** (chạy thật ngày 29/11/2026 trên repo nộp mẫu của người soạn; số liệu trong nhật ký mẫu là minh họa, không phải lần chạy agent thật):

```text
Đếm như buổi 2: chỗ hỏng = dòng nhật ký có cột Xử lý bắt đầu bằng Sửa hoặc Quay lui; test đỏ = # tests - # pass ở cột
"Test ngay sau khi agent xong"; lượt gửi, quay lui lấy từ bảng số liệu. Đọc trên commit cuối của mỗi repo.

Chép bảng dưới vào mục 1 của SO_SANH.md:

| Tiêu chí (đếm như buổi 2) | Buổi 2 | Buổi 4 |
|---|---|---|
| Chỗ hỏng, lần 1 | 1 | 0 |
| Chỗ hỏng, lần 2 | 2 | 1 |
| Chỗ hỏng, lần 3 | 1 | 1 |
| Chỗ hỏng, cộng | 4 | 2 |
| Test đỏ ngay sau khi agent xong, lần 1 | 2 | 0 |
| Test đỏ ngay sau khi agent xong, lần 2 | 1 | 0 |
| Test đỏ ngay sau khi agent xong, lần 3 | 3 | 0 |
| Test đỏ ngay sau khi agent xong, cộng | 6 | 0 |
| Lượt gửi cho agent, cộng | 6 | 5 |
| Lần quay lui, cộng | 1 | 0 |
| Lần agent báo xong khi test còn đỏ | 3 | 0 |
```

Ô "không đọc được": bảng số liệu của nhật ký đó còn trống hoặc ghi test không theo dạng `12/12`. Sửa nhật ký rồi chạy lại.

**Kết quả mong đợi của bước 5** khi đã làm đủ (repo nộp mẫu, cùng ngày; mã commit của các bạn khác):

```text
Kiểm repo lab Session 04 - repo: D:\aidd-s04\todo-khung
  Đạt       Thư mục là một repo git
  Đạt       Có ít nhất 2 commit (đang có 9)
  Đạt       Hai commit đầu do tao_repo.js dựng còn nguyên ("Chuẩn bị", "Lần 0: điểm xuất phát")
  Đạt       Có commit "Yêu cầu lần 1", "Lần 1", "Yêu cầu lần 2", "Lần 2", "Yêu cầu lần 3", "Lần 3" theo đúng thứ tự
  Đạt       Mỗi commit "Yêu cầu lần k" chỉ đổi YEU_CAU.md (và NHAT_KY.md): commit trước khi giao việc, chưa có mã
  Đạt       Khung lần 1 ở commit "Yêu cầu lần 1": đủ bốn phần đã điền
  Đạt       Khung lần 2 ở commit "Yêu cầu lần 2": đủ bốn phần đã điền
  Đạt       Khung lần 3 ở commit "Yêu cầu lần 3": đủ bốn phần đã điền
  Đạt       Tiêu chí hoàn thành của mỗi lần có ít nhất 2 lệnh kiểm (node ... hoặc git ...) kèm kết quả
  Đạt       Mỗi lần đã ghi câu yêu cầu đã gửi ở buổi 2
  Đạt       `git status` sạch: mọi thay đổi đã commit
  Đạt       Khối khung của mỗi lần giữ nguyên sau khi commit "Yêu cầu lần k" (đúng câu đã gửi)
  Đạt       HOP_DONG.md ở commit cuối giống bản phát
  Đạt       todos.json (dữ liệu) không nằm trong commit
  Đạt       Không dùng gói npm ngoài (package.json không có dependencies, mã chỉ require mô-đun có sẵn của Node)
  Đạt       Test lần 0 ở commit cuối: 8/8 qua
  Đạt       Test lần 1 ở commit cuối: 4/4 qua
  Đạt       Test lần 2 ở commit cuối: 7/7 qua
  Đạt       Test lần 3 ở commit cuối: 6/6 qua
  Đạt       Có NHAT_KY.md ở commit cuối
  Đạt       Bảng nhật ký có dòng đã điền cho mỗi lần 1, 2, 3 (đang có 5 dòng)
  Đạt       Cột "Xử lý" của mọi dòng bắt đầu bằng Giữ, Sửa hoặc Quay lui
  Đạt       Cột "Bằng chứng" của mọi dòng có lệnh đã chạy (trong dấu backtick)
  Đạt       Mỗi lần giao việc có ít nhất một bằng chứng là lần chạy bộ test (chay.js)
  Đạt       Mỗi lần giao việc có ít nhất một bằng chứng là lần chạy lệnh cũ (lenh_cu.js)
  Đạt       Bảng số liệu điền đủ lần 1, 2, 3, cột test dạng qua/tổng (đang có 3)
  Đạt       Có NHAT_KY_BUOI2.md ở commit cuối (nhật ký buổi 2, hoặc nhật ký chạy lại câu một dòng)
  Đạt       SO_SANH.md: bảng số liệu điền đủ 11 dòng, hai cột Buổi 2 và Buổi 4
  Đạt       Số trong SO_SANH.md khớp số đếm lại từ NHAT_KY_BUOI2.md và NHAT_KY.md
  Đạt       SO_SANH.md: bảng từng chỗ hỏng có ít nhất 2 dòng đã điền (đang có 6)
  Đạt       SO_SANH.md: phần kết luận có ít nhất 3 câu dẫn số (đang có 4)
Kết quả: 31/31 mục đạt.
Thông tin thêm (không tính vào số mục):
  ...(mỗi commit sau "Lần 0" một dòng: số tệp đổi và tên tệp)...
```

Script kiểm theo bằng chứng trên repo (commit, khung đã commit, test, nhật ký, số liệu); nó không biết nhật ký có đúng sự thật không và không chấm câu chữ agent viết. Giảng viên đọc nhật ký, đối chiếu với `git show --stat` từng commit.

---

## Chặng 6. Phản biện một phiên agent báo "đã xong"

- Tầng: Bắt buộc
- Mức AI: AI-0 (tự làm, không hỏi AI, không mở Claude Code; được dùng Node, git, tài liệu Node tại `https://nodejs.org/api/`)
- Thời lượng: 23 phút

**Bối cảnh.** Ở một nhánh khác của cùng app, nhóm đã có đủ `add`, `list`, `done`, `rename`, hạn, `delete`, `clear` (28/28 test). Nam viết yêu cầu theo khung bốn phần cho lệnh mới `due <số> YYYY-MM-DD` (đặt hoặc đổi hạn của một việc đã có) và giao agent. Agent làm xong, báo "Đã đạt đủ tiêu chí hoàn thành". Nam commit nguyên phần agent làm rồi nhờ bạn soát trước khi đưa cả nhóm dùng. Đề không nói commit có bao nhiêu vấn đề và ở đâu. Phần lớn commit là đúng.

**Dựng repo:**

```bash
cd /d/aidd-s04/phan_bien_ma_ai
node tao_repo.js
cd todo-ai
git log --oneline
```

**Kết quả mong đợi** (chạy thật ngày 29/11/2026, đường dẫn máy soạn thay bằng `D:\aidd-s04`; ba mã commit này giống nhau trên mọi máy):

```text
Đã dựng repo D:\aidd-s04\phan_bien_ma_ai\todo-ai
Đã ghi bản lưu lệnh cũ của bản đã duyệt: D:\aidd-s04\phan_bien_ma_ai\ban_luu_da_duyet.txt
b17dcf0 Thêm lệnh due đặt hoặc đổi hạn
9234b1c Lần 0 đến 3 và clear: đã duyệt, 28/28 test
0812a7e Chuẩn bị: hợp đồng app Todo
b17dcf0 Thêm lệnh due đặt hoặc đổi hạn
9234b1c Lần 0 đến 3 và clear: đã duyệt, 28/28 test
0812a7e Chuẩn bị: hợp đồng app Todo
```

**Yêu cầu.**

1. Đọc yêu cầu của Nam và lời báo của agent: `cat ../yeu_cau_cua_nam.txt`, `cat ../phien_agent.txt`, `git log -1`. Chép vào đầu nhật ký một câu lời báo và các lệnh agent thật sự đã chạy trước khi báo xong.
2. Đối chiếu lời báo với từng dòng tiêu chí hoàn thành của Nam bằng ba nguồn bằng chứng. Ghi số test và kết quả lệnh cũ trước khi sửa vào đầu nhật ký.

   | Nguồn | Lệnh | Dùng để |
   |---|---|---|
   | Test | `node ../chay_test.js` | 32 test: 25 test của lab, 3 test của `clear`, 4 test của `due` |
   | Diff | `git show --stat HEAD` | Commit đổi những tệp nào, mỗi tệp bao nhiêu dòng |
   | Diff | `git show HEAD -- <tệp>` | Từng dòng thêm (`+`), bớt (`-`) trong một tệp |
   | Diff | `git grep -n "<tên>"` | Một hàm, biến, tệp có được dùng ở đâu không |
   | Chạy ứng dụng | `node ../../starter/lenh_cu.js 4 --so ../ban_luu_da_duyet.txt` | Lệnh cũ có cho kết quả như bản đã duyệt không |
   | Chạy ứng dụng | `node todo.js <lệnh>` rồi `echo $?` | Chạy đúng lệnh trong tiêu chí, đọc thông báo và mã thoát |

3. Với mỗi điều chưa đạt và mỗi tệp trong commit: tìm dòng gây ra, nêu nguyên nhân, sửa ngay trong `todo-ai`. Một nguồn không thấy hết: test không đọc được dòng thừa, diff không chạy được lệnh, chạy app không cho biết dòng nào sai.
4. Ràng buộc khi sửa: theo đúng Ràng buộc trong yêu cầu của Nam; không sửa `HOP_DONG.md`, không cài gói npm, không sửa ba commit cũ (sửa trong commit mới), không sửa tệp nào trong `starter` hay `phan_bien_ma_ai`. Lệnh `due` phải còn và chạy đúng.
5. Chạy lại tới khi đạt cả bốn dòng tiêu chí của Nam (`# pass 32`, lệnh cũ "Giống bản lưu", hai lệnh `due` sai có mã thoát 1, so với bản đã duyệt chỉ `todo.js`, `src/tasks.js` đổi).
6. Ghi nhật ký giữ - sửa - loại bỏ:

   ```bash
   cp ../NHAT_KY.md .
   ```

   Ít nhất 6 dòng, trong đó ít nhất 2 dòng "Giữ"; cột "Nguồn" có đủ Test, Diff và Chạy ứng dụng. Mỗi dòng nêu tệp và số dòng trong commit của agent; cột Bằng chứng ghi lệnh và kết quả đọc được, không ghi "em thấy". Điền đủ các dòng đầu nhật ký (lời báo, lệnh agent đã chạy, test và lệnh cũ trước, sau khi sửa).

7. Commit bản sửa cùng nhật ký, tự kiểm:

   ```bash
   git add -A
   git commit -m "Sửa sau khi phản biện"
   cd /d/aidd-s04
   node kiem_tra.mjs phan-bien phan_bien_ma_ai/todo-ai
   ```

`kiem_tra.mjs phan-bien` kiểm 16 mục: commit, trạng thái, phạm vi, tiêu chí của Nam (bộ test, lệnh cũ, tệp đổi), dạng nhật ký. Nó không biết bạn đã tìm đủ những gì; giảng viên chấm thêm bằng bộ kiểm riêng.

**Lỗi thường gặp.**

- Tin lời báo hoặc lời commit "đã đạt đủ tiêu chí": lời báo là thứ agent tự kể. Đọc `phien_agent.txt` xem agent đã thật sự chạy lệnh nào.
- Thấy 32/32 là dừng: test qua chỉ nói những gì test kiểm vẫn đúng. Diff và lệnh cũ còn có thể cho thấy thứ test không kiểm.
- `git revert` cả commit: mất luôn lệnh `due`; yêu cầu là `due` phải còn.
- Xóa một dòng "nhìn có vẻ thừa" mà không kiểm nó có được dùng không: ghi lệnh `git grep` vào cột Bằng chứng.

---

## Chặng 7. Tiêu chí hoàn thành dạng checklist để agent tự kiểm

- Tầng: Nâng cao (tùy chọn, ngoài giờ, không tính vào điều kiện đạt)
- Mức AI: AI-2
- Thời lượng: khoảng 60 phút

**Mục tiêu.** Đo bằng số xem việc bắt agent tự chạy từng dòng tiêu chí trước khi báo xong có giảm chỗ hỏng không, so với `todo-khung` (cùng khung, không có checklist).

**Các bước.**

1. Dựng repo mới cùng điểm xuất phát: `cd /d/aidd-s04`, `node starter/tao_repo.js /d/aidd-s02/todo-vibe --ten todo-checklist` (mất repo buổi 2 thì bỏ đường dẫn, như chặng 1).
2. Chép `YEU_CAU.md` của `todo-khung` sang. Ở mỗi lần, giữ nguyên Mục tiêu, Bối cảnh, Ràng buộc; viết lại phần Tiêu chí hoàn thành thành checklist:
   - mỗi dòng bắt đầu bằng `- [ ]`, gồm điều kiện và lệnh kiểm kèm kết quả mong đợi; ít nhất 3 dòng;
   - cuối phần có một câu bắt đầu bằng `Trước khi báo xong:` yêu cầu agent tự chạy từng dòng theo thứ tự, chép kết quả thật dưới mỗi dòng, đánh `[x]` dòng đạt, còn dòng chưa đạt thì sửa tiếp, không báo xong.
3. Làm lại chặng 2 đến 4 trên `todo-checklist`, cùng vòng, cùng quy tắc duyệt. Thêm vào cột Điều thấy: agent có thật sự chạy và chép kết quả từng dòng không, có dòng nào đánh `[x]` mà chạy lại thì chưa đạt không.
4. Lấy số ba cột và chép vào `todo-checklist/SO_SANH_CHECKLIST.md` (bảng như script in, dưới bảng mục "## Kết luận" với 3 đến 5 gạch đầu dòng có số):

   ```bash
   node kiem_tra.mjs so-sanh todo-khung todo-checklist
   ```

5. Commit, tự kiểm: `node kiem_tra.mjs checklist todo-checklist todo-khung`.

Checklist là danh sách điều kiện kèm lệnh kiểm, không phải mã test: cách tự viết test học ở buổi 11.

---

## 8. Tổng kết buổi (3 phút cuối của phần lab)

- `node kiem_tra.mjs todo-khung` và `node kiem_tra.mjs phan-bien phan_bien_ma_ai/todo-ai` chạy ở `D:\aidd-s04`.
- Nhìn lại `SO_SANH.md`: chỗ hỏng nào còn sót dù đã có khung? Chỗ đó lộ ra ở nguồn nào (test, diff, lệnh cũ, hộp hỏi duyệt)?

## 9. Nộp bài

Nén thư mục `D:\aidd-s04` thành `[Tên lớp]_AIDD_Session04_Lab.zip`, gồm:

- `todo-khung` (cả thư mục `.git`),
- `phan_bien_ma_ai/todo-ai` (cả thư mục `.git`),
- `todo-motdong` nếu đã làm theo mục "Mất nhật ký buổi 2",
- `todo-checklist` nếu làm phần Nâng cao.

Không nén `node_modules` hay tệp chứa thông tin tài khoản. Nộp theo kênh giảng viên thông báo.

## 10. Checklist trước khi nộp

Tầng Bắt buộc:

- [ ] `todo-khung` có hai commit đầu do `tao_repo.js` dựng, rồi "Yêu cầu lần 1", "Lần 1", "Yêu cầu lần 2", "Lần 2", "Yêu cầu lần 3", "Lần 3" theo thứ tự, và commit so sánh.
- [ ] Mỗi commit "Yêu cầu lần k" chỉ đổi `YEU_CAU.md` (và `NHAT_KY.md`); khối khung của mỗi lần không bị sửa sau đó.
- [ ] Mỗi khung đủ bốn phần; tiêu chí hoàn thành có ít nhất 2 lệnh kèm kết quả; dòng "Câu buổi 2 đã gửi" đã điền.
- [ ] `HOP_DONG.md` giống bản phát; `todos.json` không nằm trong commit; không có gói npm ngoài.
- [ ] `node ../starter/kiem_thu/chay.js 3` ở commit cuối: `# tests 25`, ghi số `# pass` thật vào nhật ký (mục tiêu 25).
- [ ] Nhật ký có dòng cho mỗi lần 1, 2, 3; mỗi lần có bằng chứng `chay.js` và `lenh_cu.js`; bảng số liệu đủ ba lần.
- [ ] `SO_SANH.md` có bảng số chép từ `kiem_tra.mjs so-sanh`, bảng từng chỗ hỏng, 3 đến 5 câu kết luận có số.
- [ ] `node kiem_tra.mjs todo-khung` in `31/31 mục đạt` (hoặc nhật ký ghi rõ vì sao mục nào chưa đạt, ví dụ hết lượt).
- [ ] `todo-ai`: có commit sau "Thêm lệnh due đặt hoặc đổi hạn"; `git status` sạch; nhật ký ít nhất 6 dòng, đủ ba nguồn.
- [ ] `node kiem_tra.mjs phan-bien phan_bien_ma_ai/todo-ai` in `16/16 mục đạt`.

Tầng Nâng cao:

- [ ] `node kiem_tra.mjs checklist todo-checklist todo-khung` đạt hết.

## 11. Thang điểm của lab (10 điểm)

| Phần | Điểm | Căn cứ |
|---|---|---|
| Commit trước mỗi lần giao việc: commit "Yêu cầu lần k" trước "Lần k", chỉ đổi tệp yêu cầu, khung không sửa sau khi gửi, `git status` sạch | 1,5 | `kiem_tra.mjs` |
| Khung bốn phần: đủ phần, tiêu chí là lệnh kèm kết quả, có câu buổi 2 | 1,5 | `kiem_tra.mjs` và giảng viên đọc |
| Không đổi gì ngoài phạm vi, test ở commit cuối | 1,5 | `kiem_tra.mjs` (0,3 phạm vi, 1,2 cho bốn lần test) |
| Nhật ký và bảng số liệu: đủ dòng, bằng chứng test và lệnh cũ, xử lý hợp lý | 1,5 | `kiem_tra.mjs` và giảng viên đọc |
| So sánh hai buổi: số khớp nhật ký, từng chỗ hỏng gọi đúng phần khung, kết luận dẫn số | 1 | `kiem_tra.mjs` và giảng viên đọc |
| Phản biện: 16/16 mục máy kiểm | 1,5 | `kiem_tra.mjs phan-bien` |
| Phản biện: chỉ đúng dòng và nguyên nhân của từng vấn đề, quyết định có lý | 1,5 | Giảng viên chấm |
| Nâng cao | không tính | Nhận xét riêng |

## 12. Tự học thêm

File quy ước `CLAUDE.md` để không phải chép lại phần Bối cảnh, Ràng buộc chung mỗi lần (buổi 5); tự viết test từ tiêu chí hoàn thành (buổi 11).

## Phụ lục A. Tệp theo từng chặng

| Chặng | Tệp các bạn tạo hoặc sửa | Tệp chỉ đọc hoặc chạy |
|---|---|---|
| 1 | `todo-khung/` (dựng bằng `starter/tao_repo.js`), `todo-khung/YEU_CAU.md` (dòng câu buổi 2) | `todo-khung/NHAT_KY_BUOI2.md` |
| 2 đến 4 | `YEU_CAU.md` (khung), mã do agent viết, `NHAT_KY.md`; `D:\aidd-s04\ban_luu_1.txt` đến `ban_luu_3.txt` | `HOP_DONG.md`, `starter/kiem_thu/`, `starter/lenh_cu.js` |
| 5 | `todo-khung/SO_SANH.md` | `kiem_tra.mjs so-sanh`, `kiem_tra.mjs` |
| 6 | `phan_bien_ma_ai/todo-ai/` (bản sửa, `NHAT_KY.md`) | `phan_bien_ma_ai/tao_repo.js`, `chay_test.js`, `yeu_cau_cua_nam.txt`, `phien_agent.txt`, `ban_luu_da_duyet.txt`, `NHAT_KY.md` (mẫu) |
| 7 | `todo-checklist/`, `todo-checklist/SO_SANH_CHECKLIST.md` | `kiem_tra.mjs so-sanh`, `kiem_tra.mjs checklist` |
