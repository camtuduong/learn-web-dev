// Bài 03: Cấu trúc điều kiện (Conditionals)
// Biên dịch & chạy: ./chay.sh 03

public class Bai {

    // ---- Bài tập ----

    // TODO 1: Viết xepLoai(int diem) trả về:
    //   "Giỏi" (>=8), "Khá" (>=6.5), "Trung bình" (>=5), "Yếu" (<5)
    static String xepLoai(int diem) {
        // TODO: if/else if/else
        return "";
    }

    // TODO 2: Viết tenThu(int so) dùng switch expression (Java 14+):
    //   1->"Thứ Hai", 2->"Thứ Ba", ..., 7->"Chủ Nhật", khác->"Không hợp lệ"
    static String tenThu(int so) {
        // TODO: dùng switch(so) { case 1 -> "Thứ Hai"; ... default -> "..."; }
        return "";
    }

    // TODO 3: Viết absolute(int n) trả về giá trị tuyệt đối
    // bằng toán tử ba ngôi (ternary): điều_kiện ? nếu_đúng : nếu_sai
    static int absolute(int n) {
        // TODO: n < 0 ? -n : n
        return 0;
    }

    // TODO 4: Viết phanLoaiBMI(double bmi) trả về:
    //   "Thiếu cân" (<18.5), "Bình thường" (<25), "Thừa cân" (<30), "Béo phì" (>=30)
    static String phanLoaiBMI(double bmi) {
        // TODO
        return "";
    }

    // ---- Kiểm tra ----
    public static void main(String[] args) {
        System.out.println("📚 BÀI 03: CẤU TRÚC ĐIỀU KIỆN\n");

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
