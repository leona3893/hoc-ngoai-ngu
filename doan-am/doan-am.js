// Trò đoán âm: thuyền chở một chữ qua ba bến Việt, Trung, Nhật.
// Chữ của năm màn ở chu.js, cảnh ở bien.js, nét chữ ở net.js. Trang do build.mjs dựng.
(() => {
  const NS = 'http://www.w3.org/2000/svg', $ = s => document.querySelector(s), itDong = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const han = s => s.replace(/\p{Script=Han}+/gu, m => `<span class="han" lang="zh-Hant">${m}</span>`);
  const to = (s, lop = '') => han(s).replace(/\{([^}]+)\}/g, `<b${lop}>$1</b>`); // {…} là tiếng cần để ý
  const am = ([d, v]) => `${d}<b class="a">${v}</b>`;                             // đầu âm để thường, đuôi âm tô tím
  const lien = s => s.replace(/-\p{L}+/gu, '<span class="lien">$&</span>');         // "-anh" không bị ngắt dòng sau dấu gạch
  const boThanh = s => s.normalize('NFD').replace(/[\u0300\u0301\u0303\u0304\u0309\u030c\u0323]/g, '').normalize('NFC'); // giữ ă â ê ô ơ ư

  // ───── Cảnh ─────
  const { GAN, XA } = BIEN, TEN = ['Tiếng Việt', 'Tiếng Trung', 'Tiếng Nhật'], bien = $('#bien');
  bien.innerHTML = '<g id="canh"></g><rect id="suong" x="-20" y="-20" width="440" height="310" opacity="0"/>';
  const dat = (s, x) => $(s).setAttribute('transform', `translate(${x.toFixed(1)} 0)`);
  const so = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), pha = (a, b, e) => { const p = so(a), q = so(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * e)).join(',')})`; };
  let cam = 0, troi = [], nuoc = [];
  function dungCanh(k) { $('#canh').innerHTML = BIEN.ve(k); $('#suong').setAttribute('fill', BIEN.suong(k)); troi = [...bien.querySelectorAll('.troi')]; nuoc = BIEN.nuoc(k); }
  function veCanh(c) { // c = 0 bến Việt, 1 bến Trung, 2 bến Nhật; số lẻ là đang giữa biển
    cam = c; const i = Math.min(1, Math.floor(c)), e = c - i;
    troi.forEach((r, j) => { r.style.opacity = j === 0 ? 1 : Math.min(1, Math.max(0, c - j + 1)); });
    dat('#lop-may', -c * 420); dat('#lop-xa', -c * XA); dat('#lop-gan', -c * GAN); dat('#lop-truoc', -c * GAN);
    [.8, 1, 1.25].forEach((f, j) => { dat(`#song-${j}`, -((c * GAN * f) % 40)); $(`#song-${j}`).setAttribute('fill', pha(nuoc[i][j], nuoc[i + 1][j], e)); });
  }
  function toiBen(j, ms) {
    if (itDong) { veCanh(j); return Promise.resolve(); }
    const tu = cam, dau = performance.now(), em = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2; $('#thuyen').classList.add('dang-di');
    return new Promise(xong => { const buoc = n => { const x = Math.min(1, Math.max(0, (n - dau) / ms)); veCanh(tu + (j - tu) * em(x)); if (x < 1) requestAnimationFrame(buoc); else { $('#thuyen').classList.remove('dang-di'); xong(); } }; requestAnimationFrame(buoc); });
  }
  const chuyen = (e, khung, o) => itDong || !e.animate ? Promise.resolve() : new Promise(r => { e.animate(khung, o).onfinish = r; });
  const nhan = (thung, chu) => { $(`${thung} text`).textContent = chu; $(thung).classList.toggle('trong', !chu); }; // chữ không có đầu âm thì cất thùng gỗ đi
  async function lat(thung, chu) { // lật nhãn thùng như bảng chuyến bay
    const e = $(thung); if ($(`${thung} text`).textContent === chu) return;
    await chuyen(e, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(0)' }], { duration: 130, easing: 'ease-in' }); nhan(thung, chu);
    await chuyen(e, [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1.08)' }, { transform: 'scaleY(1)' }], { duration: 210, easing: 'ease-out' });
  }
  const lac = e => chuyen(e, [0, -5, 5, -4, 4, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 380 });
  function vietBuom(c) { // viết chữ lên buồm từng nét
    $('#chu-buom').setAttribute('stroke-width', NET[c.chu].length > 13 ? 6 : 7);
    $('#chu-buom').replaceChildren(...NET[c.chu].map((d, i) => {
      const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('stroke', c.so ? i < c.so ? '#177245' : '#573ab6' : '#18251e'); p.setAttribute('pathLength', 1);
      if (!itDong) { p.style.strokeDasharray = 1; p.animate([{ strokeDashoffset: 1, opacity: 0 }, { strokeDashoffset: .9, opacity: 1, offset: .1 }, { strokeDashoffset: 0, opacity: 1 }], { duration: 170, delay: 60 + i * 62, fill: 'backwards' }).onfinish = () => { p.style.strokeDasharray = ''; }; }
      return p;
    }));
  }

  // ───── Nghe: chỉ hiện nút khi máy có giọng đọc tiếng đó ─────
  const noi = window.speechSynthesis, giong = t => { const ds = (noi?.getVoices() || []).filter(v => { const l = v.lang.toLowerCase().replace('_', '-'); return t === 'ja' ? l.startsWith('ja') : /^(zh|cmn)/.test(l) && !/hk|yue|mo$/.test(l); }); return ds.find(v => v.localService) || ds[0]; };
  function doc(loi, t) { const v = giong(t); if (!v) return; noi.cancel(); const u = new SpeechSynthesisUtterance(loi); u.voice = v; u.lang = v.lang; u.rate = .8; noi.speak(u); }
  const oAm = [...document.querySelectorAll('#ba-ben > div')], loa = oAm.map(o => o.querySelector('.loa'));
  const hienLoa = () => { [['zh', 1], ['ja', 2]].forEach(([t, j]) => { loa[j].hidden = !(oAm[j].dataset.co && giong(t)); }); };
  noi?.addEventListener?.('voiceschanged', hienLoa); loa[1].onclick = () => doc(chu().noi || chu().chu, 'zh'); loa[2].onclick = () => doc(chu().kana, 'ja');

  // ───── Điểm cao nhất từng màn, chỉ nhớ trên máy này ─────
  const KHO = 'doan-am', luu = {};
  try { const cu = JSON.parse(localStorage.getItem(KHO)); for (const m of MAN) if (Number.isInteger(cu?.[m.ma]) && cu[m.ma] >= 0 && cu[m.ma] <= m.chu.length * 2) luu[m.ma] = cu[m.ma]; } catch { /* máy chặn lưu thì chơi vẫn được, chỉ là không nhớ điểm */ }
  const ghiDiem = (ma, d) => { luu[ma] = Math.max(luu[ma] ?? 0, d); try { localStorage.setItem(KHO, JSON.stringify(luu)); } catch { /* như trên */ } };
  const chuaChoi = tu => MAN.map((_, k) => (tu + k) % MAN.length).find(k => luu[MAN[k].ma] === undefined); // màn chưa chơi gần nhất, tính từ màn tu

  // ───── Trò chơi ─────
  const chip = [...document.querySelectorAll('#chon-am button')], tiep = $('#tiep'), lai = $('#lai'), tron = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  let man = 0, i = 0, buoc = 0, diem = 0, ban = false, hen = null; // hen: màn vừa bấm chọn trong lúc thuyền còn chạy
  const chu = () => MAN[man].chu[i];
  function ghiO(j, html, co) { oAm[j].querySelector('dd').innerHTML = html; if (co) oAm[j].dataset.co = 1; else delete oAm[j].dataset.co; hienLoa(); }
  const dungBen = j => { oAm.forEach((o, k) => o.classList.toggle('dang-o', k === j)); $('#ten-ben').textContent = TEN[j]; bien.setAttribute('aria-label', `Thuyền mang chữ ${chu().chu} trên buồm, đang ở bến ${TEN[j].toLowerCase()}. Trời ${BIEN.ten(man)}.`); };

  function veMan(dang = man) { // bảng chọn màn
    $('#ds-man').innerHTML = MAN.map((m, k) => { const d = luu[m.ma]; return `<li><button type="button" data-man="${k}"${k === dang ? ' aria-current="true"' : ''}>${BIEN.anh(k)}<span class="ten"><small>Màn ${k + 1}</small><b>${lien(m.van)}</b></span><span class="ra">${d === undefined ? 'Chưa chơi' : `Trúng ${d}/${m.chu.length * 2}<br>Trung ${lien(m.ra[0])}<br>Nhật ${lien(m.ra[1])}`}</span></button></li>`; }).join('');
  }
  function hoi() { // đặt câu hỏi cho bến kế tiếp
    const c = chu(), dung = buoc ? c.nhat : c.trung, ds = tron([dung[1], ...(buoc ? c.sai2 : c.sai1)]);
    $('#cau-hoi').textContent = buoc ? 'Vậy sang tiếng Nhật đọc là gì?' : 'Sang tiếng Trung đọc là gì?';
    chip.forEach((n, k) => { n.innerHTML = am([dung[0], ds[k]]); n.dataset.duoi = ds[k]; n.lang = buoc ? 'ja-Latn' : 'zh-Latn'; n.removeAttribute('aria-pressed'); });
  }
  function moChu(k) {
    i = k; buoc = 0; const c = chu(); veCanh(0); dungBen(0); vietBuom(c); $('#dau-kiem').classList.remove('hien'); nhan('#thung-dau', c.viet[0]); nhan('#thung-duoi', c.viet[1]);
    $('#thu-tu').textContent = `Chữ ${i + 1}/${MAN[man].chu.length}`; ghiO(0, am(c.viet), 1); ghiO(1, '?'); ghiO(2, '?');
    $('#loi').innerHTML = `${han(c.dan ? c.dan + ' ' : '')}${han(c.chu)} nghĩa là ${c.nghia}. ${c.goi ? to(c.goi) : `Bạn gặp rồi trong ${to(c.tu)}.`}`;
    $('#chon-am').hidden = $('.hang-hoi').hidden = false; tiep.hidden = lai.hidden = true; hoi();
  }
  function moMan(k) {
    man = k; diem = 0; dungCanh(k); $('#ten-man').textContent = `Màn ${k + 1}/${MAN.length}`; $('#mo').innerHTML = to(MAN[k].mo, ' class="a"');
    $('#so').hidden = true; $('#so ul').replaceChildren(); veMan(); moChu(0);
  }
  const phuSuong = async viec => { const s = $('#suong'); await chuyen(s, [{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: 'ease-in', fill: 'forwards' }); viec(); await chuyen(s, [{ opacity: 1 }, { opacity: 0 }], { duration: 360, easing: 'ease-out', fill: 'forwards' }); };
  async function doiMan(k) { // sang màn khác, cuộn lên cho thấy cảnh
    if (ban) { hen = k; veMan(k); return; }
    ban = true; $('.doan-dau').scrollIntoView({ block: 'start' }); await phuSuong(() => moMan(k)); chip[0].focus({ preventScroll: true }); xong();
  }
  const xong = () => { ban = false; if (hen !== null) { const k = hen; hen = null; doiMan(k); } };

  const cauLuat = (c, ben, dung) => { // "Đuôi -ương sang tiếng Trung thành -ang."
    const tu = '-' + boThanh(c.viet[1]), ra = '-' + (ben === 1 ? boThanh(dung[1]) : dung[1]), a = x => `<b class="a">${x}</b>`;
    return `Đuôi ${a(tu)} sang tiếng ${ben === 1 ? 'Trung' : 'Nhật'} ${tu === ra ? 'giữ nguyên' : `thành ${a(ra)}`}.`;
  };
  async function chon(k) {
    if (ban || buoc > 1) return; ban = true; const c = chu(), ben = buoc + 1, dung = buoc ? c.nhat : c.trung, duoi = chip[k].dataset.duoi, trung = duoi === dung[1], buong = c.buong?.includes(ben); diem += trung;
    chip.forEach((n, j) => { n.setAttribute('aria-pressed', j === k); n.setAttribute('aria-disabled', true); }); $('#dau-kiem').classList.remove('hien');
    lat('#thung-dau', dung[0]); lat('#thung-duoi', duoi); await toiBen(ben, i < 2 ? 1700 : 1250); dungBen(ben);
    if (trung) $('#dau-kiem').classList.add('hien'); else { await lac($('#thung-duoi')); await lat('#thung-duoi', dung[1]); }
    ghiO(ben, am(dung) + (buoc && c.nhat2 ? `, ${am(c.nhat2)}` : ''), 1);
    $('#loi').innerHTML = [`<b>${trung ? 'Trúng rồi!' : 'Chưa trúng.'}</b>`, trung ? '' : buong ? `Chữ này không theo lối, đọc là ${am(dung)}.` : `Đọc là ${am(dung)}.`, buong ? '' : cauLuat(c, ben, dung), c[`them${ben}`]].filter(Boolean).join(' ');
    chip.forEach(n => n.removeAttribute('aria-disabled')); buoc++;
    if (buoc < 2) hoi(); else {
      const coTro = $('#chon-am').contains(document.activeElement); $('#chon-am').hidden = $('.hang-hoi').hidden = true; tiep.hidden = false; tiep.textContent = i < MAN[man].chu.length - 1 ? 'Chữ tiếp theo' : 'Xem kết quả'; if (coTro) tiep.focus({ preventScroll: true }); ghiSo(c);
    }
    xong();
  }
  function ghiSo(c) { // chữ đã qua đủ ba bến thì ghi vào sổ
    $('#so').hidden = false; const li = document.createElement('li'); li.dataset.chu = c.chu;
    li.innerHTML = `${han(c.chu)}<div><p class="ba">${am(c.viet)} <i aria-hidden="true">→</i> ${am(c.trung)} <i aria-hidden="true">→</i> ${am(c.nhat2 || c.nhat)}</p><p>${c.nghia}</p></div>`; $('#so ul').append(li);
  }
  function ketQua() {
    const m = MAN[man], tong = m.chu.length * 2; buoc = 3; ghiDiem(m.ma, diem); veMan(); const ke = chuaChoi(man + 1), het = ke === undefined;
    $('#loi').innerHTML = `<b>Bạn đoán trúng ${diem} trên ${tong} âm${diem >= 10 ? ', chỉ dựa vào tiếng Việt.' : '.'}</b> ${diem >= 10 ? '' : 'Chơi lại lần nữa nhé, giờ bạn biết lối đổi rồi. '}${lien(m.ket)}${het ? ` <b>Bạn đã qua đủ ${MAN.length} màn.</b>` : ''}`;
    tiep.dataset.man = het ? (man + 1) % MAN.length : ke; tiep.innerHTML = `Sang màn ${+tiep.dataset.man + 1}: ${lien(MAN[tiep.dataset.man].van)}`; lai.hidden = false;
  }
  tiep.onclick = async () => {
    if (buoc === 3) return doiMan(+tiep.dataset.man); if (ban) return; if (i === MAN[man].chu.length - 1) return ketQua();
    ban = true; await phuSuong(() => moChu(i + 1)); chip[0].focus({ preventScroll: true }); xong();
  };
  lai.onclick = () => doiMan(man); $('#ds-man').onclick = e => { const n = e.target.closest('button'); if (n) doiMan(+n.dataset.man); };
  chip.forEach((n, k) => { n.onclick = () => chon(k); }); moMan(chuaChoi(0) ?? 0);
})();
