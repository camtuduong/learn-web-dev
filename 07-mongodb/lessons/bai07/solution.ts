// ĐÁP ÁN — Bài 07: Index
import { khoiTaoMongoDB } from "../bai01/lesson.js";
import { seedDatabase } from "../../helpers/seed.js";
import { MongoServerError } from "mongodb";

async function main() {
  const { db, stop } = await khoiTaoMongoDB();
  console.log("📚 ĐÁP ÁN BÀI 07: INDEX\n");
  try {
    await seedDatabase(db);

    // TODO 1: Unique index + test duplicate
    await db
      .collection("nguoi_dung")
      .createIndex({ email: 1 }, { unique: true });
    let loiUnique = false;
    try {
      await db
        .collection("nguoi_dung")
        .insertOne({ ten: "Test", email: "an@example.com" });
    } catch (e) {
      if (e instanceof MongoServerError && e.code === 11000) loiUnique = true;
    }
    console.log("TODO1 duplicate email bị từ chối:", loiUnique);

    // TODO 2: Compound index + explain
    await db.collection("san_pham").createIndex({ danh_muc: 1, gia: -1 });
    const plan = await db
      .collection("san_pham")
      .find({ danh_muc: "Điện thoại" })
      .sort({ gia: -1 })
      .explain("executionStats");
    const stage = (plan.queryPlanner.winningPlan as { stage?: string }).stage;
    console.log("TODO2 winning stage:", stage);

    // TODO 3: TTL index demo (không thực sự đợi expire)
    await db
      .collection("log")
      .createIndex({ tao_luc: 1 }, { expireAfterSeconds: 3600 });
    console.log("TODO3 TTL index tạo thành công");

    // TODO 4: drop index
    await db.collection("san_pham").dropIndex("danh_muc_1_gia_-1");
    console.log("TODO4 index đã xoá");
  } finally {
    await stop();
  }
}
await main();
