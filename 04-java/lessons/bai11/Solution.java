// ĐÁP ÁN — Bài 11: Collections

import java.util.*;

public class Solution {

    static ArrayList<String> locTenHopLe(String[] cacTen) {
        ArrayList<String> kq = new ArrayList<>();
        for (String ten : cacTen) if (ten != null && !ten.isEmpty()) kq.add(ten);
        return kq;
    }

    static HashMap<String, Integer> demTanSuat(String[] cacTu) {
        HashMap<String, Integer> ts = new HashMap<>();
        for (String tu : cacTu) ts.merge(tu, 1, Integer::sum);
        return ts;
    }

    static List<Integer> loaiTrungLap(int[] mang) {
        Set<Integer> set = new HashSet<>();
        for (int x : mang) set.add(x);
        List<Integer> list = new ArrayList<>(set);
        Collections.sort(list);
        return list;
    }

    static Set<Integer> giaoHaiSet(Set<Integer> a, Set<Integer> b) {
        Set<Integer> giao = new HashSet<>(a);
        giao.retainAll(b);
        return giao;
    }

    static void sapXepTheoDai(List<String> ds) {
        ds.sort(Comparator.comparingInt(String::length));
    }

    public static void main(String[] args) {
        System.out.println("📚 ĐÁP ÁN BÀI 11: COLLECTIONS\n");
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
