// ĐÁP ÁN — Bài 02: HTTP Server + Events
const http = require("http");
const { EventEmitter } = require("events");

const server = http.createServer((req, res) => {
  const json = (data, status = 200) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
  };

  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Chào mừng!");
  } else if (req.method === "GET" && req.url === "/api/info") {
    json({ node_version: process.version, platform: process.platform });
  } else if (req.method === "POST" && req.url === "/api/echo") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      try {
        json({ received: JSON.parse(body) });
      } catch {
        json({ error: "JSON không hợp lệ" }, 400);
      }
    });
    // TODO 1
  } else if (req.method === "GET" && req.url === "/api/time") {
    json({ time: new Date().toISOString() });
    // TODO 2
  } else if (req.method === "GET" && req.url === "/api/users") {
    json([
      { id: 1, name: "An" },
      { id: 2, name: "Bình" },
    ]);
  } else {
    json({ error: "Không tìm thấy endpoint" }, 404);
  }
});

server.listen(3000, () => console.log("🚀 http://localhost:3000"));

// TODO 3
class Logger extends EventEmitter {
  log(level, message) {
    this.emit("log", { level, message, timestamp: new Date().toISOString() });
  }
}
const logger = new Logger();
logger.on("log", ({ level, message, timestamp }) => {
  console.log(
    `[${timestamp.replace("T", " ").substring(0, 19)}] ${level.toUpperCase()}: ${message}`,
  );
});
logger.log("info", "Server khởi động");
logger.log("warn", "Cảnh báo test");
logger.log("error", "Lỗi test");
