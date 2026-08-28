// Bài 05-06: DELETE + Aggregation Pipeline
// Chạy: npm run bai05

import { khoiTaoMongoDB } from "../bai01/lesson.js";
import { seedDatabase } from "../../helpers/seed.js";

async function main() {
  const { db, stop } = await khoiTaoMongoDB();
  console.log("📚 BÀI 05-06: DELETE + AGGREGATION PIPELINE\n");
  try {
    await seedDatabase(db);

    // ==================== DELETE ====================
    // deleteOne: xoá 1 document đầu tiên khớp
    const r1 = await db.collection("san_pham").deleteOne({ ten: "Cáp USB-C" });
    console.log("deleteOne:", r1.deletedCount, "document");

    // deleteMany: xoá TẤT CẢ document khớp
    // CẢNH BÁO: deleteMany({}) xoá TOÀN BỘ collection!

    // findOneAndDelete: xoá và trả về document vừa xoá
    const xoa = await db
      .collection("san_pham")
      .findOneAndDelete({ ten: "Dell XPS 15" });
    console.log("findOneAndDelete:", xoa?.ten);

    // ==================== AGGREGATION PIPELINE ====================
    // Aggregation = chuỗi các "stage" xử lý document theo thứ tự
    // Giống pipeline trong Linux: cat file | grep x | sort | uniq -c
    // Mỗi stage nhận output của stage trước, cho ra output mới

    // Stage phổ biến:
    // $match   : lọc (giống WHERE)
    // $group   : nhóm và tổng hợp (giống GROUP BY + COUNT/SUM)
    // $sort    : sắp xếp
    // $limit   : giới hạn
    // $project : chọn/đổi tên/tính trường (giống SELECT)
    // $lookup  : join với collection khác
    // $unwind  : "phá" mảng thành nhiều document riêng

    // Ví dụ: thống kê sản phẩm theo danh mục
    const thongKe = await db
      .collection("san_pham")
      .aggregate([
        {
          $group: {
            _id: "$danh_muc", // nhóm theo trường danh_muc
            so_san_pham: { $sum: 1 }, // đếm số document trong nhóm
            gia_tb: { $avg: "$gia" }, // tính trung bình trường gia
            gia_cao_nhat: { $max: "$gia" },
          },
        },
        { $sort: { so_san_pham: -1 } }, // sắp xếp giảm dần theo số SP
        {
          $project: {
            danh_muc: "$_id",
            so_san_pham: 1,
            gia_tb: { $round: ["$gia_tb", 0] },
            gia_cao_nhat: 1,
            _id: 0,
          },
        },
      ])
      .toArray();
    console.log("\nThống kê theo danh mục:", thongKe);

    // ---- Bài tập ----

    // TODO 1 (DELETE): Xoá tất cả sản phẩm có so_luong > 100

    // TODO 2 (Aggregation): Đếm số người dùng theo thanh_pho
    // Hint: group by thanh_pho, sort by count desc

    // TODO 3 (Aggregation): Tìm hang nào có tổng giá trị tồn kho cao nhất
    // (tổng gia * so_luong cho mỗi hang)
    // Hint: $group, $sum của { $multiply: ['$gia', '$so_luong'] }

    // TODO 4 (Aggregation): Dùng $match trước $group để chỉ thống kê
    // sản phẩm có giá > 10tr
  } finally {
    await stop();
  }
}
await main();
