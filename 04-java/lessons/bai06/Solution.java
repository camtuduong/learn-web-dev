// ĐÁP ÁN — Bài 06: Mảng

import java.util.Arrays;

public class Solution {

    static int tongMang(int[] mang) {
        int tong = 0;
        for (int x : mang) tong += x;
        return tong;
    }

    static int phanTuLonNhat(int[] mang) {
        int max = mang[0];
        for (int x : mang) if (x > max) max = x;
        return max;
    }

    static int[] daoNguocMang(int[] mang) {
        int[] dao = new int[mang.length];
        for (int i = 0; i < mang.length; i++) dao[i] = mang[mang.length - 1 - i];
        return dao;
    }

    static int[] xoaTaiViTri(int[] mang, int vitri) {
        int[] moi = new int[mang.length - 1];
        for (int i = 0, j = 0; i < mang.length; i++) {
            if (i != vitri) moi[j++] = mang[i];
        }
        return moi;
    }

    static int[][] chuyenVi(int[][] mang) {
        int hang = mang.length, cot = mang[0].length;
        int[][] kq = new int[cot][hang];
        for (int i = 0; i < hang; i++)
            for (int j = 0; j < cot; j++)
                kq[j][i] = mang[i][j];
        return kq;
    }

    public static void main(String[] args) {
        System.out.println("📚 ĐÁP ÁN BÀI 06: MẢNG\n");
        KiemTra.check("tongMang({1,2,3,4}) = 10", tongMang(new int[]{1,2,3,4}), 10);
        KiemTra.check("phanTuLonNhat = 9", phanTuLonNhat(new int[]{3,7,2,9,1}), 9);
        int[] goc = {1,2,3,4,5};
        int[] dao = daoNguocMang(goc);
        KiemTra.check("daoNguocMang = {5,4,3,2,1}", Arrays.toString(dao), "[5, 4, 3, 2, 1]");
        KiemTra.check("daoNguocMang KHÔNG sửa gốc", Arrays.toString(goc), "[1, 2, 3, 4, 5]");
        int[] sauXoa = xoaTaiViTri(new int[]{1,2,3,4,5}, 2);
        KiemTra.check("xoaTaiViTri index 2 = {1,2,4,5}", Arrays.toString(sauXoa), "[1, 2, 4, 5]");
        int[][] t = chuyenVi(new int[][]{{1,2,3},{4,5,6}});
        KiemTra.check("chuyenVi hàng đầu = {1,4}", Arrays.toString(t[0]), "[1, 4]");
        KiemTra.summary();
    }
}
