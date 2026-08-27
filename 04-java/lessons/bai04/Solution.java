// ĐÁP ÁN — Bài 04: Vòng lặp

public class Solution {

    static int tongTu1DenN(int n) {
        int tong = 0;
        for (int i = 1; i <= n; i++) tong += i;
        return tong;
    }

    static long giaiThua(int n) {
        long ketQua = 1;
        while (n > 1) ketQua *= n--;
        return ketQua;
    }

    static int demChuSo(int n) {
        if (n == 0) return 1;
        n = Math.abs(n);
        int dem = 0;
        while (n > 0) { dem++; n /= 10; }
        return dem;
    }

    static boolean laSoNguyenTo(int n) {
        if (n < 2) return false;
        for (int i = 2; i <= Math.sqrt(n); i++) {
            if (n % i == 0) return false;
        }
        return true;
    }

    static String tamGiacSao(int n) {
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= n; i++) {
            for (int j = 0; j < i; j++) sb.append("*");
            sb.append("\n");
        }
        return sb.toString().trim();
    }

    public static void main(String[] args) {
        System.out.println("📚 ĐÁP ÁN BÀI 04: VÒNG LẶP\n");
        KiemTra.check("tongTu1DenN(5) = 15",     tongTu1DenN(5),   15);
        KiemTra.check("tongTu1DenN(100) = 5050",  tongTu1DenN(100), 5050);
        KiemTra.check("giaiThua(5) = 120",        giaiThua(5),      120L);
        KiemTra.check("giaiThua(0) = 1",          giaiThua(0),      1L);
        KiemTra.check("demChuSo(12345) = 5",      demChuSo(12345),  5);
        KiemTra.check("demChuSo(0) = 1",          demChuSo(0),      1);
        KiemTra.check("laSoNguyenTo(7) = true",   laSoNguyenTo(7),  true);
        KiemTra.check("laSoNguyenTo(9) = false",  laSoNguyenTo(9),  false);
        KiemTra.check("laSoNguyenTo(2) = true",   laSoNguyenTo(2),  true);
        String tam3 = tamGiacSao(3).trim();
        KiemTra.check("tamGiacSao(3) có 3 dòng",  tam3.split("\n").length, 3);
        KiemTra.check("tamGiacSao(3) dòng 3 = ***", tam3.split("\n")[2].trim(), "***");
        KiemTra.summary();
    }
}
