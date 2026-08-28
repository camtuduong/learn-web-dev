// ĐÁP ÁN — Bài 08: Mongoose
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose, { Schema, model, type Document } from "mongoose";

async function khoiTao() {
  const server = await MongoMemoryServer.create();
  await mongoose.connect(server.getUri(), { dbName: "hoc_mongoose" });
  return async () => {
    await mongoose.connection.close();
    await server.stop();
  };
}

interface INguoiDung extends Document {
  ten: string;
  email: string;
  tuoi: number;
  vai_tro: string;
}
const NguoiDungSchema = new Schema<INguoiDung>(
  {
    ten: {
      type: String,
      required: [true, "Tên không được để trống"],
      trim: true,
    },
    email: { type: String, required: true, unique: true, lowercase: true },
    tuoi: { type: Number, min: 1, max: 150 },
    vai_tro: { type: String, enum: ["user", "admin"], default: "user" },
  },
  { timestamps: true, versionKey: false },
);
NguoiDungSchema.virtual("fullName").get(function () {
  return `[${this.vai_tro?.toUpperCase()}] ${this.ten}`;
});
NguoiDungSchema.methods.taoLoiChao = function () {
  return `Xin chào, ${this.ten}!`;
};
const NguoiDung = model<INguoiDung>("NguoiDung", NguoiDungSchema);

// TODO 1: SanPham schema + model
interface ISanPham extends Document {
  ten: string;
  gia: number;
  danh_muc: string;
  so_luong: number;
  hang: string;
}
const SanPhamSchema = new Schema<ISanPham>(
  {
    ten: { type: String, required: true, trim: true },
    gia: { type: Number, required: true, min: 0 },
    danh_muc: { type: String, enum: ["Điện thoại", "Laptop", "Phụ kiện"] },
    so_luong: { type: Number, default: 0 },
    hang: String,
  },
  { timestamps: true, versionKey: false },
);
const SanPham = model<ISanPham>("SanPham", SanPhamSchema);

async function main() {
  const stop = await khoiTao();
  console.log("📚 ĐÁP ÁN BÀI 08: MONGOOSE\n");
  try {
    const nd1 = await NguoiDung.create({
      ten: "Nguyễn An",
      email: "an@example.com",
      tuoi: 28,
    });
    console.log(
      "Created:",
      nd1.ten,
      "| fullName:",
      (nd1 as unknown as { fullName: string }).fullName,
    );
    console.log(
      "taoLoiChao:",
      (nd1 as unknown as { taoLoiChao: () => string }).taoLoiChao(),
    );

    // TODO 1
    await SanPham.create([
      {
        ten: "iPhone 15 Pro",
        gia: 28000000,
        danh_muc: "Điện thoại",
        so_luong: 50,
        hang: "Apple",
      },
      {
        ten: "MacBook Air M3",
        gia: 35000000,
        danh_muc: "Laptop",
        so_luong: 20,
        hang: "Apple",
      },
      {
        ten: "AirPods Pro",
        gia: 6500000,
        danh_muc: "Phụ kiện",
        so_luong: 100,
        hang: "Apple",
      },
    ]);
    console.log("\nTODO1 SanPham count:", await SanPham.countDocuments());

    // TODO 2
    const dat = await SanPham.find({ gia: { $gt: 20000000 } }).sort({
      gia: -1,
    });
    console.log(
      "TODO2 > 20tr:",
      dat.map((s) => `${s.ten}(${s.gia})`),
    );

    // TODO 3
    const capNhat = await SanPham.findOneAndUpdate(
      { ten: "iPhone 15 Pro" },
      { $set: { gia: 27000000 } },
      { new: true },
    );
    console.log("TODO3 gia moi:", capNhat?.gia);
  } finally {
    await stop();
  }
}
await main();
