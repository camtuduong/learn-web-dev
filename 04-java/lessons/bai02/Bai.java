// ============================================================
// Bài 02: Toán tử và ép kiểu (Operators & Type Casting)
// ------------------------------------------------------------
// 📖 Điểm khác biệt quan trọng so với JS:
//   Java KHÔNG tự động ép kiểu ngầm giữa String và số (không có
//   "5" + 3 = "53" kiểu JS). Nhưng Java có ép kiểu ngầm AN TOÀN
//   giữa các kiểu số (int → long → double tự động), và ép kiểu
//   tường minh (explicit cast) khi đi ngược chiều: (int) 3.9 = 3.
//
//   Biên dịch & chạy: ./chay.sh 02
// ============================================================

public class Bai {

    // ---- 1. Ví dụ đã viết sẵn — đọc trước khi làm bài tập ----

    static void viduy() {
        // (a) Ép kiểu ngầm (widening): an toàn, tự động
        int soNguyen = 10;
        long soLon   = soNguyen;    // int → long: tự động
        double soThap = soNguyen;   // int → double: tự động
        System.out.println(soLon + " " + soThap); // 10 10.0

        // (b) Ép kiểu tường minh (narrowing cast): có thể mất dữ liệu
        double pi = 3.14159;
        int phanNguyen = (int) pi;  // = 3 (cắt bỏ phần thập phân)
        System.out.println(phanNguyen); // 3

        // (c) Toán tử chia số nguyên: kết quả luôn là int (bỏ phần dư)
        System.out.println(7 / 2);   // 3, KHÔNG phải 3.5!
        System.out.println(7.0 / 2); // 3.5 (vì 7.0 là double)
        System.out.println(7 % 2);   // 1 (toán tử modulo / chia lấy dư)

        // (d) Toán tử tăng/giảm
        int x = 5;
        System.out.println(x++); // 5 (dùng x rồi mới tăng)
        System.out.println(++x); // 7 (tăng trước rồi dùng)

        // (e) Toán tử so sánh — kết quả là boolean
        System.out.println(5 > 3);   // true
        System.out.println(5 == 5);  // true
        // CẢNH BÁO: dùng == với Object (String) so sánh ĐỊA CHỈ, không phải nội dung!
        String a = new String("hi");
        String b = new String("hi");
        System.out.println(a == b);      // false (2 object khác nhau)
        System.out.println(a.equals(b)); // true  (nội dung giống nhau)
        // => LUÔN dùng .equals() khi so sánh String và Object
    }

    // ---- 2. Bài tập ----

    // TODO 1: Viết phương thức `phanNguyenCua(double x)` trả về phần nguyên
    // của x (ép kiểu sang int bằng (int) cast)
    static int phanNguyenCua(double x) {
        // TODO: viết code ở đây
        return 0;
    }

    // TODO 2: Viết phương thức `laySoDu(int a, int b)` trả về số dư của a chia b
    static int laySoDu(int a, int b) {
        // TODO: viết code ở đây
        return 0;
    }

    // TODO 3: Viết phương thức `laSoChan(int n)` trả về true nếu n chia hết cho 2
    static boolean laSoChan(int n) {
        // TODO: dùng toán tử % để kiểm tra
        return false;
    }

    // TODO 4: Viết phương thức `tinhTrungBinhDouble(int a, int b)` trả về
    // trung bình cộng dưới dạng double (gợi ý: ít nhất 1 vế phải là double
    // để tránh chia nguyên, ví dụ: (double)(a + b) / 2 hoặc (a + b) / 2.0)
    static double tinhTrungBinhDouble(int a, int b) {
        // TODO: viết code ở đây
        return 0;
    }

    // TODO 5: Viết phương thức `nhanLenPhayDong(int so, int soLanNhan)` trả về
    // số kết quả là `so` nhân với 10 mũ soLanNhan dưới dạng long
    // (ví dụ: nhanLenPhayDong(3, 5) = 300000L)
    static long nhanLenPhayDong(int so, int soLanNhan) {
        // TODO: dùng vòng lặp hoặc Math.pow() rồi cast sang long
        return 0;
    }

    // ---- 3. Kiểm tra ----

    public static void main(String[] args) {
        System.out.println("📚 BÀI 02: TOÁN TỬ VÀ ÉP KIỂU\n");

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
