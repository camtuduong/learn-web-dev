-- ĐÁP ÁN — Bài 05+06: GROUP BY, Aggregate, Subquery, CTE
\i lessons/setup_chung.sql

-- TODO 1
SELECT
    trang_thai,
    COUNT(*)        AS so_don_hang,
    SUM(tong_tien)  AS tong_tien_tat_ca,
    AVG(tong_tien)::BIGINT AS tong_tien_tb
FROM don_hang
GROUP BY trang_thai
ORDER BY so_don_hang DESC;

-- TODO 2
SELECT
    dm.ten          AS danh_muc,
    SUM(ct.so_luong * ct.don_gia) AS doanh_thu
FROM don_hang_chi_tiet ct
JOIN san_pham sp ON ct.id_san_pham = sp.id
JOIN danh_muc dm ON sp.id_danh_muc = dm.id
JOIN don_hang dh ON ct.id_don_hang = dh.id
WHERE dh.trang_thai = 'hoan_thanh'
GROUP BY dm.id, dm.ten
ORDER BY doanh_thu DESC;

-- TODO 3
SELECT nd.ho_ten, COUNT(dh.id) AS so_don
FROM nguoi_dung nd
JOIN don_hang dh ON nd.id = dh.id_nguoi
GROUP BY nd.id, nd.ho_ten
HAVING COUNT(dh.id) > 1;

-- TODO 4
SELECT ten, gia FROM san_pham
WHERE gia > (
    SELECT MAX(sp2.gia)
    FROM san_pham sp2
    JOIN danh_muc dm ON sp2.id_danh_muc = dm.id
    WHERE dm.ten = 'Phụ kiện'
);

-- TODO 5
WITH doanh_thu_sp AS (
    SELECT
        sp.ten,
        SUM(ct.so_luong * ct.don_gia) AS doanh_thu
    FROM don_hang_chi_tiet ct
    JOIN san_pham sp ON ct.id_san_pham = sp.id
    GROUP BY sp.id, sp.ten
)
SELECT ten, doanh_thu
FROM doanh_thu_sp
ORDER BY doanh_thu DESC
LIMIT 3;
