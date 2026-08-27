// ĐÁP ÁN — Bài 10: Dự án thực hành — Quản lý danh sách công việc
// Xem file lesson.ts để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

enum MucDoUuTien {
  Thap,
  TrungBinh,
  Cao,
}

interface CongViec {
  readonly id: number;
  tieuDe: string;
  hoànThành: boolean;
  uuTien: MucDoUuTien;
  ngayTao: string;
  moTa?: string;
}

type TaoCongViec = Omit<CongViec, "id" | "ngayTao">;
type CapNhatCongViec = Partial<Omit<CongViec, "id" | "ngayTao">>;

class QuanLyCongViec {
  private danhSach: CongViec[] = [];
  private idTiepTheo: number = 1;

  themCongViec(data: TaoCongViec): CongViec {
    const cv: CongViec = {
      id: this.idTiepTheo++,
      ngayTao: new Date().toISOString().slice(0, 10),
      ...data,
    };
    this.danhSach.push(cv);
    return cv;
  }

  getDanhSach(): readonly CongViec[] {
    return this.danhSach;
  }

  capNhatCongViec(id: number, patch: CapNhatCongViec): CongViec | undefined {
    const idx = this.danhSach.findIndex((cv) => cv.id === id);
    if (idx === -1) return undefined;
    this.danhSach[idx] = { ...this.danhSach[idx]!, ...patch };
    return this.danhSach[idx];
  }

  xoaCongViec(id: number): boolean {
    const lengthBefore = this.danhSach.length;
    this.danhSach = this.danhSach.filter((cv) => cv.id !== id);
    return this.danhSach.length < lengthBefore;
  }

  locTheoUuTien(uuTien: MucDoUuTien): readonly CongViec[] {
    return this.danhSach.filter((cv) => cv.uuTien === uuTien);
  }
}

function chayKiemTra(): void {
  console.log("📚 ĐÁP ÁN BÀI 10: DỰ ÁN THỰC HÀNH — QUẢN LÝ CÔNG VIỆC\n");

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
