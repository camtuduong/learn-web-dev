-- ĐÁP ÁN — Bài 01: Khởi tạo Database

DROP TABLE IF EXISTS san_pham CASCADE;
DROP TABLE IF EXISTS danh_muc CASCADE;
DROP TABLE IF EXISTS nguoi_dung CASCADE;

CREATE TABLE nguoi_dung (
    id         SERIAL       PRIMARY KEY,
    ho_ten     VARCHAR(100) NOT NULL,
    email      VARCHAR(255) NOT NULL UNIQUE,
    vai_tro    VARCHAR(20)  NOT NULL DEFAULT 'user'
                            CHECK (vai_tro IN ('user', 'admin', 'moderator')),
    ngay_tao   TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

INSERT INTO nguoi_dung (ho_ten, email, vai_tro) VALUES
    ('Nguyễn An', 'an@example.com', 'admin'),
    ('Trần Bình', 'binh@example.com', 'user'),
    ('Lê Chi', 'chi@example.com', 'user'),
    ('Phạm Dũng', 'dung@example.com', 'moderator');

-- TODO 1: Tạo bảng danh_muc
CREATE TABLE danh_muc (
    id      SERIAL       PRIMARY KEY,
    ten     VARCHAR(100) NOT NULL UNIQUE,
    mo_ta   TEXT,
    thu_tu  INTEGER      NOT NULL DEFAULT 0
);

-- TODO 2: Tạo bảng san_pham với khoá ngoại
CREATE TABLE san_pham (
    id            SERIAL          PRIMARY KEY,
    ten           VARCHAR(200)    NOT NULL,
    gia           DECIMAL(12,2)   NOT NULL CHECK (gia >= 0),
    so_luong      INTEGER         NOT NULL DEFAULT 0 CHECK (so_luong >= 0),
    id_danh_muc   INTEGER         REFERENCES danh_muc(id) ON DELETE SET NULL,
    ngay_tao      TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

-- TODO 3: Thêm danh mục
INSERT INTO danh_muc (ten, mo_ta, thu_tu) VALUES
    ('Điện thoại', 'Các loại điện thoại', 1),
    ('Laptop',     'Các loại laptop',     2),
    ('Phụ kiện',   NULL,                  3);

SELECT * FROM danh_muc;

-- TODO 4: Thêm sản phẩm
INSERT INTO san_pham (ten, gia, so_luong, id_danh_muc) VALUES
    ('iPhone 15 Pro',       28000000, 50,  1),
    ('MacBook Air M3',      35000000, 20,  2),
    ('AirPods Pro',          6500000, 100, 3),
    ('Samsung Galaxy S24',  22000000, 30,  1);

SELECT * FROM san_pham;

-- TODO 5: Xem cấu trúc bảng
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_name = 'san_pham'
ORDER BY ordinal_position;

-- Kết quả cuối:
SELECT 'Tổng số sản phẩm: ' || COUNT(*) FROM san_pham;
SELECT 'Tổng số danh mục: ' || COUNT(*) FROM danh_muc;
