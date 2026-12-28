// Ô tìm chữ, dùng chung mọi trang. Dữ liệu nằm trong chi-muc.js (build.mjs sinh ra).
// Là script thường, không phải module, để mở thẳng file HTML bằng cách nháy đúp vẫn chạy.
(() => {
  const form = document.querySelector('.tim');
  if (!form || !window.CHI_MUC) return;
  const o = form.querySelector('input'), khung = form.parentElement.querySelector('.tim-kq'),
        ds = khung.querySelector('[role="listbox"]'), dem = khung.querySelector('.tim-dem');
  const goc = form.dataset.goc, TOI_DA = 40;
  let chon = -1;

  const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const khongDau = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  // Dời dấu thanh về cuối tiếng, để "thủy" và "thuỷ", "hòa" và "hoà" là một
  const chuan = s => s.normalize('NFD').replace(/([^\s,;()]*?)([\u0300\u0301\u0303\u0309\u0323])([^\s,;()]*)/g, '$1$3$2');
  const tach = s => s.split(/\s*[,;]\s*/).filter(Boolean);
  const laHan = c => /[\u2E80-\u2FDF\u3400-\u9FFF\u{20000}-\u{3FFFF}]/u.test(c);
  // qīng → qing1, để gõ được cả kiểu số thanh
  const soThanh = p => { const d = p.normalize('NFD'), i = ['\u0304', '\u0301', '\u030c', '\u0300'].findIndex(t => d.includes(t)); return khongDau(p) + (i + 1 || 5); };
  // kō → ko, kou, koo: người học gõ kiểu nào cũng ra
  const kieuGo = a => [khongDau(a), a.replace(/ō/g, 'ou').replace(/ū/g, 'uu'), a.replace(/ō/g, 'oo').replace(/ū/g, 'uu')];
  const cau = s => ` ${s.replace(/[\s,;()]+/g, ' ').trim()} `;

  const MUC = CHI_MUC.map(([chu, dang, hv, py, on, nghia, url, nhan]) => {
    const ng = chuan(nghia.toLowerCase());
    return { chu, dang, hv, py, on, nghia, url, nhan,
      hvs: tach(chuan(hv)), hvk: tach(khongDau(hv)), pys: tach(chuan(py)), pyk: tach(khongDau(py)), pyso: tach(py).map(soThanh),
      ons: tach(chuan(on)), onk: tach(on).flatMap(kieuGo), ngs: tach(ng), ngk: tach(khongDau(ng)), cau: cau(ng), cauk: cau(khongDau(ng)) };
  });

  // Điểm càng cao càng xếp trước: đúng cả dấu > đúng khi bỏ dấu > nằm trong câu nghĩa > mới gõ được phần đầu.
  function diem(m, q) {
    const k = khongDau(q), coDau = khongDau(q.replace(/u\u0308/g, 'u')) !== q.replace(/u\u0308/g, 'u');
    const u = k.replace(/v/g, 'u'); // "nv", "lve" là cách gõ nǚ, lüè
    if (m.hvs.includes(q)) return 100;
    if (m.ngs.includes(q)) return 95;
    if (coDau && (m.pys.includes(q) || m.ons.includes(q))) return 92;
    if (m.pyso.includes(u)) return 90;
    if (!coDau) {
      if (m.hvk.includes(k)) return 85;
      if (m.pyk.includes(u)) return 80;
      if (m.ons.includes(k)) return 79;
      if (m.onk.includes(k)) return 78;
      if (m.ngk.includes(k)) return 70;
    }
    if (m.cau.includes(` ${q} `)) return 60;
    if (!coDau && m.cauk.includes(` ${k} `)) return 50;
    if (q.length < 2) return 0;
    if (m.hvs.some(x => x.startsWith(q))) return 40;
    if (!coDau) {
      if (m.hvk.some(x => x.startsWith(k))) return 35;
      if (m.pyk.some(x => x.startsWith(u))) return 30;
      if (m.onk.some(x => x.startsWith(k))) return 25;
    }
    return 0;
  }
  const xep = tinh => MUC.map((m, i) => [tinh(m), i, m]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0] || a[1] - b[1]).map(x => x[2]);

  const TIEN_TO = ['bộ', 'họ', 'chữ', 'gốc âm'].flatMap(t => [chuan(t), khongDau(t)]); // "bộ thủy", "họ thanh"
  function timAm(q) {
    const ca = xep(m => diem(m, q)), tu = q.split(' ');
    if (ca.length || tu.length < 2) return ca;
    const bo = TIEN_TO.find(t => q.startsWith(t + ' '));
    if (bo) { const r = timAm(q.slice(bo.length + 1)); if (r.length) return r; }
    // Nhiều tiếng: chữ khớp mọi tiếng ("thanh qing"), không có thì tra từng tiếng ("thời gian" → 時, 間).
    const moi = xep(m => { const d = tu.map(t => diem(m, t)); return Math.min(...d) > 0 ? d.reduce((a, b) => a + b) : 0; });
    return moi.length ? moi : [...new Set(tu.flatMap(t => xep(m => { const d = diem(m, t); return d >= 70 ? d : 0; })))];
  }

  function tim(chuoi) {
    const q = chuan(chuoi.toLowerCase()).trim().replace(/\s+/g, ' ');
    const cacHan = [...new Set([...q].filter(laHan))];
    if (cacHan.length) {
      const theo = cacHan.map(c => [...MUC.filter(m => m.chu === c), ...MUC.filter(m => m.chu !== c && m.dang.includes(c))]);
      return { kq: [...new Set(theo.flat())], thieu: cacHan.filter((c, i) => !theo[i].length).join(' ') };
    }
    const kq = timAm(q), khac = khongDau(q).replace(/\d/g, '').trim();
    return kq.length || !khac || khac === q ? { kq } : { kq: timAm(khac), ganDung: true }; // gõ sai dấu thì tìm lại không dấu
  }

  const dong = () => { khung.hidden = true; chon = -1; o.setAttribute('aria-expanded', 'false'); o.removeAttribute('aria-activedescendant'); };
  function ve() {
    const q = o.value.trim(), { kq, thieu, ganDung } = q ? tim(q) : { kq: [] };
    if (!kq.length && !thieu && q.length < 2) return dong(); // mới gõ một chữ cái, chưa vội báo không có
    const hien = kq.slice(0, TOI_DA), chuaCo = thieu && `Chưa có chữ ${thieu}, site hiện có ${MUC.length.toLocaleString('vi-VN')} chữ và bộ kiện.`;
    chon = -1; o.removeAttribute('aria-activedescendant');
    dem.textContent = !kq.length ? chuaCo || `Chưa có “${q}”. Thử gõ chữ Hán, Hán Việt (thanh), pinyin (qing), on'yomi (sei) hoặc nghĩa (nước).`
      : `${ganDung ? `Không có đúng “${q}”, gần giống: ` : ''}${kq.length > TOI_DA ? `${TOI_DA} trong ` : ''}${kq.length} kết quả${kq.length > TOI_DA ? ', gõ thêm để lọc' : ''}${chuaCo ? `. ${chuaCo}` : ''}`;
    ds.innerHTML = hien.map((m, i) => `<a class="kq" role="option" id="kq-${i}" aria-selected="false" href="${goc}${m.url}"><span class="han" lang="zh-Hant">${m.chu}</span><span><span class="kq-am"><b>${esc(m.hv)}</b> · ${esc(m.py)} · ${esc(m.on)}</span><span class="nghia">${esc(m.nghia)}</span></span><small>${esc(m.nhan)}</small></a>`).join('');
    khung.hidden = false; khung.scrollTop = 0; o.setAttribute('aria-expanded', String(hien.length > 0));
  }

  o.addEventListener('input', ve);
  o.addEventListener('focus', () => { if (khung.hidden) ve(); });
  o.addEventListener('keydown', e => {
    if (e.isComposing) return; // đang gõ bằng bộ gõ tiếng Trung, Nhật, Việt: phím này dành cho bộ gõ
    const muc = [...ds.children];
    if (e.key === 'Escape') { if (!khung.hidden) e.preventDefault(); return dong(); }
    if ((e.key !== 'ArrowDown' && e.key !== 'ArrowUp') || khung.hidden || !muc.length) return;
    e.preventDefault();
    chon = (chon + (e.key === 'ArrowDown' ? 1 : chon < 0 ? 0 : -1) + muc.length) % muc.length;
    muc.forEach((x, i) => x.setAttribute('aria-selected', String(i === chon)));
    o.setAttribute('aria-activedescendant', muc[chon].id);
    muc[chon].scrollIntoView({ block: 'nearest' });
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (khung.hidden) ve();
    const a = khung.hidden ? null : ds.children[Math.max(chon, 0)];
    if (a) a.click(); else o.focus();
  });
  ds.addEventListener('click', () => { dong(); o.blur(); }); // kết quả có thể nằm ngay trên trang đang mở
  document.addEventListener('click', e => { if (!e.target.closest('.tim-khung')) dong(); });
  form.parentElement.addEventListener('focusout', e => { if (e.relatedTarget && !form.parentElement.contains(e.relatedTarget)) dong(); });
})();
