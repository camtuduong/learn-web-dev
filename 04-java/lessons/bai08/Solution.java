// ĐÁP ÁN — Bài 08: Class và OOP

public class Solution {

    static class TaiKhoan {
        private String chuTaiKhoan;
        private double soDu;

        TaiKhoan(String chuTaiKhoan, double soDu) {
            this.chuTaiKhoan = chuTaiKhoan;
            this.soDu = Math.max(soDu, 0);
        }

        String getChuTaiKhoan() { return chuTaiKhoan; }
        double getSoDu()        { return soDu; }

        double napTien(double soTien) {
            if (soTien > 0) soDu += soTien;
            return soDu;
        }

        double rutTien(double soTien) {
            if (soTien > soDu) throw new IllegalArgumentException("Số dư không đủ");
            soDu -= soTien;
            return soDu;
        }

        @Override
        public String toString() {
            return String.format("TaiKhoan{chu='%s', soDu=%.1f}", chuTaiKhoan, soDu);
        }
    }

    static class HinhChuNhat {
        private double dai, rong;
        HinhChuNhat(double dai, double rong) { this.dai = dai; this.rong = rong; }
        double getDai()       { return dai; }
        double getRong()      { return rong; }
        double tinhDienTich() { return dai * rong; }
        double tinhChuVi()    { return 2 * (dai + rong); }
    }

    public static void main(String[] args) {
        System.out.println("📚 ĐÁP ÁN BÀI 08: CLASS VÀ OOP\n");
        TaiKhoan tk = new TaiKhoan("An", 1000);
        KiemTra.check("TaiKhoan.getChuTaiKhoan() = 'An'", tk.getChuTaiKhoan(), "An");
        KiemTra.check("napTien(500) = 1500.0", tk.napTien(500), 1500.0);
        KiemTra.check("rutTien(200) = 1300.0", tk.rutTien(200), 1300.0);
        boolean loiXayRa = false;
        try { tk.rutTien(9999); } catch (IllegalArgumentException e) { loiXayRa = true; }
        KiemTra.check("rutTien quá soDu ném exception", loiXayRa, true);
        HinhChuNhat hcn = new HinhChuNhat(4.0, 5.0);
        KiemTra.check("tinhDienTich() = 20.0", hcn.tinhDienTich(), 20.0);
        KiemTra.check("tinhChuVi() = 18.0", hcn.tinhChuVi(), 18.0);
        KiemTra.summary();
    }
}
