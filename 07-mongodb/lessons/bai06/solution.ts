// ĐÁP ÁN — Bài 06: Aggregation nâng cao
import { khoiTaoMongoDB } from "../bai01/lesson.js";
import { seedDatabase } from "../../helpers/seed.js";

async function main() {
  const { db, stop } = await khoiTaoMongoDB();
  console.log("📚 ĐÁP ÁN BÀI 06\n");
  try {
    await seedDatabase(db);

    // TODO 1: lookup sản phẩm từ chi_tiet
    const t1 = await db
      .collection("don_hang")
      .aggregate([
        { $unwind: "$chi_tiet" },
        {
          $lookup: {
            from: "san_pham",
            localField: "chi_tiet.id_sp",
            foreignField: "_id",
            as: "sp_info",
          },
        },
        { $unwind: { path: "$sp_info", preserveNullAndEmptyArrays: true } },
        {
          $project: {
            trang_thai: 1,
            ten_sp: "$chi_tiet.ten",
            so_luong: "$chi_tiet.so_luong",
            gia_hien_tai: "$sp_info.gia",
          },
        },
      ])
      .toArray();
    console.log("TODO1 chi tiết + giá hiện tại:", t1.slice(0, 3));

    // TODO 2: group + lookup
    const t2 = await db
      .collection("don_hang")
      .aggregate([
        { $match: { trang_thai: "hoan_thanh" } },
        {
          $group: {
            _id: "$id_nguoi",
            tong_don: { $sum: 1 },
            tong_tien: { $sum: "$tong_tien" },
          },
        },
        {
          $lookup: {
            from: "nguoi_dung",
            localField: "_id",
            foreignField: "_id",
            as: "nd",
          },
        },
        { $unwind: "$nd" },
        { $project: { ten: "$nd.ten", tong_don: 1, tong_tien: 1, _id: 0 } },
      ])
      .toArray();
    console.log("TODO2 doanh thu theo người:", t2);

    // TODO 3: $facet
    const t3 = await db
      .collection("san_pham")
      .aggregate([
        {
          $facet: {
            theo_danh_muc: [
              { $group: { _id: "$danh_muc", so_sp: { $sum: 1 } } },
            ],
            theo_hang: [
              { $group: { _id: "$hang", so_sp: { $sum: 1 } } },
              { $sort: { so_sp: -1 } },
            ],
          },
        },
      ])
      .toArray();
    console.log("TODO3 $facet:", JSON.stringify(t3[0], null, 2));
  } finally {
    await stop();
  }
}
await main();
