// Trò tìm chữ lạc họ: mỗi họ chữ là một đàn thú, con nào cũng đeo bảng ghi một chữ. Trong đàn có một con sói đeo mặt nạ, người chơi nhìn chữ mà tìm ra nó.
// Đàn của ba màn ở dan.js, hình ở hinh.js, tô màu từng mảnh chữ ở tach.js. Khung trang do build.mjs dựng.
(() => {
  const $ = s => document.querySelector(s), itDong = matchMedia('(prefers-reduced-motion: reduce)').matches, xao = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]), ngu = ms => new Promise(r => setTimeout(r, ms));
  const han = s => s.replace(/\p{Script=Han}+/gu, m => `<span class="han" lang="zh-Hant">${m}</span>`), to = s => han(s).replace(/\{([^}]+)\}/g, '<b class="a">$1</b>').replace(/\|([^|]+)\|/g, '<b class="c">$1</b>'); // {…} tím: âm đọc, mảnh chung; |…| cam: mảnh lạc
  const chuyen = (e, khung, o) => itDong || !e.animate ? Promise.resolve() : new Promise(r => { const a = e.animate(khung, o); a.onfinish = a.oncancel = r; });
  const an = (...e) => e.forEach(x => { x.hidden = true; }), hien = (...e) => e.forEach(x => { x.hidden = false; }), cuon = (e, block) => e.scrollIntoView({ block, behavior: itDong ? 'auto' : 'smooth' });
  const TIM = [87, 58, 182], CAM = [194, 65, 12], CON = { soi: 'sói', cuu: 'cừu' }, NEN_BIA = { co: '#bfe6b8', rung: '#9ccf8c', dem: '#5567a9' };

  // ───── Sân: chó ngồi góc trái, hàng sau hai con, hàng trước ba con ─────
  const san = $('#san'), nutCon = $('#nut-con'), CHO = [[150, 147], [290, 147], [68, 295], [200, 295], [332, 295]], CHO_KET = [[150, 147], [290, 147], [134, 295], [266, 295]], CO = 46, CHAN = -19; // CO, CHAN: cỡ chữ và chân chữ trên bảng
  san.innerHTML = `<g id="nen"></g><g transform="translate(48 147)"><g id="cho"></g></g><g id="dan"></g><g id="duoi"></g><g id="keu"></g><g id="diem"><rect x="10" y="11" width="68" height="30" rx="15" fill="#fff"/>${HINH.xuong(32, 26, .68)}<text x="62" y="32.5">0</text></g><g id="bay-xuong"></g><g id="giay"></g>`;
  const cho = $('#cho'), veCho = m => { cho.innerHTML = HINH.cho(m); }, ghiXuong = () => { $('#diem text').textContent = diem; };
  let bay = []; // các con đang đứng trên sân: { w: chữ, loai, that: con thật sau mặt nạ, cho: chỗ đứng, e, nhay }
  function veDan(ds) {
    $('#keu').replaceChildren(); $('#dan').innerHTML = ds.map(d => `<g class="con" transform="translate(${d.cho})"><g class="nhay">${HINH.con(d.loai, d.that)}</g></g>`).join('');
    bay = ds.map((d, i) => {
      const e = $('#dan').children[i]; e.querySelector('.cho-chu').innerHTML = `<text class="han" y="${CHAN}" lang="zh-Hant">${d.w.chu}</text>`;
      e.querySelectorAll('.nhip, .lo-lung, .chop, .tai, .luoi, .chuong, .rau').forEach(x => { x.style.animationDelay = `-${(i * 1.37 + .4).toFixed(2)}s`; }); return { ...d, e, nhay: e.firstElementChild }; // mỗi con thở lệch nhau một chút
    });
  }
  const doiDau = (o, m) => { o.e.querySelector('.mat-na').innerHTML = HINH.dau(o.loai, m); };
  const nhun = (o, cao = 12, delay = 0) => chuyen(o.nhay, [0, -cao, 0, -cao * .45, 0].map(y => ({ transform: `translateY(${y}px)` })), { duration: 520, delay, easing: 'ease-in-out' });
  function bongBong(x, y, chu, lop = '') { // lời kêu ở góc trên bên phải đầu
    const w = 20 + chu.length * 9.2, cx = Math.min(x, 397 - w / 2); $('#keu').insertAdjacentHTML('beforeend', `<g class="bong ${lop}"><path d="M${cx - w / 2 + 5},${y + 4} L${cx - w / 2 - 3},${y + 18} L${cx - w / 2 + 19},${y + 11}Z"/><rect x="${cx - w / 2}" y="${y - 13}" width="${w}" height="26" rx="13"/><text x="${cx}" y="${y + 5.4}">${chu}</text></g>`);
    const b = $('#keu').lastElementChild; b.style.transformOrigin = `${cx - w / 2}px ${y + 16}px`; chuyen(b, [{ transform: 'scale(.2)', opacity: 0 }, { transform: 'scale(1.1)', opacity: 1, offset: .7 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'ease-out' });
  }
  const keu = o => { if (o.daKeu) return; o.daKeu = true; bongBong(o.cho[0] + 41, o.cho[1] - 127, o.w.viet, o.lo ? 'cam' : ''); };
  const anhMau = (o, lac) => TACH(o.chu, o.cat, lac ? CAM : TIM);
  function toMau(o) { // mảnh chung của họ hiện màu tím, mảnh lạc hiện màu cam
    if (o.daTo) return; o.daTo = true; const c = o.e.querySelector('.cho-chu'), t = anhMau(o.w, o.that); if (!t) return c.classList.add(o.that ? 'cam' : 'tim');
    const canh = CO * (1 + 2 * TACH.LE), anh = u => `<image href="${u}" x="${-canh / 2}" y="${CHAN - CO * (.88 + TACH.LE)}" width="${canh}" height="${canh}"/>`;
    c.insertAdjacentHTML('beforeend', anh(t.manh)); chuyen(c.lastElementChild, [{ opacity: 0 }, { opacity: 1 }], { duration: 360 }).then(() => { c.innerHTML = anh(t.kia) + anh(t.manh); });
  }
  const LECH = 'translate(-11px, -68px) rotate(-30deg) scale(.6)';
  async function loMat(o, mat = 'to', dien = true) { // mặt nạ bật lên rồi rơi ra sau đầu
    const na = o.e.querySelector('.mat-na'), dau = o.e.querySelector('.dau-that'), len = 'translate(-3px, -32px) rotate(-10deg)'; o.lo = true; dau.innerHTML = HINH.dau(o.that, mat) + (mat === 'to' ? HINH.moHoi : ''); dau.removeAttribute('opacity'); na.classList.add('roi');
    if (dien) await chuyen(na, [{ transform: 'none' }, { transform: len }], { duration: 200, easing: 'ease-out', fill: 'forwards' });
    dau.before(na); na.style.transform = LECH; if (dien) await chuyen(na, [{ transform: len }, { transform: LECH }], { duration: 340, easing: 'cubic-bezier(.3, 1.7, .6, 1)', fill: 'forwards' });
  }
  function sua() { veCho('sua'); bongBong(62, 62, 'Gâu!', 'gau'); return chuyen(cho, [0, -9, 0, -9, 0].map(y => ({ transform: `translateY(${y}px)` })), { duration: 460, easing: 'ease-in-out' }); }
  async function thuongXuong(o) { // khúc xương bay từ chỗ sói tới miệng chó
    const x = $('#bay-xuong'), [a, b] = o.cho; x.innerHTML = HINH.xuong(0, 0, .95); await chuyen(x, [{ transform: `translate(${a}px, ${b - 60}px) scale(.3)`, opacity: 0 }, { transform: `translate(${(a + 48) / 2}px, ${Math.min(b, 147) - 118}px) rotate(-200deg)`, opacity: 1, offset: .5 }, { transform: 'translate(48px, 104px) rotate(-360deg)', opacity: 1 }], { duration: 620, easing: 'ease-in-out' }); x.replaceChildren(); veCho('cuoi');
  }
  async function duoiSoi() { // sói bỏ chạy, chó đuổi theo ra khỏi sân
    const o = bay.find(b => b.that), d = $('#duoi'); $('#keu').replaceChildren(); if (itDong || !o) return; const [x, y] = o.cho, xa = 480 - x, BUOC = 8; $('#dan').append(o.e); cho.style.visibility = 'hidden'; d.innerHTML = HINH.choChay;
    bay.forEach(b => { if (b !== o) chuyen(b.e, [{ opacity: 1 }, { opacity: 1, offset: .6 }, { opacity: 0 }], { duration: 820, fill: 'forwards' }); }); chuyen(o.nhay, [...Array(BUOC + 1)].map((_, i) => ({ transform: `translate(${xa * i / BUOC}px, ${i % 2 ? -17 : 0}px)` })), { duration: 760, easing: 'ease-in', fill: 'forwards' });
    await chuyen(d, [{ transform: 'translate(48px, 147px)' }, { transform: `translate(${Math.max(90, x - 60)}px, ${y}px)`, offset: .45 }, { transform: `translate(470px, ${y}px)` }], { duration: 860, easing: 'ease-in', fill: 'forwards' }); d.replaceChildren(); cho.style.visibility = '';
  }

  // ───── Giọng đọc: bấm vào âm Trung, âm Nhật trong bảng thì nghe. Máy không có giọng thì bảng chỉ ghi chữ ─────
  const MAY = window.speechSynthesis, ma = l => l.toLowerCase().replaceAll('_', '-').replace('#', ''), hong = new Set(), TIENG = { trung: { ten: 'Trung', lang: 'zh-Latn' }, nhat: { ten: 'Nhật', lang: 'ja-Latn' } }; let dangDoc = null;
  const cua = { nhat: l => l.startsWith('ja'), trung: l => /^(zh|cmn)/.test(l) && !/-(hk|mo)\b|yue/.test(l) }, giongCo = t => (MAY?.getVoices() || []).filter(v => cua[t](ma(v.lang)));
  // Ưu tiên giọng phổ thông, giọng tự nhiên; né giọng địa phương và mấy giọng đùa của máy Mac
  const hang = v => (/^ja(-jp)?$|^(zh|cmn)-(hans-)?cn(-hans)?$/.test(ma(v.lang)) ? 4 : /-tw/.test(ma(v.lang)) ? 2 : 0) + (/natural|online|google|siri|premium|enhanced/i.test(v.name) ? 3 : 0) - (/eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley/i.test(v.name) ? 9 : 0);
  const giong = t => giongCo(t).filter(v => !hong.has(v.voiceURI)).sort((a, b) => hang(b) - hang(a))[0], hienGiong = () => document.querySelectorAll('.nghe-am').forEach(n => { n.disabled = !giongCo(n.dataset.t).length; });
  function ngungDoc() { const c = dangDoc; dangDoc = null; if (c) { clearTimeout(c.hen); c.n.classList.remove('dang-doc'); } if (MAY?.speaking || MAY?.pending) MAY.cancel(); }
  function docChu(n, w, thuLai) {
    if (dangDoc?.n === n) return; const t = n.dataset.t; if (!thuLai && !giong(t)) hong.clear(); const v = giong(t); if (!v) return; // đang tải đúng âm này thì cứ chờ: gọi lại là phải tải từ đầu
    const ban = MAY.speaking || MAY.pending; ngungDoc(); const c = dangDoc = { n, u: new SpeechSynthesisUtterance(t === 'nhat' ? w.kana : w.docTrung || w.chu) }, { u } = c, xong = im => { if (dangDoc !== c) return; ngungDoc(); if (im) { giongCo(t).forEach(x => { if (x === v || (!v.localService && !x.localService)) hong.add(x.voiceURI); }); docChu(n, w, true); } }; // một giọng qua mạng hỏng thì đổi sang giọng có sẵn trong máy
    u.voice = v; u.lang = v.lang; u.rate = .85; u.onstart = () => { clearTimeout(c.hen); c.hen = setTimeout(() => xong(false), 6000); }; u.onend = () => xong(false); u.onerror = e => xong(!/interrupted|canceled/.test(e.error)); n.classList.add('dang-doc');
    c.hen = setTimeout(() => { if (dangDoc !== c) return; MAY.speak(u); c.hen = setTimeout(() => xong(true), 12000); }, ban ? 90 : 0);
  }
  MAY?.addEventListener?.('voiceschanged', hienGiong); addEventListener('pagehide', ngungDoc);

  // ───── Điểm cao nhất từng màn, chỉ nhớ trên máy này ─────
  const KHO = 'lac-ho', luu = {};
  try { const cu = JSON.parse(localStorage.getItem(KHO)); MAN.forEach(m => { const d = cu?.[m.ma]; if (Number.isInteger(d) && d >= 0 && d <= m.dan.length) luu[m.ma] = d; }); } catch { /* máy chặn lưu thì chơi vẫn được, chỉ là không nhớ điểm */ }
  const ghiDiem = () => { const k = MAN[man].ma; luu[k] = Math.max(luu[k] ?? 0, diem); try { localStorage.setItem(KHO, JSON.stringify(luu)); } catch { /* như trên */ } };
  const chuaChoi = tu => MAN.map((_, i) => (tu + i) % MAN.length).find(k => luu[MAN[k].ma] === undefined);

  // ───── Trò chơi ─────
  // buoc: mo (vào màn) → toi (đàn mới đang ra sân) → hoi (chờ chọn) → xong (đã bắt được) → toi → … → het (xem kết quả)
  // ds: các câu của lượt, mỗi câu { h: họ, soi, chu: năm chữ đã xáo }; lo: câu chọn nhầm, cuối màn hỏi lại bằng con sói khác; lanDau: câu này chưa nhầm lần nào; phien: đổi số là mọi hiệu ứng còn dở của câu cũ tự bỏ
  const loi = $('#loi'), tiep = $('#tiep'), nutLai = $('#lai'), nutKeu = $('#nut-keu'), bang = $('#bang-dan'), cachChoi = $('#cach-choi'), so = $('#bo-anh');
  let man = 0, ds = [], cau = 0, diem = 0, lo = [], ketSoi = [], hoiLai = false, lanDau = true, buoc = 'mo', phien = 0;
  const lapCau = (h, moi, tranh) => { const con = (moi ? h.con : xao(h.con)).slice(0, 4), soi = moi ? h.soi[0] : xao(h.soi.filter(x => x !== tranh))[0]; return { h, soi, chu: xao([...con, soi]) }; };
  const datLoi = (ten, thu, noi) => { $('#cau-hoi').innerHTML = ten; $('#thu-tu').textContent = thu; loi.innerHTML = noi; };

  function veMan() { $('#ds-man').innerHTML = MAN.map((m, k) => `<li><button type="button" data-man="${k}"${k === man ? ' aria-current="true"' : ''}>${HINH.bia(m.bia, NEN_BIA[m.nen])}<span><span class="ten"><small>Màn ${k + 1}</small><b>${m.ten}</b></span><span class="ra">${luu[m.ma] === undefined ? 'Chưa chơi' : `Bắt trúng ngay ${luu[m.ma]}/${m.dan.length}`}</span></span></button></li>`).join(''); }
  async function toCa(p) { for (const o of bay) { toMau(o); await ngu(0); if (p !== phien) return; } }
  function moMan(k) { // vào màn: ba con cừu và con sói đã lộ mặt làm ví dụ
    const p = ++phien, m = MAN[k], { loai, con, soi } = m.mau; ngungDoc(); man = k; buoc = 'mo'; diem = 0; an(nutCon, nutKeu, nutLai, bang, so); hien(tiep, cachChoi); $('#giay').replaceChildren(); $('#duoi').replaceChildren(); cho.style.visibility = ''; $('#diem').classList.remove('hien'); $('#nen').innerHTML = HINH.nen(m.nen); veMan(); veCho('sua'); $('#ten-man').textContent = `Màn ${k + 1}/${MAN.length}`;
    veDan([...con.map((w, i) => ({ w, loai, cho: CHO[2 + i] })), { w: soi, loai, that: 'soi', cho: [216, 147] }]); loMat(bay[3], 'gian', false); bay.forEach(keu); toCa(p);
    datLoi(m.ten, '', to(m.mo)); tiep.textContent = 'Bắt đầu tìm sói'; san.setAttribute('aria-label', `Ví dụ: ba con cừu đeo chữ ${con.map(w => `${w.chu} ${w.viet}`).join(', ')}. Con sói vừa tháo mặt nạ cừu đeo chữ ${soi.chu} ${soi.viet}.`);
  }
  function batDau() { // lần đầu dùng chữ quen trước, chơi lại thì đổi chữ, đổi sói
    const moi = luu[MAN[man].ma] === undefined; ds = MAN[man].dan.map(h => lapCau(h, moi)); cau = diem = 0; lo = []; ketSoi = []; hoiLai = false; an(nutLai, so); $('#giay').replaceChildren(); datCau();
  }
  async function datCau() {
    const p = ++phien, c = ds[cau], { h } = c, that = h.that || 'soi', cu = buoc === 'xong'; ngungDoc(); buoc = 'toi'; lanDau = true; an(tiep, bang, nutCon); hien(nutKeu, cachChoi); nutKeu.setAttribute('aria-disabled', true); ghiXuong(); $('#diem').classList.add('hien');
    datLoi(`Con nào là ${CON[that]}?`, hoiLai ? `Tìm lại ${cau + 1}/${ds.length}` : `Đàn ${cau + 1}/${ds.length}`, to(hoiLai && !cau ? `Có con quay lại, đeo chữ khác. ${c.soi.nhac || h.nhac}` : c.soi.nhac || h.nhac)); if (cu) await duoiSoi(); if (p !== phien) return;
    veCho('mo'); veDan(c.chu.map((w, i) => ({ w, loai: h.loai, that: w === c.soi ? that : '', cho: CHO[i] }))); san.setAttribute('aria-label', `Một đàn ${h.goi} năm con, mỗi con đeo một bảng chữ. Con chó ngồi canh bên trái.`);
    nutCon.innerHTML = bay.map((o, i) => `<button type="button" data-i="${i}" style="left:${(o.cho[0] - 55) / 4}%;top:${(o.cho[1] - 140) / 3.14}%"><span class="an">Con thứ ${i + 1}, chữ <span lang="zh-Hant">${o.w.chu}</span></span></button>`).join(''); hien(nutCon); buoc = 'hoi'; nutKeu.removeAttribute('aria-disabled');
    bay.forEach((o, i) => chuyen(o.nhay, [{ transform: 'translateY(26px) scale(.7)', opacity: 0 }, { transform: 'translateY(-9px) scale(1.02)', opacity: 1, offset: .65 }, { transform: 'none', opacity: 1 }], { duration: 360, delay: i * 70, easing: 'ease-out', fill: 'backwards' }));
    nutCon.children[0].focus({ preventScroll: true }); if ([san, nutKeu].some(e => e.getBoundingClientRect().bottom > innerHeight) || $('.lac').getBoundingClientRect().top < 0) cuon($('.lac'), 'start'); // thấy trọn cả đàn và nút cho kêu
    await ngu(700); for (const o of bay) { if (p !== phien) return; anhMau(o.w, o.that); await ngu(60); } // đo sẵn trong lúc người chơi còn đang nhìn, tới lúc bắt được thì lên màu ngay
  }
  async function caDanKeu() {
    if (buoc !== 'hoi' || nutKeu.matches('[aria-disabled]')) return; const p = phien; nutKeu.setAttribute('aria-disabled', true); loi.innerHTML = 'Bạn đọc thử tiếng kêu của từng con. Con nào lạc giọng?';
    for (const o of bay) { keu(o); nhun(o, 9); await ngu(itDong ? 0 : 200); if (p !== phien) return; }
  }
  function nham(i) { // con thật mà bị nghi: nó giận, kêu cho nghe, mảnh chung sáng lên
    const o = bay[i], { h } = ds[cau], n = nutCon.children[i]; if (lanDau && !hoiLai) lo.push(ds[cau]); lanDau = false; n.setAttribute('aria-disabled', true); keu(o); toMau(o); doiDau(o, 'gian'); chuyen(o.nhay, [0, -6, 6, -5, 5, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 420 });
    chuyen(cho, [0, -7, 7, -5, 0].map(a => ({ transform: `rotate(${a}deg)` })), { duration: 520, easing: 'ease-in-out' }); loi.innerHTML = to(`${o.w.chu} có {${h.goc}}, kêu {${o.w.viet}}: đúng là ${h.goi} thật. Bạn tìm lại nhé.`);
  }
  function veBang({ h, soi, chu }) { // bảng âm: bốn con trong họ trước, con lạc ở cuối
    const LOA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z" fill="currentColor"/><path d="M15 9a4.2 4.2 0 0 1 0 6M17.5 6.5a7.7 7.7 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>', hang = [...h.con.filter(w => chu.includes(w)), soi];
    bang.innerHTML = `<caption class="an">Âm đọc của năm chữ</caption><thead><tr><th scope="col">Chữ</th><th scope="col">Việt</th><th scope="col">Trung</th><th scope="col">Nhật</th></tr></thead><tbody>${hang.map(w => `<tr${w === soi ? ' class="con-lac"' : ''}><th scope="row"><span class="han chu-mau" lang="zh-Hant">${w.chu}</span></th><td><b>${w.viet}</b><small>${w.nghia}</small></td>${['trung', 'nhat'].map(t => `<td><button type="button" class="nghe-am" data-chu="${w.chu}" data-t="${t}" aria-label="Nghe tiếng ${TIENG[t].ten}: ${w[t]}">${LOA}<b lang="${TIENG[t].lang}">${w[t]}</b></button></td>`).join('')}</tr>`).join('')}</tbody>`; hienGiong();
    return async p => { for (const [i, w] of hang.entries()) { const t = anhMau(w, w === soi), e = bang.rows[i + 1].querySelector('.chu-mau'); if (t) { e.style.backgroundImage = `url(${t.manh}), url(${t.kia})`; e.classList.add('co-anh'); } else e.classList.add(w === soi ? 'cam' : 'tim'); await ngu(0); if (p !== phien) return; } };
  }
  async function trung(i) {
    const p = ++phien, o = bay[i], c = ds[cau], { h } = c, ngay = lanDau && !hoiLai, cuoi = cau === ds.length - 1, coTro = nutCon.contains(document.activeElement), ten = CON[o.that]; buoc = 'xong'; diem += ngay; if (!hoiLai) ketSoi.push({ w: o.w, loai: h.loai, that: o.that, ngay }); an(nutCon, nutKeu, cachChoi);
    datLoi(`${han(o.w.chu)} <b class="c">${o.w.viet}</b> là ${ten}!`, $('#thu-tu').textContent, `<i>“${h.noi}”</i> ${to(o.w.vi)}<span class="dong">${to(`Nhớ họ này: ${h.nho}`)}${lanDau || hoiLai ? '' : ` Lát nữa ${ten} quay lại đàn này.`}</span>`); tiep.textContent = !cuoi ? 'Đàn tiếp theo' : !hoiLai && lo.length ? `Tìm lại ${lo.length} đàn vừa lỡ` : 'Xem kết quả';
    const toBang = veBang(c); hien(tiep, bang); if (coTro) tiep.focus({ preventScroll: true }); cuon(tiep, 'nearest'); san.setAttribute('aria-label', `Con ${ten} bị tháo mặt nạ ${h.goi}, bảng của nó ghi chữ ${o.w.chu}. Con chó sủa, mấy con ${h.goi} thật cười.`);
    $('#keu').replaceChildren(); sua(); const mo = loMat(o); bay.forEach((b, k) => { b.daKeu = false; keu(b); if (b !== o) { doiDau(b, 'cuoi'); nhun(b, 13, k * 60); } }); toMau(o); await toCa(p); if (p !== phien) return; await toBang(p); await mo; if (p !== phien) return; if (ngay) { await thuongXuong(o); if (p !== phien) return; ghiXuong(); } else veCho('cuoi');
  }
  nutCon.onclick = e => { const n = e.target.closest('button'); if (!n || buoc !== 'hoi' || n.matches('[aria-disabled]')) return; const i = +n.dataset.i; if (bay[i].that) trung(i); else nham(i); };
  for (const [ev, bat] of [['pointerover', true], ['pointerout', false], ['focusin', true], ['focusout', false]]) nutCon.addEventListener(ev, e => { const n = e.target.closest('button'); if (n && e.pointerType !== 'touch') bay[n.dataset.i]?.e.classList.toggle('ngo', bat); });
  nutKeu.onclick = caDanKeu; bang.onclick = e => { const n = e.target.closest('.nghe-am'); if (n) docChu(n, ds[cau].chu.find(w => w.chu === n.dataset.chu)); };

  function ketQua() {
    const p = ++phien, m = MAN[man], n = m.dan.length; ngungDoc(); buoc = 'het'; ghiDiem(); veMan(); an(nutCon, nutKeu, bang, cachChoi); const ke = chuaChoi(man + 1), sau = ke ?? (man + 1) % MAN.length;
    veDan(ketSoi.map((k, i) => ({ ...k, cho: CHO_KET[i] }))); bay.forEach(o => { loMat(o, o.ngay ? 'buon' : 'cuoi', false); }); toCa(p); veCho('cuoi'); ghiXuong();
    datLoi(`Bắt trúng ngay ${diem}/${n} con`, '', `${diem ? `Chó được thưởng ${diem} khúc xương. ` : ''}${diem < n ? 'Con nào cười là con lừa được bạn lúc đầu. ' : ''}${to(m.ket)}${ke === undefined ? ' <b>Bạn đã đi hết ba màn.</b>' : ''}`); san.setAttribute('aria-label', `${n} con bị bắt đứng thành hai hàng, đeo chữ ${ketSoi.map(k => `${k.w.chu} ${k.w.viet}`).join(', ')}. Con chó vẫy đuôi, có ${diem} khúc xương.`);
    tiep.dataset.man = sau; tiep.textContent = `Sang màn ${sau + 1}: ${MAN[sau].ten}`; hien(tiep, nutLai);
    const kd = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''), ke2 = ws => ws.map(w => `<span class="cap-am">${han(w.chu)} ${w.viet}</span>`).join(' '); // tên trang của họ: âm bỏ dấu và mã chữ
    $('#bo-anh ul').innerHTML = m.dan.map(h => `<li><div class="anh">${HINH.anh(h.loai, 'cuoi', NEN_BIA[m.nen])}</div><div class="ke"><h3>${han(h.goc)} ${h.viet}: đàn ${h.goi}</h3><p class="ca-ho">${ke2(h.con)}</p><p>${to(h.nho)}</p><p class="gia">${h.that ? 'Cừu đi lạc' : 'Sói hay giả'}: ${ke2(h.soi)}</p><p><a href="../goc-am/${kd(h.viet)}-${h.goc.codePointAt(0).toString(16)}.html">Xem cả họ ${han(h.goc)}</a></p></div></li>`).join(''); hien(so); cuon($('.lac'), 'start');
    if (!itDong) { const MAU = ['#d9f26c', '#f6b93b', '#ee5068', '#573ab6', '#4fb0e6', '#177245']; $('#giay').innerHTML = [...Array(34)].map((_, i) => `<rect class="giay" x="${(Math.random() * 390).toFixed(0)}" y="${-14 - Math.random() * 30 | 0}" width="7" height="10" rx="1.5" fill="${MAU[i % 6]}" style="animation-delay:${(Math.random() * .7).toFixed(2)}s"/>`).join(''); }
  }
  const sangMan = k => { moMan(k); $('.doan-dau').scrollIntoView({ block: 'start' }); tiep.focus({ preventScroll: true }); };
  tiep.onclick = () => {
    if (buoc === 'mo') return batDau(); if (buoc === 'het') return sangMan(+tiep.dataset.man); if (buoc !== 'xong') return;
    if (cau < ds.length - 1) { cau++; datCau(); } else if (!hoiLai && lo.length) { ds = xao(lo).map(c => lapCau(c.h, false, c.soi)); lo = []; cau = 0; hoiLai = true; datCau(); } else ketQua();
  };
  nutLai.onclick = batDau; $('#ds-man').onclick = e => { const n = e.target.closest('button'); if (n) sangMan(+n.dataset.man); };
  moMan(chuaChoi(0) ?? 0);
})();
