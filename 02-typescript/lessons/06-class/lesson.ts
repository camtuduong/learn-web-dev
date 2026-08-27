// ============================================================
// Bài 06: Class trong TypeScript
// ------------------------------------------------------------
// 📖 Vì sao cần học phần này?
//   Ở chặng 1, bạn đã học `class` trong JS thuần. TypeScript thêm
//   vào đó khả năng kiểm soát AI ĐƯỢC PHÉP TRUY CẬP thuộc tính/hàm
//   nào (`public`/`private`/`protected`), giúp bạn "đóng gói"
//   (encapsulation) đúng nghĩa: che giấu chi tiết cài đặt bên
//   trong, chỉ lộ ra những gì cần thiết — một nguyên tắc quan
//   trọng của lập trình hướng đối tượng mà JS thuần không ép buộc
//   được (JS chỉ có quy ước đặt tên `_bien` chứ không cấm truy cập).
// ============================================================

import { check, summary } from "../../helpers/check.js";

// ------------------------------------------------------------
// 1. Lý thuyết ngắn gọn
// ------------------------------------------------------------

// (a) public (mặc định) / private / protected
class TaiKhoanNganHang {
  public chuTaiKhoan: string; // public: truy cập được từ MỌI NƠI (mặc định nếu không ghi gì)
  private soDu: number; // private: CHỈ truy cập được từ BÊN TRONG class này
  protected soTaiKhoan: string; // protected: truy cập được từ class này VÀ các class con

  constructor(chuTaiKhoan: string, soDuBanDau: number, soTaiKhoan: string) {
    this.chuTaiKhoan = chuTaiKhoan;
    this.soDu = soDuBanDau;
    this.soTaiKhoan = soTaiKhoan;
  }

  // Vì soDu là private, phải cung cấp phương thức public để đọc/sửa nó
  public napTien(soTien: number): number {
    this.soDu += soTien;
    return this.soDu;
  }

  public kiemTraSoDu(): number {
    return this.soDu;
  }
}
const tk = new TaiKhoanNganHang("An", 1000, "SV001");
console.log(tk.chuTaiKhoan); // OK - public
// console.log(tk.soDu); // ← lỗi! 'soDu' là private, không truy cập từ bên ngoài được
console.log(tk.napTien(500)); // phải đi qua phương thức public

// (b) Cú pháp rút gọn: khai báo + gán tham số constructor cùng lúc bằng access modifier
class SanPham {
  // Viết `private`/`public`/`readonly` ngay trước tham số constructor sẽ TỰ ĐỘNG
  // tạo thuộc tính cùng tên và gán giá trị — không cần viết `this.x = x` thủ công
  constructor(
    public readonly id: number,
    public ten: string,
    private gia: number,
  ) {}

  public layGia(): number {
    return this.gia;
  }
}
const sp = new SanPham(1, "Bàn phím", 500000);
console.log(sp.ten, sp.layGia()); // "Bàn phím" 500000

// (c) implements - class CAM KẾT tuân theo hình dạng của 1 interface
interface CoTheKeu {
  keu(): string;
}
class Meo implements CoTheKeu {
  keu(): string {
    return "Meo meo!";
  }
}
console.log(new Meo().keu());

// ------------------------------------------------------------
// 2. Bài tập (tìm chữ TODO và sửa lại)
// ------------------------------------------------------------

// TODO 1: Viết class `GioHang` (giỏ hàng) với:
//   - `private cacMon: string[] = []` (mảng tên món hàng, khởi tạo rỗng)
//   - phương thức `themMon(ten: string): void` thêm 1 tên món vào cacMon
//   - phương thức `soLuongMon(): number` trả về số lượng món hiện có
class GioHang {
  private cacMon: string[] = [];

  themMon(ten: string): void {
    // TODO: viết code ở đây
  }

  soLuongMon(): number {
    // TODO: viết code ở đây
    return 0;
  }
}

// TODO 2: Viết class `DiemSo` dùng cú pháp rút gọn của constructor:
//   - `public readonly monHoc: string`
//   - `private diem: number`
//   và phương thức `xepLoai(): string` trả về "Giỏi" nếu diem >= 8,
//   "Khá" nếu diem >= 6.5, ngược lại "Cần cố gắng"
class DiemSo {
  constructor(
    public readonly monHoc: string,
    private diem: number,
  ) {}

  xepLoai(): string {
    // TODO: viết code ở đây
    return "";
  }
}

// TODO 3: Khai báo interface `CoTheBay` có phương thức `bay(): string`, rồi hoàn
//   thiện class `ChimBoCau implements CoTheBay` để bay() trả về
//   "Bồ câu đang bay trên trời"
interface CoTheBay {
  // TODO: khai báo phương thức bay(): string ở đây
}
class ChimBoCau implements CoTheBay {
  bay(): string {
    // TODO: return "Bồ câu đang bay trên trời";
    return "";
  }
}

// ------------------------------------------------------------
// 3. Chạy kiểm tra
// ------------------------------------------------------------
function chayKiemTra(): void {
  console.log("📚 BÀI 06: CLASS TRONG TYPESCRIPT\n");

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
  check(
    "ChimBoCau.bay()",
    (boCau as CoTheBay).bay(),
    "Bồ câu đang bay trên trời",
  );

  summary();
}

chayKiemTra();
