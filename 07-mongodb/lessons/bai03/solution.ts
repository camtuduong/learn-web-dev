// ĐÁP ÁN — Bài 03: Query Operators
import { khoiTaoMongoDB } from "../bai01/lesson.js";
import { seedDatabase } from "../../helpers/seed.js";

async function main() {
  const { db, stop } = await khoiTaoMongoDB();
  console.log("📚 ĐÁP ÁN BÀI 03\n");
  try {
    await seedDatabase(db);

    // TODO 1
    const t1 = await db
      .collection("san_pham")
      .find({ gia: { $gte: 5000000, $lte: 25000000 } })
      .toArray();
    console.log(
      "TODO1 5tr-25tr:",
      t1.map((s) => `${s.ten}: ${s.gia.toLocaleString()}`),
    );

    // TODO 2
    const t2 = await db
      .collection("san_pham")
      .find({ danh_muc: { $ne: "Phụ kiện" } })
      .toArray();
    console.log(
      "TODO2 không Phụ kiện:",
      t2.map((s) => s.ten),
    );

    // TODO 3
    const t3 = await db
      .collection("nguoi_dung")
      .find({ thanh_pho: "HCM", tuoi: { $lt: 30 } })
      .toArray();
    console.log(
      "TODO3 HCM & tuổi<30:",
      t3.map((u) => `${u.ten}(${u.tuoi})`),
    );

    // TODO 4
    const t4 = await db
      .collection("san_pham")
      .find({ so_luong: { $lt: 25 }, gia: { $gt: 20000000 } })
      .toArray();
    console.log(
      "TODO4 tồn kho < 25 & giá > 20tr:",
      t4.map((s) => s.ten),
    );

    // TODO 5
    const t5 = await db
      .collection("san_pham")
      .find({ ten: { $regex: "Pro|Ultra", $options: "i" } })
      .toArray();
    console.log(
      "TODO5 Pro/Ultra:",
      t5.map((s) => s.ten),
    );
  } finally {
    await stop();
  }
}
await main();
