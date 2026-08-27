// Bài 07: String và StringBuilder
// ------------------------------------------------------------
// 📖 String trong Java là IMMUTABLE (bất biến): mọi thao tác như
//    toUpperCase(), replace()... đều trả về String MỚI, không sửa
//    chuỗi gốc. Dùng StringBuilder khi cần nối chuỗi trong vòng lặp
//    (hiệu quả hơn dùng + nhiều lần vì tránh tạo object trung gian).
//
// Biên dịch & chạy: ./chay.sh 07

public class Bai {

    // TODO 1: Đảo ngược chuỗi bằng StringBuilder.reverse()
    static String daoNguocChuoi(String s) {
        // TODO: return new StringBuilder(s).reverse().toString();
        return "";
    }

    // TODO 2: Đếm số lần xuất hiện của ký tự `kyTu` trong chuỗi `s`
    // (dùng vòng for và s.charAt(i))
    static int demKyTu(String s, char kyTu) {
        // TODO
        return 0;
    }

    // TODO 3: Kiểm tra chuỗi có phải palindrome không
    // (đọc xuôi = đọc ngược, ví dụ "racecar", "abba")
    // Gợi ý: so sánh s với daoNguocChuoi(s)
    static boolean laPalindrome(String s) {
        // TODO
        return false;
    }

    // TODO 4: Viết hoa chữ cái đầu mỗi từ (Title Case)
    // Ví dụ: "xin chào the world" -> "Xin Chào The World"
    // Gợi ý: split(" "), dùng Character.toUpperCase(word.charAt(0))
    //        rồi nối bằng StringBuilder
    static String titleCase(String s) {
        // TODO
        return "";
    }

    // TODO 5: Đếm số từ trong chuỗi (các từ ngăn cách bởi khoảng trắng)
    // Gợi ý: s.trim().split("\\s+").length, xử lý chuỗi rỗng trả về 0
    static int demSoTu(String s) {
        // TODO
        return 0;
    }

    // ---- Kiểm tra ----
    public static void main(String[] args) {
        System.out.println("📚 BÀI 07: STRING VÀ STRINGBUILDER\n");

        KiemTra.check("daoNguocChuoi('hello') = 'olleh'",
                daoNguocChuoi("hello"), "olleh");
        KiemTra.check("demKyTu('banana', 'a') = 3",
                demKyTu("banana", 'a'), 3);
        KiemTra.check("laPalindrome('racecar') = true",
                laPalindrome("racecar"), true);
        KiemTra.check("laPalindrome('hello') = false",
                laPalindrome("hello"), false);
        KiemTra.check("titleCase('xin chào world')",
                titleCase("xin chào world"), "Xin Chào World");
        KiemTra.check("demSoTu('hello world') = 2",
                demSoTu("hello world"), 2);
        KiemTra.check("demSoTu('') = 0",
                demSoTu(""), 0);

        KiemTra.summary();
    }
}
