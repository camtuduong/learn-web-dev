# 🐘 Chặng 6: SQL và PostgreSQL từ cơ bản đến nâng cao

## 📖 SQL ra đời như thế nào? (Lịch sử chuyên sâu)

Năm **1970**, nhà khoa học người Anh **E.F. Codd** (làm tại IBM) công bố bài báo nổi tiếng
_"A Relational Model of Data for Large Shared Data Banks"_ — đặt nền tảng lý thuyết cho
**mô hình dữ liệu quan hệ (relational model)**. Ý tưởng cốt lõi: dữ liệu nên được lưu trong
**bảng (table)** với các hàng và cột, và các bảng liên kết với nhau qua **khoá (key)** thay
vì con trỏ (pointer) như các hệ thống trước đó.

Năm **1974**, IBM tạo ra ngôn ngữ SEQUEL (Structured English Query Language) để thao tác
dữ liệu quan hệ, sau đổi tên thành **SQL**. Năm **1986**, SQL được chuẩn hoá lần đầu bởi
ANSI/ISO. Hiện tại chuẩn mới nhất là **SQL:2023**.

**PostgreSQL** ra đời năm **1996** từ dự án POSTGRES (University of California, Berkeley)
do **Michael Stonebraker** dẫn đầu từ thập niên 1980. PostgreSQL nổi tiếng vì:

- **ACID hoàn chỉnh**: Atomicity, Consistency, Isolation, Durability — dữ liệu không bao giờ
  bị sai khi có lỗi phần cứng hoặc nhiều người dùng cùng lúc.
- **Mở rộng được**: custom types, extensions (PostGIS cho địa lý, pgvector cho AI...).
- **Chuẩn SQL cao nhất**: tuân thủ SQL đầy đủ hơn MySQL.
- **Free & Open Source**: không bị khoá vendor như Oracle.

## Vì sao cần học SQL?

Dù bạn dùng bất kỳ ngôn ngữ nào (Node.js, Python, Java...) hay framework nào, **dữ liệu
quan trọng luôn được lưu trong database**. Hiểu SQL giúp bạn:

- Viết query hiệu quả, không bị N+1 problem.
- Thiết kế schema đúng, tránh dữ liệu rác.
- Debug production issues từ database level.
- Tối ưu hiệu suất bằng index đúng chỗ.

## ✅ Cài đặt PostgreSQL (1 lần duy nhất)

### macOS (Homebrew):

```bash
brew install postgresql@16
brew services start postgresql@16
# Thêm vào PATH
echo 'export PATH="/opt/homebrew/opt/postgresql@16/bin:$PATH"' >> ~/.zshrc && source ~/.zshrc
```

### Kiểm tra:

```bash
psql --version        # phải ra "psql (PostgreSQL) 16.x"
psql postgres         # mở psql shell (Ctrl+D để thoát)
```

### Không muốn cài? → Dùng online:

- [db-fiddle.com](https://www.db-fiddle.com) — chọn PostgreSQL 15/16, paste SQL và chạy.
- [neon.tech](https://neon.tech) — PostgreSQL serverless free tier.

## ▶️ Cách chạy một bài học

```bash
cd 06-sql-postgres
./chay.sh 01           # chạy lesson bài 01
./chay.sh 01 dapan     # chạy đáp án bài 01
```

Script sẽ tạo database `learn_sql`, chạy file setup rồi chạy lesson SQL.

**Hoặc mở psql thủ công:**

```bash
psql -d learn_sql -f lessons/bai01/lesson.sql
```

## 🗺️ Danh sách bài học

| #   | Bài học              | Khái niệm quan trọng                                            |
| --- | -------------------- | --------------------------------------------------------------- |
| 01  | Khởi tạo Database    | `CREATE DATABASE`, `CREATE TABLE`, data types, constraints      |
| 02  | INSERT và SELECT     | Thêm dữ liệu, truy vấn cơ bản, `ORDER BY`, `LIMIT`              |
| 03  | WHERE và lọc         | `AND/OR/NOT`, `IN`, `BETWEEN`, `LIKE`, `IS NULL`                |
| 04  | JOIN                 | `INNER JOIN`, `LEFT JOIN`, `RIGHT JOIN`, `FULL JOIN`, self-join |
| 05  | GROUP BY & Aggregate | `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`, `HAVING`                   |
| 06  | Subquery và CTE      | Subquery lồng nhau, `WITH` (Common Table Expression)            |
| 07  | Index và hiệu suất   | `CREATE INDEX`, `EXPLAIN ANALYZE`, query optimization           |
| 08  | Transaction & ACID   | `BEGIN/COMMIT/ROLLBACK`, isolation levels, deadlock             |
| 09  | View và Function     | `CREATE VIEW`, PL/pgSQL function, stored procedure              |
| 10  | Nâng cao             | Window functions, JSON/JSONB, full-text search                  |
| 11  | Dự án: E-commerce    | Schema đầy đủ: users, products, orders, payments                |

> 💡 SQL rất khác JS/Java ở chỗ: bạn **khai báo MUỐN LẤY GÌ** (declarative) chứ không
> nói **LẤY BẰNG CÁCH NÀO** (imperative). PostgreSQL tự chọn cách thực thi hiệu quả nhất
> qua query planner — bài 07 sẽ giúp bạn hiểu và kiểm soát điều này.
