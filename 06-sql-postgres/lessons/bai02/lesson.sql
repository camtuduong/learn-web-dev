-- ============================================================
-- Bài 02: INSERT và SELECT cơ bản
-- ------------------------------------------------------------
-- 📖 SQL là ngôn ngữ DECLARATIVE: bạn nói "lấy gì", không phải "làm thế nào".
--    Query planner của PostgreSQL tự quyết định cách thực thi hiệu quả.
-- ============================================================
\i lessons/setup_chung.sql

-- ---- Ví dụ SELECT đã viết sẵn ----

-- Lấy tất cả cột (*) từ bảng san_pham
SELECT * FROM san_pham;

-- Chỉ lấy một số cột
SELECT ten, gia, so_luong FROM san_pham;

-- Đặt tên alias cho cột (AS có thể bỏ)
SELECT
    ten                          AS ten_san_pham,
    gia / 1000000.0              AS gia_trieu_dong,
    so_luong * gia               AS tong_gia_tri
FROM san_pham;

-- ORDER BY: sắp xếp kết quả (DESC = giảm dần, ASC mặc định = tăng dần)
SELECT ten, gia FROM san_pham ORDER BY gia DESC;

-- LIMIT: giới hạn số hàng trả về; OFFSET: bỏ qua n hàng đầu (dùng để phân trang)
SELECT ten, gia FROM san_pham ORDER BY gia DESC LIMIT 3;
SELECT ten, gia FROM san_pham ORDER BY gia DESC LIMIT 3 OFFSET 3; -- trang 2

-- DISTINCT: loại bỏ hàng trùng lặp
SELECT DISTINCT thanh_pho FROM nguoi_dung;

-- ---- Bài tập ----

-- TODO 1: INSERT thêm 2 sản phẩm mới vào bảng san_pham:
--   'Xiaomi 14 Ultra', giá 19,000,000đ, 40 cái, danh mục Điện thoại (id=1)
--   'Logitech MX Keys', giá 2,800,000đ, 80 cái, danh mục Phụ kiện (id=3)
-- Sau đó SELECT * FROM san_pham để kiểm tra (phải có 10 sản phẩm)


-- TODO 2: Viết SELECT hiển thị tên, giá (đổi sang triệu đồng, 2 chữ số thập phân)
-- và tổng giá trị tồn kho (gia * so_luong) của TẤT CẢ sản phẩm,
-- sắp xếp theo tổng giá trị tồn kho GIẢM DẦN.
-- Gợi ý: ROUND(gia/1000000.0, 2) để làm tròn 2 chữ số


-- TODO 3: Lấy danh sách người dùng ở thành phố 'HCM' hoặc 'Hà Nội',
-- chỉ hiển thị cột ho_ten, email, thanh_pho, sắp xếp theo thanh_pho rồi theo ho_ten
-- Gợi ý: WHERE thanh_pho IN ('HCM', 'Hà Nội')


-- TODO 4: Lấy 3 sản phẩm đắt nhất (trang 1) và 3 sản phẩm đắt nhất tiếp theo (trang 2)
-- bằng LIMIT + OFFSET. (Kiểm tra bằng cách in cả 2 kết quả)


-- TODO 5: Dùng DISTINCT để lấy danh sách CÁC THÀNH PHỐ không trùng lặp
-- từ bảng nguoi_dung, chỉ lấy những thành phố KHÔNG NULL
-- Gợi ý: WHERE thanh_pho IS NOT NULL
