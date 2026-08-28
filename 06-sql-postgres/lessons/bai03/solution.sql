-- ĐÁP ÁN — Bài 03: WHERE và bộ lọc nâng cao
\i lessons/setup_chung.sql

-- TODO 1
SELECT ten, gia FROM san_pham WHERE gia BETWEEN 10000000 AND 30000000 ORDER BY gia;

-- TODO 2
SELECT ho_ten, thanh_pho FROM nguoi_dung
WHERE thanh_pho NOT IN ('HCM', 'Hà Nội') OR thanh_pho IS NULL;

-- TODO 3
SELECT ten, gia FROM san_pham WHERE ten ILIKE '%watch%';

-- TODO 4
SELECT id, id_nguoi, tong_tien, trang_thai, ngay_dat
FROM don_hang
WHERE trang_thai IN ('hoan_thanh','dang_giao')
ORDER BY ngay_dat DESC;

-- TODO 5
SELECT ho_ten, email, tuoi, thanh_pho FROM nguoi_dung
WHERE thanh_pho IS NULL OR tuoi < 25;

-- TODO 6
UPDATE san_pham SET gia = gia * 1.1 WHERE id_danh_muc = 3;
SELECT ten, gia FROM san_pham WHERE id_danh_muc = 3;

-- TODO 7
INSERT INTO san_pham (ten, gia, so_luong, id_danh_muc) VALUES ('Sản phẩm test', 100, 0, 3);
DELETE FROM san_pham WHERE so_luong = 0;
SELECT COUNT(*) AS so_sp_con_lai FROM san_pham;
