-- ============================================================
-- Bài 04: JOIN — Kết nối các bảng
-- ------------------------------------------------------------
-- 📖 Đây là khái niệm QUAN TRỌNG NHẤT của SQL!
--
--   Lý do có JOIN: dữ liệu được lưu ở nhiều bảng (normalized) để tránh
--   lặp lại. Ví dụ: không lưu tên danh mục vào mỗi dòng sản phẩm, mà
--   chỉ lưu id_danh_muc và JOIN khi cần. JOIN cho phép "ghép" dữ liệu
--   từ nhiều bảng lại dựa trên điều kiện.
--
--   Các loại JOIN:
--   INNER JOIN  : chỉ lấy hàng có dữ liệu khớp ở CẢ HAI bảng
--   LEFT JOIN   : lấy TẤT CẢ hàng từ bảng bên TRÁI, NULL nếu không khớp bên phải
--   RIGHT JOIN  : ngược lại LEFT JOIN (ít dùng hơn)
--   FULL JOIN   : lấy tất cả từ cả hai bảng, NULL chỗ không khớp
--   CROSS JOIN  : tích Đề-các — mọi tổ hợp (hiếm dùng)
-- ============================================================
\i lessons/setup_chung.sql

-- ---- Ví dụ đã viết sẵn ----

-- INNER JOIN: chỉ sản phẩm CÓ danh mục
SELECT
    sp.ten      AS san_pham,
    sp.gia,
    dm.ten      AS danh_muc
FROM san_pham sp                    -- sp là alias của san_pham
INNER JOIN danh_muc dm              -- dm là alias của danh_muc
    ON sp.id_danh_muc = dm.id       -- điều kiện ghép
ORDER BY dm.ten, sp.ten;

-- LEFT JOIN: TẤT CẢ sản phẩm, kể cả sản phẩm không có danh mục
-- (thêm 1 sản phẩm không có danh mục để minh hoạ)
INSERT INTO san_pham (ten, gia, so_luong) VALUES ('Sản phẩm không danh mục', 100, 0);

SELECT
    sp.ten,
    COALESCE(dm.ten, 'Chưa phân loại') AS danh_muc  -- COALESCE thay NULL bằng chuỗi khác
FROM san_pham sp
LEFT JOIN danh_muc dm ON sp.id_danh_muc = dm.id
ORDER BY sp.ten;

-- ---- Bài tập ----

-- TODO 1: Viết query lấy thông tin đơn hàng kèm tên người đặt:
-- Hiển thị: id đơn hàng, tên người dùng, tổng tiền, trạng thái, ngày đặt
-- Sắp xếp theo ngày đặt mới nhất lên đầu


-- TODO 2: Viết query lấy chi tiết đơn hàng số 1 (id=1):
-- Hiển thị: tên sản phẩm, số lượng, đơn giá, thành tiền (so_luong * don_gia)
-- JOIN 3 bảng: don_hang_chi_tiet + san_pham + don_hang
-- Gợi ý: FROM don_hang_chi_tiet ct JOIN san_pham sp ON ct.id_san_pham = sp.id
--                                   JOIN don_hang dh ON ct.id_don_hang = dh.id


-- TODO 3: Viết query đếm số đơn hàng của MỖI người dùng.
-- Dùng LEFT JOIN để hiển thị CẢ người chưa có đơn hàng nào (count = 0)
-- Hiển thị: ho_ten, email, so_don_hang
-- Gợi ý: GROUP BY nd.id, nd.ho_ten, nd.email sau LEFT JOIN


-- TODO 4: Viết query tìm sản phẩm CHƯA từng xuất hiện trong bất kỳ đơn hàng nào
-- Gợi ý: dùng LEFT JOIN don_hang_chi_tiet rồi WHERE ct.id IS NULL


-- TODO 5: Self-join — giả sử thêm cột `id_quan_ly` vào nguoi_dung để chỉ quản lý,
-- NHƯNG vì bảng hiện tại không có trường đó, hãy mô phỏng bằng cách:
-- Hiển thị tất cả cặp người dùng cùng thành phố (tên người A, tên người B, thành phố)
-- với điều kiện id người A < id người B (tránh trùng lặp)
-- Gợi ý: FROM nguoi_dung a JOIN nguoi_dung b ON a.thanh_pho = b.thanh_pho AND a.id < b.id
