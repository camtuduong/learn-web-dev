-- ĐÁP ÁN — Bài 04: JOIN
\i lessons/setup_chung.sql

INSERT INTO san_pham (ten, gia, so_luong) VALUES ('Sản phẩm không danh mục', 100, 0);

-- TODO 1: Đơn hàng + tên người đặt
SELECT
    dh.id           AS id_don_hang,
    nd.ho_ten       AS nguoi_dat,
    dh.tong_tien,
    dh.trang_thai,
    dh.ngay_dat
FROM don_hang dh
JOIN nguoi_dung nd ON dh.id_nguoi = nd.id
ORDER BY dh.ngay_dat DESC;

-- TODO 2: Chi tiết đơn hàng #1
SELECT
    sp.ten                      AS san_pham,
    ct.so_luong,
    ct.don_gia,
    ct.so_luong * ct.don_gia    AS thanh_tien
FROM don_hang_chi_tiet ct
JOIN san_pham sp ON ct.id_san_pham = sp.id
JOIN don_hang dh ON ct.id_don_hang = dh.id
WHERE ct.id_don_hang = 1;

-- TODO 3: Số đơn hàng của mỗi người (kể cả người chưa đặt)
SELECT
    nd.ho_ten,
    nd.email,
    COUNT(dh.id)   AS so_don_hang
FROM nguoi_dung nd
LEFT JOIN don_hang dh ON nd.id = dh.id_nguoi
GROUP BY nd.id, nd.ho_ten, nd.email
ORDER BY so_don_hang DESC;

-- TODO 4: Sản phẩm chưa từng bán
SELECT sp.ten, sp.gia
FROM san_pham sp
LEFT JOIN don_hang_chi_tiet ct ON sp.id = ct.id_san_pham
WHERE ct.id IS NULL;

-- TODO 5: Self-join — người dùng cùng thành phố
SELECT
    a.ho_ten AS nguoi_A,
    b.ho_ten AS nguoi_B,
    a.thanh_pho
FROM nguoi_dung a
JOIN nguoi_dung b ON a.thanh_pho = b.thanh_pho AND a.id < b.id
WHERE a.thanh_pho IS NOT NULL
ORDER BY a.thanh_pho;
