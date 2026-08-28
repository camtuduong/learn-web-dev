// Bài 07: Index trong MongoDB
// Chạy: npm run bai07

import { khoiTaoMongoDB } from "../bai01/lesson.js";
import { seedDatabase } from "../../helpers/seed.js";

async function main() {
  const { db, stop } = await khoiTaoMongoDB();
  console.log("📚 BÀI 07: INDEX TRONG MONGODB\n");
  try {
    await seedDatabase(db);
    const col = db.collection("san_pham");

    // ---- Single Field Index ----
    // Tạo index trên trường 'danh_muc' (1 = ascending, -1 = descending)
    await col.createIndex({ danh_muc: 1 });
    console.log("Index trên danh_muc đã tạo");

    // ---- Compound Index (nhiều trường) ----
    // Compound index hiệu quả cho query kết hợp nhiều trường
    // Quy tắc ESR: Equality → Sort → Range
    await col.createIndex({ hang: 1, gia: -1 });
    console.log("Compound index hang + gia đã tạo");

    // ---- Unique Index ----
    await db
      .collection("nguoi_dung")
      .createIndex({ email: 1 }, { unique: true });
    console.log("Unique index email đã tạo");

    // ---- Text Index (full-text search) ----
    // Tìm kiếm văn bản không phân biệt hoa thường, stemming
    await col.createIndex({ ten: "text", ghi_chu: "text" });
    console.log("Text index đã tạo");

    // Dùng text index để tìm kiếm
    const timKiem = await col.find({ $text: { $search: "MacBook" } }).toArray();
    console.log(
      'Full-text search "MacBook":',
      timKiem.map((s) => s.ten),
    );

    // ---- Xem tất cả index của collection ----
    const indexes = await col.indexes();
    console.log("\nCác index của san_pham:");
    indexes.forEach((idx) =>
      console.log(" -", idx.name, JSON.stringify(idx.key)),
    );

    // ---- explain() để xem index có được dùng không ----
    const plan = await col
      .find({ danh_muc: "Laptop" })
      .explain("executionStats");
    console.log("\nWinningPlan:", plan.queryPlanner.winningPlan.stage);

    // ---- Bài tập ----

    // TODO 1: Tạo index cho field 'email' trên collection nguoi_dung (unique)
    // Thử insert 2 người dùng cùng email — phải bị lỗi

    // TODO 2: Tạo compound index { danh_muc: 1, gia: -1 }
    // Chạy explain() cho query: find({ danh_muc: 'Điện thoại' }).sort({ gia: -1 })
    // Xem stage có phải 'IXSCAN' không (Index Scan thay vì Collection Scan)?

    // TODO 3: Tạo TTL index — tự động xoá document sau N giây
    // (hữu ích cho session, log...)
    // await db.collection('log').createIndex({ tao_luc: 1 }, { expireAfterSeconds: 3600 })

    // TODO 4: Dùng dropIndex để xoá index
    // await col.dropIndex('ten_index')
  } finally {
    await stop();
  }
}
await main();
