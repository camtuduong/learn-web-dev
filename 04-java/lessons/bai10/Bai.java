// Bài 10: Xử lý ngoại lệ (Exception Handling)
// Biên dịch & chạy: ./chay.sh 10

public class Bai {

    // ---- Custom Exception ----

    // TODO 1: Tạo class SoDuKhongDuException extends RuntimeException
    //   với constructor nhận message và gọi super(message)
    static class SoDuKhongDuException extends RuntimeException {
        // TODO: viết code ở đây
    }

    // TODO 2: Viết phương thức chiaSo(int a, int b) trả về kết quả a/b
    //   Nếu b == 0: throw new ArithmeticException("Không thể chia cho 0")
    static double chiaSo(int a, int b) {
        // TODO
        return 0;
    }

    // TODO 3: Viết phương thức chuyenSangInt(String s) parse String sang int.
    //   Nếu không parse được: throw new NumberFormatException (tự ném từ Integer.parseInt)
    //   Bọc bằng try-catch, nếu lỗi trả về -1
    static int chuyenSangInt(String s) {
        // TODO: try { return Integer.parseInt(s); } catch (...) { return -1; }
        return 0;
    }

    // TODO 4: Viết phương thức rutTienAnToan(double soDu, double soRut)
    //   Nếu soRut > soDu: throw new SoDuKhongDuException("Số dư không đủ: cần " + soRut + " nhưng chỉ có " + soDu)
    //   Ngược lại: return soDu - soRut
    static double rutTienAnToan(double soDu, double soRut) {
        // TODO
        return 0;
    }

    // TODO 5: Viết phương thức docMangAnToan(int[] mang, int index) trả về
    //   phần tử mang[index], nếu index ngoài phạm vi trả về 0 (không throw)
    static int docMangAnToan(int[] mang, int index) {
        // TODO: try { return mang[index]; } catch (ArrayIndexOutOfBoundsException e) { return 0; }
        return 0;
    }

    // ---- Kiểm tra ----
    public static void main(String[] args) {
        System.out.println("📚 BÀI 10: XỬ LÝ NGOẠI LỆ\n");

        KiemTra.check("chiaSo(10, 2) = 5.0",  chiaSo(10, 2), 5.0);

        boolean loiChia = false;
        try { chiaSo(5, 0); } catch (ArithmeticException e) { loiChia = true; }
        KiemTra.check("chiaSo(5, 0) ném ArithmeticException", loiChia, true);

        KiemTra.check("chuyenSangInt('42') = 42",  chuyenSangInt("42"),   42);
        KiemTra.check("chuyenSangInt('abc') = -1", chuyenSangInt("abc"), -1);

        KiemTra.check("rutTienAnToan(1000, 200) = 800.0", rutTienAnToan(1000, 200), 800.0);
        boolean loiRut = false;
        try { rutTienAnToan(100, 500); } catch (SoDuKhongDuException e) { loiRut = true; }
        KiemTra.check("rutTienAnToan quá soDu ném SoDuKhongDuException", loiRut, true);

        KiemTra.check("docMangAnToan[1] = 20",
                docMangAnToan(new int[]{10,20,30}, 1), 20);
        KiemTra.check("docMangAnToan index ngoài phạm vi = 0",
                docMangAnToan(new int[]{10,20,30}, 99), 0);

        KiemTra.summary();
    }
}
