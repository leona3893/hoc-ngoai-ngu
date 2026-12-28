// Trò nghe đoán từ: con vẹt nói một từ tiếng Nhật hoặc tiếng Trung, người chơi nhận ra từ Hán Việt tương ứng.
// Tiếng nói lấy từ giọng đọc có sẵn của trình duyệt. Máy không có giọng thì vẹt viết âm ra, vẫn chơi được.
// Từ của ba màn ở tu.js, hình ở hinh.js. Khung trang do build.mjs dựng.
(() => {
  const $ = s => document.querySelector(s), itDong = matchMedia('(prefers-reduced-motion: reduce)').matches, tron = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]), ngu = ms => new Promise(r => setTimeout(r, ms));
  const han = s => s.replace(/\p{Script=Han}+/gu, m => `<span class="han" lang="zh-Hant">${m}</span>`), to = s => han(s).replace(/\{([^}]+)\}/g, '<b class="a">$1</b>'); // {…} là âm đọc
  const chuyen = (e, khung, o) => itDong || !e.animate ? Promise.resolve() : new Promise(r => { const a = e.animate(khung, o); a.onfinish = a.oncancel = r; });
  const TIENG = { nhat: { ten: 'tiếng Nhật', ngan: 'Nhật', lang: 'ja-Latn' }, trung: { ten: 'tiếng Trung', ngan: 'Trung', lang: 'zh-Latn' } }, kia = t => t === 'nhat' ? 'trung' : 'nhat';
  const TU = new Map(MAN.flatMap(m => m.tu.map(w => [w.chu, w]))), am = (w, t) => w[t].replaceAll(' ', ''), goi = w => w.viet + (w.goi ? ` (${w.goi})` : '');

  // ───── Sân khấu: vẹt đậu bên trái, bong bóng thoại bên phải, bảng gỗ treo dưới bong bóng ─────
  const san = $('#san'), COT = [30, 50, 74, 56, 82, 46, 28];
  san.innerHTML = `<defs><clipPath id="goc-anh"><rect width="120" height="100" rx="11"/></clipPath></defs><g id="nen"></g><g transform="translate(78 206)"><g id="vet"></g><g id="phi" fill="#fff" opacity="0"><circle cx="-34" cy="-150" r="7"/><circle cx="-43" cy="-161" r="5"/><circle cx="38" cy="-150" r="7"/><circle cx="47" cy="-161" r="5"/></g></g>
    <text id="hoi-cham" x="130" y="52" opacity="0">?</text><g id="bang"></g>
    <g id="bong"><path d="M190,14 H372 C382,14 388,20 388,30 V134 C388,144 382,150 372,150 H190 C180,150 174,144 174,134 V126 L150,116 L174,104 V30 C174,20 180,14 190,14Z" fill="#fff" stroke="#dfe8df" stroke-width="2"/><g id="song">${COT.map((h, i) => `<rect x="${277 + (i - 3) * 16}" y="${82 - h / 2}" width="8" height="${h}" rx="4" style="animation-delay:-${(i * .37 % 1).toFixed(2)}s"/>`).join('')}</g><text id="chu-noi" x="281" y="122"></text><g id="trong-bong"></g><rect id="cho-anh" x="206" y="19.5" width="150" height="125" fill="none"/></g>
    <g id="diem"><rect x="92" y="232" width="56" height="28" rx="14" fill="#fff"/><g id="ot-diem"></g><text x="129" y="252">0</text></g><g id="ot-bay" opacity="0"></g><g id="giay"></g><rect id="suong" x="-20" y="-20" width="440" height="310" fill="#fff" opacity="0"/>`;
  const vet = $('#vet'), bong = $('#bong'), chuNoi = $('#chu-noi'); $('#ot-diem').innerHTML = HINH.ot(110, 246, .62);
  let noiDau = '', noiToi = ''; const matVet = m => { vet.querySelector('.mi').innerHTML = HINH.mi(m); }, veNoi = t => { if (t !== noiDau) { noiDau = t; $('#nen').innerHTML = HINH.nen(t); vet.innerHTML = HINH.vet(t); } else matVet('mo'); };
  async function doiNoi(t) { // sang nước khác: sương trắng phủ lên, tan ra thì vẹt đã ở nơi mới
    noiToi = t; if (t === noiDau) return matVet('mo'); if (itDong || !noiDau) return veNoi(t); const s = $('#suong');
    await chuyen(s, [{ opacity: 0 }, { opacity: 1 }], { duration: 170, easing: 'ease-in', fill: 'forwards' }); veNoi(noiToi); await chuyen(s, [{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: 'ease-out', fill: 'forwards' });
  }
  const xoay = (e, goc, ms) => chuyen(e, goc.map(a => ({ transform: `rotate(${a}deg)` })), { duration: ms, easing: 'ease-in-out' });
  function vayCanh() { matVet('cuoi'); xoay(vet.querySelector('.canh'), [0, 96, 34, 96, 34, 90, 0], 900); chuyen(vet, [0, -18, 0, -11, 0].map(y => ({ transform: `translateY(${y}px)` })), { duration: 900, easing: 'ease-in-out' }); }
  function ngoNgang() { matVet('to'); vet.querySelectorAll('.dau').forEach(d => xoay(d, [0, -17, -17, 0], 1200)); chuyen($('#hoi-cham'), [{ transform: 'translateY(12px)', opacity: 0 }, { transform: 'none', opacity: 1, offset: .2 }, { transform: 'none', opacity: 1, offset: .8 }, { transform: 'translateY(-10px)', opacity: 0 }], { duration: 1200, easing: 'ease-out' }); }
  async function anOt() { // thưởng ớt: trái ớt bay vào mỏ, vẹt nhai rồi xì khói
    const o = $('#ot-bay'); o.innerHTML = HINH.ot(0, 0, 1.15); await chuyen(o, [{ transform: 'translate(262px, 214px) rotate(0deg)', opacity: 1 }, { transform: 'translate(196px, 116px) rotate(-120deg)', opacity: 1, offset: .5 }, { transform: 'translate(134px, 124px) rotate(-250deg) scale(.6)', opacity: 1 }], { duration: 560, easing: 'ease-in-out' });
    chuyen($('#phi'), [{ transform: 'translateY(8px)', opacity: 0 }, { transform: 'none', opacity: .95, offset: .35 }, { transform: 'translateY(-14px)', opacity: 0 }], { duration: 900, delay: 260, easing: 'ease-out' }); return xoay(vet.querySelector('.mo-duoi'), [0, 20, 0, 18, 0, 14, 0], 620);
  }
  const ghiOt = () => { $('#diem text').textContent = diem; };

  // ───── Giọng đọc ─────
  const MAY = window.speechSynthesis, ma = l => l.toLowerCase().replaceAll('_', '-').replace('#', ''), hong = new Set(); let luotNoi = 0, cauDoc = null, dangTai = '', goiY = '', treLau = false;
  const cua = { nhat: l => l.startsWith('ja'), trung: l => /^(zh|cmn)/.test(l) && !/-(hk|mo)\b|yue/.test(l) }, giongCo = t => (MAY?.getVoices() || []).filter(v => cua[t](ma(v.lang)));
  // Ưu tiên giọng phổ thông, giọng tự nhiên; né giọng địa phương và mấy giọng đùa của máy Mac
  const hang = v => (/^ja(-jp)?$|^(zh|cmn)-(hans-)?cn(-hans)?$/.test(ma(v.lang)) ? 4 : /-tw/.test(ma(v.lang)) ? 2 : 0) + (/natural|online|google|siri|premium|enhanced/i.test(v.name) ? 3 : 0) - (/eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley/i.test(v.name) ? 9 : 0);
  const giong = t => giongCo(t).filter(v => !hong.has(v.voiceURI)).sort((a, b) => hang(b) - hang(a))[0];
  const chuDoc = (w, t) => t === 'nhat' ? w.kana || w.nhatViet || w.chu : w.trungViet || w.chu;
  const trangThai = tt => { bong.dataset.tt = tt; vet.classList.toggle('dang-noi', tt === 'noi'); };
  function treTieng(muc) { // 0: đã lên tiếng; 1: chờ hơi lâu thì báo một câu; 2: lâu quá thì viết âm ra cho chơi trước
    if (buoc !== 'hoi' || !lanDau) return; if (muc === 2) { treLau = true; hienNut(); }
    loi.textContent = [goiY, 'Giọng đọc đang tải, lần đầu hơi lâu một chút.', 'Giọng đọc tải lâu quá, nên vẹt viết âm ra trước cho bạn đoán.'][muc];
  }
  function phat(v, chu, cham) { // trả về 'xong'; 'im' khi máy không ra tiếng; 'cat' khi bị câu khác chen vào
    return new Promise(tra => {
      const u = new SpeechSynthesisUtterance(chu), hen = [], sau = (ms, viec) => hen.push(setTimeout(viec, ms)), boHen = () => hen.splice(0).forEach(clearTimeout); let roi = false;
      const het = kq => { if (roi) return; roi = true; boHen(); tra(kq); }; cauDoc = { u, het }; // giữ u lại, không thì có trình duyệt dọn mất rồi không báo lúc đọc xong
      u.voice = v; u.lang = v.lang; u.rate = cham ? .55 : .9; u.onend = () => het('xong'); u.onerror = e => het(/interrupted|canceled/.test(e.error) ? 'cat' : 'im');
      u.onstart = () => { if (roi) return; boHen(); dangTai = ''; trangThai('noi'); treTieng(0); sau(9000, () => { MAY.cancel(); het('xong'); }); };
      sau(1800, () => treTieng(1)); sau(5500, () => treTieng(2)); sau(14000, () => { MAY.cancel(); het('im'); }); trangThai('cho'); // giọng qua mạng, lần đầu gọi có khi mất cả chục giây
      if (MAY.speaking || MAY.pending) { MAY.cancel(); sau(90, () => MAY.speak(u)); } else MAY.speak(u);
    });
  }
  function ngungNoi() { luotNoi++; dangTai = ''; cauDoc?.het('cat'); cauDoc = null; if (MAY?.speaking || MAY?.pending) MAY.cancel(); trangThai(''); document.querySelectorAll('.dang-doc').forEach(e => e.classList.remove('dang-doc')); }
  const doiGiong = () => new Promise(r => { MAY.addEventListener?.('voiceschanged', r, { once: true }); setTimeout(r, 1500); });
  async function vetNoi(ds, cham, lai) { // nói lần lượt từng [từ, tiếng, thẻ sáng lên khi vẹt nói từ đó]; bấm gì khác thì câu đang nói dừng lại
    const can = ds.map(([w, t]) => w.chu + t) + !!cham; if (lai && can === dangTai) return; // bấm nghe lại đúng câu đang tải thì cứ chờ tiếp: gọi lại là phải tải từ đầu, bấm hoài sẽ không bao giờ nghe được
    ngungNoi(); dangTai = can; const luot = luotNoi, bo = () => luot !== luotNoi;
    if (MAY && !MAY.getVoices().length) { trangThai('cho'); await doiGiong(); if (bo()) return; hienNut(); }
    for (const [i, [w, t, the]] of ds.entries()) {
      if (i) { await ngu(280); if (bo()) return; }
      if (buoc === 'hoi') { chuNoi.textContent = am(w, t); chuNoi.setAttribute('lang', TIENG[t].lang); } the?.classList.add('dang-doc');
      let kq = 'im', v;
      while (kq === 'im' && (v = giong(t))) { // một giọng qua mạng hỏng thì coi như cả nhóm qua mạng hỏng, chuyển sang giọng có sẵn trong máy
        kq = await phat(v, chuDoc(w, t), cham); if (bo()) return; if (kq === 'im') giongCo(t).forEach(x => { if (x === v || (!v.localService && !x.localService)) hong.add(x.voiceURI); });
      }
      dangTai = ''; if (kq === 'im') { hienNut(); if (buoc === 'hoi' && lanDau) loi.textContent = baoIm(); trangThai('noi'); await ngu(900); if (bo()) return; } // không có tiếng thì vẹt vẫn nhép miệng
      trangThai(''); the?.classList.remove('dang-doc');
    }
  }
  const baoIm = () => giongCo(tieng).length ? 'Giọng đọc chưa lên tiếng, nên vẹt viết âm ra cho bạn đoán. Giọng này thường cần mạng, bạn xem lại mạng rồi bấm Nghe lại.' : `Trình duyệt này không có giọng đọc ${TIENG[tieng].ten}, nên vẹt viết âm ra cho bạn đoán. Muốn nghe tiếng, bạn mở trang này bằng Chrome hoặc Edge nhé.`;

  // ───── Điểm cao nhất từng màn, từng tiếng, chỉ nhớ trên máy này ─────
  const KHO = 'nghe-tu', luu = {}, khoa = (k, t) => `${MAN[k].ma}-${t}`;
  try { const cu = JSON.parse(localStorage.getItem(KHO)); MAN.forEach((m, k) => { for (const t in TIENG) { const d = cu?.[khoa(k, t)]; if (Number.isInteger(d) && d >= 0 && d <= m.tu.length) luu[khoa(k, t)] = d; } }); } catch { /* máy chặn lưu thì chơi vẫn được, chỉ là không nhớ điểm */ }
  const ghiDiem = () => { const c = khoa(man, tieng); luu[c] = Math.max(luu[c] ?? 0, diem); try { localStorage.setItem(KHO, JSON.stringify(luu)); } catch { /* như trên */ } };
  const chuaNghe = (tu, t) => MAN.map((_, i) => (tu + i) % MAN.length).find(k => t ? luu[khoa(k, t)] === undefined : Object.keys(TIENG).every(x => luu[khoa(k, x)] === undefined));

  // ───── Trò chơi ─────
  // buoc: mo (chọn tiếng) → hoi (đang chờ chọn thẻ) → xong (đã trúng) → … → het (xem kết quả)
  // ds: các từ hỏi của lượt; lo: từ chọn sai lần đầu, cuối màn hỏi lại; lanDau: câu này chưa sai lần nào; phien: đổi số là mọi hiệu ứng còn dở của câu cũ tự bỏ
  const the = $('#the-tu'), nutNghe = $('#nut-nghe'), loi = $('#loi'), tiep = $('#tiep'), nutKia = $('#tieng-kia'), chonTieng = $('#chon-tieng'), bangAm = $('#ba-am'), oAm = [...bangAm.children];
  let man = 0, tieng = 'nhat', ds = [], cau = 0, diem = 0, lo = [], hoiLai = false, lanDau = true, buoc = 'mo', xemChu = false, phien = 0;
  const dich = () => ds[cau], cuon = (e, block) => e.scrollIntoView({ block, behavior: itDong ? 'auto' : 'smooth' });
  const an = (...e) => e.forEach(x => { x.hidden = true; }), hien = (...e) => e.forEach(x => { x.hidden = false; });
  function hienNut() { // nút nghe chỉ hiện khi máy có giọng; không có giọng thì chữ luôn hiện
    const co = !!giongCo(tieng).length, im = !giong(tieng); nutNghe.hidden = buoc !== 'hoi' || !co; bong.classList.toggle('co-chu', buoc === 'hoi' && (xemChu || treLau || !lanDau || im)); bong.classList.toggle('khong-tieng', buoc !== 'hoi' || !co);
    $('#xem-chu').setAttribute('aria-pressed', xemChu); $('#diem').classList.toggle('hien', buoc === 'hoi' || buoc === 'xong'); oAm.slice(1).forEach((o, i) => { o.querySelector('.loa').hidden = !giongCo(i ? 'nhat' : 'trung').length; }); document.querySelectorAll('#bo-anh button').forEach(n => { n.disabled = !giongCo(n.dataset.t).length; });
  }
  MAY?.addEventListener?.('voiceschanged', hienNut); addEventListener('pagehide', () => MAY?.cancel());

  function veMan() {
    const nghe = k => { const co = Object.keys(TIENG).filter(t => luu[khoa(k, t)] !== undefined); return co.length ? Object.keys(TIENG).map(t => `<span>${TIENG[t].ngan} ${co.includes(t) ? `${luu[khoa(k, t)]}/${MAN[k].tu.length}` : 'chưa nghe'}</span>`).join('') : 'Chưa nghe'; };
    $('#ds-man').innerHTML = MAN.map((m, k) => `<li><button type="button" data-man="${k}"${k === man ? ' aria-current="true"' : ''}>${HINH.anh(m.bia)}<span><span class="ten"><small>Màn ${k + 1}</small><b>${m.ten}</b></span><span class="ra">${nghe(k)}</span></span></button></li>`).join('');
  }
  const doiBong = s => { $('#trong-bong').innerHTML = s; };
  function moMan(k) { // vào màn: vẹt về nhà đội nón lá, chờ người chơi chọn tiếng
    phien++; ngungNoi(); man = k; buoc = 'mo'; diem = 0; const m = MAN[k]; $('.nghe').classList.add('chao'); an(the, tiep, nutKia, bangAm, $('#bo-anh')); hien(chonTieng); $('#bang').replaceChildren(); $('#giay').replaceChildren(); chuNoi.textContent = ''; doiNoi('viet'); veMan(); hienNut(); $('#ten-man').textContent = `Màn ${k + 1}/${MAN.length}`;
    doiBong(['nhat', 'trung', 'viet'].map((t, i) => `<text class="nhan" x="234" y="${52 + i * 38}">${t === 'viet' ? 'Việt' : TIENG[t].ngan}</text><text class="mau" x="246" y="${53 + i * 38}" lang="${TIENG[t]?.lang || 'vi'}">${t === 'viet' ? m.mau.viet : am(m.mau, t)}</text>`).join(''));
    $('#thu-tu').textContent = ''; $('#cau-hoi').textContent = m.ten; loi.innerHTML = to(m.mo); san.setAttribute('aria-label', `Con vẹt đỏ đội nón lá đậu trên cành. Nó ví dụ: tiếng Nhật ${am(m.mau, 'nhat')}, tiếng Trung ${am(m.mau, 'trung')}, tiếng Việt ${m.mau.viet}.`);
    chonTieng.innerHTML = Object.keys(TIENG).map(t => `<button type="button" data-t="${t}">${HINH.noi(t)}<span><b>${TIENG[t].ten.replace('t', 'T')}</b><small>${luu[khoa(k, t)] === undefined ? 'Chưa nghe' : `Trúng ngay ${luu[khoa(k, t)]}/${m.tu.length}`}</small></span></button>`).join('');
  }
  function batDau(t) { // lần đầu hỏi theo thứ tự dễ tới khó, chơi lại thì xáo lên
    tieng = t; const m = MAN[man], moi = Object.keys(TIENG).every(x => luu[khoa(man, x)] === undefined); ds = moi ? [...m.tu] : tron(m.tu); cau = diem = 0; lo = []; hoiLai = false; $('.nghe').classList.remove('chao'); an(chonTieng, nutKia, $('#bo-anh')); $('#giay').replaceChildren(); datCau(); doiNoi(t); veMan();
  }
  function datCau() {
    phien++; const w = dich(), im = !giong(tieng); buoc = 'hoi'; lanDau = true; treLau = false; doiBong(''); $('#bang').replaceChildren(); matVet('mo'); ghiOt(); an(tiep, bangAm); hien(the); hienNut(); $('#cau-hoi').textContent = `Từ ${TIENG[tieng].ten} này là gì?`; $('#thu-tu').textContent = hoiLai ? `Nghe lại ${cau + 1}/${ds.length}` : `Từ ${cau + 1}/${ds.length}`;
    san.setAttribute('aria-label', `Con vẹt đậu trên cành, đang nói một từ ${TIENG[tieng].ten}.`); goiY = loi.textContent = cau ? '' : im && MAY?.getVoices().length !== 0 ? baoIm() : hoiLai ? 'Mấy từ lúc nãy bạn chọn chưa trúng, vẹt nói lại lần nữa nhé.' : 'Bấm Nghe lại bao nhiêu lần cũng được. Chưa ra thì bấm Chậm, hoặc Xem chữ.';
    the.innerHTML = tron([w, ...w.lac.map(c => TU.get(c))]).map(x => `<button type="button" data-chu="${x.chu}">${HINH.anh(x.chu)}<b>${x.viet}</b><small>${x.goi || ''}</small></button>`).join('');
    [...the.children].forEach((n, i) => chuyen(n, [{ transform: 'scale(.6)', opacity: 0 }, { transform: 'scale(1.04)', opacity: 1, offset: .7 }, { transform: 'scale(1)', opacity: 1 }], { duration: 300, delay: i * 60, easing: 'ease-out', fill: 'backwards' }));
    vetNoi([[w, tieng]]); the.children[0].focus({ preventScroll: true }); if (loi.getBoundingClientRect().bottom > innerHeight || $('.nghe').getBoundingClientRect().top < 0) cuon($('.nghe'), 'start');
  }
  async function bayAnh(n) { // ảnh trên thẻ bay lên bong bóng
    if (itDong) return; const a = n.querySelector('svg'), r = a.getBoundingClientRect(), o = a.cloneNode(true); o.classList.add('bay-anh'); o.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; document.body.append(o); an(the);
    const b = $('#cho-anh').getBoundingClientRect(), di = (x, y, k) => ({ transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${k.toFixed(3)})` }), dx = b.left - r.left, dy = b.top - r.top, k = b.width / r.width;
    await chuyen(o, [di(0, 0, 1), di(dx * .5, dy * .5 - 24, 1 + (k - 1) * .5), di(dx, dy, k)], { duration: 460, easing: 'ease-in-out', fill: 'forwards' }); o.remove();
  }
  function treoBang(w) { // mỗi chữ một bảng gỗ: tiếng Việt, chữ Hán, tiếng vẹt vừa nói
    const v = w.viet.split(' '), n = w[tieng].split(' '), x0 = 281 - (v.length - 1) * 52;
    $('#bang').innerHTML = [...w.chu].map((c, i) => `<g transform="translate(${x0 + i * 104} 148)"><g class="tam-go"><path d="M-26,0 V16 M26,0 V16" stroke="#8a6238" stroke-width="3"/><rect x="-46" y="13" width="92" height="101" rx="11" fill="#fdf0d0" stroke="#a8794a" stroke-width="3"/><text y="34" lang="vi">${v[i]}</text><text class="han" y="78" lang="zh-Hant">${c}</text><text class="am" y="104" lang="${TIENG[tieng].lang}">${n[i]}</text></g></g>`).join('');
    document.querySelectorAll('.tam-go').forEach((e, i) => chuyen(e, [{ transform: 'translateY(-46px) rotate(0deg)', opacity: 0 }, { transform: 'translateY(4px) rotate(4deg)', opacity: 1, offset: .5 }, { transform: 'rotate(-3deg)', opacity: 1, offset: .75 }, { transform: 'none', opacity: 1 }], { duration: 620, delay: i * 110, easing: 'ease-out', fill: 'backwards' }));
  }
  async function trung(n) {
    const w = dich(), p = ++phien, ngay = lanDau && !hoiLai, cuoi = cau === ds.length - 1, coTro = the.contains(document.activeElement); ngungNoi(); buoc = 'xong'; diem += ngay; chuNoi.textContent = ''; hienNut(); vayCanh();
    $('#cau-hoi').innerHTML = `<b class="a" lang="${TIENG[tieng].lang}">${am(w, tieng)}</b> là ${goi(w)}`; loi.innerHTML = `<b>Đúng rồi!</b> ${to(w.meo[tieng])}<span class="dong">${to(w.nho)}${lanDau || hoiLai ? '' : ' Lát nữa vẹt hỏi lại từ này.'}</span>`;
    oAm.forEach((o, i) => { o.querySelector('dd').innerHTML = w[['viet', 'trung', 'nhat'][i]].split(' ').map(x => `<b>${x}</b>`).join(' '); o.classList.toggle('dang-o', ['viet', 'trung', 'nhat'][i] === tieng); }); san.setAttribute('aria-label', `Con vẹt vỗ cánh. Bảng gỗ ghi chữ ${w.chu}, đọc là ${w.viet}, ${TIENG[tieng].ten} là ${am(w, tieng)}.`);
    tiep.textContent = !cuoi ? 'Từ tiếp theo' : !hoiLai && lo.length ? `Nghe lại ${lo.length} từ vừa lỡ` : 'Xem kết quả'; const bay = bayAnh(n); an(the); hien(tiep, bangAm); if (coTro) tiep.focus({ preventScroll: true });
    await bay; if (p !== phien) return; doiBong(`<g transform="translate(206 19.5) scale(1.25)" clip-path="url(#goc-anh)" class="tinh">${HINH.tranh(w.chu)}</g>`); treoBang(w); vetNoi([[w, tieng]]); cuon(tiep, 'nearest'); if (ngay) { await anOt(); if (p === phien) ghiOt(); }
  }
  function sai(n) { // vẹt đọc cho nghe từ vừa chọn, rồi nói lại từ đang hỏi
    const x = TU.get(n.dataset.chu), w = dich(); if (lanDau && !hoiLai) lo.push(w); lanDau = false; n.setAttribute('aria-disabled', true); n.querySelector('small').innerHTML = `<b class="a" lang="${TIENG[tieng].lang}">${am(x, tieng)}</b>`; hienNut(); ngoNgang();
    chuyen(n, [0, -6, 6, -4, 4, 0].map(d => ({ transform: `translateX(${d}px)` })), { duration: 380 }); loi.innerHTML = `Nếu là “${goi(x)}” thì vẹt nói <b class="a">${am(x, tieng)}</b>. Vẹt đang nói <b class="a">${am(w, tieng)}</b>, bạn chọn lại nhé.`; vetNoi([[x, tieng, n], [w, tieng]]);
  }
  the.onclick = e => { const n = e.target.closest('button'); if (!n || buoc !== 'hoi' || n.matches('[aria-disabled]')) return; if (n.dataset.chu === dich().chu) trung(n); else sai(n); };

  function ketQua() {
    phien++; ngungNoi(); buoc = 'het'; ghiDiem(); veMan(); hienNut(); const m = MAN[man], tong = m.tu.length, ke = chuaNghe(man + 1, tieng), keKia = chuaNghe(man, kia(tieng)); matVet('cuoi'); vayCanh(); an(the, bangAm); $('#bang').replaceChildren();
    doiBong(m.tu.map((_, i) => HINH.ot(214 + i % 4 * 45, i < 4 ? 50 : 112, 1.18, i < diem)).join('')); $('#thu-tu').textContent = ''; $('#cau-hoi').textContent = `Trúng ngay ${diem}/${tong} từ`; loi.innerHTML = `${diem ? `Vẹt được thưởng ${diem} trái ớt. ` : ''}${to(m.ket[tieng])}${ke === undefined && keKia === undefined ? ' <b>Bạn đã nghe đủ ba màn bằng cả hai tiếng.</b>' : ''}`;
    san.setAttribute('aria-label', `Con vẹt vỗ cánh, bên cạnh là ${diem} trái ớt đỏ trên tổng số ${tong}.`); const sau = ke ?? keKia ?? (man + 1) % MAN.length; tiep.dataset.man = sau; tiep.textContent = sau === man ? `Nghe màn này bằng ${TIENG[kia(tieng)].ten}` : `Sang màn ${sau + 1}: ${MAN[sau].ten}`; tiep.dataset.t = sau === man ? kia(tieng) : ''; nutKia.dataset.t = sau === man ? tieng : kia(tieng); nutKia.textContent = sau === man ? 'Nghe lại màn này' : `Nghe màn này bằng ${TIENG[kia(tieng)].ten}`; hien(tiep, nutKia);
    const hinhLoa = $('#ba-am .loa').innerHTML, nut = (w, t) => `<button type="button" data-chu="${w.chu}" data-t="${t}" aria-label="Nghe ${TIENG[t].ten}: ${am(w, t)}">${hinhLoa}<span><small>${TIENG[t].ngan}</small><b lang="${TIENG[t].lang}">${am(w, t)}</b></span></button>`, viet = (dau, chu, lang) => chu ? `${dau} viết <span class="han" lang="${lang}">${chu}</span>. ` : '', dang = w => w.nhatViet && w.nhatViet === w.trungViet ? viet('Nhật và Trung Quốc nay', w.nhatViet, 'ja') : viet('Nhật', w.nhatViet, 'ja') + viet('Giản thể', w.trungViet, 'zh-Hans');
    $('#bo-anh ul').innerHTML = m.tu.map(w => `<li><div class="anh">${HINH.anh(w.chu)}</div><div class="ke"><h3><span class="han" lang="zh-Hant">${w.chu}</span> ${goi(w)}</h3><div class="hai-tieng">${nut(w, 'nhat')}${nut(w, 'trung')}</div><p>${to(w.nho)}</p>${dang(w) ? `<p class="dang-viet">${dang(w)}</p>` : ''}</div></li>`).join(''); hien($('#bo-anh')); hienNut(); cuon($('.nghe'), 'start');
    if (!itDong) { const MAU = ['#d9f26c', '#f6b93b', '#ee5068', '#573ab6', '#4fb0e6', '#177245']; $('#giay').innerHTML = [...Array(34)].map((_, i) => `<rect class="giay" x="${(Math.random() * 390).toFixed(0)}" y="${-14 - Math.random() * 30 | 0}" width="7" height="10" rx="1.5" fill="${MAU[i % 6]}" style="animation-delay:${(Math.random() * .7).toFixed(2)}s"/>`).join(''); }
  }
  const sangMan = k => { moMan(k); $('.doan-dau').scrollIntoView({ block: 'start' }); chonTieng.children[0].focus({ preventScroll: true }); };
  tiep.onclick = () => { if (buoc === 'het') return tiep.dataset.t ? batDau(tiep.dataset.t) : sangMan(+tiep.dataset.man); if (buoc !== 'xong') return; if (cau < ds.length - 1) { cau++; datCau(); } else if (!hoiLai && lo.length) { ds = tron(lo); lo = []; cau = 0; hoiLai = true; datCau(); } else ketQua(); };
  nutKia.onclick = () => batDau(nutKia.dataset.t); chonTieng.onclick = e => { const n = e.target.closest('button'); if (n) batDau(n.dataset.t); }; $('#ds-man').onclick = e => { const n = e.target.closest('button'); if (n) sangMan(+n.dataset.man); };

  // Nghe lại, nghe chậm, xem chữ; bấm vào vẹt hay bong bóng cũng là nghe lại
  const ngheLai = cham => { if (buoc === 'het') return vayCanh(); if (buoc === 'mo') { const d = document.querySelectorAll('#trong-bong .mau'); return vetNoi([[MAN[man].mau, 'nhat', d[0]], [MAN[man].mau, 'trung', d[1]]], false, true); } if (!giong(tieng)) hong.clear(); hienNut(); vetNoi([[dich(), tieng]], cham, true); };
  $('#nghe-lai').onclick = () => ngheLai(false); $('#nghe-cham').onclick = () => ngheLai(true); $('#xem-chu').onclick = () => { xemChu = !xemChu; hienNut(); }; vet.onclick = bong.onclick = () => ngheLai(false);
  oAm.slice(1).forEach((o, i) => { o.querySelector('.loa').onclick = () => vetNoi([[dich(), i ? 'nhat' : 'trung']], false, true); }); $('#bo-anh').onclick = e => { const n = e.target.closest('button'); if (n) vetNoi([[TU.get(n.dataset.chu), n.dataset.t, n]], false, true); };
  moMan(chuaNghe(0) ?? 0);
})();
