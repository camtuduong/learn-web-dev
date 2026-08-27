// ĐÁP ÁN — Bài 12: Generic

import java.util.*;

public class Solution {

    static class HopChua<T> {
        private T giaTri;
        HopChua(T giaTri) { this.giaTri = giaTri; }
        T layGiaTri() { return giaTri; }
    }

    static <T> T layPhanTuDau(List<T> list) {
        return list.isEmpty() ? null : list.get(0);
    }

    static <T> void hoiDoiCap(T[] mang, int i, int j) {
        T tam = mang[i]; mang[i] = mang[j]; mang[j] = tam;
    }

    static class Doi<A, B> {
        private A tru; private B hai;
        Doi(A tru, B hai) { this.tru = tru; this.hai = hai; }
        A getTru() { return tru; }
        B getHai() { return hai; }
    }

    interface BoLoc<T> { boolean kiemTra(T item); }

    static <T> List<T> locDanhSach(List<T> list, BoLoc<T> boLoc) {
        List<T> kq = new ArrayList<>();
        for (T item : list) if (boLoc.kiemTra(item)) kq.add(item);
        return kq;
    }

    public static void main(String[] args) {
        System.out.println("📚 ĐÁP ÁN BÀI 12: GENERIC\n");
        HopChua<String> hopChuoi = new HopChua<>("hello");
        KiemTra.check("HopChua<String> = 'hello'", hopChuoi.layGiaTri(), "hello");
        HopChua<Integer> hopSo = new HopChua<>(42);
        KiemTra.check("HopChua<Integer> = 42", hopSo.layGiaTri(), 42);
        KiemTra.check("layPhanTuDau = 'a'", layPhanTuDau(Arrays.asList("a","b","c")), "a");
        KiemTra.check("layPhanTuDau [] = null", layPhanTuDau(new ArrayList<>()), null);
        Integer[] mang = {10, 20, 30};
        hoiDoiCap(mang, 0, 2);
        KiemTra.check("hoiDoiCap: mang[0] = 30", mang[0], 30);
        KiemTra.check("hoiDoiCap: mang[2] = 10", mang[2], 10);
        Doi<String, Integer> doi = new Doi<>("tuổi", 20);
        KiemTra.check("Doi.getTru() = 'tuổi'", doi.getTru(), "tuổi");
        KiemTra.check("Doi.getHai() = 20", doi.getHai(), 20);
        List<Integer> cacSo = Arrays.asList(1,2,3,4,5,6,7,8);
        List<Integer> chan = locDanhSach(cacSo, n -> n % 2 == 0);
        KiemTra.check("locDanhSach số chẵn: size = 4", chan.size(), 4);
        KiemTra.check("locDanhSach số chẵn: [0] = 2", chan.get(0), 2);
        KiemTra.summary();
    }
}
