// ============================================================
// Bài 01: Kết nối MongoDB và Khám phá cơ bản
// ------------------------------------------------------------
// 📖 Cách hoạt động của bài học này:
//   Thay vì yêu cầu bạn cài MongoDB, khoá học này dùng
//   `mongodb-memory-server` — một MongoDB chạy IN-MEMORY chỉ
//   trong suốt quá trình chạy test. Dữ liệu KHÔNG được lưu
//   sau khi chương trình kết thúc. Điều này giúp bạn học mà
//   không cần cài đặt gì thêm!
//
//   Khi muốn kết nối MongoDB thật (local hoặc Atlas):
//   const MONGO_URI = 'mongodb://localhost:27017/hoc_mongo';
//   const MONGO_URI = 'mongodb+srv://user:pass@cluster.xxx.mongodb.net/hoc_mongo';
//
// Chạy: npm run bai01
// ============================================================

import { MongoClient, type Db } from "mongodb";
import { MongoMemoryServer } from "mongodb-memory-server";

// ---- Helper khởi tạo in-memory MongoDB (không cần sửa) ----
export async function khoiTaoMongoDB(): Promise<{
  client: MongoClient;
  db: Db;
  stop: () => Promise<void>;
}> {
  const server = await MongoMemoryServer.create();
  const uri = server.getUri();
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db("hoc_mongo");
  return {
    client,
    db,
    stop: async () => {
      await client.close();
      await server.stop();
    },
  };
}

// ---- Ví dụ đã viết sẵn ----
async function viduyKetNoi() {
  const { client, db, stop } = await khoiTaoMongoDB();
  try {
    // listDatabases: liệt kê các database
    const dsDatabase = await client.db().admin().listDatabases();
    console.log(
      "📂 Databases:",
      dsDatabase.databases.map((d) => d.name),
    );

    // Tạo collection nếu chưa có (MongoDB tự tạo khi insert, nhưng có thể tạo thủ công)
    await db.createCollection("nguoi_dung");

    // Liệt kê collections trong database
    const dsCollection = await db.listCollections().toArray();
    console.log(
      "📋 Collections:",
      dsCollection.map((c) => c.name),
    );

    // Thêm 1 document
    const ket_qua = await db.collection("nguoi_dung").insertOne({
      ten: "Nguyễn An",
      email: "an@example.com",
      ngay_tao: new Date(),
    });
    console.log("✅ Đã thêm document, _id:", ket_qua.insertedId);

    // Đọc lại
    const nguoi_dung = await db
      .collection("nguoi_dung")
      .findOne({ ten: "Nguyễn An" });
    console.log("👤 Người dùng:", nguoi_dung);
  } finally {
    await stop();
  }
}

// ---- Bài tập ----
async function baiTap() {
  const { db, stop } = await khoiTaoMongoDB();
  console.log("\n📚 BÀI 01: KẾT NỐI VÀ KHÁM PHÁ\n");

  try {
    // TODO 1: Tạo collection 'san_pham' và 'don_hang' bằng db.createCollection()
    //         Sau đó dùng db.listCollections().toArray() và in ra console
    // TODO 2: Thêm 1 document vào collection 'san_pham':
    //   { ten: 'iPhone 15 Pro', gia: 28000000, danh_muc: 'Điện thoại', so_luong: 50 }
    //   In ra insertedId
    // TODO 3: Kiểm tra số lượng documents trong collection san_pham:
    //   const dem = await db.collection('san_pham').countDocuments()
    //   console.log('Số sản phẩm:', dem)
    // TODO 4: Drop collection san_pham bằng db.collection('san_pham').drop()
    //   Kiểm tra lại danh sách collections
  } finally {
    await stop();
  }
}

await viduyKetNoi();
await baiTap();
