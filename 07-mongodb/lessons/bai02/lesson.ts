// Bài 02-03: INSERT và FIND cơ bản
// Chạy: npm run bai02

import { khoiTaoMongoDB } from "../bai01/lesson.js";
import { seedDatabase } from "../../helpers/seed.js";

async function main() {
  const { db, stop } = await khoiTaoMongoDB();
  console.log("📚 BÀI 02-03: INSERT & FIND\n");
  try {
    await seedDatabase(db);

    // ---- Lý thuyết: Document Structure ----
    // Document MongoDB là JSON mở rộng (BSON). Trường _id là PRIMARY KEY,
    // MongoDB tự tạo ObjectId nếu không cung cấp.
    // ObjectId có 12 byte: 4 byte timestamp + 5 byte process ID + 3 byte counter
    // => ObjectId chứa thông tin thời gian tạo!

    // insertOne — thêm 1 document
    const r1 = await db.collection("san_pham").insertOne({
      ten: "Xiaomi 14 Ultra",
      gia: 19000000,
      so_luong: 40,
      danh_muc: "Điện thoại",
      hang: "Xiaomi",
    });
    console.log("insertOne _id:", r1.insertedId);
    // Lấy timestamp từ ObjectId
    console.log("Thời gian tạo:", r1.insertedId.getTimestamp());

    // insertMany — thêm nhiều document cùng lúc (hiệu quả hơn gọi insertOne nhiều lần)
    const r2 = await db.collection("san_pham").insertMany([
      {
        ten: "Logitech MX Keys",
        gia: 2800000,
        so_luong: 80,
        danh_muc: "Phụ kiện",
        hang: "Logitech",
      },
      {
        ten: "Anker Charger",
        gia: 500000,
        so_luong: 200,
        danh_muc: "Phụ kiện",
        hang: "Anker",
      },
    ]);
    console.log("insertMany:", r2.insertedCount, "documents");

    // ---- FIND ----
    // findOne — tìm 1 document đầu tiên khớp
    const sp1 = await db
      .collection("san_pham")
      .findOne({ ten: "iPhone 15 Pro" });
    console.log("\nfindOne iPhone:", sp1?.ten, sp1?.gia);

    // find — tìm nhiều document, trả về cursor (cần .toArray() hoặc for await)
    const cacSP = await db
      .collection("san_pham")
      .find({ danh_muc: "Điện thoại" })
      .toArray();
    console.log("\nfind Điện thoại:");
    cacSP.forEach((sp) =>
      console.log(" -", sp.ten, sp.gia.toLocaleString() + "đ"),
    );

    // Projection: chỉ lấy một số trường (1 = lấy, 0 = loại bỏ, _id mặc định lấy)
    const tenGia = await db
      .collection("san_pham")
      .find(
        {},
        {
          projection: { ten: 1, gia: 1, _id: 0 }, // chỉ lấy ten và gia, bỏ _id
        },
      )
      .toArray();
    console.log("\nProjection (chỉ ten + gia):", tenGia.slice(0, 3));

    // TODO 1: Thêm ít nhất 2 sản phẩm mới vào collection 'san_pham' bằng insertMany

    // TODO 2: Tìm tất cả sản phẩm thuộc danh mục 'Laptop'

    // TODO 3: Tìm 1 người dùng có email = 'binh@example.com' bằng findOne

    // TODO 4: Dùng sort và limit: tìm 3 sản phẩm ĐẮT NHẤT
    // Gợi ý: .find({}).sort({ gia: -1 }).limit(3).toArray()
    //   sort: 1 = tăng dần, -1 = giảm dần

    // TODO 5: Dùng skip và limit để "phân trang": lấy sản phẩm trang 2 (3 sp/trang)
    // Gợi ý: .find({}).sort({gia:-1}).skip(3).limit(3).toArray()
  } finally {
    await stop();
  }
}
await main();
