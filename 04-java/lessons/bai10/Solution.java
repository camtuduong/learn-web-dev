// ĐÁP ÁN — Bài 10: Xử lý ngoại lệ

public class Solution {

    static class SoDuKhongDuException extends RuntimeException {
        SoDuKhongDuException(String message) { super(message); }
    }

    static double chiaSo(int a, int b) {
        if (b == 0) throw new ArithmeticException("Không thể chia cho 0");
        return (double) a / b;
    }

    static int chuyenSangInt(String s) {
        try { return Integer.parseInt(s); }
        catch (NumberFormatException e) { return -1; }
    }

    static double rutTienAnToan(double soDu, double soRut) {
        if (soRut > soDu) throw new SoDuKhongDuException(
            "Số dư không đủ: cần " + soRut + " nhưng chỉ có " + soDu);
        return soDu - soRut;
    }

    static int docMangAnToan(int[] mang, int index) {
        try { return mang[index]; }
        catch (ArrayIndexOutOfBoundsException e) { return 0; }
    }

    public static void main(String[] args) {
        System.out.println("📚 ĐÁP ÁN BÀI 10: XỬ LÝ NGOẠI LỆ\n");
        KiemTra.check("chiaSo(10, 2) = 5.0", chiaSo(10, 2), 5.0);
        boolean loiChia = false;
        try { chiaSo(5, 0); } catch (ArithmeticException e) { loiChia = true; }
        KiemTra.check("chiaSo(5, 0) ném ArithmeticException", loiChia, true);
        KiemTra.check("chuyenSangInt('42') = 42", chuyenSangInt("42"), 42);
        KiemTra.check("chuyenSangInt('abc') = -1", chuyenSangInt("abc"), -1);
        KiemTra.check("rutTienAnToan(1000, 200) = 800.0", rutTienAnToan(1000, 200), 800.0);
        boolean loiRut = false;
        try { rutTienAnToan(100, 500); } catch (SoDuKhongDuException e) { loiRut = true; }
        KiemTra.check("rutTienAnToan ném SoDuKhongDuException", loiRut, true);
        KiemTra.check("docMangAnToan[1] = 20", docMangAnToan(new int[]{10,20,30}, 1), 20);
        KiemTra.check("docMangAnToan ngoài phạm vi = 0", docMangAnToan(new int[]{10,20,30}, 99), 0);
        KiemTra.summary();
    }
}
