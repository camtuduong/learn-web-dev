// ĐÁP ÁN — Bài 18: Ví dụ kiểm thử bằng node:test
// Chạy: node --test lessons/18-du-an-tong-hop/node-test.solution.js

import test from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { taoKhoLuuTru } from "./lib/taskStore.solution.js";
import { taoDichVuCongViec } from "./lib/taskService.solution.js";

test("Todo service: thêm, toggle, persist", async () => {
  const thuMucTam = await mkdtemp(path.join(os.tmpdir(), "node-test-todo-"));
  const file = path.join(thuMucTam, "tasks.json");
  try {
    const service = taoDichVuCongViec({
      kho: taoKhoLuuTru(file),
      suKien: new EventEmitter(),
    });
    await service.khoiDong();
    const task = await service.them("Học node:test");
    assert.equal(task.id, 1);
    assert.equal(task.xong, false);
    await service.doiTrangThai(1);
    const serviceMoi = taoDichVuCongViec({
      kho: taoKhoLuuTru(file),
      suKien: new EventEmitter(),
    });
    await serviceMoi.khoiDong();
    assert.equal(serviceMoi.tatCa()[0].xong, true);
  } finally {
    await rm(thuMucTam, { recursive: true, force: true });
  }
});

test("Todo service: từ chối tiêu đề rỗng", async () => {
  const thuMucTam = await mkdtemp(path.join(os.tmpdir(), "node-test-todo-"));
  try {
    const service = taoDichVuCongViec({
      kho: taoKhoLuuTru(path.join(thuMucTam, "tasks.json")),
      suKien: new EventEmitter(),
    });
    await service.khoiDong();
    await assert.rejects(() => service.them("  "), {
      message: "Tiêu đề không được rỗng",
    });
  } finally {
    await rm(thuMucTam, { recursive: true, force: true });
  }
});
