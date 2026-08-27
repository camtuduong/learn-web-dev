// ĐÁP ÁN — Bài 02: Toán tử và ép kiểu

public class Solution {

    static int phanNguyenCua(double x) { return (int) x; }

    static int laySoDu(int a, int b) { return a % b; }

    static boolean laSoChan(int n) { return n % 2 == 0; }

    static double tinhTrungBinhDouble(int a, int b) { return (a + b) / 2.0; }

    static long nhanLenPhayDong(int so, int soLanNhan) {
        return (long)(so * Math.pow(10, soLanNhan));
    }

    public static void main(String[] args) {
        System.out.println("📚 ĐÁP ÁN BÀI 02: TOÁN TỬ VÀ ÉP KIỂU\n");
        KiemTra.check("phanNguyenCua(3.9) = 3",     phanNguyenCua(3.9), 3);
        KiemTra.check("phanNguyenCua(-2.1) = -2",   phanNguyenCua(-2.1), -2);
        KiemTra.check("laySoDu(7, 3) = 1",          laySoDu(7, 3), 1);
        KiemTra.check("laySoDu(10, 5) = 0",         laySoDu(10, 5), 0);
        KiemTra.check("laSoChan(4) = true",          laSoChan(4), true);
        KiemTra.check("laSoChan(7) = false",         laSoChan(7), false);
        KiemTra.check("tinhTrungBinhDouble(3, 4) = 3.5", tinhTrungBinhDouble(3, 4), 3.5);
        KiemTra.check("nhanLenPhayDong(3, 5) = 300000", nhanLenPhayDong(3, 5), 300000L);
        KiemTra.summary();
    }
}
