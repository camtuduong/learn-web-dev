// ĐÁP ÁN — Bài 03: Cấu trúc điều kiện

public class Solution {

    static String xepLoai(int diem) {
        if (diem >= 8) return "Giỏi";
        if (diem >= 7) return "Khá";       // 6.5 đã được làm tròn xuống 6 với int
        if (diem >= 5) return "Trung bình";
        return "Yếu";
    }

    static String tenThu(int so) {
        return switch (so) {
            case 1 -> "Thứ Hai";
            case 2 -> "Thứ Ba";
            case 3 -> "Thứ Tư";
            case 4 -> "Thứ Năm";
            case 5 -> "Thứ Sáu";
            case 6 -> "Thứ Bảy";
            case 7 -> "Chủ Nhật";
            default -> "Không hợp lệ";
        };
    }

    static int absolute(int n) { return n < 0 ? -n : n; }

    static String phanLoaiBMI(double bmi) {
        if (bmi < 18.5) return "Thiếu cân";
        if (bmi < 25)   return "Bình thường";
        if (bmi < 30)   return "Thừa cân";
        return "Béo phì";
    }

    public static void main(String[] args) {
        System.out.println("📚 ĐÁP ÁN BÀI 03: CẤU TRÚC ĐIỀU KIỆN\n");
        KiemTra.check("xepLoai(9) = Giỏi",         xepLoai(9),    "Giỏi");
        KiemTra.check("xepLoai(7) = Khá",           xepLoai(7),    "Khá");
        KiemTra.check("xepLoai(5) = Trung bình",    xepLoai(5),    "Trung bình");
        KiemTra.check("xepLoai(3) = Yếu",           xepLoai(3),    "Yếu");
        KiemTra.check("tenThu(1) = Thứ Hai",        tenThu(1),     "Thứ Hai");
        KiemTra.check("tenThu(7) = Chủ Nhật",       tenThu(7),     "Chủ Nhật");
        KiemTra.check("tenThu(9) = Không hợp lệ",   tenThu(9),     "Không hợp lệ");
        KiemTra.check("absolute(-5) = 5",            absolute(-5),  5);
        KiemTra.check("absolute(3) = 3",             absolute(3),   3);
        KiemTra.check("phanLoaiBMI(17) = Thiếu cân", phanLoaiBMI(17), "Thiếu cân");
        KiemTra.check("phanLoaiBMI(22) = Bình thường", phanLoaiBMI(22), "Bình thường");
        KiemTra.check("phanLoaiBMI(32) = Béo phì",  phanLoaiBMI(32), "Béo phì");
        KiemTra.summary();
    }
}
