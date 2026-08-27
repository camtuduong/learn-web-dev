// ============================================================
// Bài 10: Dự án thực hành — Quản lý danh sách công việc (có kiểu)
// ------------------------------------------------------------
// 📖 Mục tiêu:
//   Kết hợp toàn bộ kiến thức TypeScript (bài 02-09) để xây dựng
//   một module quản lý công việc (todo list) hoàn chỉnh, có kiểu
//   dữ liệu chặt chẽ, có thể tái sử dụng. Đây là kiến trúc tương
//   tự cách các store/service thực tế trong fastchat-backend xử
//   lý CRUD dữ liệu — chỉ khác là chạy bằng TypeScript thuần, không
//   cần DB thật.
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Định nghĩa kiểu dữ liệu
// ------------------------------------------------------------

// TODO 1: Định nghĩa enum `MucDoUuTien` với 3 giá trị: Thap, TrungBinh, Cao
enum MucDoUuTien {
  // TODO: khai báo 3 giá trị
}

// TODO 2: Định nghĩa interface `CongViec` có các thuộc tính:
//   - id: number (readonly)
//   - tieuDe: string
//   - hoàn thành: boolean (đặt tên là `hoàn_thành` không hợp lệ; dùng `hoànThành`)
//   - uuTien: MucDoUuTien
//   - ngayTao: string (dạng ISO: "YYYY-MM-DD")
//   - moTa: string (tuỳ chọn)
interface CongViec {
  // TODO: viết thuộc tính ở đây
}

// Kiểu dữ liệu dùng khi TẠO công việc mới (không cần id và ngayTao — module sẽ tự tạo)
type TaoCongViec = Omit<CongViec, "id" | "ngayTao">;

// Kiểu dữ liệu dùng khi CẬP NHẬT (chỉ những trường muốn thay đổi, trừ id và ngayTao)
type CapNhatCongViec = Partial<Omit<CongViec, "id" | "ngayTao">>;

// ------------------------------------------------------------
// 2. Class quản lý danh sách công việc
// ------------------------------------------------------------

// TODO 3: Hoàn thiện class `QuanLyCongViec`:
class QuanLyCongViec {
  private danhSach: CongViec[] = [];
  private idTiepTheo: number = 1;

  // TODO 3a: themCongViec(data: TaoCongViec): CongViec — tạo công việc mới,
  //   gán id = idTiepTheo (rồi tăng idTiepTheo lên 1), ngayTao = ngày hôm nay
  //   dạng "YYYY-MM-DD" (gợi ý: new Date().toISOString().slice(0, 10)),
  //   push vào this.danhSach, return công việc mới tạo
  themCongViec(data: TaoCongViec): CongViec {
    // TODO: thay thế dòng tạo cv bên dưới — gán đầy đủ id, ngayTao, và spread ...data
    const cv: CongViec = {
      id: this.idTiepTheo++,
      ngayTao: new Date().toISOString().slice(0, 10), // giữ nguyên dòng này
      ...data, // giữ nguyên dòng này
    } as unknown as CongViec; // <-- xoá " as unknown as CongViec" khi đã định nghĩa interface CongViec đúng
    this.danhSach.push(cv);
    return cv;
  }

  // TODO 3b: getDanhSach(): readonly CongViec[] — trả về danh sách hiện tại (readonly)
  getDanhSach(): readonly CongViec[] {
    // TODO: thay `return []` bằng `return this.danhSach`
    return this.danhSach; // <-- dòng này đúng rồi, giữ nguyên
  }

  // TODO 3c: capNhatCongViec(id: number, patch: CapNhatCongViec): CongViec | undefined
  //   Cập nhật công việc có id tương ứng với các trường trong patch,
  //   trả về công việc đã cập nhật hoặc undefined nếu không tìm thấy
  capNhatCongViec(id: number, patch: CapNhatCongViec): CongViec | undefined {
    // TODO: viết code ở đây
    return undefined;
  }

  // TODO 3d: xoaCongViec(id: number): boolean — xoá công việc có id, trả về true nếu xoá được
  xoaCongViec(id: number): boolean {
    // TODO: viết code ở đây
    return false;
  }

  // TODO 3e: locTheoUuTien(uuTien: MucDoUuTien): readonly CongViec[]
  //   Trả về danh sách công việc có đúng mức ưu tiên
  locTheoUuTien(uuTien: MucDoUuTien): readonly CongViec[] {
    // TODO: return this.danhSach.filter(...)
    return [];
  }
}

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
function chayKiemTra(): void {
  console.log("📚 BÀI 10: DỰ ÁN THỰC HÀNH — QUẢN LÝ CÔNG VIỆC\n");

  const manager = new QuanLyCongViec();

  const cv1 = manager.themCongViec({
    tieuDe: "Học TypeScript",
    hoànThành: false,
    uuTien: MucDoUuTien.Cao,
  });
  check("themCongViec gán id = 1", cv1.id, 1);
  check("themCongViec gán tieuDe đúng", cv1.tieuDe, "Học TypeScript");
  check("themCongViec gán ngayTao đúng định dạng", cv1.ngayTao.length, 10);

  const cv2 = manager.themCongViec({
    tieuDe: "Xem phim",
    hoànThành: false,
    uuTien: MucDoUuTien.Thap,
  });
  check("themCongViec thứ 2 gán id = 2", cv2.id, 2);

  check("getDanhSach có 2 công việc", manager.getDanhSach().length, 2);

  const daCap = manager.capNhatCongViec(1, { hoànThành: true });
  check("capNhatCongViec trả về công việc đã sửa", daCap?.hoànThành, true);
  check(
    "capNhatCongViec không tìm thấy trả undefined",
    manager.capNhatCongViec(99, {}),
    undefined,
  );

  manager.themCongViec({
    tieuDe: "Tập thể dục",
    hoànThành: false,
    uuTien: MucDoUuTien.Cao,
  });
  check(
    "locTheoUuTien(Cao) trả về 2 công việc",
    manager.locTheoUuTien(MucDoUuTien.Cao).length,
    2,
  );

  const daXoa = manager.xoaCongViec(2);
  check("xoaCongViec(2) trả về true", daXoa, true);
  check(
    "getDanhSach sau khi xoá còn 2 công việc",
    manager.getDanhSach().length,
    2,
  );
  check("xoaCongViec không tìm thấy trả false", manager.xoaCongViec(99), false);

  summary();
}

chayKiemTra();
