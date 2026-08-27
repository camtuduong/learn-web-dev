// Bài 06: Mảng (Array)
// ------------------------------------------------------------
// 📖 Mảng Java có kích thước CỐ ĐỊNH sau khi tạo (khác ArrayList).
//    Khai báo: int[] mang = new int[5]; hoặc int[] mang = {1,2,3};
//    Dùng Arrays.sort(), Arrays.copyOf(), Arrays.toString() từ java.util.Arrays
//
// Biên dịch & chạy: ./chay.sh 06

import java.util.Arrays;

public class Bai {

    // TODO 1: Tính tổng tất cả phần tử của mảng
    static int tongMang(int[] mang) {
        // TODO: vòng for-each
        return 0;
    }

    // TODO 2: Tìm phần tử lớn nhất trong mảng
    static int phanTuLonNhat(int[] mang) {
        // TODO: int max = mang[0]; rồi duyệt từ index 1
        return Integer.MIN_VALUE;
    }

    // TODO 3: Đảo ngược mảng, trả về mảng MỚI (không sửa mảng gốc)
    // Gợi ý: tạo int[] dao = new int[mang.length]; điền từ cuối về đầu
    static int[] daoNguocMang(int[] mang) {
        // TODO
        return new int[0];
    }

    // TODO 4: Xoá phần tử tại index `vitri`, trả về mảng mới ngắn hơn 1
    // (vì mảng Java không resize được, phải tạo mảng mới)
    static int[] xoaTaiViTri(int[] mang, int vitri) {
        // TODO: int[] moi = new int[mang.length - 1];
        //       copy phần trước vitri, bỏ qua vitri, copy phần sau
        return new int[0];
    }

    // TODO 5: Tính ma trận chuyển vị (transpose) của mảng 2D
    // Nếu mang[i][j] thì kq[j][i] = mang[i][j]
    static int[][] chuyenVi(int[][] mang) {
        // TODO: int hang = mang.length; int cot = mang[0].length;
        //       int[][] kq = new int[cot][hang];
        //       rồi dùng 2 vòng for lồng nhau
        return new int[0][0];
    }

    // ---- Kiểm tra ----
    public static void main(String[] args) {
        System.out.println("📚 BÀI 06: MẢNG (ARRAY)\n");

        KiemTra.check("tongMang({1,2,3,4}) = 10",
                tongMang(new int[]{1,2,3,4}), 10);
        KiemTra.check("phanTuLonNhat({3,7,2,9,1}) = 9",
                phanTuLonNhat(new int[]{3,7,2,9,1}), 9);

        int[] goc = {1,2,3,4,5};
        int[] dao = daoNguocMang(goc);
        KiemTra.check("daoNguocMang = {5,4,3,2,1}",
                Arrays.toString(dao), "[5, 4, 3, 2, 1]");
        KiemTra.check("daoNguocMang KHÔNG sửa gốc",
                Arrays.toString(goc), "[1, 2, 3, 4, 5]");

        int[] sauXoa = xoaTaiViTri(new int[]{1,2,3,4,5}, 2);
        KiemTra.check("xoaTaiViTri index 2 = {1,2,4,5}",
                Arrays.toString(sauXoa), "[1, 2, 4, 5]");

        int[][] m = {{1,2,3},{4,5,6}};
        int[][] t = chuyenVi(m);
        KiemTra.check("chuyenVi hàng đầu = {1,4}",
                Arrays.toString(t[0]), "[1, 4]");

        KiemTra.summary();
    }
}
