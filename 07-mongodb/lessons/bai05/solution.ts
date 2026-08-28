// ĐÁP ÁN — Bài 05-06: DELETE + Aggregation
import { khoiTaoMongoDB } from "../bai01/lesson.js";
import { seedDatabase } from "../../helpers/seed.js";

async function main() {
  const { db, stop } = await khoiTaoMongoDB();
  console.log("📚 ĐÁP ÁN BÀI 05-06\n");
  try {
    await seedDatabase(db);

    // TODO 1
    const r1 = await db
      .collection("san_pham")
      .deleteMany({ so_luong: { $gt: 100 } });
    console.log("TODO1 deleted:", r1.deletedCount);

    // TODO 2
    const t2 = await db
      .collection("nguoi_dung")
      .aggregate([
        { $match: { thanh_pho: { $exists: true, $ne: null } } },
        { $group: { _id: "$thanh_pho", so_nguoi: { $sum: 1 } } },
        { $sort: { so_nguoi: -1 } },
      ])
      .toArray();
    console.log("TODO2 người dùng theo thành phố:", t2);

    // TODO 3
    const t3 = await db
      .collection("san_pham")
      .aggregate([
        {
          $group: {
            _id: "$hang",
            tong_gia_tri: { $sum: { $multiply: ["$gia", "$so_luong"] } },
          },
        },
        { $sort: { tong_gia_tri: -1 } },
        { $limit: 3 },
      ])
      .toArray();
    console.log("TODO3 top 3 hãng theo tồn kho:", t3);

    // TODO 4
    const t4 = await db
      .collection("san_pham")
      .aggregate([
        { $match: { gia: { $gt: 10000000 } } },
        {
          $group: {
            _id: "$danh_muc",
            so_sp: { $sum: 1 },
            gia_tb: { $avg: "$gia" },
          },
        },
        { $sort: { gia_tb: -1 } },
      ])
      .toArray();
    console.log("TODO4 sp > 10tr theo danh mục:", t4);
  } finally {
    await stop();
  }
}
await main();
