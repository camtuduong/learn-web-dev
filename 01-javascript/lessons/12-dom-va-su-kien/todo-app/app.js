// ============================================================
// Dự án nhỏ: Todo List bằng JavaScript thuần (thao tác DOM trực tiếp)
// ------------------------------------------------------------
// 📖 Vì sao dự án này quan trọng?
//   Đây là bài tổng hợp toàn bộ kiến thức JS bạn đã học: biến, mảng,
//   object, hàm, vòng lặp, DOM, sự kiện. Quan trọng hơn cả việc code
//   chạy được: hãy để ý CÁCH bạn phải tự tay làm 2 việc:
//     1. Lưu "trạng thái" (state) — danh sách việc cần làm — trong 1 mảng.
//     2. Mỗi khi mảng đó thay đổi, XOÁ SẠCH danh sách hiển thị cũ và
//        VẼ LẠI TỪ ĐẦU toàn bộ DOM dựa trên mảng mới (hàm `veLaiGiaoDien`).
//   Với app nhỏ thế này thì ổn, nhưng hãy tưởng tượng 1 app chat thật
//   (giống fastchat-frontend) với hàng trăm tin nhắn, avatar, trạng
//   thái online/offline... việc tự tay đồng bộ "state" khớp với
//   "giao diện" như trên rất dễ sai, chậm và khó bảo trì khi app lớn
//   dần. ĐÂY CHÍNH XÁC LÀ BÀI TOÁN MÀ REACT (chặng 3 của khoá học)
//   ra đời để giải quyết: bạn chỉ cần mô tả "giao diện trông như thế
//   nào ứng với state hiện tại", React lo phần vẽ lại tối ưu. Hãy nhớ
//   cảm giác làm bài này khi học đến phần "Vì sao React ra đời" nhé!
// ============================================================

// ------------------------------------------------------------
// 1. State - nơi lưu "sự thật" duy nhất về danh sách việc cần làm
// ------------------------------------------------------------
let danhSachViec = [
  { id: 1, noiDung: "Học xong bài DOM và sự kiện", xong: true },
  { id: 2, noiDung: "Làm dự án Todo List", xong: false },
];
let idTiepTheo = 3;

// ------------------------------------------------------------
// 2. Lấy các phần tử DOM cần thiết (đã viết sẵn)
// ------------------------------------------------------------
const oNhapViec = document.getElementById("o-nhap-viec");
const nutThemViec = document.getElementById("nut-them-viec");
const danhSachEl = document.getElementById("danh-sach-viec");
const soViecConLaiEl = document.getElementById("so-viec-con-lai");

// ------------------------------------------------------------
// 3. TODO: Hàm vẽ lại TOÀN BỘ giao diện dựa trên `danhSachViec` hiện tại
// ------------------------------------------------------------
function veLaiGiaoDien() {
  // TODO 1: Xoá sạch nội dung cũ của danhSachEl
  //   Gợi ý: danhSachEl.innerHTML = "";
  // TODO 2: Với MỖI việc trong danhSachViec (dùng for...of), tạo các phần tử:
  //   - checkbox <input type="checkbox"> đã check nếu viec.xong, khi đổi
  //     (sự kiện "change") thì gọi toggleXong(viec.id)
  //   - <span> chứa viec.noiDung, thêm class "da-xong" nếu viec.xong
  //   - <button>Xoá</button>, khi click thì gọi xoaViec(viec.id)
  //   rồi gộp cả 3 vào 1 <li>, rồi appendChild(li) vào danhSachEl.
  //
  // Gợi ý code mẫu cho MỖI việc:
  //
  //   const li = document.createElement("li");
  //
  //   const checkbox = document.createElement("input");
  //   checkbox.type = "checkbox";
  //   checkbox.checked = viec.xong;
  //   checkbox.addEventListener("change", () => toggleXong(viec.id));
  //
  //   const span = document.createElement("span");
  //   span.textContent = viec.noiDung;
  //   if (viec.xong) span.classList.add("da-xong");
  //
  //   const nutXoa = document.createElement("button");
  //   nutXoa.textContent = "Xoá";
  //   nutXoa.addEventListener("click", () => xoaViec(viec.id));
  //
  //   li.appendChild(checkbox);
  //   li.appendChild(span);
  //   li.appendChild(nutXoa);
  //   danhSachEl.appendChild(li);
  // TODO 3: Cập nhật soViecConLaiEl.textContent = số việc CHƯA xong
  //   Gợi ý: danhSachViec.filter((v) => !v.xong).length
}

// ------------------------------------------------------------
// 4. TODO: Các hàm thay đổi state — LUÔN gọi veLaiGiaoDien() sau khi đổi state
// ------------------------------------------------------------

function themViec(noiDung) {
  // TODO: nếu noiDung rỗng (sau khi .trim()) thì return, không thêm gì cả
  // TODO: push 1 object { id: idTiepTheo, noiDung, xong: false } vào danhSachViec
  // TODO: tăng idTiepTheo lên 1
  // TODO: gọi veLaiGiaoDien()
}

function toggleXong(id) {
  // TODO: tạo mảng MỚI bằng .map(), việc nào có id trùng thì đảo ngược `xong`
  //   Gợi ý: danhSachViec = danhSachViec.map((v) => v.id === id ? {...v, xong: !v.xong} : v)
  // TODO: gọi veLaiGiaoDien()
}

function xoaViec(id) {
  // TODO: lọc bỏ việc có id tương ứng ra khỏi danhSachViec (dùng .filter())
  // TODO: gọi veLaiGiaoDien()
}

// ------------------------------------------------------------
// 5. Gắn sự kiện cho ô nhập + nút thêm (đã viết sẵn)
// ------------------------------------------------------------
nutThemViec.addEventListener("click", () => {
  themViec(oNhapViec.value);
  oNhapViec.value = "";
  oNhapViec.focus();
});

oNhapViec.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    themViec(oNhapViec.value);
    oNhapViec.value = "";
  }
});

// ------------------------------------------------------------
// 6. Vẽ giao diện lần đầu khi trang vừa tải xong (đã viết sẵn)
// ------------------------------------------------------------
veLaiGiaoDien();
