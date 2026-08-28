// ĐÁP ÁN — Bài 02-03: INSERT và FIND
import { khoiTaoMongoDB } from "../bai01/lesson.js";
import { seedDatabase } from "../../helpers/seed.js";

async function main() {
  const { db, stop } = await khoiTaoMongoDB();
  console.log("📚 ĐÁP ÁN BÀI 02-03: INSERT & FIND\n");
  try {
    await seedDatabase(db);

    // TODO 1
    await db.collection("san_pham").insertMany([
      {
        ten: "Xiaomi 14 Ultra",
        gia: 19000000,
        so_luong: 40,
        danh_muc: "Điện thoại",
        hang: "Xiaomi",
      },
      {
        ten: "Logitech MX Keys",
        gia: 2800000,
        so_luong: 80,
        danh_muc: "Phụ kiện",
        hang: "Logitech",
      },
    ]);
    console.log("TODO1: insertMany OK");

    // TODO 2
    const laptop = await db
      .collection("san_pham")
      .find({ danh_muc: "Laptop" })
      .toArray();
    console.log(
      "TODO2 Laptop:",
      laptop.map((sp) => sp.ten),
    );

    // TODO 3
    const binh = await db
      .collection("nguoi_dung")
      .findOne({ email: "binh@example.com" });
    console.log("TODO3 findOne Bình:", binh?.ten, binh?.email);

    // TODO 4
    const top3dat = await db
      .collection("san_pham")
      .find({})
      .sort({ gia: -1 })
      .limit(3)
      .toArray();
    console.log(
      "TODO4 Top 3 đắt:",
      top3dat.map((sp) => `${sp.ten}: ${sp.gia.toLocaleString()}đ`),
    );

    // TODO 5
    const trang2 = await db
      .collection("san_pham")
      .find({})
      .sort({ gia: -1 })
      .skip(3)
      .limit(3)
      .toArray();
    console.log(
      "TODO5 Trang 2:",
      trang2.map((sp) => sp.ten),
    );
  } finally {
    await stop();
  }
}
await main();
