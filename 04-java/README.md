# ☕ Chặng 4: Java từ đầu đến nâng cao

## 📖 Vì sao Java tồn tại? (Lịch sử ngắn gọn)

Năm **1991**, Sun Microsystems khởi động dự án bí mật "Green" do **James Gosling** dẫn đầu
nhằm tạo ra ngôn ngữ lập trình cho các thiết bị điện tử thông minh (TV cáp, set-top box...).
Ban đầu tên là **Oak**, đổi thành **Java** (lấy cảm hứng từ tên loại cà phê mà nhóm hay uống)
và ra đời công khai năm **1995** với khẩu hiệu nổi tiếng:

> **"Write Once, Run Anywhere" (WORA)** — Viết một lần, chạy mọi nơi.

Bí quyết của WORA là **JVM (Java Virtual Machine)**: thay vì biên dịch thành mã máy của 1 hệ
điều hành cụ thể, Java biên dịch thành **bytecode** — mã trung gian chạy trên JVM. Mỗi hệ
điều hành (Windows, macOS, Linux) có JVM riêng, nhưng cùng đọc bytecode giống nhau.

Java nhanh chóng thống trị enterprise (ngân hàng, viễn thông, thương mại điện tử) vì:

- **Type-safe**: kiểu tĩnh chặt chẽ, bắt lỗi lúc biên dịch.
- **Garbage collection**: tự quản lý bộ nhớ, tránh memory leak.
- **Hệ sinh thái khổng lồ**: Maven, Spring, Hibernate, Android SDK...

Phiên bản quan trọng: Java 8 (2014) — thêm **Lambda và Stream** — cách mạng hoá cách viết
Java hiện đại; Java 17+ là phiên bản LTS (Long-Term Support) được khuyến nghị dùng hiện nay.

## ✅ Cài đặt Java (chỉ làm 1 lần)

### macOS (khuyến nghị dùng Homebrew):

```bash
brew install openjdk@21
# Thêm vào PATH (làm theo hướng dẫn brew in ra)
echo 'export PATH="/opt/homebrew/opt/openjdk@21/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

### Hoặc tải thẳng tại [adoptium.net](https://adoptium.net) (chọn Java 21 LTS)

### Kiểm tra cài thành công:

```bash
java -version      # phải ra "openjdk version 21..."
javac -version     # phải ra "javac 21..."
```

## ▶️ Cách chạy một bài học

Mỗi bài có `Bai.java` (đề bài, có TODO) và `Solution.java` (đáp án). Chạy từ thư mục **`04-java/`**:

```bash
./chay.sh 01         # biên dịch và chạy bài 01 (Bai.java)
./chay.sh 01 dapan   # biên dịch và chạy đáp án bài 01 (Solution.java)
```

> **Windows**: thay `./chay.sh` bằng `bash chay.sh` hoặc chạy lệnh `javac`/`java` thủ công
> như hướng dẫn trong README của từng bài.

## 🗺️ Danh sách bài học

| #   | Bài học              | Bạn sẽ học được gì                                          |
| --- | -------------------- | ----------------------------------------------------------- |
| 01  | Biến và kiểu dữ liệu | `int`, `double`, `boolean`, `String`, `var`, literals       |
| 02  | Toán tử và ép kiểu   | Số học, so sánh, logic, `(int)` cast, auto-boxing           |
| 03  | Cấu trúc điều kiện   | `if/else`, `switch` expression (Java 14+), ternary          |
| 04  | Vòng lặp             | `for`, `while`, `do-while`, `for-each`, `break`/`continue`  |
| 05  | Phương thức (Method) | Khai báo, overloading, varargs, `static` vs instance        |
| 06  | Mảng (Array)         | 1D/2D array, `Arrays` utility class                         |
| 07  | String               | `String` methods, `StringBuilder`, `String.format`          |
| 08  | Class và OOP         | Constructor, `this`, `private`/`public`, getter/setter      |
| 09  | Kế thừa và Interface | `extends`, `implements`, `abstract`, `@Override`            |
| 10  | Xử lý ngoại lệ       | `try-catch-finally`, checked vs unchecked, custom Exception |
| 11  | Collections          | `ArrayList`, `HashMap`, `HashSet`, `Collections` utility    |
| 12  | Generic              | `<T>`, bounded type, generic method                         |
| 13  | Stream và Lambda     | Lambda expression, Stream API, `filter`/`map`/`reduce`      |

> 💡 Java khác JS/TS ở chỗ: mọi thứ phải nằm trong một **class**, phải có `public static void main(String[] args)` làm điểm vào, và phải **biên dịch trước** rồi mới chạy.
