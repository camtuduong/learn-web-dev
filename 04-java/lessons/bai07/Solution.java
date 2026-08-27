// ĐÁP ÁN — Bài 07: String và StringBuilder

public class Solution {

    static String daoNguocChuoi(String s) {
        return new StringBuilder(s).reverse().toString();
    }

    static int demKyTu(String s, char kyTu) {
        int dem = 0;
        for (int i = 0; i < s.length(); i++) if (s.charAt(i) == kyTu) dem++;
        return dem;
    }

    static boolean laPalindrome(String s) {
        return s.equals(daoNguocChuoi(s));
    }

    static String titleCase(String s) {
        if (s == null || s.isEmpty()) return s;
        String[] words = s.split(" ");
        StringBuilder sb = new StringBuilder();
        for (String w : words) {
            if (!w.isEmpty()) sb.append(Character.toUpperCase(w.charAt(0))).append(w.substring(1)).append(" ");
        }
        return sb.toString().trim();
    }

    static int demSoTu(String s) {
        if (s == null || s.trim().isEmpty()) return 0;
        return s.trim().split("\\s+").length;
    }

    public static void main(String[] args) {
        System.out.println("📚 ĐÁP ÁN BÀI 07: STRING\n");
        KiemTra.check("daoNguocChuoi('hello') = 'olleh'", daoNguocChuoi("hello"), "olleh");
        KiemTra.check("demKyTu('banana', 'a') = 3", demKyTu("banana", 'a'), 3);
        KiemTra.check("laPalindrome('racecar') = true", laPalindrome("racecar"), true);
        KiemTra.check("laPalindrome('hello') = false", laPalindrome("hello"), false);
        KiemTra.check("titleCase('xin chào world')", titleCase("xin chào world"), "Xin Chào World");
        KiemTra.check("demSoTu('hello world') = 2", demSoTu("hello world"), 2);
        KiemTra.check("demSoTu('') = 0", demSoTu(""), 0);
        KiemTra.summary();
    }
}
