// Máy biến hình. Mỗi chữ gồm nhiều vạch, mỗi vạch có vài dáng (hình vẽ → chữ cổ → chữ bây giờ).
// Máy lấy điểm đều trên từng dáng rồi nội suy, nên hình chảy dần thành chữ chứ không nhảy cảnh.
(() => {
  const NS = 'http://www.w3.org/2000/svg', N = 48;
  const el = (t, a = {}) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const thuoc = el('path'), kho = el('svg', { width: 0, height: 0, 'aria-hidden': 'true', style: 'position:absolute' }); kho.append(thuoc); document.body.append(kho);
  const doiMau = (a, b, e) => { const h = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)), p = h(a), q = h(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * e)).join(',')})`; };
  const giua = (a, b, e) => a + (b - a) * e;
  const em = x => (x = Math.min(1, Math.max(0, x)), x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
  const doan = (tu, den, x) => em((x - tu) / (den - tu));

  // Chỗ gập của một nét (góc vuông của ㇕ ㇄ ㇆), tính theo phần chiều dài
  const nhoGoc = new Map();
  function goc(d) {
    if (nhoGoc.has(d)) return nhoGoc.get(d);
    thuoc.setAttribute('d', d); const L = thuoc.getTotalLength(), M = 160, p = i => thuoc.getPointAtLength(L * i / M); let hay = .5, lon = 0;
    for (let i = 12; i <= M * .72; i++) {
      const a = p(i - 7), b = p(i), c = p(i + 7); let g = Math.abs(Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(b.y - a.y, b.x - a.x)); if (g > Math.PI) g = 2 * Math.PI - g;
      if (g > lon) { lon = g; hay = i / M; }
    }
    nhoGoc.set(d, hay); return hay;
  }
  // Nét thật có một mẩu 'đặt bút' cong ở đầu, tô đậm lên thì thành cục gồ: bỏ mẩu đó đi
  const nhoDau = new Map();
  function dau(d) {
    if (nhoDau.has(d)) return nhoDau.get(d);
    thuoc.setAttribute('d', d); const L = thuoc.getTotalLength(), huong = (a, b) => { const p = thuoc.getPointAtLength(a), q = thuoc.getPointAtLength(b); return Math.atan2(q.y - p.y, q.x - p.x); };
    let x = 0; if (L > 20) { const chuan = huong(10, 16); while (x < 10) { let g = Math.abs(huong(x, x + 1) - chuan); if (g > Math.PI) g = 2 * Math.PI - g; if (g < .13) break; x += .5; } if (x >= 10) x = 0; }
    nhoDau.set(d, x / L); return x / L;
  }
  // Một khúc: chuỗi đường SVG, hoặc [số nét, từ, đến] lấy từ nét chữ thật; 'g' là chỗ gập, từ > đến là đi ngược
  function layKhuc(khuc, net) {
    let d = khuc, a = 0, b = 1;
    if (Array.isArray(khuc)) { d = net[khuc[0]]; const x = v => v === 'g' ? goc(d) : v === 0 ? dau(d) : v; a = x(khuc[1] ?? 0); b = x(khuc[2] ?? 1); }
    thuoc.setAttribute('d', d); const L = thuoc.getTotalLength(), r = [];
    for (let i = 0; i <= N; i++) { const p = thuoc.getPointAtLength(L * (a + (b - a) * i / N)); r.push(p.x, p.y); }
    return r;
  }
  // Một dáng: danh sách khúc, có thể dời và phóng: { khuc, x, y, k }
  function layDang(dang, net) {
    const o = Array.isArray(dang) || typeof dang === 'string' ? { khuc: dang } : dang, { x = 0, y = 0, k = 1 } = o;
    const ds = typeof o.khuc === 'string' ? [o.khuc] : typeof o.khuc[0] === 'number' ? [o.khuc] : o.khuc;
    return ds.flatMap(c => layKhuc(c, o.net || net)).map((v, i) => v * k + (i % 2 ? y : x));
  }

  class San {
    // o: { vach:[{dang:[…], mau:[…], w:[…]}], net, duoi, tren, nen:[màu nền từng dáng], bong (độ mờ của hình ở dáng cuối), khung(san, t) }
    constructor(svg, o) {
      this.svg = svg; this.o = o; svg.replaceChildren();
      this.nen = o.nen && svg.appendChild(el('rect', { x: -70, y: -40, width: 460, height: 220 }));
      if (o.truoc) svg.appendChild(o.truoc);
      this.duoi = svg.appendChild(el('g', { class: 'hinh' })); this.duoi.innerHTML = o.duoi || '';
      const lop = svg.appendChild(el('g', { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
      this.vach = o.vach.map(v => ({ ...v, diem: v.dang.map(d => layDang(d, o.net)), p: lop.appendChild(el('path', v.lop ? { class: v.lop } : {})) }));
      this.tren = svg.appendChild(el('g', { class: 'hinh' })); this.tren.innerHTML = o.tren || '';
      this.cuoi = o.vach[0].dang.length - 1; this.ve(o.tu ?? 0);
    }
    ve(t) {
      this.t = t = Math.min(this.cuoi, Math.max(0, t)); const i = Math.min(this.cuoi - 1, Math.floor(t)), e = t - i, o = this.o;
      for (const v of this.vach) {
        const a = v.diem[i], b = v.diem[i + 1]; let d = '';
        for (let j = 0; j < a.length; j += 2) d += (j ? 'L' : 'M') + giua(a[j], b[j], e).toFixed(1) + ' ' + giua(a[j + 1], b[j + 1], e).toFixed(1);
        v.p.setAttribute('d', d); v.p.setAttribute('stroke', doiMau(v.mau[i], v.mau[i + 1], e)); v.p.setAttribute('stroke-width', giua(v.w[i], v.w[i + 1], e).toFixed(2));
      }
      const ro = 1 - doan(.04, .62, t), bong = (o.bong || 0) * doan(this.cuoi - .75, this.cuoi, t);
      this.duoi.style.opacity = Math.max(ro, bong); this.tren.style.opacity = ro; this.svg.classList.toggle('song', t < .5);
      if (this.nen) this.nen.setAttribute('fill', doiMau(o.nen[i], o.nen[i + 1], e));
      o.khung?.(this, t, { giua, doan }); this.khiVe?.(t);
    }
    dung() { cancelAnimationFrame(this.raf); clearTimeout(this.hen); this.dangChay = false; }
    toi(dich, ms = 1100) { // trượt tới một dáng
      this.dung(); if (San.itDong) { this.ve(dich); return Promise.resolve(); }
      const tu = this.t, dau = performance.now(); this.dangChay = true;
      return new Promise(xong => { const buoc = n => { const x = Math.min(1, (n - dau) / ms); this.ve(giua(tu, dich, em(x))); if (x < 1) this.raf = requestAnimationFrame(buoc); else { this.dangChay = false; xong(); } }; this.raf = requestAnimationFrame(buoc); });
    }
    async chay(nghi = [1000, 750]) { // chiếu từ đầu tới cuối
      const phien = this.phien = {}; this.dung(); this.ve(0);
      for (let k = 1; k <= this.cuoi; k++) {
        await new Promise(r => { this.hen = setTimeout(r, San.itDong ? 1300 : nghi[k - 1] ?? 700); }); if (this.phien !== phien) return;
        await this.toi(k); if (this.phien !== phien) return;
      }
    }
    ngat() { this.phien = null; this.dung(); }
  }
  San.itDong = matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.MAY = { San, el };
})();
