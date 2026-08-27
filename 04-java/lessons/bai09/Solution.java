// ĐÁP ÁN — Bài 09: Kế thừa và Interface

public class Solution {

    interface CoTheTinh {
        double tinhDienTich();
        double tinhChuVi();
        default String moTa() {
            return String.format("Diện tích=%.2f, Chu vi=%.2f", tinhDienTich(), tinhChuVi());
        }
    }

    static abstract class HinhHoc implements CoTheTinh {
        private String mauSac;
        HinhHoc(String mauSac) { this.mauSac = mauSac; }
        String getMauSac() { return mauSac; }
        public abstract String toString();
    }

    static class HinhTron extends HinhHoc {
        private double banKinh;
        HinhTron(String mauSac, double banKinh) {
            super(mauSac);
            this.banKinh = banKinh;
        }
        public double tinhDienTich() { return Math.PI * banKinh * banKinh; }
        public double tinhChuVi()    { return 2 * Math.PI * banKinh; }
        public String toString() { return String.format("HinhTron{r=%.1f, mau='%s'}", banKinh, getMauSac()); }
    }

    static class HinhVuong extends HinhHoc {
        private double canh;
        HinhVuong(String mauSac, double canh) { super(mauSac); this.canh = canh; }
        public double tinhDienTich() { return canh * canh; }
        public double tinhChuVi()    { return 4 * canh; }
        public String toString() { return String.format("HinhVuong{canh=%.1f}", canh); }
    }

    public static void main(String[] args) {
        System.out.println("📚 ĐÁP ÁN BÀI 09: KẾ THỪA VÀ INTERFACE\n");
        HinhTron tron = new HinhTron("đỏ", 5.0);
        KiemTra.check("HinhTron.getMauSac() = 'đỏ'", tron.getMauSac(), "đỏ");
        KiemTra.check("HinhTron.tinhDienTich() ≈ 78.54", tron.tinhDienTich(), Math.PI * 25);
        KiemTra.check("HinhTron.tinhChuVi() ≈ 31.42", tron.tinhChuVi(), 2 * Math.PI * 5);
        HinhVuong vuong = new HinhVuong("xanh", 4.0);
        KiemTra.check("HinhVuong.tinhDienTich() = 16.0", vuong.tinhDienTich(), 16.0);
        KiemTra.check("HinhVuong.tinhChuVi() = 16.0", vuong.tinhChuVi(), 16.0);
        CoTheTinh[] cac = {tron, vuong};
        KiemTra.check("Polymorphism: cac[0] là HinhTron", cac[0] instanceof HinhTron, true);
        KiemTra.check("moTa() hoạt động qua interface", cac[1].moTa().contains("16"), true);
        KiemTra.summary();
    }
}
