// ============================================================
// Bài 08: Mongoose — ODM (Object Document Mapper)
// ------------------------------------------------------------
// 📖 Vì sao Mongoose?
//   mongodb driver thuần (đã học bài 01-07) rất linh hoạt nhưng
//   không có schema — bạn có thể insert bất kỳ document nào mà
//   không cần khai báo trước cấu trúc. Điều này tốt cho prototype
//   nhưng trong dự án lớn (nhiều người) dễ gây lỗi không nhất quán.
//
//   Mongoose là ODM (Object Document Mapper) — thêm lớp schema
//   và validation lên trên driver gốc. Tương tự Sequelize cho SQL.
//   fastchat-backend của bạn dùng Mongoose cho TẤT CẢ models
//   (User, Message, Conversation...) — nên đây là kiến thức THỰC TẾ!
//
// Chạy: npm run bai08
// ============================================================

import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose, { Schema, model, type Document, type Model } from "mongoose";

// ---- Khởi tạo in-memory MongoDB với Mongoose ----
async function khoiTao() {
  const server = await MongoMemoryServer.create();
  await mongoose.connect(server.getUri(), { dbName: "hoc_mongoose" });
  return async () => {
    await mongoose.connection.close();
    await server.stop();
  };
}

// ---- Định nghĩa Schema ----
// Schema giống TypeScript interface nhưng thêm validation + default + virtuals

interface INguoiDung extends Document {
  ten: string;
  email: string;
  tuoi: number;
  vai_tro: "user" | "admin";
  ngay_tao: Date;
  fullName: string; // virtual
}

const NguoiDungSchema = new Schema<INguoiDung>(
  {
    ten: {
      type: String,
      required: [true, "Tên không được để trống"],
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Email không hợp lệ"],
    },
    tuoi: { type: Number, min: [1, "Tuổi phải > 0"], max: 150 },
    vai_tro: { type: String, enum: ["user", "admin"], default: "user" },
    ngay_tao: { type: Date, default: Date.now },
  },
  {
    timestamps: true, // tự thêm createdAt và updatedAt
    versionKey: false, // tắt __v
  },
);

// Virtual: trường tính toán, không lưu vào DB
NguoiDungSchema.virtual("fullName").get(function (this: INguoiDung) {
  return `[${this.vai_tro.toUpperCase()}] ${this.ten}`;
});

// Middleware (hooks): chạy trước/sau các operation
NguoiDungSchema.pre("save", function (this: INguoiDung, next) {
  console.log(`💾 Chuẩn bị lưu: ${this.ten}`);
  next();
});

const NguoiDung = model<INguoiDung>("NguoiDung", NguoiDungSchema);

// ---- Ví dụ sử dụng ----
async function main() {
  const stop = await khoiTao();
  console.log("📚 BÀI 08: MONGOOSE\n");
  try {
    // Tạo document — Mongoose validate trước khi save
    const nd1 = await NguoiDung.create({
      ten: "Nguyễn An",
      email: "an@example.com",
      tuoi: 28,
    });
    console.log(
      "Tạo thành công:",
      nd1.ten,
      "| Virtual fullName:",
      nd1.fullName,
    );

    // Validation error
    try {
      await NguoiDung.create({ ten: "", email: "invalid-email" });
    } catch (e: unknown) {
      const ve = e as { name?: string; message?: string };
      if (ve.name === "ValidationError")
        console.log("✅ Validation bắt lỗi:", ve.message?.substring(0, 60));
    }

    // ---- Bài tập ----

    // TODO 1: Định nghĩa Schema `SanPhamSchema` với các trường:
    //   ten: String, required, trim
    //   gia: Number, required, min: 0
    //   danh_muc: String, enum: ['Điện thoại', 'Laptop', 'Phụ kiện']
    //   so_luong: Number, default: 0
    //   hang: String
    //   Thêm timestamps: true
    // Sau đó tạo Model SanPham và insert 3 sản phẩm

    // TODO 2: Dùng .find() và query giống mongodb driver:
    //   SanPham.find({ gia: { $gt: 20000000 } }).sort({ gia: -1 })

    // TODO 3: Dùng .findById(id) và .findByIdAndUpdate(id, update, { new: true })
    //   (new: true = trả về document SAU khi update)

    // TODO 4: Thêm instance method vào NguoiDungSchema:
    //   NguoiDungSchema.methods.taoLoiChao = function() { return `Xin chào, ${this.ten}!`; }
    //   Gọi nd1.taoLoiChao()

    // TODO 5: Dùng populate() để "join" document (cần thêm ref trong schema):
    //   Thêm 'id_nguoi': { type: Schema.Types.ObjectId, ref: 'NguoiDung' } vào SanPhamSchema
    //   Sau đó dùng .populate('id_nguoi') để lấy thông tin người dùng
  } finally {
    await stop();
  }
}
await main();
