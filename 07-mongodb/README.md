# 🍃 Chặng 7: MongoDB — NoSQL từ cơ bản đến nâng cao

## 📖 NoSQL ra đời vì sao? (Lịch sử chuyên sâu)

Đầu những năm **2000**, khi Internet bùng nổ, các công ty lớn như Google, Amazon, Facebook
gặp vấn đề mà SQL truyền thống khó giải quyết:

1. **Quy mô (Scale)**: Hàng tỉ người dùng, tỉ tỉ hàng dữ liệu. SQL scale theo chiều dọc
   (Vertical Scaling: nâng cấp phần cứng server) có giới hạn. Cần scale theo chiều ngang
   (Horizontal Scaling: thêm nhiều server) nhưng SQL phân mảnh (sharding) rất phức tạp.

2. **Schema linh hoạt**: Startup cần thay đổi cấu trúc dữ liệu liên tục — thêm cột mới
   vào bảng SQL hàng triệu hàng có thể mất **hàng giờ** do phải lock table!

3. **Kiểu dữ liệu đa dạng**: Document (JSON), graph, time-series — không phải mọi thứ đều
   phù hợp với bảng phẳng.

Năm **2007**, Amazon giới thiệu bài báo "Dynamo" — key-value store ưu tiên availability
thay vì consistency. Cùng năm, Google giới thiệu "Bigtable". Đây là nền tảng của phong
trào **NoSQL** (Not Only SQL).

**MongoDB** ra đời năm **2009** từ công ty 10gen (sau đổi tên thành MongoDB Inc.), do
**Dwight Merriman** và **Eliot Horowitz** sáng lập. "Mongo" lấy từ "Humongous" (khổng lồ).
MongoDB lưu dữ liệu dưới dạng **BSON** (Binary JSON) — nhanh hơn JSON text thuần.

### CAP Theorem — Lý thuyết nền tảng của distributed systems:

Theo định lý CAP (Eric Brewer, 2000), một hệ thống phân tán chỉ đảm bảo được **2 trong 3**:

- **C**onsistency: mọi node thấy cùng dữ liệu tại cùng thời điểm
- **A**vailability: mọi request đều nhận được response (dù dữ liệu có thể lỗi thời)
- **P**artition Tolerance: hệ thống tiếp tục hoạt động khi mạng bị chia cắt

PostgreSQL chọn **C + P** (CP). MongoDB mặc định chọn **C + P** nhưng có thể cấu hình
về **A + P** (AP) bằng cách giảm write concern — phù hợp khi cần availability cao.

### Document Model vs Relational:

```
SQL (Quan hệ):              MongoDB (Document):
users table                 users collection
| id | name | email |       { _id, name, email,
|  1 | An   | a@x.com|        orders: [         ← embed thay vì JOIN
|  2 | Bình | b@x.com|          { items: [...] }
                               ]
orders table              }
| id | user_id | ... |
```

**Embed** (lồng document): tốt khi data được đọc cùng nhau, không quá lớn.
**Reference** (ID ngoại quan hệ): tốt khi data dùng độc lập hoặc quá lớn.

## ✅ Cài đặt MongoDB

### macOS (Homebrew):

```bash
brew tap mongodb/brew
brew install mongodb-community@7.0
brew services start mongodb-community@7.0
```

### Kiểm tra:

```bash
mongosh   # mở MongoDB shell
```

### Không muốn cài? → Dùng **MongoDB Atlas** (Cloud free tier):

- [mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register)
- Tạo cluster M0 (free), lấy connection string rồi thay vào `MONGO_URI` trong mỗi bài

## ▶️ Cách chạy

```bash
cd 07-mongodb
npm install
npm run bai01         # chạy đề bài
npm run dapan01       # chạy đáp án
```

## 🗺️ Danh sách bài học

| #   | Bài học                       | Khái niệm quan trọng                                     |
| --- | ----------------------------- | -------------------------------------------------------- |
| 01  | Kết nối và khám phá           | `MongoClient.connect()`, databases, collections          |
| 02  | INSERT — insertOne/Many       | Document structure, `_id`, ObjectId                      |
| 03  | FIND — Query cơ bản           | `find()`, `findOne()`, toArray(), cursor                 |
| 04  | Query nâng cao                | `$eq`, `$gt`, `$in`, `$regex`, `$and`, `$or`             |
| 05  | UPDATE                        | `$set`, `$unset`, `$push`, `$pull`, `$inc`, upsert       |
| 06  | DELETE + Aggregation cơ bản   | `deleteOne`, `$match`, `$group`, `$sort`                 |
| 07  | Aggregation Pipeline nâng cao | `$lookup`, `$project`, `$unwind`, `$facet`               |
| 08  | Index                         | `createIndex()`, compound, text, explain                 |
| 09  | Mongoose — ODM                | Schema, Model, validation, virtuals, middleware          |
| 10  | Dự án: Hệ thống chat          | Users, conversations, messages — giống fastchat-backend! |
