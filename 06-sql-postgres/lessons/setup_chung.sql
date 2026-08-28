-- Setup dữ liệu dùng chung từ bài 02 trở đi
-- Script này được gọi tự động bởi chay.sh trước khi chạy lesson

DROP TABLE IF EXISTS don_hang_chi_tiet CASCADE;
DROP TABLE IF EXISTS don_hang CASCADE;
DROP TABLE IF EXISTS san_pham CASCADE;
DROP TABLE IF EXISTS danh_muc CASCADE;
DROP TABLE IF EXISTS nguoi_dung CASCADE;

CREATE TABLE nguoi_dung (
    id       SERIAL PRIMARY KEY,
    ho_ten   VARCHAR(100) NOT NULL,
    email    VARCHAR(255) NOT NULL UNIQUE,
    tuoi     INTEGER CHECK (tuoi > 0 AND tuoi < 150),
    thanh_pho VARCHAR(100),
    vai_tro  VARCHAR(20) NOT NULL DEFAULT 'user' CHECK (vai_tro IN ('user','admin','moderator')),
    ngay_tao TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE danh_muc (
    id     SERIAL PRIMARY KEY,
    ten    VARCHAR(100) NOT NULL UNIQUE,
    mo_ta  TEXT
);

CREATE TABLE san_pham (
    id           SERIAL PRIMARY KEY,
    ten          VARCHAR(200) NOT NULL,
    gia          DECIMAL(12,2) NOT NULL CHECK (gia >= 0),
    so_luong     INTEGER NOT NULL DEFAULT 0,
    id_danh_muc  INTEGER REFERENCES danh_muc(id),
    ngay_tao     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE don_hang (
    id          SERIAL PRIMARY KEY,
    id_nguoi    INTEGER NOT NULL REFERENCES nguoi_dung(id),
    tong_tien   DECIMAL(14,2) NOT NULL DEFAULT 0,
    trang_thai  VARCHAR(20) NOT NULL DEFAULT 'cho_xu_ly'
                CHECK (trang_thai IN ('cho_xu_ly','dang_giao','hoan_thanh','da_huy')),
    ngay_dat    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE don_hang_chi_tiet (
    id          SERIAL PRIMARY KEY,
    id_don_hang INTEGER NOT NULL REFERENCES don_hang(id),
    id_san_pham INTEGER NOT NULL REFERENCES san_pham(id),
    so_luong    INTEGER NOT NULL CHECK (so_luong > 0),
    don_gia     DECIMAL(12,2) NOT NULL
);

-- Dữ liệu mẫu
INSERT INTO nguoi_dung (ho_ten, email, tuoi, thanh_pho, vai_tro) VALUES
    ('Nguyễn An',     'an@example.com',    28, 'Hà Nội',     'admin'),
    ('Trần Bình',     'binh@example.com',  25, 'HCM',        'user'),
    ('Lê Chi',        'chi@example.com',   30, 'Đà Nẵng',    'user'),
    ('Phạm Dũng',     'dung@example.com',  22, 'HCM',        'user'),
    ('Hoàng Em',      'em@example.com',    35, 'Hà Nội',     'moderator'),
    ('Vũ Phương',     'phuong@example.com',28, 'Cần Thơ',    'user'),
    ('Đặng Quân',     'quan@example.com',  NULL, NULL,       'user');

INSERT INTO danh_muc (ten, mo_ta) VALUES
    ('Điện thoại', 'Điện thoại thông minh'),
    ('Laptop',     'Máy tính xách tay'),
    ('Phụ kiện',   'Tai nghe, sạc, cáp...'),
    ('Đồng hồ',    'Đồng hồ thông minh');

INSERT INTO san_pham (ten, gia, so_luong, id_danh_muc) VALUES
    ('iPhone 15 Pro',       28000000, 50, 1),
    ('Samsung Galaxy S24',  22000000, 30, 1),
    ('MacBook Air M3',      35000000, 20, 2),
    ('Dell XPS 15',         30000000, 15, 2),
    ('AirPods Pro',          6500000, 100, 3),
    ('Cáp USB-C',            150000,  500, 3),
    ('Apple Watch Ultra',   22000000, 25, 4),
    ('Samsung Galaxy Watch',12000000, 40, 4);

INSERT INTO don_hang (id_nguoi, tong_tien, trang_thai) VALUES
    (1, 56000000, 'hoan_thanh'),
    (2, 28000000, 'hoan_thanh'),
    (2, 6500000,  'dang_giao'),
    (3, 35000000, 'cho_xu_ly'),
    (4, 34150000, 'hoan_thanh'),
    (1, 22000000, 'da_huy');

INSERT INTO don_hang_chi_tiet (id_don_hang, id_san_pham, so_luong, don_gia) VALUES
    (1, 1, 1, 28000000), (1, 3, 1, 35000000),  -- đơn 1: iPhone + MacBook  (nhưng tong != sum)
    (2, 1, 1, 28000000),                          -- đơn 2: 1 iPhone
    (3, 5, 1,  6500000),                          -- đơn 3: AirPods
    (4, 3, 1, 35000000),                          -- đơn 4: MacBook
    (5, 2, 1, 22000000), (5, 8, 1, 12000000), (5, 6, 1, 150000),
    (6, 7, 1, 22000000);                          -- đơn 6: Apple Watch (bị huỷ)
