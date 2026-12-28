// Nội dung và cách bày của trang mẫu. Hình ở hinh.js, máy biến hình ở may.js.
(() => {
  const { San, el } = MAY, $ = (s, g = document) => g.querySelector(s), XANH = '#177245', TIM = '#573ab6';
  const han = s => s.replace(/\p{Script=Han}+/gu, m => `<span class="han" lang="zh-Hant">${m}</span>`);
  const to = s => han(s).replace(/\{(n|a):([^}]+)\}/g, '<b class="$1">$2</b>'); // {n:…} phần nghĩa, {a:…} phần âm

  const BO = [
    { chu: '山', co: 'son', ten: 'Bộ sơn', nghia: 'núi', am: ['sơn', 'shān', 'san'],
      ta: 'Ba ngọn núi đứng sát nhau, ngọn giữa cao nhất. Người xưa vẽ đủ ba đỉnh nhọn. Về sau mỗi đỉnh chỉ còn một nét đứng, nét ngang bên dưới là chân núi.',
      vd: [['島', 'đảo', 'hòn đảo', 'Chim 鳥 đậu trên ngọn núi nhô lên giữa biển.'], ['岩', 'nham', 'đá núi', 'Đá 石 nằm dưới chân núi 山.']] },
    { chu: '水', co: 'thuy', ten: 'Bộ thủy', nghia: 'nước', am: ['thủy', 'shuǐ', 'sui'],
      ta: 'Dòng nước uốn lượn chảy xuống, hai bên bắn ra mấy giọt nước. Dòng chảy thành nét đứng ở giữa, các giọt thành nét hai bên. Khi đứng bên trái chữ khác, nó rút còn ba giọt: 氵.',
      vd: [['汗', 'hãn', 'mồ hôi', 'Nước 氵 chảy ra khi người khô 干 khát.'], ['洞', 'động', 'hang động', 'Nước 氵 chảy mãi, khoét đá thành hang.']] },
    { chu: '木', co: 'moc', ten: 'Bộ mộc', nghia: 'cây, gỗ', am: ['mộc', 'mù', 'moku, boku'],
      ta: 'Một cái cây: thân ở giữa, cành chĩa lên trời, rễ bám xuống đất. Lâu dần cành duỗi thẳng thành nét ngang, còn rễ leo lên thành hai nét xòe hai bên.',
      vd: [['植', 'thực', 'trồng', 'Đặt cây 木 cho thẳng 直 rồi lấp đất.'], ['板', 'bản', 'tấm ván', 'Cây 木 xẻ ra, lật 反 qua lật lại thành tấm ván.']] },
    { chu: '火', co: 'hoa', ten: 'Bộ hỏa', nghia: 'lửa', am: ['hỏa', 'huǒ', 'ka'],
      ta: 'Ngọn lửa bốc cao, hai bên là hai tàn lửa bay lên. Khi nằm dưới chân chữ khác, lửa xẹp xuống thành bốn đốm than: 灬.',
      vd: [['炎', 'viêm', 'lửa bốc cao', 'Lửa 火 chồng lên lửa 火.'], ['炒', 'sao', 'xào, rang', 'Lửa 火 to, cho ít 少 một, đảo luôn tay.']] },
    { chu: '日', co: 'nhat', ten: 'Bộ nhật', nghia: 'mặt trời, ngày', am: ['nhật', 'rì', 'nichi, jitsu'],
      ta: 'Mặt trời tròn, có một chấm ở giữa. Chữ xưa khắc bằng dao lên xương, vạch nét cong rất khó, nên mặt trời tròn thành ô vuông và cái chấm thành nét ngang.',
      vd: [['明', 'minh', 'sáng', 'Mặt trời 日 đứng cạnh mặt trăng 月.'], ['星', 'tinh', 'ngôi sao', 'Mặt trời 日 sinh 生 ra những đốm sáng nhỏ.']] },
    { chu: '門', co: 'mon', ten: 'Bộ môn', nghia: 'cổng, cửa', am: ['môn', 'mén', 'mon'],
      ta: 'Cổng hai cánh, mỗi bên một cột. Cánh cổng rút dần lên trên, hai cột vẫn chạm đất, nhìn như cửa quán rượu trong phim cao bồi. Thứ gì đứng giữa cổng thì thành chữ mới.',
      vd: [['間', 'gian', 'khoảng giữa', 'Ánh mặt trời 日 lọt qua khe cổng 門.'], ['問', 'vấn', 'hỏi', 'Cái miệng 口 ở cổng 門, gọi cửa mà hỏi.'], ['聞', 'văn', 'nghe', 'Cái tai 耳 áp vào cổng 門 để nghe.']] },
  ];

  // ───── Hình biến thành chữ ─────
  const svg = $('#san-bo'), keo = $('#keo'), moc = [...document.querySelectorAll('#moc button')], TEN_MOC = ['hình', 'chữ cổ', 'chữ bây giờ'];
  let san;
  $('#chon').append(...BO.map((b, i) => {
    const n = document.createElement('button'); n.type = 'button'; n.innerHTML = `<span>${han(b.chu)}<small>${b.nghia.split(',')[0]}</small></span>`;
    const s = el('svg', { viewBox: '-5.5 -5.5 120 120', 'aria-hidden': 'true' }); n.prepend(s); new San(s, { ...HINH[b.chu], net: NET[b.chu] }); s.classList.remove('song');
    n.onclick = () => moBo(i, true); return n;
  }));
  function moBo(i, chieu) {
    const b = BO[i], h = HINH[b.chu]; san?.ngat();
    [...$('#chon').children].forEach((n, j) => n.setAttribute('aria-pressed', j === i));
    svg.setAttribute('aria-label', `${b.nghia} biến dần thành chữ ${b.chu}`);
    san = new San(svg, { ...h, net: NET[b.chu], tu: San.itDong ? 2 : 0 });
    san.khiVe = t => { keo.value = Math.round(t * 100); const g = Math.round(t); keo.setAttribute('aria-valuetext', TEN_MOC[g]); moc.forEach((n, j) => n.setAttribute('aria-pressed', j === g)); };
    san.khiVe(san.t);
    new San($('svg', moc[0]), { ...h, net: NET[b.chu] }); $('img', moc[1]).src = `co/${b.co}.svg`; $('.han', moc[2]).textContent = b.chu;
    $('#bo-chu').innerHTML = `<h3>${b.ten}</h3><p class="brief">${b.nghia}</p>
      <dl class="ba-am"><div><dt>Hán Việt</dt><dd>${b.am[0]}</dd></div><div><dt>Pinyin</dt><dd>${b.am[1]}</dd></div><div><dt>On'yomi</dt><dd>${b.am[2]}</dd></div></dl>
      <p class="ta">${han(b.ta)}</p>
      <h4>Mẹo nhớ vài chữ có ${han(b.chu)}</h4>
      <ul class="vi-du">${b.vd.map(([c, hv, ng, meo]) => `<li>${han(c)}<div><b>${hv}</b> <span>${ng}</span><p>${han(meo)}</p></div></li>`).join('')}</ul>`;
    if (chieu) san.chay();
  }
  keo.oninput = () => { san.ngat(); san.ve(keo.value / 100); };
  moc.forEach(n => n.onclick = () => { san.ngat(); san.toi(+n.dataset.t, 900); });
  $('#chieu').onclick = () => san.chay([700, 750]);
  moBo(0, false);

  // ───── Chữ tự ráp ─────
  const HO = [
    { chu: '清', bo: '氵', so: 3, nghia: 'trong, sạch', am: [['th', 'anh'], ['q', 'īng'], ['s', 'ei']], meo: '{n:Nước} trong đến mức nhìn thấy màu {a:xanh} tận đáy.' },
    { chu: '晴', bo: '日', so: 4, nghia: 'trời quang', am: [['t', 'ình'], ['q', 'íng'], ['s', 'ei']], meo: '{n:Mặt trời} ló ra, cả bầu trời {a:xanh} ngắt, không một gợn mây.' },
    { chu: '情', bo: '忄', so: 3, nghia: 'tình cảm', am: [['t', 'ình'], ['q', 'íng'], ['j', 'ō'], ['s', 'ei']], meo: '{n:Trái tim} còn {a:xanh} thì còn biết thương, biết nhớ.' },
    { chu: '請', bo: '言', so: 7, nghia: 'mời, xin', am: [['th', 'ỉnh'], ['q', 'ǐng'], ['s', 'ei']], meo: '{n:Lời nói} tươi {a:xanh} thì ai cũng muốn nghe, nên dùng để mời, để xin.' },
    { chu: '精', bo: '米', so: 6, nghia: 'tinh, kỹ', am: [['t', 'inh'], ['j', 'īng'], ['s', 'ei']], meo: 'Hạt {n:gạo} giã thật kỹ, trắng đến ánh {a:xanh}, là phần tinh túy nhất.' },
  ];
  const NUT = chu => `<button class="nut-tron nho" type="button" aria-label="Xem lại chữ ${chu}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.3-5.2M5 4.5V8.5h4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
  const am = ([d, v]) => `${d}<b class="a">${v}</b>`, baAm = ([v, h, ...n]) => `<p class="am3"><span lang="vi">${am(v)}</span><span lang="zh-Latn">${am(h)}</span><span lang="ja-Latn">${n.map(am).join(', ')}</span></p>`;
  // Hình đứng yên, thu nhỏ: để lại bên cạnh chữ sau khi ráp xong
  const hinhNho = (g, nen, x) => `<svg x="${x}" y="42" width="42" height="42" viewBox="-5.5 -5.5 120 120"><g clip-path="url(#bo-goc)"><rect x="-5.5" y="-5.5" width="120" height="120" fill="${nen}"/>${g.duoi || ''}${g.vach.map(v => `<path d="${[v.hinh ?? v.dang[0]].flat().join(' ')}" fill="none" stroke="${[v.mau].flat()[0]}" stroke-width="${[v.w].flat()[0]}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}${g.tren || ''}</g></svg>`;
  { const s = el('svg', { width: 0, height: 0, 'aria-hidden': 'true', style: 'position:absolute' }); s.innerHTML = '<clipPath id="bo-goc"><rect x="-5.5" y="-5.5" width="120" height="120" rx="28"/></clipPath>'; document.body.append(s); }

  function khungNet(net) { // hộp bao quanh vài nét, để phóng bộ phận lên cho vừa ô
    const p = el('path'), x = [], y = []; for (const d of net) { p.setAttribute('d', d); const L = p.getTotalLength(); for (let i = 0; i <= 20; i++) { const q = p.getPointAtLength(L * i / 20); x.push(q.x); y.push(q.y); } }
    return { x: Math.min(...x), y: Math.min(...y), w: Math.max(...x) - Math.min(...x), h: Math.max(...y) - Math.min(...y) };
  }
  function sanRap(s, c) {
    const net = NET[c.chu], g = HINH_NGHIA[c.bo], b = khungNet(net.slice(0, c.so)), k = Math.min(62 / b.w, 74 / b.h, 1.45);
    const hinhO = { x: 11, y: 16, k: .86 }, bo = { x: 58 - (b.x + b.w / 2) * k, y: 63 - (b.y + b.h / 2) * k, k }, chuO = { x: 60.5, y: 8.5, k: 1 }, amO = { x: 172 - 55.5 * .78, y: 63 - 53 * .78, k: .78 };
    const trai = el('rect', { rx: 16 }), phai = el('rect', { rx: 16 }), cong = el('path', { d: 'M115 57.5V68.5M109.5 63H120.5', stroke: '#8a978f', 'stroke-width': 3, 'stroke-linecap': 'round' }), truoc = el('g'), nhoTrai = el('g'), nhoPhai = el('g'); truoc.append(trai, phai, cong, nhoTrai, nhoPhai);
    nhoTrai.innerHTML = hinhNho(g, g.nen, 5); nhoPhai.innerHTML = hinhNho(HINH['青'], HINH['青'].nen[0], 183);
    const goi = x => x ? `<g transform="translate(${hinhO.x} ${hinhO.y}) scale(${hinhO.k})">${x}</g>` : '';
    const mau = (a, z, e) => { const h = v => [1, 3, 5].map(i => parseInt(v.slice(i, i + 2), 16)), p = h(a), q = h(z); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * e))})`; };
    return new San(s, {
      net, truoc, duoi: goi(g.duoi), tren: goi(g.tren), tu: San.itDong ? 2 : 0,
      vach: [
        ...g.vach.map(v => ({ lop: v.lop, dang: [{ khuc: v.hinh, ...hinhO }, { khuc: v.nay, ...bo }, { khuc: v.nay, ...chuO }], mau: [v.mau, XANH, XANH], w: [v.w * .86, 6, 5.2] })),
        ...net.slice(c.so).map((_, i) => { const roi = { khuc: [i], net: NET['青'], ...amO }; return { dang: [roi, roi, { khuc: [c.so + i], ...chuO }], mau: [TIM, TIM, TIM], w: [5, 5, 5.2] }; }),
      ],
      khung(_, t, { giua, doan }) {
        const e = doan(1, 2, t), f = doan(.1, .9, t), o = (r, x0, m) => { r.setAttribute('x', giua(x0, 52, e)); r.setAttribute('y', giua(13, 3, e)); r.setAttribute('width', giua(100, 126, e)); r.setAttribute('height', giua(100, 120, e)); r.setAttribute('fill', m); };
        o(trai, 8, t <= 1 ? mau(g.nen, '#e7f3dd', f) : mau('#e7f3dd', '#ffffff', e)); o(phai, 122, mau('#f0edff', '#ffffff', e)); cong.style.opacity = 1 - doan(1, 1.25, t);
        const z = doan(1.3, 2, t), hien = (n, cx) => { n.style.opacity = z; n.setAttribute('transform', `translate(${cx} 63) scale(${giua(.5, 1, z)}) translate(${-cx} -63)`); }; hien(nhoTrai, 26); hien(nhoPhai, 204);
      },
    });
  }

  const rap = $('#rap'), the = document.createElement('article'); the.className = 'rap-the goc';
  the.innerHTML = `<svg class="san" viewBox="-60.5 -8.5 230 126" role="img" aria-label="Cây non mọc trên miệng giếng biến dần thành chữ 青"></svg>
    <div class="rap-hang"><span class="manh am">${han('青')} gốc âm</span>${NUT('青')}</div>
    <h3>${han('青')} <span>xanh</span></h3>${baAm([['th', 'anh'], ['q', 'īng'], ['s', 'ei']])}
    <p class="meo">Cây non mọc lên từ miệng giếng, nên là màu xanh. Đi vào chữ khác, nó cho biết âm: thanh, thỉnh, tình, tinh.</p>`;
  const h = HINH['青'], sTim = new San($('.san', the), { ...h, net: NET['青'], tu: San.itDong ? 2 : 0, vach: h.vach.map(v => ({ ...v, mau: [v.mau[0], v.mau[1], TIM] })) });
  the.san = sTim; the.nghi = [1100, 800]; rap.append(the);
  for (const c of HO) {
    const g = HINH_NGHIA[c.bo], t = document.createElement('article'); t.className = 'rap-the';
    t.innerHTML = `<svg class="san" viewBox="0 0 230 126" role="img" aria-label="${g.ten} ${c.bo} ghép với 青 thành chữ ${c.chu}"></svg>
      <div class="rap-hang"><span class="manh">${han(c.bo)} ${g.ten}</span><span aria-hidden="true">+</span><span class="manh am">${han('青')} thanh</span>${NUT(c.chu)}</div>
      <h3>${han(c.chu)} <span>${c.nghia}</span></h3>${baAm(c.am)}<p class="meo">${to(c.meo)}</p>`;
    rap.append(t); t.san = sanRap($('.san', t), c); t.nghi = [1100, 350];
  }
  for (const t of rap.children) $('.nut-tron', t).onclick = () => t.san.chay(t.nghi);

  // Lướt tới đâu chiếu tới đó, mỗi thẻ một lần; nhiều thẻ cùng hiện thì lần lượt
  if (!San.itDong) {
    let lich = 0;
    const mat = new IntersectionObserver(ds => ds.forEach(d => {
      if (!d.isIntersecting) return; mat.unobserve(d.target); const x = performance.now(), luc = Math.max(x + 200, lich); lich = luc + 700;
      setTimeout(() => d.target === svg ? san.t === 0 && !san.phien && san.chay() : d.target.san.chay(d.target.nghi), luc - x);
    }), { threshold: .5 });
    mat.observe(svg); for (const t of rap.children) mat.observe(t);
  }
})();
