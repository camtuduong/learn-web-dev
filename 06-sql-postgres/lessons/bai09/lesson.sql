-- Bài 09: View và Function (PL/pgSQL) — Bài 10: Window Functions & JSONB — Bài 11: Dự án
\i lessons/setup_chung.sql

-- ==================== BÀI 09: VIEW ====================
-- VIEW = "bảng ảo" — lưu câu query, gọi như bảng thật
-- Ưu điểm: đơn giản hoá query phức tạp, bảo mật (giấu cột nhạy cảm)

CREATE OR REPLACE VIEW v_thong_ke_don_hang AS
SELECT
    nd.ho_ten,
    nd.email,
    COUNT(dh.id)                        AS so_don,
    SUM(CASE WHEN dh.trang_thai='hoan_thanh' THEN dh.tong_tien ELSE 0 END) AS doanh_thu,
    MAX(dh.ngay_dat)                    AS don_moi_nhat
FROM nguoi_dung nd
LEFT JOIN don_hang dh ON nd.id = dh.id_nguoi
GROUP BY nd.id, nd.ho_ten, nd.email;

-- Gọi view như bảng thường
SELECT * FROM v_thong_ke_don_hang WHERE so_don > 0;

-- PL/pgSQL Function: hàm lưu trong database, chạy phía server
CREATE OR REPLACE FUNCTION tinh_tien_don_hang(p_id_don INTEGER)
RETURNS DECIMAL AS $$
DECLARE
    tong DECIMAL := 0;
BEGIN
    SELECT COALESCE(SUM(so_luong * don_gia), 0)
    INTO tong
    FROM don_hang_chi_tiet
    WHERE id_don_hang = p_id_don;
    RETURN tong;
END;
$$ LANGUAGE plpgsql;

SELECT tinh_tien_don_hang(1);
SELECT tinh_tien_don_hang(5);

-- ==================== BÀI 10: WINDOW FUNCTIONS ====================
-- Window Functions: tính toán trên "cửa sổ" các hàng liên quan, KHÔNG gom nhóm
-- OVER(): định nghĩa cửa sổ   ROW_NUMBER(), RANK(), LAG(), LEAD(), SUM() OVER...

SELECT
    ten,
    gia,
    id_danh_muc,
    RANK() OVER (PARTITION BY id_danh_muc ORDER BY gia DESC) AS hang_trong_danh_muc,
    SUM(gia) OVER (PARTITION BY id_danh_muc)                 AS tong_gia_danh_muc
FROM san_pham
WHERE id_danh_muc IS NOT NULL
ORDER BY id_danh_muc, gia DESC;

-- JSONB: lưu JSON trong PostgreSQL và truy vấn bên trong
ALTER TABLE san_pham ADD COLUMN IF NOT EXISTS thong_so JSONB;
UPDATE san_pham SET thong_so = '{"mau": "xam", "bao_hanh": 12}' WHERE id = 1;
UPDATE san_pham SET thong_so = '{"mau": "bac", "ram": "16GB", "cpu": "M3"}' WHERE id = 3;

-- Query vào JSON: -> (trả về JSON), ->> (trả về text)
SELECT ten, thong_so->>'mau' AS mau, thong_so->>'ram' AS ram
FROM san_pham WHERE thong_so IS NOT NULL;

-- ==================== BÀI 11: DỰ ÁN ====================
-- TODO: Viết các query phân tích business cho hệ thống e-commerce:

-- TODO 11.1: Top 5 sản phẩm bán chạy nhất (theo doanh thu)

-- TODO 11.2: Tỷ lệ đơn hàng theo trạng thái (%, ROUND 2 chữ số)
-- Gợi ý: COUNT(*) * 100.0 / SUM(COUNT(*)) OVER ()

-- TODO 11.3: Người dùng chưa đặt hàng lần nào

-- TODO 11.4: Doanh thu theo tháng (EXTRACT(MONTH FROM ngay_dat))

-- TODO 11.5: Viết function `ap_dung_giam_gia(p_id_don INTEGER, p_phan_tram NUMERIC)`
-- cập nhật tong_tien của đơn hàng, trả về tong_tien mới
