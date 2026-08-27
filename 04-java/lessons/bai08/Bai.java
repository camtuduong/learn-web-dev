// Bài 08: Class và OOP (Object-Oriented Programming)
// ------------------------------------------------------------
// 📖 Java được thiết kế từ đầu xung quanh OOP. Mọi thứ trong Java
//    (trừ primitive types) đều là Object. Nguyên tắc encapsulation:
//    biến private + getter/setter public. Constructor: phương thức
//    đặc biệt cùng tên class, không có kiểu trả về.
//
// Biên dịch & chạy: ./chay.sh 08

public class Bai {

    // ---- Bài tập 1: Viết class TaiKhoan ----
    // TODO: Hoàn thiện class TaiKhoan bên dưới
    static class TaiKhoan {
        // TODO: Khai báo private String chuTaiKhoan, private double soDu

        // TODO: Constructor nhận chuTaiKhoan và soDu ban đầu (phải >= 0)

        // TODO: getter getChuTaiKhoan(), getSoDu()

        // TODO: napTien(double soTien) — cộng vào soDu (soTien phải > 0), trả về soDu mới
        double napTien(double soTien) { return 0; }

        // TODO: rutTien(double soTien) — nếu soTien > soDu throw IllegalArgumentException
        //       "Số dư không đủ", ngược lại trừ và trả về soDu mới
        double rutTien(double soTien) { return 0; }

        // TODO: toString() trả về "TaiKhoan{chu='<ten>', soDu=<so>}"
        // (dùng @Override annotation)
    }

    // ---- Bài tập 2: Viết class HinhChuNhat ----
    static class HinhChuNhat {
        // TODO: private double dai, rong (bắt buộc > 0)
        // TODO: Constructor(double dai, double rong)
        // TODO: getDai(), getRong()
        // TODO: tinhDienTich() trả về dai * rong
        // TODO: tinhChuVi() trả về 2 * (dai + rong)
        double tinhDienTich() { return 0; }
        double tinhChuVi()    { return 0; }
    }

    // ---- Kiểm tra ----
    public static void main(String[] args) {
        System.out.println("📚 BÀI 08: CLASS VÀ OOP\n");

        // Test TaiKhoan
        TaiKhoan tk = new TaiKhoan("An", 1000);
        KiemTra.check("TaiKhoan.getChuTaiKhoan() = 'An'",
                tk.getChuTaiKhoan(), "An");
        KiemTra.check("napTien(500) = 1500.0",
                tk.napTien(500), 1500.0);
        KiemTra.check("rutTien(200) = 1300.0",
                tk.rutTien(200), 1300.0);
        boolean loiXayRa = false;
        try { tk.rutTien(9999); } catch (IllegalArgumentException e) { loiXayRa = true; }
        KiemTra.check("rutTien quá soDu ném IllegalArgumentException", loiXayRa, true);

        // Test HinhChuNhat
        HinhChuNhat hcn = new HinhChuNhat(4.0, 5.0);
        KiemTra.check("HinhChuNhat.tinhDienTich() = 20.0",
                hcn.tinhDienTich(), 20.0);
        KiemTra.check("HinhChuNhat.tinhChuVi() = 18.0",
                hcn.tinhChuVi(), 18.0);

        KiemTra.summary();
    }
}
