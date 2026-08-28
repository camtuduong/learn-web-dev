// ============================================================
// helpers/seed.ts — Hàm tạo dữ liệu mẫu dùng lại trong các bài
// ============================================================

import { type Db, ObjectId } from "mongodb";

export const NGUOI_DUNG_MAU = [
  {
    ten: "Nguyễn An",
    email: "an@example.com",
    tuoi: 28,
    thanh_pho: "Hà Nội",
    vai_tro: "admin",
  },
  {
    ten: "Trần Bình",
    email: "binh@example.com",
    tuoi: 25,
    thanh_pho: "HCM",
    vai_tro: "user",
  },
  {
    ten: "Lê Chi",
    email: "chi@example.com",
    tuoi: 30,
    thanh_pho: "Đà Nẵng",
    vai_tro: "user",
  },
  {
    ten: "Phạm Dũng",
    email: "dung@example.com",
    tuoi: 22,
    thanh_pho: "HCM",
    vai_tro: "user",
  },
  {
    ten: "Hoàng Em",
    email: "em@example.com",
    tuoi: 35,
    thanh_pho: "Hà Nội",
    vai_tro: "mod",
  },
];

export const SAN_PHAM_MAU = [
  {
    ten: "iPhone 15 Pro",
    gia: 28000000,
    so_luong: 50,
    danh_muc: "Điện thoại",
    hang: "Apple",
  },
  {
    ten: "Samsung Galaxy S24",
    gia: 22000000,
    so_luong: 30,
    danh_muc: "Điện thoại",
    hang: "Samsung",
  },
  {
    ten: "MacBook Air M3",
    gia: 35000000,
    so_luong: 20,
    danh_muc: "Laptop",
    hang: "Apple",
  },
  {
    ten: "Dell XPS 15",
    gia: 30000000,
    so_luong: 15,
    danh_muc: "Laptop",
    hang: "Dell",
  },
  {
    ten: "AirPods Pro",
    gia: 6500000,
    so_luong: 100,
    danh_muc: "Phụ kiện",
    hang: "Apple",
  },
  {
    ten: "Cáp USB-C",
    gia: 150000,
    so_luong: 500,
    danh_muc: "Phụ kiện",
    hang: "Generic",
  },
];

export async function seedDatabase(db: Db) {
  await db
    .collection("nguoi_dung")
    .drop()
    .catch(() => {});
  await db
    .collection("san_pham")
    .drop()
    .catch(() => {});
  await db
    .collection("don_hang")
    .drop()
    .catch(() => {});

  const { insertedIds: ndIds } = await db
    .collection("nguoi_dung")
    .insertMany(NGUOI_DUNG_MAU);
  const { insertedIds: spIds } = await db
    .collection("san_pham")
    .insertMany(SAN_PHAM_MAU);

  await db.collection("don_hang").insertMany([
    {
      id_nguoi: ndIds[0],
      tong_tien: 56000000,
      trang_thai: "hoan_thanh",
      ngay_dat: new Date("2024-01-10"),
      chi_tiet: [
        {
          id_sp: spIds[0],
          ten: "iPhone 15 Pro",
          so_luong: 1,
          don_gia: 28000000,
        },
        {
          id_sp: spIds[2],
          ten: "MacBook Air M3",
          so_luong: 1,
          don_gia: 35000000,
        },
      ],
    },
    {
      id_nguoi: ndIds[1],
      tong_tien: 28000000,
      trang_thai: "hoan_thanh",
      ngay_dat: new Date("2024-01-15"),
      chi_tiet: [
        {
          id_sp: spIds[0],
          ten: "iPhone 15 Pro",
          so_luong: 1,
          don_gia: 28000000,
        },
      ],
    },
    {
      id_nguoi: ndIds[1],
      tong_tien: 6500000,
      trang_thai: "dang_giao",
      ngay_dat: new Date("2024-02-01"),
      chi_tiet: [
        { id_sp: spIds[4], ten: "AirPods Pro", so_luong: 1, don_gia: 6500000 },
      ],
    },
    {
      id_nguoi: ndIds[2],
      tong_tien: 35000000,
      trang_thai: "cho_xu_ly",
      ngay_dat: new Date("2024-02-05"),
      chi_tiet: [
        {
          id_sp: spIds[2],
          ten: "MacBook Air M3",
          so_luong: 1,
          don_gia: 35000000,
        },
      ],
    },
  ]);

  return { ndIds, spIds };
}
