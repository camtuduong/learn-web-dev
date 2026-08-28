// ĐÁP ÁN — Bài 01: Kết nối MongoDB
import { khoiTaoMongoDB } from "./lesson.js";

async function main() {
  const { db, stop } = await khoiTaoMongoDB();
  console.log("\n📚 ĐÁP ÁN BÀI 01\n");
  try {
    // TODO 1
    await db.createCollection("san_pham");
    await db.createCollection("don_hang");
    const ds = await db.listCollections().toArray();
    console.log(
      "Collections:",
      ds.map((c) => c.name),
    );

    // TODO 2
    const r = await db.collection("san_pham").insertOne({
      ten: "iPhone 15 Pro",
      gia: 28000000,
      danh_muc: "Điện thoại",
      so_luong: 50,
    });
    console.log("✅ insertedId:", r.insertedId);

    // TODO 3
    const dem = await db.collection("san_pham").countDocuments();
    console.log("Số sản phẩm:", dem);

    // TODO 4
    await db.collection("san_pham").drop();
    const ds2 = await db.listCollections().toArray();
    console.log(
      "Collections sau drop:",
      ds2.map((c) => c.name),
    );
  } finally {
    await stop();
  }
}
await main();
