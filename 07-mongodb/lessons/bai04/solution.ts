// ĐÁP ÁN — Bài 04: UPDATE
import { khoiTaoMongoDB } from "../bai01/lesson.js";
import { seedDatabase } from "../../helpers/seed.js";

async function main() {
  const { db, stop } = await khoiTaoMongoDB();
  console.log("📚 ĐÁP ÁN BÀI 04: UPDATE\n");
  try {
    await seedDatabase(db);
    const col = db.collection("san_pham");

    // TODO 1
    await col.updateOne({ ten: "iPhone 15 Pro" }, { $set: { so_luong: 45 } });
    const t1 = await col.findOne({ ten: "iPhone 15 Pro" });
    console.log("TODO1 so_luong iPhone:", t1?.so_luong);

    // TODO 2: giảm 5% = nhân 0.95
    await col.updateMany({ hang: "Apple" }, { $mul: { gia: 0.95 } });
    const apple = await col.find({ hang: "Apple" }).toArray();
    console.log(
      "TODO2 giá Apple sau giảm 5%:",
      apple.map((s) => `${s.ten}:${Math.round(s.gia)}`),
    );

    // TODO 3
    await col.updateOne(
      { ten: "Samsung Galaxy S24" },
      { $set: { the_bai: ["hot"] } },
    );
    await col.updateOne(
      { ten: "Samsung Galaxy S24" },
      { $push: { the_bai: "sale" as never } },
    );
    const sam = await col.findOne({ ten: "Samsung Galaxy S24" });
    console.log("TODO3 the_bai Samsung:", sam?.the_bai);

    // TODO 4: addToSet
    await col.updateOne(
      { ten: "MacBook Air M3" },
      { $addToSet: { the_bai: "premium" as never } },
    );
    await col.updateOne(
      { ten: "MacBook Air M3" },
      { $addToSet: { the_bai: "premium" as never } },
    ); // lần 2
    const mac = await col.findOne({ ten: "MacBook Air M3" });
    console.log("TODO4 the_bai MacBook (no dup):", mac?.the_bai);

    // TODO 5
    await col.updateOne({ ten: "MacBook Air M3" }, { $unset: { ghi_chu: "" } });
    const mac2 = await col.findOne({ ten: "MacBook Air M3" });
    console.log("TODO5 ghi_chu sau $unset:", mac2?.ghi_chu); // undefined
  } finally {
    await stop();
  }
}
await main();
