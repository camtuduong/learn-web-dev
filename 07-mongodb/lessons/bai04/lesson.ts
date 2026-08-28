// Bài 04: UPDATE — Cập nhật document
// Chạy: npm run bai04

import { khoiTaoMongoDB } from "../bai01/lesson.js";
import { seedDatabase } from "../../helpers/seed.js";

async function main() {
  const { db, stop } = await khoiTaoMongoDB();
  console.log("📚 BÀI 04: UPDATE\n");
  try {
    await seedDatabase(db);
    const col = db.collection("san_pham");

    // ---- Update Operators ----
    // $set   : set giá trị mới (không xoá các trường khác!)
    // $unset : xoá một trường
    // $inc   : tăng/giảm số
    // $push  : thêm vào mảng
    // $pull  : xoá khỏi mảng
    // $addToSet: thêm vào mảng (bỏ qua nếu đã tồn tại, giữ unique)

    // updateOne: cập nhật 1 document đầu tiên khớp
    const r1 = await col.updateOne(
      { ten: "iPhone 15 Pro" }, // filter
      { $set: { gia: 27000000, mau_moi: true } }, // update: thêm/sửa trường
    );
    console.log(
      "updateOne matched:",
      r1.matchedCount,
      "modified:",
      r1.modifiedCount,
    );

    // updateMany: cập nhật TẤT CẢ document khớp
    const r2 = await col.updateMany(
      { danh_muc: "Phụ kiện" },
      { $inc: { gia: 50000 } }, // tăng giá lên 50k
    );
    console.log("updateMany (Phụ kiện tăng giá) modified:", r2.modifiedCount);

    // Upsert: update nếu có, insert nếu không có
    const r3 = await col.updateOne(
      { ten: "Sản phẩm mới" },
      { $set: { ten: "Sản phẩm mới", gia: 100000 } },
      { upsert: true }, // tạo mới nếu không tìm thấy
    );
    console.log("upsert upsertedId:", r3.upsertedId);

    // findOneAndUpdate: tìm, cập nhật, trả về document (trước hoặc sau khi update)
    const capNhat = await col.findOneAndUpdate(
      { ten: "MacBook Air M3" },
      { $set: { ghi_chu: "Hàng mới về" } },
      { returnDocument: "after" }, // trả về document SAU khi update
    );
    console.log("findOneAndUpdate:", capNhat?.ten, capNhat?.ghi_chu);

    // ---- Bài tập ----

    // TODO 1: Cập nhật số lượng tồn kho của 'iPhone 15 Pro' thành 45 ($set)

    // TODO 2: Giảm giá tất cả sản phẩm của 'Apple' xuống 5% ($mul hoặc $set)
    // Gợi ý: $mul: { gia: 0.95 }  — toán tử nhân với hệ số

    // TODO 3: Thêm trường 'the_bai' = ['hot'] vào sản phẩm 'Samsung Galaxy S24'
    // Sau đó thêm 'sale' vào mảng đó bằng $push

    // TODO 4: Dùng $addToSet để thêm 'premium' vào the_bai của MacBook Air M3
    // Thử $addToSet thêm 'premium' lần 2 — kiểm tra không có duplicate

    // TODO 5: Xoá trường 'ghi_chu' khỏi MacBook Air M3 bằng $unset
  } finally {
    await stop();
  }
}
await main();
