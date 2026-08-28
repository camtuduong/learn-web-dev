// Bài 03: Query Operators nâng cao
// Chạy: npm run bai03

import { khoiTaoMongoDB } from "../bai01/lesson.js";
import { seedDatabase } from "../../helpers/seed.js";

async function main() {
  const { db, stop } = await khoiTaoMongoDB();
  console.log("📚 BÀI 03: QUERY OPERATORS NÂNG CAO\n");
  try {
    await seedDatabase(db);

    // ---- Các toán tử so sánh ----
    // $eq  : bằng        { gia: { $eq: 28000000 } }  ← hoặc viết ngắn { gia: 28000000 }
    // $ne  : khác        { vai_tro: { $ne: 'admin' } }
    // $gt  : lớn hơn     { gia: { $gt: 20000000 } }
    // $gte : >= (gte = greater than or equal)
    // $lt  : nhỏ hơn
    // $lte : <=
    // $in  : thuộc tập   { danh_muc: { $in: ['Laptop', 'Điện thoại'] } }
    // $nin : không thuộc

    // Ví dụ
    const datHon20trieu = await db
      .collection("san_pham")
      .find({ gia: { $gt: 20000000 } })
      .sort({ gia: -1 })
      .toArray();
    console.log(
      "Sản phẩm > 20tr:",
      datHon20trieu.map((sp) => sp.ten),
    );

    // ---- Toán tử logic ----
    // $and : tất cả điều kiện đúng
    // $or  : ít nhất 1 điều kiện đúng
    // $not : phủ định
    // $nor : không điều kiện nào đúng

    const appleOrSamsung = await db
      .collection("san_pham")
      .find({ $or: [{ hang: "Apple" }, { hang: "Samsung" }] })
      .toArray();
    console.log(
      "\nApple + Samsung:",
      appleOrSamsung.map((sp) => `${sp.ten}(${sp.hang})`),
    );

    // ---- Text search với $regex ----
    // $regex: tìm theo pattern (giống LIKE trong SQL nhưng mạnh hơn)
    // options: 'i' = case insensitive
    const coChAir = await db
      .collection("san_pham")
      .find({ ten: { $regex: "air", $options: "i" } })
      .toArray();
    console.log(
      '\nCó "air":',
      coChAir.map((sp) => sp.ten),
    );

    // ---- Field existence ----
    // $exists: kiểm tra trường có tồn tại không
    // $type: kiểm tra kiểu dữ liệu của trường

    // ---- Bài tập ----

    // TODO 1: Tìm sản phẩm có giá từ 5tr đến 25tr ($gte + $lte)

    // TODO 2: Tìm sản phẩm KHÔNG thuộc danh mục 'Phụ kiện' ($nin hoặc $ne)

    // TODO 3: Tìm người dùng ở HCM VÀ tuổi < 30 (dùng $and hoặc viết tắt)
    // (Lưu ý: { cond1, cond2 } tương đương { $and: [cond1, cond2] })

    // TODO 4: Tìm sản phẩm có số lượng tồn kho ít hơn 25 VÀ giá > 20tr

    // TODO 5: Tìm sản phẩm có tên chứa 'Pro' hoặc 'Ultra' (dùng $regex hoặc $or)
  } finally {
    await stop();
  }
}
await main();
