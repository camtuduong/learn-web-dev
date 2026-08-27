// Bài 13: Stream và Lambda (Java 8+) — Bài cuối cùng, khó nhất
// ------------------------------------------------------------
// 📖 Đây là cuộc cách mạng của Java 8 (2014): thêm phong cách lập
//    trình hàm (functional programming) vào ngôn ngữ OOP truyền thống.
//    Lambda: viết hàm ngắn gọn dưới dạng (x) -> x * 2 (thay vì tạo
//    class riêng). Stream API: xử lý collection dạng pipeline dễ đọc
//    (filter → map → reduce) thay vì vòng for lồng nhau.
//
// Biên dịch & chạy: ./chay.sh 13

import java.util.*;
import java.util.stream.*;

public class Bai {

    record NguoiDung(String ten, int tuoi, String phong) {}

    // ---- Bài tập ----

    // TODO 1: Dùng Stream để lọc các số dương trong list rồi tính tổng
    static int tongSoDuong(List<Integer> cacSo) {
        // TODO: cacSo.stream().filter(n -> n > 0).mapToInt(Integer::intValue).sum()
        return 0;
    }

    // TODO 2: Trả về List<String> chỉ chứa tên người tuổi >= 18, đã sort A-Z
    static List<String> tenNguoiLon(List<NguoiDung> ds) {
        // TODO: ds.stream().filter(...).map(NguoiDung::ten).sorted().collect(Collectors.toList())
        return new ArrayList<>();
    }

    // TODO 3: Tìm người dùng có tuổi CAO NHẤT trong danh sách
    // Trả về Optional<NguoiDung>
    // Gợi ý: .max(Comparator.comparingInt(NguoiDung::tuoi))
    static Optional<NguoiDung> nguoiLonTuoiNhat(List<NguoiDung> ds) {
        // TODO
        return Optional.empty();
    }

    // TODO 4: Nhóm người dùng theo phòng ban bằng Collectors.groupingBy
    // Trả về Map<String, List<NguoiDung>>
    static Map<String, List<NguoiDung>> nhomTheoPhong(List<NguoiDung> ds) {
        // TODO: ds.stream().collect(Collectors.groupingBy(NguoiDung::phong))
        return new HashMap<>();
    }

    // TODO 5: Kiểm tra tất cả phần tử của list có > threshold không
    // Dùng .allMatch(n -> n > threshold)
    static boolean tatCaLonHon(List<Integer> ds, int threshold) {
        // TODO
        return false;
    }

    // ---- Kiểm tra ----
    public static void main(String[] args) {
        System.out.println("📚 BÀI 13: STREAM VÀ LAMBDA\n");

        KiemTra.check("tongSoDuong({-3, 1, -1, 2, 4}) = 7",
                tongSoDuong(Arrays.asList(-3, 1, -1, 2, 4)), 7);

        List<NguoiDung> ds = Arrays.asList(
            new NguoiDung("An",   17, "KT"),
            new NguoiDung("Bình", 22, "KT"),
            new NguoiDung("Chi",  19, "HR"),
            new NguoiDung("Dũng", 16, "HR"),
            new NguoiDung("Em",   25, "KT")
        );

        List<String> tenLon = tenNguoiLon(ds);
        KiemTra.check("tenNguoiLon size = 3", tenLon.size(), 3);
        KiemTra.check("tenNguoiLon[0] = 'Bình' (sort A-Z)", tenLon.get(0), "Bình");

        Optional<NguoiDung> lonTuoi = nguoiLonTuoiNhat(ds);
        KiemTra.check("nguoiLonTuoiNhat = 'Em'",
                lonTuoi.map(NguoiDung::ten).orElse(""), "Em");

        Map<String, List<NguoiDung>> nhom = nhomTheoPhong(ds);
        KiemTra.check("nhomTheoPhong KT size = 3", nhom.get("KT").size(), 3);
        KiemTra.check("nhomTheoPhong HR size = 2", nhom.get("HR").size(), 2);

        KiemTra.check("tatCaLonHon([3,5,7], 2) = true",
                tatCaLonHon(Arrays.asList(3,5,7), 2), true);
        KiemTra.check("tatCaLonHon([3,1,7], 2) = false",
                tatCaLonHon(Arrays.asList(3,1,7), 2), false);

        KiemTra.summary();
    }
}
