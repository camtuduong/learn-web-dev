// Bài 04: Vòng lặp (Loops)
// Biên dịch & chạy: ./chay.sh 04

public class Bai {

    // TODO 1: Tính tổng từ 1 đến n bằng vòng lặp for
    static int tongTu1DenN(int n) {
        // TODO: int tong = 0; for (int i = 1; i <= n; i++) tong += i; return tong;
        return 0;
    }

    // TODO 2: Tính giai thừa n! bằng while (quy ước: giaiThua(0) = 1)
    static long giaiThua(int n) {
        // TODO: long ketqua = 1; while (n > 1) { ketqua *= n--; } return ketqua;
        return 0;
    }

    // TODO 3: Đếm số chữ số của n (không dùng String, dùng vòng lặp / n)
    // Ví dụ: demChuSo(12345) = 5, demChuSo(0) = 1
    static int demChuSo(int n) {
        if (n == 0) return 1;
        // TODO: int dem = 0; lặp chia n cho 10 cho đến khi n == 0
        return 0;
    }

    // TODO 4: Kiểm tra n có phải số nguyên tố không
    // (chỉ chia hết cho 1 và chính nó, n < 2 không phải nguyên tố)
    static boolean laSoNguyenTo(int n) {
        // TODO: for i từ 2 đến sqrt(n), nếu n % i == 0 return false
        return false;
    }

    // TODO 5: In hình tam giác sao (dùng 2 vòng lặp lồng nhau),
    // trả về chuỗi kết quả (mỗi hàng i có i dấu *, ngăn cách bằng '\n')
    // tamGiacSao(3) = "* \n** \n*** " (hoặc tương tự)
    static String tamGiacSao(int n) {
        // TODO: StringBuilder sb = new StringBuilder();
        //        for i = 1..n: for j = 1..i: sb.append("*"); sb.append("\n");
        //        return sb.toString().trim();
        return "";
    }

    // ---- Kiểm tra ----
    public static void main(String[] args) {
        System.out.println("📚 BÀI 04: VÒNG LẶP\n");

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
