// Bài 05: Phương thức (Methods)
// ------------------------------------------------------------
// 📖 Điểm quan trọng của Java: mọi phương thức PHẢI nằm trong 1 class.
//    Không có "hàm độc lập" như JS. Dùng static khi phương thức không
//    cần truy cập dữ liệu của đối tượng (chạy được mà không cần new).
//
// Biên dịch & chạy: ./chay.sh 05

public class Bai {

    // ---- Ví dụ: overloading (cùng tên, khác tham số) ----
    // Java cho phép nhiều phương thức trùng tên nếu khác số/kiểu tham số
    static int cong(int a, int b)       { return a + b; }
    static double cong(double a, double b) { return a + b; }
    static String cong(String a, String b) { return a + b; } // nối chuỗi

    // ---- Bài tập ----

    // TODO 1: Viết phương thức `max(int a, int b, int c)` trả về số lớn nhất
    static int max(int a, int b, int c) {
        // TODO: so sánh 3 số, trả về lớn nhất
        return 0;
    }

    // TODO 2: Viết phương thức varargs `tong(int... cacSo)` tính tổng
    // bất kỳ số lượng số nguyên truyền vào (varargs trong Java giống rest ... của JS)
    static int tong(int... cacSo) {
        // TODO: int tong = 0; for (int so : cacSo) tong += so; return tong;
        return 0;
    }

    // TODO 3: Viết phương thức đệ quy `fibonacci(int n)` trả về số Fibonacci thứ n
    // fibonacci(0)=0, fibonacci(1)=1, fibonacci(n)=fibonacci(n-1)+fibonacci(n-2)
    static int fibonacci(int n) {
        // TODO: điều kiện dừng + gọi đệ quy
        return 0;
    }

    // TODO 4: Viết phương thức `doiChoXauHon(int[] mang)` hoán đổi phần tử đầu
    // và cuối của mảng (sửa TẠI CHỖ — Java truyền mảng qua tham chiếu)
    static void doiChoXauHon(int[] mang) {
        // TODO: int tam = mang[0]; mang[0] = mang[mang.length-1]; ...
    }

    // ---- Kiểm tra ----
    public static void main(String[] args) {
        System.out.println("📚 BÀI 05: PHƯƠNG THỨC\n");

        KiemTra.check("max(3,7,2) = 7",       max(3, 7, 2),         7);
        KiemTra.check("max(-1,-5,-2) = -1",   max(-1, -5, -2),      -1);
        KiemTra.check("tong() = 0",            tong(),               0);
        KiemTra.check("tong(1,2,3,4) = 10",    tong(1, 2, 3, 4),    10);
        KiemTra.check("fibonacci(0) = 0",      fibonacci(0),         0);
        KiemTra.check("fibonacci(1) = 1",      fibonacci(1),         1);
        KiemTra.check("fibonacci(7) = 13",     fibonacci(7),         13);

        int[] mang = {10, 20, 30, 40, 50};
        doiChoXauHon(mang);
        KiemTra.check("doiChoXauHon: phần tử đầu = 50",  mang[0],   50);
        KiemTra.check("doiChoXauHon: phần tử cuối = 10", mang[4],   10);

        KiemTra.summary();
    }
}
