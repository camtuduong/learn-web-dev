// Component hiển thị kết quả kiểm tra (tương tự check/summary ở chặng 1-2, nhưng là React)
// Dùng cú pháp: <KiemTra results={results} />
// results là mảng { mota: string; ok: boolean; chiTiet?: string }[]

interface KetQua {
  mota: string;
  ok: boolean;
  chiTiet?: string;
}

interface KiemTraProps {
  results: KetQua[];
}

export function KiemTra({ results }: KiemTraProps) {
  if (results.length === 0) return null;
  const soPass = results.filter((r) => r.ok).length;
  const tatCaDung = soPass === results.length;
  return (
    <div className="ket-qua">
      <h3>✅ Kết quả kiểm tra</h3>
      <ul>
        {results.map((r, i) => (
          <li key={i} style={{ color: r.ok ? "seagreen" : "crimson" }}>
            {r.ok ? "✅" : "❌"} {r.mota}
            {!r.ok && r.chiTiet && (
              <span style={{ color: "#666", marginLeft: 8 }}>
                — {r.chiTiet}
              </span>
            )}
          </li>
        ))}
      </ul>
      <p className="tong-ket">
        {tatCaDung
          ? `🎉 Xuất sắc! Hoàn thành ${soPass}/${results.length} bài tập!`
          : `📊 Kết quả: ${soPass}/${results.length} — sửa phần TODO còn ❌ rồi bấm lại.`}
      </p>
    </div>
  );
}
