// Trò ráp chữ: gốc âm nằm sẵn trên bảng, người chơi ráp thêm mảnh nghĩa, nhân vật biến hình theo chữ vừa ráp.
// Mảnh nào cũng ráp ra một chữ thật trong họ, nên chọn sai vẫn học được một chữ. Mỗi màn hai lượt: lượt đầu mảnh có nhãn, lượt sau nhìn hình mà ráp.
// Chữ của ba màn ở chu.js, hình ở hinh.js, nét chữ ở net.js. Khung trang do build.mjs dựng.
(() => {
  const $ = s => document.querySelector(s), itDong = matchMedia('(prefers-reduced-motion: reduce)').matches, tron = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const han = s => s.replace(/\p{Script=Han}+/gu, m => `<span class="han" lang="zh-Hant">${m}</span>`);
  const to = s => han(s).replace(/\{([^}]+)\}/g, '<b class="a">$1</b>').replace(/\[([^\]]+)\]/g, '<b class="n">$1</b>'); // {…} phần âm, […] phần nghĩa
  const am = ([d, v]) => `${d}<b class="a">${v}</b>`, net = ds => ds.map(d => `<path d="${d}"/>`).join('');
  const chuyen = (e, khung, o) => itDong || !e.animate ? Promise.resolve() : new Promise(r => { const a = e.animate(khung, o); a.onfinish = a.oncancel = r; });

  // ───── Bảng chữ và nhân vật ─────
  const PHAI = [46, 1, 107, 107], DAY = [4, 2, 105, 107], san = $('#san'); // chỗ của gốc âm khi có mảnh đứng bên trái, và khi đứng một mình
  san.innerHTML = `<g id="nen"></g><g id="canh"></g><g id="khoi" fill="#fff" opacity="0">${[[0, 0, 46], [-50, 10, 36], [50, 8, 36], [-28, -44, 34], [30, -46, 34], [-36, 46, 32], [36, 46, 32], [0, 54, 32]].map(([x, y, r]) => `<circle cx="${286 + x}" cy="${156 + y}" r="${r}"/>`).join('')}</g>
    <g id="bang"><path d="M54,-8 V30 M134,-8 V30 M65,160 V176 M139,160 V176" stroke="#a8794a" stroke-width="3"/><rect x="22" y="20" width="144" height="144" rx="18" fill="#fff" stroke="#a8794a" stroke-width="4"/><path d="M94,30 V154 M32,92 H156" stroke="#e4ece2" stroke-width="2" stroke-dasharray="5 6"/>
      <g id="o-chu" transform="translate(28 26) scale(1.21)" fill="none" stroke-width="6.6" stroke-linecap="round" stroke-linejoin="round"><g id="o-trong"><rect x="2.5" y="8" width="42" height="93" rx="9"/><path d="M23.5,46 V63 M15,54.5 H32"/></g><g id="goc-am" stroke="#573ab6"></g><g id="manh" stroke="#177245"></g></g>
      <g id="toe" opacity="0" stroke="#f6b93b" stroke-width="4.5" stroke-linecap="round" transform="translate(83 92)">${[...Array(8)].map((_, i) => `<path d="M0,-66 V-80" transform="rotate(${i * 45 + 22})"/>`).join('')}</g>
      <g transform="translate(22 173)"><g class="the" id="the-nghia"><rect width="88" height="26" rx="8" fill="#177245"/><text x="44" y="18"></text></g></g><g transform="translate(114 173)"><g class="the" id="the-am"><rect width="52" height="26" rx="8" fill="#573ab6"/><text x="26" y="18"></text></g></g>
      <g transform="translate(162 26)"><g class="dau-kiem" id="dau-kiem"><circle r="13" fill="#177245" stroke="#fff" stroke-width="2.6"/><path d="M-5.6,.4 L-1.6,4.6 L6,-4.2" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g></g></g>
    <g id="giay"></g><rect id="suong" x="-20" y="-20" width="440" height="310" fill="#fff" opacity="0"/>`;
  let oGoc = DAY;
  const veGoc = o => { oGoc = o; $('#goc-am').innerHTML = net(NET.vao(NET.GOC[MAN[man].goc], o)); };
  function doiO(o, ms = 300) { // gốc âm nhích sang nhường chỗ cho mảnh
    const tu = oGoc; if (itDong || tu.join() === o.join()) { veGoc(o); return Promise.resolve(); } const dau = performance.now();
    return new Promise(xong => { const buoc = n => { const x = Math.min(1, Math.max(0, (n - dau) / ms)), e = 1 - (1 - x) ** 3; veGoc(tu.map((v, i) => v + (o[i] - v) * e)); if (x < 1) requestAnimationFrame(buoc); else xong(); }; requestAnimationFrame(buoc); });
  }
  async function the(ten, chu) { // lật thẻ nghĩa, thẻ âm
    const e = $(`#the-${ten}`), t = e.querySelector('text'); if (t.textContent === chu) return;
    await chuyen(e, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(0)' }], { duration: 110, easing: 'ease-in' }); t.textContent = chu; await chuyen(e, [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1.1)' }, { transform: 'scaleY(1)' }], { duration: 200, easing: 'ease-out' });
  }
  const veCanh = c => { $('#canh').innerHTML = HINH.canh(MAN[man].goc, c); };
  async function bienHinh(c) { // khói trùm lên nhân vật, tan ra thì đã thành hình khác
    if (itDong) return veCanh(c); const k = $('#khoi'); k.style.transformOrigin = '286px 156px';
    await chuyen(k, [{ transform: 'scale(.25)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 170, easing: 'ease-out', fill: 'forwards' }); veCanh(c);
    chuyen(k, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(1.45)', opacity: 0 }], { duration: 420, easing: 'ease-out', fill: 'forwards' });
  }
  const dungDua = () => chuyen($('#bang'), [0, 3.4, -2.6, 1.6, -.8, 0].map(a => ({ transform: `rotate(${a}deg)` })), { duration: 760, easing: 'ease-out' });
  const lacDau = () => chuyen($('#bang'), [0, -6, 6, -5, 5, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 420 });
  const toe = () => chuyen($('#toe'), [{ transform: 'translate(83px, 92px) scale(.72)', opacity: 1 }, { transform: 'translate(83px, 92px) scale(1.12)', opacity: 0 }], { duration: 480, easing: 'ease-out' });

  // ───── Bảng ba âm, nút nghe chỉ hiện khi máy có giọng đọc tiếng đó ─────
  const noi = window.speechSynthesis, giong = t => { const ds = (noi?.getVoices() || []).filter(v => { const l = v.lang.toLowerCase().replace('_', '-'); return t === 'ja' ? l.startsWith('ja') : /^(zh|cmn)/.test(l) && !/hk|yue|mo$/.test(l); }); return ds.find(v => v.localService) || ds[0]; };
  function doc(loi, t) { const v = giong(t); if (!v) return; noi.cancel(); const u = new SpeechSynthesisUtterance(loi); u.voice = v; u.lang = v.lang; u.rate = .8; noi.speak(u); }
  const oAm = [...document.querySelectorAll('#ba-am > div')], loa = oAm.map(o => o.querySelector('.loa')), hienLoa = () => { loa[1].hidden = !giong('zh'); loa[2].hidden = !giong('ja'); };
  const dangBay = () => tren || { ...MAN[man], chu: MAN[man].goc }; // chữ đang nằm trên bảng, chưa ráp gì thì là gốc âm
  noi?.addEventListener?.('voiceschanged', hienLoa); loa[1].onclick = () => doc(dangBay().noi || dangBay().chu, 'zh'); loa[2].onclick = () => doc(dangBay().kana, 'ja');
  function ghiBang() { // mọi thứ đi theo chữ đang nằm trên bảng: hai thẻ, ba âm, lời tả
    const c = dangBay(); oAm.forEach((o, j) => { o.querySelector('dd').innerHTML = am(c.am[j]); }); hienLoa(); $('#dau-kiem').classList.remove('hien');
    san.setAttribute('aria-label', tren ? `Bảng ghép thành chữ ${c.chu}, nghĩa là ${c.nghia}. Hình: ${c.ta}.` : `Bảng có gốc âm ${c.chu}${buoc === 'mo' ? '' : ' và một ô trống'}. Hình: ${c.ta}.`);
    return Promise.all([the('nghia', tren ? c.ngan || c.nghia : '?'), the('am', c.am[0].join(''))]);
  }

  // ───── Điểm cao nhất từng màn, chỉ nhớ trên máy này ─────
  const KHO = 'rap-chu', soCau = m => m.chu.length * 2, luu = {};
  try { const cu = JSON.parse(localStorage.getItem(KHO)); for (const m of MAN) if (Number.isInteger(cu?.[m.ma]) && cu[m.ma] >= 0 && cu[m.ma] <= soCau(m)) luu[m.ma] = cu[m.ma]; } catch { /* máy chặn lưu thì chơi vẫn được, chỉ là không nhớ điểm */ }
  const ghiDiem = (ma, d) => { luu[ma] = Math.max(luu[ma] ?? 0, d); try { localStorage.setItem(KHO, JSON.stringify(luu)); } catch { /* như trên */ } };
  const chuaChoi = tu => MAN.map((_, k) => (tu + k) % MAN.length).find(k => luu[MAN[k].ma] === undefined);

  // ───── Trò chơi ─────
  // buoc: mo (giới thiệu nhân vật) → hoi (đang chờ ráp) → xong (ráp trúng) → … → het (xem kết quả)
  // tren: chữ đang ráp trên bảng; ds: thứ tự hỏi của lượt; lanDau: câu này chưa ráp sai lần nào; hen: màn vừa bấm chọn trong lúc hình còn chạy
  const khay = $('#khay'), tiep = $('#tiep'), lai = $('#lai'), loi = $('#loi'), nut = j => khay.querySelector(`[data-j="${j}"]`);
  let man = 0, luot = 0, cau = 0, ds = [], diem = 0, lanDau = true, tren = null, buoc = 'mo', ban = false, hen = null;
  const dich = () => MAN[man].chu[ds[cau]], cua = c => MAN[man].chu.indexOf(c), cuon = (e, block) => e.scrollIntoView({ block, behavior: itDong ? 'auto' : 'smooth' }); // màn hình thấp thì cuộn cho thấy đủ câu hỏi, hình và khay

  function veMan(dang = man) {
    $('#ds-man').innerHTML = MAN.map((m, k) => `<li><button type="button" data-man="${k}"${k === dang ? ' aria-current="true"' : ''}>${HINH.anh(m.goc, m.goc)}<span><span class="ten"><small>Màn ${k + 1}</small><b>${han(m.goc)} ${m.ten}</b></span><span class="ra">${luu[m.ma] === undefined ? 'Chưa chơi' : `Trúng ngay ${luu[m.ma]}/${soCau(m)}`}</span></span></button></li>`).join('');
  }
  function veKhay() { // khay mảnh; lượt hai không có nhãn và xếp lại chỗ
    khay.innerHTML = tron(MAN[man].chu.map((_, j) => j)).map(j => { const m = MAN[man].chu[j].manh; return `<button type="button" data-j="${j}" aria-label="Mảnh ${m}${luot ? '' : `, ${TEN_MANH[m]}`}"><svg class="chu-manh" viewBox="${m === '辶' ? '0 0 110 109' : '-29 0 109 109'}" aria-hidden="true">${net(NET.MANH[m])}</svg>${luot ? '' : `<span class="nhan">${TEN_MANH[m]}</span><span class="hinh-nho">${HINH.icon(m)}</span>`}</button>`; }).join('');
    [...khay.children].forEach((n, i) => chuyen(n, [{ transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(1.06)', opacity: 1, offset: .7 }, { transform: 'scale(1)', opacity: 1 }], { duration: 320, delay: i * 55, easing: 'ease-out', fill: 'backwards' }));
  }
  function datCau() { // đặt câu hỏi
    const c = dich(), h = $('#de-hinh'), goi = c.tu ? `Bạn gặp rồi trong ${to(c.tu)}.` : `Tiếng Việt ít dùng âm này, nhưng nó vẫn gần với ${am(MAN[man].am[0])}.`; buoc = 'hoi'; lanDau = true; for (const n of khay.children) n.removeAttribute('aria-disabled');
    $('#thu-tu').textContent = `Câu ${luot * MAN[man].chu.length + cau + 1}/${soCau(MAN[man])}`; $('.de').classList.toggle('co-hinh', !!luot); h.hidden = !luot;
    if (luot) { h.innerHTML = HINH.anh(MAN[man].goc, c.chu); h.setAttribute('aria-label', `Hình: ${c.ta}`); }
    $('#cau-hoi').innerHTML = `Ráp chữ ${luot ? 'này' : `“${c.nghia}”`},<span class="dong"> đọc là ${am(c.am[0])}</span>`; loi.innerHTML = goi + (cau ? '' : luot ? ' Lần này mảnh không có nhãn, bạn nhìn mặt mà chọn.' : ' Kéo một mảnh vào ô trống, hoặc bấm vào mảnh đó.');
    khay.hidden = false; tiep.hidden = lai.hidden = true; $('#o-trong').classList.remove('cat'); if (khay.getBoundingClientRect().bottom > innerHeight || $('.rap').getBoundingClientRect().top < 0) cuon($('.rap'), 'start');
  }

  // Mảnh bay giữa khay và bảng. Hai nơi vẽ cùng một bộ nét nên chỉ cần dời và phóng là khít
  function nhac(j) {
    const s = nut(j).querySelector('.chu-manh'), r = s.getBoundingClientRect(), a = s.getScreenCTM(), b = $('#o-chu').getScreenCTM(), k = b.a / a.a, o = s.cloneNode(true);
    o.classList.add('bay'); o.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; document.body.append(o);
    return { o, dx: b.e - r.left - k * (a.e - r.left), dy: b.f - r.top - k * (a.f - r.top), k };
  }
  const cho = (x, y, k) => `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${k.toFixed(3)})`;
  async function bayVao(j, keo) { // keo: mảnh đang cầm trên tay, bay tiếp từ chỗ thả
    if (itDong) { keo?.o.remove(); return; } const b = keo || nhac(j), tu = keo ? [keo.x1, keo.y1, keo.k1] : [0, 0, 1]; nut(j).classList.add('trong');
    await chuyen(b.o, [{ transform: cho(...tu) }, ...(keo ? [] : [{ transform: cho(b.dx * .5, b.dy * .5 - 46, 1 + (b.k - 1) * .6), offset: .5 }]), { transform: cho(b.dx, b.dy, b.k) }], { duration: keo ? 200 : 460, easing: keo ? 'ease-out' : 'ease-in-out', fill: 'forwards' }); b.o.remove();
  }
  async function bayVe(c) { // mảnh rời bảng về lại khay
    const j = cua(c); $('#manh').replaceChildren(); if (!itDong) { const b = nhac(j); await chuyen(b.o, [{ transform: cho(b.dx, b.dy, b.k) }, { transform: cho(0, 0, 1) }], { duration: 340, easing: 'ease-in-out', fill: 'forwards' }); b.o.remove(); } nut(j).classList.remove('trong');
  }
  async function rap(j, keo) {
    ban = true; const c = MAN[man].chu[j], trung = c === dich(), cu = tren; if (!trung) lanDau = false; $('#o-trong').classList.add('cat'); if (cu) nut(cua(cu)).setAttribute('aria-disabled', true);
    nut(j).classList.add('trong'); await Promise.all([cu && bayVe(cu), doiO(c.o || PHAI), bayVao(j, keo)]);
    tren = c; $('#manh').innerHTML = net(NET.MANH[c.manh]); toe(); if (trung) dungDua(); else lacDau(); await Promise.all([ghiBang(), bienHinh(c.chu)]);
    if (trung) {
      buoc = 'xong'; diem += lanDau; $('#dau-kiem').classList.add('hien'); const cuoi = cau === ds.length - 1, coTro = khay.contains(document.activeElement); khay.hidden = true; tiep.hidden = false;
      loi.innerHTML = [`<b>Đúng rồi, ${han(c.chu)} là ${c.nghia}.</b>`, to(c.meo), luot ? '' : to(c.them || ''), luot || !c.gian ? '' : `Chữ giản thể viết là <span class="han" lang="zh-Hans">${c.gian}</span>.`].filter(Boolean).join(' ');
      tiep.textContent = !cuoi ? 'Chữ tiếp theo' : luot ? 'Xem kết quả' : 'Lượt 2: nhìn hình mà ráp'; if (coTro) tiep.focus({ preventScroll: true }); cuon(tiep, 'nearest');
    } else loi.innerHTML = `<b>Mảnh ${TEN_MANH[c.manh]} ráp vào thành ${han(c.chu)}, nghĩa là ${c.nghia}.</b> Bạn thử mảnh khác nhé.`;
    xong();
  }

  function moMan(k) { // vào màn: nhân vật ra chào, chữ gốc nằm giữa bảng
    man = k; luot = cau = diem = 0; ds = []; buoc = 'mo'; tren = null; const m = MAN[k]; $('#ten-man').textContent = `Màn ${k + 1}/${MAN.length}`; $('#nen').innerHTML = HINH.nen(m.goc); veCanh(m.goc); veGoc(DAY); $('#manh').replaceChildren(); $('#o-trong').classList.add('cat'); $('#giay').replaceChildren();
    ghiBang(); $('#cau-hoi').textContent = `Đây là ${m.ten}`; $('#thu-tu').textContent = ''; loi.innerHTML = to(m.mo); $('.de').classList.remove('co-hinh'); $('#de-hinh').hidden = khay.hidden = lai.hidden = $('#bo-anh').hidden = true; tiep.hidden = false; tiep.textContent = 'Bắt đầu'; veMan();
  }
  async function vaoLuot(l) {
    luot = l; cau = 0; const truoc = ds.at(-1); ds = MAN[man].chu.map((_, j) => j); if (l) do ds = tron(ds); while (ds[0] === truoc); // lượt hai xáo thứ tự, không hỏi lại ngay chữ vừa ráp
    if (tren) { $('#manh').replaceChildren(); tren = null; bienHinh(MAN[man].goc); } khay.hidden = false; veKhay(); datCau(); ghiBang(); await doiO(PHAI); khay.children[0].focus({ preventScroll: true });
  }
  async function sangCau() { // mảnh cũ về khay, nhân vật trở lại như đầu
    const cu = tren; tren = null; cau++; datCau(); await Promise.all([bayVe(cu), doiO(PHAI), bienHinh(MAN[man].goc), ghiBang()]); khay.children[0].focus({ preventScroll: true });
  }
  function ketQua() {
    const m = MAN[man]; buoc = 'het'; ghiDiem(m.ma, diem); veMan(); const ke = chuaChoi(man + 1), het = ke === undefined, sau = het ? (man + 1) % MAN.length : ke;
    $('.de').classList.remove('co-hinh'); $('#de-hinh').hidden = true; $('#thu-tu').textContent = ''; $('#cau-hoi').textContent = `Trúng ngay ${diem}/${soCau(m)} câu`; loi.innerHTML = to(m.ket) + (het ? ` <b>Bạn đã qua đủ ${MAN.length} màn.</b>` : '');
    tiep.dataset.man = sau; tiep.textContent = `Sang màn ${sau + 1}: ${MAN[sau].ten}`; lai.hidden = false;
    $('#bo-anh ul').innerHTML = m.chu.map(c => `<li><div class="anh">${HINH.anh(m.goc, c.chu)}</div><div class="ke"><h3><svg class="chu-xong" viewBox="0 0 109 109" role="img" aria-label="${c.chu}"><g stroke="#573ab6">${net(NET.vao(NET.GOC[m.goc], c.o || PHAI))}</g><g stroke="#177245">${net(NET.MANH[c.manh])}</g></svg>${c.nghia}</h3><p class="ba">${c.am.map((x, i) => `<span lang="${['vi', 'zh-Latn', 'ja-Latn'][i]}">${am(x)}</span>`).join(' · ')}</p><p>${to(c.meo)}</p></div></li>`).join(''); $('#muc-anh').innerHTML = `Bộ ảnh của ${m.ten}`; $('#bo-anh').hidden = false;
    if (!itDong) { const MAU = ['#d9f26c', '#f6b93b', '#ee5068', '#573ab6', '#4fb0e6', '#177245']; $('#giay').innerHTML = [...Array(34)].map((_, i) => `<rect class="giay" x="${(Math.random() * 390).toFixed(0)}" y="${-14 - Math.random() * 30 | 0}" width="7" height="10" rx="1.5" fill="${MAU[i % 6]}" style="animation-delay:${(Math.random() * .7).toFixed(2)}s"/>`).join(''); }
  }
  async function doiMan(k) {
    if (ban) { hen = k; veMan(k); return; } ban = true; $('.doan-dau').scrollIntoView({ block: 'start' }); const s = $('#suong');
    await chuyen(s, [{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-in', fill: 'forwards' }); moMan(k); await chuyen(s, [{ opacity: 1 }, { opacity: 0 }], { duration: 340, easing: 'ease-out', fill: 'forwards' }); tiep.focus({ preventScroll: true }); xong();
  }
  const xong = () => { ban = false; if (hen !== null) { const k = hen; hen = null; doiMan(k); } };
  const chay = async viec => { ban = true; await viec(); xong(); };
  tiep.onclick = () => { if (ban) return; if (buoc === 'mo') chay(() => vaoLuot(0)); else if (buoc === 'het') doiMan(+tiep.dataset.man); else if (cau < ds.length - 1) chay(sangCau); else if (!luot) chay(() => vaoLuot(1)); else ketQua(); };
  lai.onclick = () => doiMan(man); $('#ds-man').onclick = e => { const n = e.target.closest('button'); if (n) doiMan(+n.dataset.man); };

  // Bấm vào mảnh thì mảnh tự bay; giữ và kéo thì mảnh đi theo tay, thả lên hình là ráp
  let keo = null, vuaKeo = false; const duoc = n => n && !ban && buoc === 'hoi' && !n.matches('.trong, [aria-disabled]'), trenSan = (x, y) => { const r = san.getBoundingClientRect(); return x > r.left - 16 && x < r.right + 16 && y > r.top - 16 && y < r.bottom + 16; };
  khay.onclick = e => { const n = e.target.closest('button'); if (!vuaKeo && duoc(n)) rap(+n.dataset.j); };
  khay.onpointerdown = e => { const n = e.target.closest('button'); if (e.button || keo || !duoc(n)) return; keo = { n, id: e.pointerId, x0: e.clientX, y0: e.clientY, nang: e.pointerType === 'mouse' ? 0 : 44 }; n.setPointerCapture?.(e.pointerId); };
  khay.onpointermove = e => {
    if (e.pointerId !== keo?.id) return; const dx = e.clientX - keo.x0, dy = e.clientY - keo.y0; if (!keo.o) { if (ban || Math.hypot(dx, dy) < 8) return; Object.assign(keo, nhac(+keo.n.dataset.j)); keo.n.classList.add('trong'); }
    const w = keo.o.clientWidth || parseFloat(keo.o.style.width); keo.k1 = 1.3; keo.x1 = dx - w * .15; keo.y1 = dy - w * .15 - keo.nang; keo.o.style.transform = cho(keo.x1, keo.y1, keo.k1); $('#bang').classList.toggle('goi', trenSan(e.clientX, e.clientY - keo.nang)); // tới bảng thì ô sáng lên, mảnh cũ mờ đi
  };
  khay.onpointerup = khay.onpointercancel = async e => {
    if (e.pointerId !== keo?.id) return; const k = keo; keo = null; if (!k.o) return; vuaKeo = true; setTimeout(() => { vuaKeo = false; }, 60); $('#bang').classList.remove('goi');
    if (e.type === 'pointerup' && !ban && buoc === 'hoi' && trenSan(e.clientX, e.clientY - k.nang)) return rap(+k.n.dataset.j, k);
    await chuyen(k.o, [{ transform: cho(k.x1, k.y1, k.k1) }, { transform: cho(0, 0, 1) }], { duration: 240, easing: 'ease-out', fill: 'forwards' }); k.o.remove(); k.n.classList.remove('trong');
  };
  moMan(chuaChoi(0) ?? 0);
})();
