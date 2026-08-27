// ============================================================
// KiemTra.java — Bộ công cụ tự chấm điểm cho khoá học Java
// ------------------------------------------------------------
// Dùng: KiemTra.check("mô tả", giáTrịThực, giáTrịMongĐợi);
//       KiemTra.summary();
// ============================================================

public class KiemTra {
    private static int total = 0;
    private static int passed = 0;

    /** So sánh 2 Object (dùng .equals), in ✅/❌ */
    public static void check(String desc, Object actual, Object expected) {
        total++;
        boolean ok;
        if (actual == null && expected == null) {
            ok = true;
        } else if (actual == null || expected == null) {
            ok = false;
        } else {
            ok = actual.equals(expected);
        }
        if (ok) {
            passed++;
            System.out.println("  ✅ " + desc);
        } else {
            System.out.println("  ❌ " + desc);
            System.out.println("     Mong đợi : " + expected);
            System.out.println("     Nhận được: " + actual);
        }
    }

    /** Overload cho int (tránh nhầm lẫn khi so sánh Integer với Long) */
    public static void check(String desc, int actual, int expected) {
        check(desc, Integer.valueOf(actual), Integer.valueOf(expected));
    }

    /** Overload cho boolean */
    public static void check(String desc, boolean actual, boolean expected) {
        check(desc, Boolean.valueOf(actual), Boolean.valueOf(expected));
    }

    /** Overload cho double với sai số 0.001 */
    public static void check(String desc, double actual, double expected) {
        total++;
        boolean ok = Math.abs(actual - expected) < 0.001;
        if (ok) {
            passed++;
            System.out.println("  ✅ " + desc);
        } else {
            System.out.println("  ❌ " + desc);
            System.out.printf ("     Mong đợi : %.6f%n", expected);
            System.out.printf ("     Nhận được: %.6f%n", actual);
        }
    }

    /** In tổng kết rồi reset bộ đếm */
    public static void summary() {
        System.out.println("\n" + "=".repeat(48));
        if (total == 0) {
            System.out.println("⚠️  Chưa có bài kiểm tra nào được chạy.");
        } else if (passed == total) {
            System.out.printf("🎉 Xuất sắc! Hoàn thành %d/%d bài tập!%n", passed, total);
        } else {
            System.out.printf("📊 Kết quả: %d/%d bài tập đúng.%n", passed, total);
            System.out.println("👉 Sửa lại các phần còn ❌ (tìm chữ TODO) rồi chạy lại nhé.");
        }
        System.out.println("=".repeat(48) + "\n");
        total = 0;
        passed = 0;
    }
}
