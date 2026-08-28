-- ĐÁP ÁN — Bài 09+10+11
\i lessons/setup_chung.sql

-- View
CREATE OR REPLACE VIEW v_thong_ke_don_hang AS
SELECT nd.ho_ten, nd.email, COUNT(dh.id) AS so_don,
       SUM(CASE WHEN dh.trang_thai='hoan_thanh' THEN dh.tong_tien ELSE 0 END) AS doanh_thu
FROM nguoi_dung nd LEFT JOIN don_hang dh ON nd.id = dh.id_nguoi
GROUP BY nd.id, nd.ho_ten, nd.email;
SELECT * FROM v_thong_ke_don_hang;

-- Function
CREATE OR REPLACE FUNCTION tinh_tien_don_hang(p_id_don INTEGER) RETURNS DECIMAL AS $$
BEGIN
    RETURN COALESCE((SELECT SUM(so_luong*don_gia) FROM don_hang_chi_tiet WHERE id_don_hang=p_id_don),0);
END; $$ LANGUAGE plpgsql;
SELECT tinh_tien_don_hang(1);

-- Window functions
SELECT ten, gia, id_danh_muc,
    RANK() OVER (PARTITION BY id_danh_muc ORDER BY gia DESC) AS hang_trong_dm
FROM san_pham WHERE id_danh_muc IS NOT NULL ORDER BY id_danh_muc, gia DESC;

-- TODO 11.1: Top 5 bán chạy
SELECT sp.ten, SUM(ct.so_luong * ct.don_gia) AS doanh_thu
FROM don_hang_chi_tiet ct JOIN san_pham sp ON ct.id_san_pham = sp.id
GROUP BY sp.id, sp.ten ORDER BY doanh_thu DESC LIMIT 5;

-- TODO 11.2: Tỷ lệ trạng thái
SELECT trang_thai, COUNT(*) AS so_don,
    ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER (), 2) AS phan_tram
FROM don_hang GROUP BY trang_thai ORDER BY so_don DESC;

-- TODO 11.3: Chưa đặt hàng
SELECT ho_ten, email FROM nguoi_dung nd
WHERE NOT EXISTS (SELECT 1 FROM don_hang dh WHERE dh.id_nguoi = nd.id);

-- TODO 11.4: Doanh thu theo tháng
SELECT EXTRACT(MONTH FROM ngay_dat)::INT AS thang,
       SUM(tong_tien) AS doanh_thu
FROM don_hang WHERE trang_thai = 'hoan_thanh'
GROUP BY thang ORDER BY thang;

-- TODO 11.5: Function giảm giá
CREATE OR REPLACE FUNCTION ap_dung_giam_gia(p_id_don INTEGER, p_phan_tram NUMERIC)
RETURNS DECIMAL AS $$
DECLARE v_tong DECIMAL;
BEGIN
    UPDATE don_hang SET tong_tien = tong_tien * (1 - p_phan_tram/100) WHERE id = p_id_don
    RETURNING tong_tien INTO v_tong;
    RETURN v_tong;
END; $$ LANGUAGE plpgsql;
SELECT ap_dung_giam_gia(1, 10);
