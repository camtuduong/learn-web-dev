// ĐÁP ÁN — Bài 01: Biến và kiểu dữ liệu
// Biên dịch & chạy: ./chay.sh 01 dapan

public class Solution {

    static String tenCuaBan = "Đường";
    static int namSinh = 2000;
    static double chieuCao = 1.72;
    static boolean daToiNghi = false;

    static int tinhTuoi() {
        return 2026 - namSinh;
    }

    static String taoLoiChao() {
        return String.format("Xin chào, %s! Bạn %d tuổi.", tenCuaBan, tinhTuoi());
    }

    public static void main(String[] args) {
        System.out.println("📚 ĐÁP ÁN BÀI 01: BIẾN VÀ KIỂU DỮ LIỆU\n");

        KiemTra.check("tenCuaBan phải là chuỗi không rỗng", !tenCuaBan.isEmpty(), true);
        KiemTra.check("namSinh phải > 1900", namSinh > 1900, true);
        KiemTra.check("chieuCao phải > 0.0", chieuCao > 0.0, true);
        KiemTra.check("daToiNghi phải là false", daToiNghi, false);
        KiemTra.check("tinhTuoi() = 2026 - namSinh", tinhTuoi(), 2026 - namSinh);
        KiemTra.check("taoLoiChao() chứa tên", taoLoiChao().contains(tenCuaBan), true);
        KiemTra.check("taoLoiChao() chứa 'tuổi'", taoLoiChao().contains("tuổi"), true);

        KiemTra.summary();
    }
}
