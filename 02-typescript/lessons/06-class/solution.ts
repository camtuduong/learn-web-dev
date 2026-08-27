// ĐÁP ÁN — Bài 06: Class trong TypeScript
// Xem file lesson.ts để đọc phần lý thuyết + đề bài chi tiết.

import { check, summary } from "../../helpers/check.js";

class GioHang {
  private cacMon: string[] = [];

  themMon(ten: string): void {
    this.cacMon.push(ten);
  }

  soLuongMon(): number {
    return this.cacMon.length;
  }
}

class DiemSo {
  constructor(
    public readonly monHoc: string,
    private diem: number,
  ) {}

  xepLoai(): string {
    if (this.diem >= 8) return "Giỏi";
    if (this.diem >= 6.5) return "Khá";
    return "Cần cố gắng";
  }
}

interface CoTheBay {
  bay(): string;
}
class ChimBoCau implements CoTheBay {
  bay(): string {
    return "Bồ câu đang bay trên trời";
  }
}

function chayKiemTra(): void {
  console.log("📚 ĐÁP ÁN BÀI 06: CLASS TRONG TYPESCRIPT\n");

  const gioHang = new GioHang();
  gioHang.themMon("Bàn phím");
  gioHang.themMon("Chuột");
  check("GioHang.soLuongMon() sau khi thêm 2 món", gioHang.soLuongMon(), 2);

  const diem1 = new DiemSo("Toán", 9);
  const diem2 = new DiemSo("Văn", 7);
  const diem3 = new DiemSo("Anh", 5);
  check("DiemSo.xepLoai() 9 điểm = 'Giỏi'", diem1.xepLoai(), "Giỏi");
  check("DiemSo.xepLoai() 7 điểm = 'Khá'", diem2.xepLoai(), "Khá");
  check(
    "DiemSo.xepLoai() 5 điểm = 'Cần cố gắng'",
    diem3.xepLoai(),
    "Cần cố gắng",
  );

  const boCau = new ChimBoCau();
  check("ChimBoCau.bay()", boCau.bay(), "Bồ câu đang bay trên trời");

  summary();
}

chayKiemTra();
