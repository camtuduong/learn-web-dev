// Module nghiệp vụ Todo — BẠN CẦN HOÀN THIỆN
// Module này không biết file JSON nằm ở đâu; nó nhận kho lưu trữ + EventEmitter
// từ bên ngoài. Đó là dependency injection, giúp test không cần DB thật.

// TODO 2: Viết `taoDichVuCongViec({ kho, suKien })` trả về các method:
//   khoiDong(), tatCa(), them(tieuDe), doiTrangThai(id), xoa(id)
export function taoDichVuCongViec({ kho, suKien }) {
  // TODO: state riêng của service: danhSach, idTiepTheo, daKhoiDong
  return {
    async khoiDong() {
      // TODO: đọc kho vào state, tính idTiepTheo = max id + 1, trả tatCa()
      return [];
    },
    tatCa() {
      // TODO: trả bản sao danh sách để bên ngoài không sửa state trực tiếp
      return [];
    },
    async them(tieuDe) {
      // TODO: trim + validate không rỗng; tạo task {id,tieuDe,xong:false,ngayTao}
      // ghi kho, emit "cong_viec.them", trả task mới
      return undefined;
    },
    async doiTrangThai(id) {
      // TODO: tìm id, đảo xong, ghi kho, emit "cong_viec.doi_trang_thai"; không thấy -> undefined
      return undefined;
    },
    async xoa(id) {
      // TODO: filter bỏ id, ghi kho nếu có; emit "cong_viec.xoa"; trả boolean
      return false;
    },
  };
}
