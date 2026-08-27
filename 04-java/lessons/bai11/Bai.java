// Bài 11: Collections (ArrayList, HashMap, HashSet)
// ------------------------------------------------------------
// 📖 Khác với mảng Java có kích thước cố định, Collections tự động
//    thay đổi kích thước. ArrayList ≈ "mảng động", HashMap ≈ "object"
//    của JS (key-value), HashSet ≈ mảng nhưng không có phần tử trùng.
//    Tất cả trong java.util.*
//
// Biên dịch & chạy: ./chay.sh 11

import java.util.*;

public class Bai {

    // TODO 1: Trả về ArrayList<String> chứa các tên từ mảng đầu vào
    // (bỏ qua tên rỗng hoặc null)
    static ArrayList<String> locTenHopLe(String[] cacTen) {
        ArrayList<String> ketQua = new ArrayList<>();
        // TODO: duyệt cacTen, nếu ten != null && !ten.isEmpty() thì .add(ten)
        return ketQua;
    }

    // TODO 2: Đếm tần suất xuất hiện của mỗi từ trong mảng bằng HashMap
    // Ví dụ: {"a","b","a","c","b","a"} -> {a=3, b=2, c=1}
    static HashMap<String, Integer> demTanSuat(String[] cacTu) {
        HashMap<String, Integer> tanSuat = new HashMap<>();
        // TODO: for (String tu : cacTu) tanSuat.merge(tu, 1, Integer::sum);
        //       hoặc dùng getOrDefault
        return tanSuat;
    }

    // TODO 3: Loại bỏ phần tử trùng lặp, trả về List đã sort (dùng HashSet rồi sort)
    static List<Integer> loaiTrungLap(int[] mang) {
        // TODO: Thêm vào HashSet, chuyển sang List, gọi Collections.sort()
        return new ArrayList<>();
    }

    // TODO 4: Tìm giao của 2 set (phần tử có trong CẢ HAI)
    // Gợi ý: new HashSet<>(setA) rồi .retainAll(setB)
    static Set<Integer> giaoHaiSet(Set<Integer> a, Set<Integer> b) {
        // TODO
        return new HashSet<>();
    }

    // TODO 5: Sắp xếp List<String> theo chiều dài chuỗi (ngắn trước, dài sau)
    // Gợi ý: Comparator.comparingInt(String::length)
    static void sapXepTheoDai(List<String> ds) {
        // TODO: ds.sort(Comparator.comparingInt(String::length));
    }

    // ---- Kiểm tra ----
    public static void main(String[] args) {
        System.out.println("📚 BÀI 11: COLLECTIONS\n");

        ArrayList<String> lopLoc = locTenHopLe(new String[]{"An", "", "Bình", null, "Chi"});
        KiemTra.check("locTenHopLe: size = 3", lopLoc.size(), 3);
        KiemTra.check("locTenHopLe[0] = 'An'", lopLoc.get(0), "An");

        HashMap<String, Integer> ts = demTanSuat(new String[]{"a","b","a","c","b","a"});
        KiemTra.check("demTanSuat a=3", ts.get("a"), 3);
        KiemTra.check("demTanSuat b=2", ts.get("b"), 2);

        List<Integer> daLoai = loaiTrungLap(new int[]{3,1,4,1,5,9,2,6,5,3,5});
        KiemTra.check("loaiTrungLap: không trùng", new HashSet<>(daLoai).size(), daLoai.size());
        KiemTra.check("loaiTrungLap: đã sort, đầu = 1", daLoai.get(0), 1);

        Set<Integer> a = new HashSet<>(Arrays.asList(1,2,3,4,5));
        Set<Integer> b = new HashSet<>(Arrays.asList(3,4,5,6,7));
        Set<Integer> giao = giaoHaiSet(a, b);
        KiemTra.check("giaoHaiSet size = 3", giao.size(), 3);
        KiemTra.check("giaoHaiSet chứa 4", giao.contains(4), true);

        List<String> ds = new ArrayList<>(Arrays.asList("banana", "ki", "xoai", "durian", "me"));
        sapXepTheoDai(ds);
        KiemTra.check("sapXepTheoDai: từ đầu tiên = 'ki'", ds.get(0), "ki");

        KiemTra.summary();
    }
}
