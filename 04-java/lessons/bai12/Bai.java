// Bài 12: Generic (Kiểu tổng quát)
// Biên dịch & chạy: ./chay.sh 12

import java.util.*;

public class Bai {

    // ---- Ví dụ đã viết sẵn ----
    // Generic class: HopChua<T> có thể chứa bất kỳ kiểu T nào
    static class HopChua<T> {
        private T giaTri;
        HopChua(T giaTri) { this.giaTri = giaTri; }
        T layGiaTri() { return giaTri; }
        @Override public String toString() { return "HopChua{" + giaTri + "}"; }
    }

    // ---- Bài tập ----

    // TODO 1: Viết generic method `layPhanTuDau(List<T> list)` trả về T
    //   (phần tử đầu tiên), hoặc null nếu list rỗng
    static <T> T layPhanTuDau(List<T> list) {
        // TODO
        return null;
    }

    // TODO 2: Viết generic method `hoiDoiCap(T[] mang, int i, int j)` hoán đổi
    //   mang[i] và mang[j] tại chỗ (void)
    static <T> void hoiDoiCap(T[] mang, int i, int j) {
        // TODO
    }

    // TODO 3: Viết generic class `Doi<A, B>` (giống Pair) có 2 field:
    //   A tru và B hai, constructor, getter getTru() và getHai()
    static class Doi<A, B> {
        // TODO: viết code ở đây
    }

    // TODO 4: Viết generic method `locDanhSach(List<T> list, BoLoc<T> boLoc)`
    //   trả về List<T> mới chứa các phần tử thoả điều kiện boLoc.kiemTra(item)
    // (BoLoc là functional interface đã khai báo bên dưới)
    interface BoLoc<T> {
        boolean kiemTra(T item);
    }

    static <T> List<T> locDanhSach(List<T> list, BoLoc<T> boLoc) {
        // TODO: tạo List mới, duyệt list, thêm nếu boLoc.kiemTra(item) == true
        return new ArrayList<>();
    }

    // ---- Kiểm tra ----
    public static void main(String[] args) {
        System.out.println("📚 BÀI 12: GENERIC\n");

        HopChua<String> hopChuoi = new HopChua<>("hello");
        KiemTra.check("HopChua<String> = 'hello'", hopChuoi.layGiaTri(), "hello");
        HopChua<Integer> hopSo = new HopChua<>(42);
        KiemTra.check("HopChua<Integer> = 42", hopSo.layGiaTri(), 42);

        KiemTra.check("layPhanTuDau(['a','b','c']) = 'a'",
                layPhanTuDau(Arrays.asList("a","b","c")), "a");
        KiemTra.check("layPhanTuDau([]) = null",
                layPhanTuDau(new ArrayList<>()), null);

        Integer[] mang = {10, 20, 30};
        hoiDoiCap(mang, 0, 2);
        KiemTra.check("hoiDoiCap: mang[0] = 30", mang[0], 30);
        KiemTra.check("hoiDoiCap: mang[2] = 10", mang[2], 10);

        Doi<String, Integer> doi = new Doi<>("tuổi", 20);
        KiemTra.check("Doi.getTru() = 'tuổi'", doi.getTru(), "tuổi");
        KiemTra.check("Doi.getHai() = 20", doi.getHai(), 20);

        List<Integer> cacSo = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8);
        List<Integer> chan = locDanhSach(cacSo, n -> n % 2 == 0);
        KiemTra.check("locDanhSach số chẵn: size = 4", chan.size(), 4);
        KiemTra.check("locDanhSach số chẵn: [0] = 2", chan.get(0), 2);

        KiemTra.summary();
    }
}
