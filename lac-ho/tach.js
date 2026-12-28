// Tô màu một mảnh của chữ Hán ngay trên máy người xem. Mỗi máy có một phông chữ khác nhau, nên không biết trước mảnh nằm chính xác ở đâu:
// vẽ chữ ra giấy nháp, thả một đường cắt chạy dọc chỗ đoán, đường này tự uốn theo khoảng trống giữa hai mảnh, rồi xem nét nào nằm bên nào.
//
// TACH(chữ, kiểu, màu) trả về { manh, kia }: hai ảnh trong suốt chồng khít lên nhau; máy không cho đọc giấy nháp thì trả về null.
// Kiểu ghi ở mục cat của dan.js: một chữ cái và chỗ đoán, tính theo phần trăm bề ngang, bề cao của chữ.
//   R phải, L trái: x, hoặc x,x dưới,y nếu đường cắt phải bẻ khúc, như 甲 trong 鴨;  T trên, B dưới: y, hoặc y trái,y giữa,y phải nếu đường cắt gãy như mái nhà, như dưới 宀 trong 寵
//   Đường cắt được lệch chỗ đoán 12 phần trăm cỡ chữ; viết thêm ~7 thì chỉ được lệch 7, dành cho chữ có khe khác nằm sát bên.
//   V góc trên bên phải, như 夆 trong 逢: x,y;  Q góc trên bên trái, như 口 trong 鳴: x,y;  D góc dưới bên phải, như 巴 trong 色: x,y;  G phần còn lại khi bỏ góc đó, như 麻 trong 魔: x,y;  H trong hộp 匚: x,y trên,y dưới
(() => {
  const S = 176, LE = 8, N = S + 2 * LE, NGUONG = 90, MUC = [24, 37, 30], nho = new Map(); // S: cỡ chữ trên giấy nháp, LE: lề chừa bốn phía
  const ngang = ([y, giua = y, phai = y]) => [[0, y], [14, giua], [86, giua], [100, phai]];
  const KIEU = { // đường đoán, và một điểm nằm chắc trong vùng nó khoanh
    R: ([x, x2 = x, y = 50]) => [[[x, 0], [x, y], [x2, y], [x2, 100]], [100, 50]], L: ([x, x2 = x, y = 50]) => [[[x, 0], [x, y], [x2, y], [x2, 100]], [0, 50]], T: k => [ngang(k), [50, 0]], B: k => [ngang(k), [50, 100]],
    V: ([x, y]) => [[[x, 0], [x, y], [100, y]], [100, 0]], Q: ([x, y]) => [[[x, 0], [x, y], [0, y]], [0, 0]], D: ([x, y]) => [[[x, 100], [x, y], [100, y]], [100, 100]], H: ([x, y, y2]) => [[[100, y], [x, y], [x, y2], [100, y2]], [100, (y + y2) / 2]],
  }, ra = v => v <= 0 ? 0 : v >= 100 ? N - 1 : Math.round(LE + v * S / 100);

  function catTheo(dam, duong, RONG) { // tìm lối đi ít chạm mực nhất từ đầu này tới đầu kia của đường đoán
    const xa = new Float32Array(N * N).fill(1e9); duong.slice(1).forEach(([bx, by], k) => { const [ax, ay] = duong[k], dx = bx - ax, dy = by - ay, d2 = dx * dx + dy * dy || 1; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / d2)), d = Math.hypot(x - ax - t * dx, y - ay - t * dy), i = y * N + x; if (d < xa[i]) xa[i] = d; } });
    const mep = ([x, y]) => { const ds = []; for (let k = -Math.floor(RONG); k <= RONG; k++) { const [a, b] = x === 0 || x === N - 1 ? [x, y + k] : [x + k, y]; if (a >= 0 && b >= 0 && a < N && b < N) ds.push(b * N + a); } return ds; }; // các điểm trên mép giấy quanh một đầu đường
    const gia = i => 2 + dam(i) + (xa[i] > 4 ? (xa[i] - 4) ** 2 >> 4 : 0), dich = new Set(mep(duong.at(-1))), tot = new Int32Array(N * N).fill(1e9), tu = new Int32Array(N * N).fill(-1), xo = []; mep(duong[0]).forEach(i => { tot[i] = gia(i); (xo[tot[i]] ||= []).push(i); });
    for (let c = 0; c < xo.length; c++) for (let n = 0; n < (xo[c]?.length || 0); n++) {
      const i = xo[c][n]; if (tot[i] !== c) continue; if (dich.has(i)) { const vach = new Uint8Array(N * N); for (let j = i; j >= 0; j = tu[j]) vach[j] = 1; return vach; }
      const x = i % N, y = i / N | 0; for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) { const q = i + dy * N + dx; if (x + dx < 0 || x + dx >= N || y + dy < 0 || y + dy >= N || xa[q] > RONG) continue; const m = c + gia(q) * (dx && dy ? 3 : 2); if (m < tot[q]) { tot[q] = m; tu[q] = i; (xo[m] ||= []).push(q); } }
    }
    return null;
  }
  function loang(vach, dau) { const vung = new Uint8Array(N * N), cho = [dau]; vung[dau] = 1; while (cho.length) { const i = cho.pop(), x = i % N; for (const q of [x > 0 ? i - 1 : -1, x < N - 1 ? i + 1 : -1, i - N, i + N < N * N ? i + N : -1]) if (q >= 0 && !vung[q] && !vach[q]) { vung[q] = 1; cho.push(q); } } return vung; }

  function tach(chu, kieu, mau) {
    const giay = document.createElement('canvas'); giay.width = giay.height = N; giay.lang = 'zh-Hant'; const but = giay.getContext('2d', { willReadFrequently: true }); if (!but) return null;
    but.font = `400 ${S}px ${getComputedStyle(document.documentElement).getPropertyValue('--han')}`; but.fillText(chu, LE, LE + S * .88);
    const diem = but.getImageData(0, 0, N, N).data, dam = i => diem[i * 4 + 3];
    let ria = 0; for (let i = 0; i < N; i++) for (const j of [i, N + i, i * N, i * N + 1]) ria += dam(j) > NGUONG; if (ria > 12) return null; // có trình duyệt trả về điểm ảnh bậy để chống theo dõi: lề đáng lẽ trống mà lại có mực

    const [so, lech = 12] = kieu.slice(1).split('~'), [duong, diemTrong] = KIEU[kieu[0] === 'G' ? 'D' : kieu[0]](so.split(',').map(Number)), vach = catTheo(dam, duong.map(p => p.map(ra)), lech * S / 100); if (!vach) return null;
    const vung = loang(vach, ra(diemTrong[1]) * N + ra(diemTrong[0])), nguoc = kieu[0] === 'G', trong = i => !!vung[i] !== nguoc;
    const nhan = new Int32Array(N * N), cum = [null], cho = []; // gom nét dính liền, đếm xem mỗi cụm nằm bao nhiêu bên trong
    for (let i = 0; i < N * N; i++) {
      if (nhan[i] || dam(i) < NGUONG) continue; const stt = cum.length, c = { trong: 0, het: 0 }; cum.push(c); nhan[i] = stt; cho.push(i);
      while (cho.length) { const j = cho.pop(), x = j % N, y = j / N | 0; c.het++; c.trong += trong(j); for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) { const q = j + dy * N + dx; if (x + dx >= 0 && x + dx < N && y + dy >= 0 && y + dy < N && !nhan[q] && dam(q) >= NGUONG) { nhan[q] = stt; cho.push(q); } } }
    }
    const ben = i => { const c = cum[nhan[i]]; if (!c) return null; const r = c.trong / c.het; return r > .9 || r >= .1 && trong(i); }; // cụm chỉ ló một chút sang bên kia thì vẫn thuộc bên này
    const QUANH = [1, 2, 3].flatMap(r => [[-r, 0], [r, 0], [0, -r], [0, r], [-r, -r], [r, r], [-r, r], [r, -r]]), phia = new Uint8Array(N * N);
    for (let i = 0; i < N * N; i++) { if (!dam(i)) continue; let b = ben(i); for (let k = 0; b === null && k < QUANH.length; k++) { const q = i + QUANH[k][1] * N + QUANH[k][0]; if (q >= 0 && q < N * N) b = ben(q); } phia[i] = b ?? trong(i); } // viền mờ của nét thì theo nét gần nhất
    const ve = (b, [r, g, l]) => { const o = but.createImageData(N, N); for (let i = 0; i < N * N; i++) if (dam(i) && phia[i] === b) o.data.set([r, g, l, dam(i)], i * 4); but.putImageData(o, 0, 0); return giay.toDataURL(); };
    return { manh: ve(1, mau), kia: ve(0, MUC) };
  }

  window.TACH = (chu, kieu, mau) => { const k = chu + kieu + mau; if (!nho.has(k)) { let r = null; try { r = tach(chu, kieu, mau); } catch { /* không đọc được giấy nháp thì tô cả chữ */ } nho.set(k, r); } return nho.get(k); };
  window.TACH.LE = LE / S; // lề của ảnh so với cỡ chữ, để đặt ảnh khít lên chữ
})();
