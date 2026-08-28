-- ĐÁP ÁN — Bài 02: INSERT và SELECT cơ bản
\i lessons/setup_chung.sql

SELECT ten, gia FROM san_pham ORDER BY gia DESC;

-- TODO 1
INSERT INTO san_pham (ten, gia, so_luong, id_danh_muc) VALUES
    ('Xiaomi 14 Ultra',   19000000, 40, 1),
    ('Logitech MX Keys',   2800000, 80, 3);
SELECT COUNT(*) AS tong_san_pham FROM san_pham;

-- TODO 2
SELECT
    ten,
    ROUND(gia / 1000000.0, 2)          AS gia_trieu_dong,
    gia * so_luong                      AS tong_gia_tri_ton_kho
FROM san_pham
ORDER BY tong_gia_tri_ton_kho DESC;

-- TODO 3
SELECT ho_ten, email, thanh_pho
FROM nguoi_dung
WHERE thanh_pho IN ('HCM', 'Hà Nội')
ORDER BY thanh_pho, ho_ten;

-- TODO 4: phân trang
SELECT ten, gia FROM san_pham ORDER BY gia DESC LIMIT 3;
SELECT ten, gia FROM san_pham ORDER BY gia DESC LIMIT 3 OFFSET 3;

-- TODO 5
SELECT DISTINCT thanh_pho
FROM nguoi_dung
WHERE thanh_pho IS NOT NULL
ORDER BY thanh_pho;
