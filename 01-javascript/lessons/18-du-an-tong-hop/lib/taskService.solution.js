// ĐÁP ÁN — Module nghiệp vụ Todo

function saoChep(duLieu) {
  return structuredClone(duLieu);
}

export function taoDichVuCongViec({ kho, suKien }) {
  let danhSach = [];
  let idTiepTheo = 1;
  let daKhoiDong = false;

  function yeuCauKhoiDong() {
    if (!daKhoiDong) throw new Error("Dịch vụ chưa khởi động");
  }

  async function khoiDong() {
    danhSach = await kho.doc();
    idTiepTheo =
      danhSach.reduce((idLonNhat, task) => Math.max(idLonNhat, task.id), 0) + 1;
    daKhoiDong = true;
    return saoChep(danhSach);
  }

  function tatCa() {
    yeuCauKhoiDong();
    return saoChep(danhSach);
  }

  async function them(tieuDe) {
    yeuCauKhoiDong();
    const tieuDeSach = tieuDe.trim();
    if (!tieuDeSach) throw new Error("Tiêu đề không được rỗng");
    const task = {
      id: idTiepTheo++,
      tieuDe: tieuDeSach,
      xong: false,
      ngayTao: new Date().toISOString(),
    };
    danhSach.push(task);
    await kho.ghi(danhSach);
    suKien.emit("cong_viec.them", saoChep(task));
    return saoChep(task);
  }

  async function doiTrangThai(id) {
    yeuCauKhoiDong();
    const task = danhSach.find((item) => item.id === id);
    if (!task) return undefined;
    task.xong = !task.xong;
    await kho.ghi(danhSach);
    suKien.emit("cong_viec.doi_trang_thai", saoChep(task));
    return saoChep(task);
  }

  async function xoa(id) {
    yeuCauKhoiDong();
    const danhSachMoi = danhSach.filter((task) => task.id !== id);
    if (danhSachMoi.length === danhSach.length) return false;
    danhSach = danhSachMoi;
    await kho.ghi(danhSach);
    suKien.emit("cong_viec.xoa", { id });
    return true;
  }

  return { khoiDong, tatCa, them, doiTrangThai, xoa };
}
