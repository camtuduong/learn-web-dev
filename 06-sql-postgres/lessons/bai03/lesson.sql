-- ============================================================
-- Bài 03: WHERE và bộ lọc nâng cao
-- ============================================================
\i lessons/setup_chung.sql

-- ---- Ví dụ đã viết sẵn ----

-- Các toán tử so sánh: = != > < >= <=
SELECT * FROM san_pham WHERE gia > 20000000;

-- AND / OR / NOT — ưu tiên AND cao hơn OR, dùng () khi cần
SELECT * FROM san_pham WHERE gia > 20000000 AND so_luong < 30;
SELECT * FROM nguoi_dung WHERE thanh_pho = 'HCM' OR thanh_pho = 'Hà Nội';

-- IN: kiểm tra giá trị thuộc tập hợp (ngắn hơn nhiều OR)
SELECT * FROM nguoi_dung WHERE thanh_pho IN ('HCM', 'Hà Nội', 'Đà Nẵng');

-- BETWEEN ... AND ... (inclusive ở cả 2 đầu)
SELECT * FROM san_pham WHERE gia BETWEEN 5000000 AND 25000000;

-- LIKE: tìm kiếm chuỗi
--   %  = khớp bất kỳ chuỗi (kể cả rỗng)
--   _  = khớp đúng 1 ký tự
SELECT * FROM san_pham WHERE ten LIKE '%Pro%';       -- chứa "Pro" ở bất cứ đâu
SELECT * FROM san_pham WHERE ten LIKE 'Apple%';      -- bắt đầu bằng "Apple"
SELECT * FROM san_pham WHERE ten ILIKE '%apple%';    -- ILIKE: không phân biệt hoa/thường (PostgreSQL)

-- IS NULL / IS NOT NULL (KHÔNG dùng = NULL!)
SELECT * FROM nguoi_dung WHERE thanh_pho IS NULL;
SELECT * FROM nguoi_dung WHERE tuoi IS NOT NULL;

-- ---- Bài tập ----

-- TODO 1: Lấy sản phẩm có giá từ 10tr đến 30tr (dùng BETWEEN)


-- TODO 2: Lấy người dùng KHÔNG ở HCM và cũng KHÔNG ở Hà Nội
-- Gợi ý: NOT IN hoặc != ... AND ...


-- TODO 3: Tìm sản phẩm có chữ "Watch" trong tên (không phân biệt hoa/thường)


-- TODO 4: Lấy đơn hàng ở trạng thái 'hoan_thanh' HOẶC 'dang_giao',
-- sắp xếp theo ngay_dat mới nhất lên đầu (ORDER BY ngay_dat DESC)


-- TODO 5: Lấy người dùng KHÔNG có thành phố (IS NULL) HOẶC tuổi < 25,
-- hiển thị ho_ten, email, tuoi, thanh_pho


-- TODO 6: Viết UPDATE để tăng giá tất cả sản phẩm thuộc danh mục id=3 (Phụ kiện) lên 10%
-- Sau đó SELECT để kiểm tra giá đã đổi
-- UPDATE san_pham SET gia = gia * 1.1 WHERE id_danh_muc = ...


-- TODO 7: Viết DELETE để xoá sản phẩm có so_luong = 0
-- (Nếu không có sản phẩm nào như vậy trong data mẫu, thêm 1 cái trước rồi xoá)
-- CẢNH BÁO: DELETE không có WHERE sẽ xoá TOÀN BỘ bảng!
