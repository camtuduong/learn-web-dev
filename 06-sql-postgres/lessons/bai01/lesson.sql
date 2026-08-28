-- ============================================================
-- Bài 01: Khởi tạo Database — CREATE TABLE và kiểu dữ liệu
-- ------------------------------------------------------------
-- 📖 Mô hình quan hệ (Relational Model) — Tại sao bảng tốt hơn file?
--
--   Trước cơ sở dữ liệu quan hệ, dữ liệu được lưu kiểu "navigational"
--   (như IMS của IBM): để lấy thông tin 1 đơn hàng, phải "đi theo"
--   con trỏ từ khách hàng → đơn hàng → sản phẩm. Code khó viết, khó bảo
--   trì, và thay đổi cấu trúc dữ liệu = phải viết lại toàn bộ app.
--
--   E.F. Codd (1970) đề xuất: lưu mọi thứ trong BẢNG phẳng (flat table),
--   kết nối bằng KHOÁ (foreign key), truy vấn bằng NGÔN NGỮ KHÁ BẠO LỰC
--   (SQL). Ưu điểm: code không phụ thuộc vào cách dữ liệu được lưu vật lý —
--   PostgreSQL tự chọn cách đọc hiệu quả nhất!
--
-- Chạy: ./chay.sh 01
-- ============================================================

-- ============================================================
-- PHẦN 1: Xem trước kiểu dữ liệu PostgreSQL quan trọng nhất
-- ============================================================

-- Bình luận trong SQL dùng -- (1 dòng) hoặc /* ... */ (nhiều dòng)

/*
  Kiểu số:
    INTEGER / INT    : số nguyên 4 byte (-2 tỷ đến 2 tỷ)
    BIGINT           : số nguyên 8 byte (dùng cho ID lớn)
    DECIMAL(p,s)     : số thập phân chính xác (p = tổng chữ số, s = sau dấu phẩy)
    REAL / FLOAT     : số thập phân không chính xác (lưu 4/8 byte)

  Chuỗi:
    VARCHAR(n)       : chuỗi tối đa n ký tự
    TEXT             : chuỗi không giới hạn (PostgreSQL mở rộng)
    CHAR(n)          : chuỗi cố định n ký tự (padding space nếu thiếu)

  Thời gian:
    DATE             : ngày (2024-01-15)
    TIME             : giờ (14:30:00)
    TIMESTAMP        : ngày + giờ (2024-01-15 14:30:00)
    TIMESTAMPTZ      : timestamp + timezone (khuyến nghị dùng)

  Đặc biệt:
    BOOLEAN          : TRUE / FALSE
    SERIAL / BIGSERIAL: số nguyên tự tăng (ID tự động), bí danh cho SEQUENCE
    UUID             : 128-bit unique ID (an toàn hơn SERIAL cho API public)
    JSONB            : JSON dạng binary (có thể index, query bên trong)
*/

-- ============================================================
-- PHẦN 2: Ví dụ đã viết sẵn — Tạo bảng nguoi_dung
-- ============================================================

-- DROP TABLE IF EXISTS: xoá bảng nếu đã tồn tại (tránh lỗi khi chạy lại)
-- CASCADE: cũng xoá tất cả bảng phụ thuộc vào bảng này (foreign key)
DROP TABLE IF EXISTS nguoi_dung CASCADE;

CREATE TABLE nguoi_dung (
    -- SERIAL: số nguyên tự tăng (1, 2, 3...) — dùng làm Primary Key
    -- PRIMARY KEY: không được null, không được trùng — duy nhất mỗi bảng
    id         SERIAL       PRIMARY KEY,

    -- NOT NULL: bắt buộc phải có giá trị
    ho_ten     VARCHAR(100) NOT NULL,

    -- UNIQUE: không được trùng trong toàn bảng (email của 2 user phải khác nhau)
    email      VARCHAR(255) NOT NULL UNIQUE,

    -- DEFAULT: giá trị mặc định nếu không cung cấp khi INSERT
    vai_tro    VARCHAR(20)  NOT NULL DEFAULT 'user'
                            CHECK (vai_tro IN ('user', 'admin', 'moderator')),
    -- CHECK: ràng buộc giá trị phải thoả điều kiện logic

    ngay_tao   TIMESTAMPTZ  NOT NULL DEFAULT NOW()
    -- NOW(): hàm PostgreSQL trả về thời gian hiện tại
);

-- Thêm dữ liệu mẫu
INSERT INTO nguoi_dung (ho_ten, email, vai_tro) VALUES
    ('Nguyễn An',    'an@example.com',    'admin'),
    ('Trần Bình',    'binh@example.com',  'user'),
    ('Lê Chi',       'chi@example.com',   'user'),
    ('Phạm Dũng',    'dung@example.com',  'moderator');

-- Kiểm tra: đọc lại toàn bộ bảng
SELECT * FROM nguoi_dung;

-- ============================================================
-- PHẦN 3: Bài tập — TÌM TODO và hoàn thiện
-- ============================================================

-- TODO 1: Tạo bảng `danh_muc` với:
--   id SERIAL PRIMARY KEY
--   ten VARCHAR(100) NOT NULL UNIQUE
--   mo_ta TEXT (tuỳ chọn, cho phép NULL)
--   thu_tu INTEGER NOT NULL DEFAULT 0
-- (Bảng này sẽ lưu danh mục sản phẩm như: Điện thoại, Laptop, v.v.)

-- Viết câu SQL của bạn ở đây:
-- CREATE TABLE danh_muc ( ... );


-- TODO 2: Tạo bảng `san_pham` với:
--   id SERIAL PRIMARY KEY
--   ten VARCHAR(200) NOT NULL
--   gia DECIMAL(12,2) NOT NULL CHECK (gia >= 0)   -- giá không âm
--   so_luong INTEGER NOT NULL DEFAULT 0 CHECK (so_luong >= 0)
--   id_danh_muc INTEGER REFERENCES danh_muc(id)   -- khoá ngoại
--   ngay_tao TIMESTAMPTZ NOT NULL DEFAULT NOW()
--
-- REFERENCES: khoá ngoại — id_danh_muc phải tồn tại trong danh_muc.id
-- PostgreSQL sẽ từ chối INSERT sản phẩm với id_danh_muc không hợp lệ!

-- Viết câu SQL của bạn ở đây:
-- CREATE TABLE san_pham ( ... );


-- TODO 3: Thêm 3 danh mục: ('Điện thoại', 'Các loại điện thoại', 1),
--                           ('Laptop', 'Các loại laptop', 2),
--                           ('Phụ kiện', NULL, 3)
-- Sau đó SELECT * FROM danh_muc để kiểm tra.

-- Viết câu SQL của bạn ở đây:


-- TODO 4: Thêm 4 sản phẩm vào bảng san_pham (tham khảo id từ danh_muc):
--   iPhone 15 Pro — 28,000,000đ — 50 cái — danh mục Điện thoại
--   MacBook Air M3 — 35,000,000đ — 20 cái — danh mục Laptop
--   AirPods Pro — 6,500,000đ — 100 cái — danh mục Phụ kiện
--   Samsung Galaxy S24 — 22,000,000đ — 30 cái — danh mục Điện thoại

-- Viết câu SQL của bạn ở đây:


-- TODO 5: Dùng \d san_pham trong psql để xem cấu trúc bảng,
-- hoặc chạy câu SQL sau (tương đương):
SELECT
    column_name,
    data_type,
    is_nullable,
    column_default
FROM information_schema.columns
WHERE table_name = 'san_pham'
ORDER BY ordinal_position;
