// ĐÁP ÁN — Bài 05: Phương thức

public class Solution {

    static int max(int a, int b, int c) {
        return Math.max(a, Math.max(b, c));
    }

    static int tong(int... cacSo) {
        int tong = 0;
        for (int so : cacSo) tong += so;
        return tong;
    }

    static int fibonacci(int n) {
        if (n <= 0) return 0;
        if (n == 1) return 1;
        return fibonacci(n - 1) + fibonacci(n - 2);
    }

    static void doiChoXauHon(int[] mang) {
        int tam = mang[0];
        mang[0] = mang[mang.length - 1];
        mang[mang.length - 1] = tam;
    }

    public static void main(String[] args) {
        System.out.println("📚 ĐÁP ÁN BÀI 05: PHƯƠNG THỨC\n");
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
