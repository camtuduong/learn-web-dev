// ============================================================
// Bài 01: Biến và kiểu dữ liệu (Variables & Data Types)
// ------------------------------------------------------------
// 📖 Vì sao phải học phần này trước?
//   Java là ngôn ngữ kiểu TĨNH (statically typed): bạn PHẢI khai
//   báo kiểu dữ liệu của biến trước khi dùng, và kiểu đó KHÔNG
//   thể thay đổi sau khi khai báo (khác với JS). Điều này giúp
//   trình biên dịch bắt lỗi trước khi chạy chương trình.
//
//   Biên dịch & chạy: ./chay.sh 01
// ============================================================

public class Bai {

    // ---- 1. Lý thuyết ngắn ----

    // Các kiểu nguyên thuỷ (primitive):
    // byte  (8-bit, -128..127)   | short (16-bit)
    // int   (32-bit, ~2 tỉ)     | long  (64-bit, hậu tố L)
    // float (32-bit thập phân, hậu tố f) | double (64-bit, mặc định)
    // boolean (true/false)       | char  ('A', '\n')

    // String KHÔNG phải primitive — đó là Object (class).
    // String được đặc biệt: có thể gán bằng "..." thay vì new String(...)

    // Java 10+ hỗ trợ `var`: trình biên dịch TỰ SUY RA kiểu từ giá trị ban đầu
    // (không phải "kiểu động" — kiểu vẫn cố định sau khi suy ra)

    // ---- 2. Bài tập ----

    // TODO 1: Khai báo biến `tenCua Ban` kiểu String, gán tên của bạn
    // (gợi ý: String tenCuaBan = "...";)
    static String tenCuaBan = ""; // <-- sửa giá trị này

    // TODO 2: Khai báo biến `namSinh` kiểu int, gán năm sinh của bạn
    static int namSinh = 0; // <-- sửa giá trị này

    // TODO 3: Khai báo biến `chieuCao` kiểu double, gán chiều cao (m)
    static double chieuCao = 0.0; // <-- sửa giá trị này

    // TODO 4: Khai báo biến `daToiNghi` kiểu boolean = false
    static boolean daToiNghi; // <-- gán giá trị false

    // TODO 5: Viết phương thức tinhTuoi() trả về (int) tuổi
    // = 2026 - namSinh (dùng biến namSinh đã khai báo ở trên)
    static int tinhTuoi() {
        // TODO: viết code ở đây
        return 0;
    }

    // TODO 6: Viết phương thức taoLoiChao() trả về chuỗi:
    // "Xin chào, <tenCuaBan>! Bạn <tuoi> tuổi."
    // (dùng String.format hoặc nối chuỗi bằng +)
    static String taoLoiChao() {
        // TODO: viết code ở đây
        return "";
    }

    // ---- 3. Kiểm tra (không sửa) ----

    public static void main(String[] args) {
        System.out.println("📚 BÀI 01: BIẾN VÀ KIỂU DỮ LIỆU\n");

        KiemTra.check("tenCuaBan phải là chuỗi không rỗng",
                !tenCuaBan.isEmpty(), true);
        KiemTra.check("namSinh phải > 1900",
                namSinh > 1900, true);
        KiemTra.check("chieuCao phải > 0.0",
                chieuCao > 0.0, true);
        KiemTra.check("daToiNghi phải là false",
                daToiNghi, false);
        KiemTra.check("tinhTuoi() = 2026 - namSinh",
                tinhTuoi(), 2026 - namSinh);
        KiemTra.check("taoLoiChao() chứa tên",
                taoLoiChao().contains(tenCuaBan), true);
        KiemTra.check("taoLoiChao() chứa 'tuổi'",
                taoLoiChao().contains("tuổi"), true);

        KiemTra.summary();
    }
}
