// Bài 09: Kế thừa và Interface (Inheritance & Interface)
// ------------------------------------------------------------
// 📖 Java chỉ hỗ trợ kế thừa đơn (single inheritance): 1 class chỉ
//    extends được 1 class. Nhưng có thể implements NHIỀU interface.
//    abstract class: class có thể có phương thức trừu tượng (chưa có body).
//    interface: hợp đồng — bất kỳ class implement đều phải cài đặt đủ.
//
// Biên dịch & chạy: ./chay.sh 09

public class Bai {

    // ---- Interface ----

    interface CoTheTinh {
        double tinhDienTich();
        double tinhChuVi();
        // interface có thể có default method (Java 8+)
        default String moTa() {
            return String.format("Diện tích=%.2f, Chu vi=%.2f", tinhDienTich(), tinhChuVi());
        }
    }

    // ---- Abstract class ----

    // TODO 1: Viết abstract class HinhHoc implements CoTheTinh
    //   - Có private String mauSac
    //   - Constructor(String mauSac)
    //   - Getter getMauSac()
    //   - Abstract method mota() chưa có body
    static abstract class HinhHoc implements CoTheTinh {
        // TODO: viết code ở đây
    }

    // ---- Concrete classes ----

    // TODO 2: Viết class HinhTron extends HinhHoc
    //   - Constructor(String mauSac, double banKinh)
    //   - tinhDienTich(): PI * r^2  (dùng Math.PI)
    //   - tinhChuVi(): 2 * PI * r
    //   - toString(): "HinhTron{r=<r>, mau='<mau>'}"
    static class HinhTron extends HinhHoc {
        // TODO: viết code ở đây
        public double tinhDienTich() { return 0; }
        public double tinhChuVi()    { return 0; }
    }

    // TODO 3: Viết class HinhVuong extends HinhHoc
    //   - Constructor(String mauSac, double canh)
    //   - tinhDienTich(): canh^2
    //   - tinhChuVi(): 4 * canh
    static class HinhVuong extends HinhHoc {
        // TODO: viết code ở đây
        public double tinhDienTich() { return 0; }
        public double tinhChuVi()    { return 0; }
    }

    // ---- Kiểm tra ----
    public static void main(String[] args) {
        System.out.println("📚 BÀI 09: KẾ THỪA VÀ INTERFACE\n");

        HinhTron tron = new HinhTron("đỏ", 5.0);
        KiemTra.check("HinhTron.getMauSac() = 'đỏ'",
                tron.getMauSac(), "đỏ");
        KiemTra.check("HinhTron.tinhDienTich() ≈ 78.54",
                tron.tinhDienTich(), Math.PI * 25);
        KiemTra.check("HinhTron.tinhChuVi() ≈ 31.42",
                tron.tinhChuVi(), 2 * Math.PI * 5);

        HinhVuong vuong = new HinhVuong("xanh", 4.0);
        KiemTra.check("HinhVuong.tinhDienTich() = 16.0",
                vuong.tinhDienTich(), 16.0);
        KiemTra.check("HinhVuong.tinhChuVi() = 16.0",
                vuong.tinhChuVi(), 16.0);

        // Polymorphism: dùng interface reference
        CoTheTinh[] cac = {tron, vuong};
        KiemTra.check("Polymorphism: cac[0] là HinhTron",
                cac[0] instanceof HinhTron, true);
        KiemTra.check("moTa() hoạt động qua interface",
                cac[1].moTa().contains("16"), true);

        KiemTra.summary();
    }
}
