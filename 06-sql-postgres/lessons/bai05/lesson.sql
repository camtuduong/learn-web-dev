-- ============================================================
-- Bài 05: GROUP BY và Hàm tổng hợp (Aggregate Functions)
-- Bài 06: Subquery và CTE
-- ============================================================
\i lessons/setup_chung.sql

-- ==================== BÀI 05: GROUP BY ====================

-- Hàm tổng hợp: COUNT, SUM, AVG, MIN, MAX
SELECT COUNT(*)       FROM san_pham;                    -- đếm tất cả hàng
SELECT COUNT(tuoi)    FROM nguoi_dung;                  -- đếm hàng KHÔNG NULL
SELECT COUNT(DISTINCT thanh_pho) FROM nguoi_dung;       -- đếm giá trị phân biệt
SELECT AVG(gia)::BIGINT FROM san_pham;                  -- ::BIGINT = cast sang kiểu
SELECT SUM(gia * so_luong) AS tong_gia_tri FROM san_pham;

-- GROUP BY: nhóm theo cột, kết hợp với hàm tổng hợp
SELECT
    id_danh_muc,
    COUNT(*)            AS so_san_pham,
    AVG(gia)::BIGINT    AS gia_trung_binh,
    SUM(so_luong)       AS tong_ton_kho
FROM san_pham
GROUP BY id_danh_muc
ORDER BY so_san_pham DESC;

-- HAVING: lọc NHÓM (WHERE lọc hàng trước GROUP BY, HAVING lọc nhóm sau)
SELECT thanh_pho, COUNT(*) AS so_nguoi
FROM nguoi_dung
WHERE thanh_pho IS NOT NULL     -- WHERE: lọc trước khi nhóm
GROUP BY thanh_pho
HAVING COUNT(*) >= 2            -- HAVING: chỉ lấy thành phố có >= 2 người
ORDER BY so_nguoi DESC;

-- ==================== BÀI 06: Subquery và CTE ====================

-- Subquery trong WHERE
SELECT ten, gia FROM san_pham
WHERE gia > (SELECT AVG(gia) FROM san_pham);   -- sản phẩm có giá cao hơn trung bình

-- CTE (Common Table Expression) — WITH clause
-- Dễ đọc hơn subquery lồng nhau, có thể tái sử dụng trong cùng câu query
WITH gia_trung_binh AS (
    SELECT AVG(gia) AS avg_gia FROM san_pham
),
san_pham_dat AS (
    SELECT sp.ten, sp.gia, gta.avg_gia
    FROM san_pham sp, gia_trung_binh gta
    WHERE sp.gia > gta.avg_gia
)
SELECT * FROM san_pham_dat ORDER BY gia DESC;

-- ---- Bài tập ----

-- TODO 1 (GROUP BY): Thống kê đơn hàng theo trạng thái:
-- Hiển thị trang_thai, so_don_hang, tong_tien_tat_ca, tong_tien_tb


-- TODO 2 (GROUP BY + JOIN): Doanh thu theo danh mục (tổng tiền từ đơn hàng hoàn thành)
-- JOIN: don_hang_chi_tiet + san_pham + danh_muc + don_hang
-- WHERE trang_thai = 'hoan_thanh'
-- GROUP BY danh_muc


-- TODO 3 (HAVING): Tìm người dùng đã đặt hàng NHIỀU HƠN 1 lần


-- TODO 4 (Subquery): Lấy sản phẩm có giá cao hơn giá cao nhất của danh mục Phụ kiện


-- TODO 5 (CTE): Dùng WITH để tính rank sản phẩm theo doanh thu (tổng don_gia * so_luong
-- trong don_hang_chi_tiet), hiển thị top 3 sản phẩm bán chạy nhất
