// Bài 06: Aggregation Pipeline nâng cao — $lookup, $unwind
// Chạy: npm run bai06

import { khoiTaoMongoDB } from "../bai01/lesson.js";
import { seedDatabase } from "../../helpers/seed.js";

async function main() {
  const { db, stop } = await khoiTaoMongoDB();
  console.log("📚 BÀI 06: AGGREGATION NÂNG CAO — $LOOKUP\n");
  try {
    await seedDatabase(db);

    // $lookup: giống JOIN trong SQL — kết nối 2 collection
    // Cú pháp:
    // { $lookup: {
    //     from: 'collection_khac',
    //     localField: 'id_trong_collection_hien_tai',
    //     foreignField: '_id',  (hoặc field bất kỳ)
    //     as: 'ten_field_ket_qua'
    //   }
    // }

    // Ví dụ: lấy đơn hàng kèm thông tin người dùng
    const dh_with_nd = await db
      .collection("don_hang")
      .aggregate([
        {
          $lookup: {
            from: "nguoi_dung",
            localField: "id_nguoi", // don_hang.id_nguoi
            foreignField: "_id", // nguoi_dung._id
            as: "thong_tin_nguoi", // kết quả là mảng
          },
        },
        // $unwind: "phá" mảng thành document riêng lẻ
        // (vì lookup trả về mảng, ta muốn 1 document = 1 người dùng)
        { $unwind: "$thong_tin_nguoi" },
        {
          $project: {
            trang_thai: 1,
            tong_tien: 1,
            ten_nguoi: "$thong_tin_nguoi.ten",
            email: "$thong_tin_nguoi.email",
          },
        },
      ])
      .toArray();
    console.log("Đơn hàng + người dùng:", dh_with_nd);

    // $unwind với array field (chi_tiet trong don_hang)
    const chi_tiet_flat = await db
      .collection("don_hang")
      .aggregate([
        { $unwind: "$chi_tiet" }, // mỗi item trong chi_tiet thành 1 document riêng
        {
          $project: {
            trang_thai: 1,
            ten_sp: "$chi_tiet.ten",
            so_luong: "$chi_tiet.so_luong",
            don_gia: "$chi_tiet.don_gia",
          },
        },
      ])
      .toArray();
    console.log("\nChi tiết đơn hàng (unwind):", chi_tiet_flat);

    // ---- Bài tập ----

    // TODO 1: Dùng $lookup để lấy từng đơn hàng kèm đầy đủ thông tin sản phẩm
    // Unwind chi_tiet, rồi lookup sang collection san_pham theo chi_tiet.id_sp

    // TODO 2: Dùng $group + $lookup để tính tổng đơn hàng đã hoàn thành của mỗi người dùng
    // Kết hợp $match (hoan_thanh) + $group + $lookup

    // TODO 3: Dùng $facet để chạy 2 pipeline CÙNG LÚC:
    //   - 'theo_danh_muc': thống kê số SP theo danh mục
    //   - 'theo_hang': thống kê số SP theo hãng
    // $facet: { ketQua1: [pipeline1], ketQua2: [pipeline2] }
  } finally {
    await stop();
  }
}
await main();
