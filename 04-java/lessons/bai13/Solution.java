// ĐÁP ÁN — Bài 13: Stream và Lambda

import java.util.*;
import java.util.stream.*;

public class Solution {

    record NguoiDung(String ten, int tuoi, String phong) {}

    static int tongSoDuong(List<Integer> cacSo) {
        return cacSo.stream().filter(n -> n > 0).mapToInt(Integer::intValue).sum();
    }

    static List<String> tenNguoiLon(List<NguoiDung> ds) {
        return ds.stream()
                 .filter(nd -> nd.tuoi() >= 18)
                 .map(NguoiDung::ten)
                 .sorted()
                 .collect(Collectors.toList());
    }

    static Optional<NguoiDung> nguoiLonTuoiNhat(List<NguoiDung> ds) {
        return ds.stream().max(Comparator.comparingInt(NguoiDung::tuoi));
    }

    static Map<String, List<NguoiDung>> nhomTheoPhong(List<NguoiDung> ds) {
        return ds.stream().collect(Collectors.groupingBy(NguoiDung::phong));
    }

    static boolean tatCaLonHon(List<Integer> ds, int threshold) {
        return ds.stream().allMatch(n -> n > threshold);
    }

    public static void main(String[] args) {
        System.out.println("📚 ĐÁP ÁN BÀI 13: STREAM VÀ LAMBDA\n");
        KiemTra.check("tongSoDuong = 7", tongSoDuong(Arrays.asList(-3,1,-1,2,4)), 7);
        List<NguoiDung> ds = Arrays.asList(
            new NguoiDung("An",17,"KT"), new NguoiDung("Bình",22,"KT"),
            new NguoiDung("Chi",19,"HR"), new NguoiDung("Dũng",16,"HR"),
            new NguoiDung("Em",25,"KT"));
        List<String> tenLon = tenNguoiLon(ds);
        KiemTra.check("tenNguoiLon size = 3", tenLon.size(), 3);
        KiemTra.check("tenNguoiLon[0] = 'Bình'", tenLon.get(0), "Bình");
        Optional<NguoiDung> lonTuoi = nguoiLonTuoiNhat(ds);
        KiemTra.check("nguoiLonTuoiNhat = 'Em'", lonTuoi.map(NguoiDung::ten).orElse(""), "Em");
        Map<String, List<NguoiDung>> nhom = nhomTheoPhong(ds);
        KiemTra.check("nhomTheoPhong KT size = 3", nhom.get("KT").size(), 3);
        KiemTra.check("nhomTheoPhong HR size = 2", nhom.get("HR").size(), 2);
        KiemTra.check("tatCaLonHon([3,5,7], 2) = true", tatCaLonHon(Arrays.asList(3,5,7), 2), true);
        KiemTra.check("tatCaLonHon([3,1,7], 2) = false", tatCaLonHon(Arrays.asList(3,1,7), 2), false);
        KiemTra.summary();
    }
}
