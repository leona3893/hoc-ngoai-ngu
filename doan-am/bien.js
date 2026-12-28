// Cảnh biển của trò đoán âm, khung 400 × 270, mặt biển ở y = 172. Năm màn chung một cảnh, khác trời.
// xa: núi non phía xa, trôi chậm. gan: bờ bến phía gần, trôi nhanh. Bến nào cũng để trống góc trái cho cánh buồm.
(() => {
  const g = (x, s) => `<g transform="translate(${x} 0)">${s}</g>`;
  const song = (y, a, n = 24) => `M-80 ${y} q10 ${-a} 20 0${' t20 0'.repeat(n * 2)} V300 H-80Z`; // sóng lặp mỗi 40 đơn vị
  const may = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><circle cx="8" cy="9" r="7"/><circle cx="19" cy="5" r="9.5"/><circle cx="31" cy="9" r="6.6"/><rect x="7" y="8" width="25" height="7.8" rx="3.9"/></g>`;
  const hoa = (x, y, r, m) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${m}"/>`;
  const mai = (x, y, r, c) => `<path d="M${x - r},${y} Q${x - r * .62},${y - 3} ${x - r * .46},${y - c} H${x + r * .46} Q${x + r * .62},${y - 3} ${x + r},${y} L${x + r - 4},${y + 4} H${x - r + 4}Z" fill="#2f6b5e"/><path d="M${x - r + 4},${y + 4} H${x + r - 4}" stroke="#e9b44c" stroke-width="2.4" stroke-linecap="round"/>`;

  const VIET = {
    troi: ['#cfeaf6', '#f4fbfd'], bien: ['#8fd6cb', '#58bcae', '#35a294'],
    xa: `<circle cx="352" cy="40" r="17" fill="#ffd66b"/>
      <path d="M190,180 C189,152 196,130 209,125 C222,122 228,138 232,152 C235,130 245,112 259,111 C274,112 280,134 284,154 C290,138 300,126 312,130 C324,136 328,158 330,180Z" fill="#aad8c4"/>
      <path d="M-30,180 C-30,160 -18,146 -2,148 C14,151 22,166 24,180Z" fill="#8ccbb0"/>
      <path d="M250,182 C245,146 253,104 271,90 C286,82 298,100 302,124 C305,137 307,146 309,154 C313,132 325,114 339,117 C357,121 363,152 367,182Z" fill="#5fa880"/>
      <g fill="#478f69"><circle cx="268" cy="95" r="9"/><circle cx="280" cy="91" r="10"/><circle cx="291" cy="101" r="7.5"/><circle cx="334" cy="121" r="8"/><circle cx="345" cy="123" r="8"/></g>
      <path d="M268,112 C264,130 265,150 268,170 M283,110 C282,130 283,150 286,168 M339,136 C336,148 337,160 339,170" fill="none" stroke="#d5ebd8" stroke-width="3.4" stroke-linecap="round"/>`,
    gan: `<path d="M318,212 C330,196 352,187 384,186 C420,185 470,190 500,212Z" fill="#f3dea9"/>
      <path d="M377,194 C373,170 374,146 383,124" fill="none" stroke="#a9744a" stroke-width="6.5" stroke-linecap="round"/>
      <g fill="none" stroke="#3b8d5a" stroke-width="6.5" stroke-linecap="round"><path d="M383,122 C372,110 358,110 350,121"/><path d="M383,122 C376,104 364,97 353,100"/><path d="M383,122 C388,104 400,98 412,103"/><path d="M383,122 C395,112 409,114 416,127"/></g><g fill="none" stroke="#57a968" stroke-width="5" stroke-linecap="round"><path d="M383,122 C374,122 366,129 364,140"/><path d="M383,122 C392,124 399,132 400,143"/></g>
      <circle cx="380" cy="128" r="4.2" fill="#7a5230"/><circle cx="388" cy="129" r="4.2" fill="#8b6038"/>`,
  };
  const TRUNG = {
    troi: ['#fbdca4', '#fff6e2'], bien: ['#a5d0cf', '#6eb0b8', '#4a929f'],
    xa: `<circle cx="236" cy="62" r="19" fill="#fff1c9"/>
      <path d="M120,182 C152,158 178,128 200,118 C216,113 226,128 240,136 C258,118 276,92 294,88 C312,88 326,112 342,126 C362,120 392,122 440,150 V182Z" fill="#e6cb9b"/>
      <path d="M176,182 C204,166 224,152 250,150 C280,148 302,126 328,124 C356,126 392,144 450,156 V182Z" fill="#a3bb83"/>
      <path d="M184,178 C206,164 226,150 250,147 C280,145 302,123 328,121 C356,123 392,141 450,153" fill="none" stroke="#c99f68" stroke-width="7"/>
      <path d="M184,173.5 C206,159.5 226,145.5 250,142.5 C280,140.5 302,118.5 328,116.5 C356,118.5 392,136.5 450,148.5" fill="none" stroke="#b58750" stroke-width="3.6" stroke-dasharray="4 3.6"/>
      <g fill="#c99f68"><path d="M242,154 V131 h3.5 v3.5 h3.5 v-3.5 h4 v3.5 h3.5 v-3.5 h3.5 V152Z"/><path d="M318,128 V104 h3.8 v3.6 h3.8 v-3.6 h4.8 v3.6 h3.8 v-3.6 h3.8 V128Z"/></g><g fill="#6f4d2a"><rect x="249" y="139" width="4" height="7" rx="2"/><rect x="326" y="113" width="4.4" height="7.6" rx="2.2"/></g>`,
    gan: `<path d="M322,214 V192 H500 V214Z" fill="#cdbb9d"/><path d="M322,192 H500" stroke="#b39f7e" stroke-width="4"/><path d="M340,203 h22 M372,203 h26" stroke="#b39f7e" stroke-width="2" stroke-linecap="round"/>
      <g fill="#c9452f"><rect x="347" y="166" width="42" height="25"/><rect x="352" y="138" width="32" height="20"/><rect x="357" y="113" width="22" height="18"/></g>
      <g fill="#ffe2a0"><rect x="363" y="173" width="10" height="18" rx="5"/><rect x="352.5" y="173" width="6" height="8" rx="1.5"/><rect x="377.5" y="173" width="6" height="8" rx="1.5"/><rect x="358" y="143" width="6" height="8" rx="1.5"/><rect x="372" y="143" width="6" height="8" rx="1.5"/><rect x="365" y="118" width="6" height="8" rx="1.5"/></g>
      ${mai(368, 163, 36, 14)}${mai(368, 135, 29, 13)}<path d="M345,110 Q357,106 368,88 Q379,106 391,110 L387,114 H349Z" fill="#2f6b5e"/><path d="M349,114 H387" stroke="#e9b44c" stroke-width="2.4" stroke-linecap="round"/><path d="M368,89 V80" stroke="#e9b44c" stroke-width="2.6" stroke-linecap="round"/><circle cx="368" cy="78" r="3" fill="#e9b44c"/>`,
  };
  const NHAT = {
    troi: ['#f9c9cf', '#fff1ee'], bien: ['#a9cbe4', '#74a8cf', '#4f88b8'],
    xa: `<circle cx="238" cy="66" r="25" fill="#ee6a55"/>
      <path d="M150,182 C206,156 240,108 263,80 H291 C314,108 348,156 404,182Z" fill="#7d94ba"/><path d="M291,80 C314,108 348,156 404,182 H318 C312,150 300,112 282,80Z" fill="#6b83ab"/>
      <path d="M263,80 H291 C299,90 306,99 313,108 L303,104 L295,117 L286,105 L278,118 L269,105 L260,113 L246,102 C252,95 258,87 263,80Z" fill="#fff"/>
      <g fill="#fff" opacity=".62"><rect x="176" y="156" width="84" height="8" rx="4"/><rect x="296" y="148" width="74" height="8" rx="4"/><rect x="226" y="168" width="120" height="8" rx="4"/></g>`,
    gan: `<g fill="#d8452e"><path d="M333,130 h9 l2,68 h-12Z"/><path d="M371,130 h9 l1,68 h-12Z"/><rect x="322" y="143" width="69" height="6.5" rx="1"/><rect x="352.5" y="128" width="7" height="16"/></g>
      <path d="M313,116 Q356,126 400,116 L397,129 Q356,136 316,129Z" fill="#d8452e"/><path d="M311,113 Q356,123.5 402,113 L400.5,119.5 Q356,129 312.5,119.5Z" fill="#5b2f2a"/><g fill="#5b2f2a"><rect x="329.5" y="188" width="16" height="14" rx="1.5"/><rect x="367" y="188" width="16" height="14" rx="1.5"/></g>
      <path d="M-30,6 C2,16 26,12 60,30 M14,14 C24,24 30,32 32,46 M38,20 C46,18 54,12 60,6" fill="none" stroke="#8a5a44" stroke-width="4" stroke-linecap="round"/>
      ${[[60, 30, 8], [50, 24, 7], [32, 47, 8], [27, 37, 6.5], [60, 6, 7.5], [50, 13, 6], [10, 14, 7], [22, 22, 6], [38, 21, 7], [-2, 11, 6]].map(([x, y, r], i) => hoa(x, y, r, i % 3 ? '#f7a9ba' : '#fbc7d2') + hoa(x, y, r * .3, '#e0637f')).join('')}`,
    truoc: `<g class="canh-hoa" fill="#f7a9ba"><ellipse cx="40" cy="52" rx="3.6" ry="2.2"/><ellipse cx="232" cy="30" rx="3.6" ry="2.2"/><ellipse cx="300" cy="44" rx="3.2" ry="2"/><ellipse cx="66" cy="80" rx="3.2" ry="2"/></g>`,
  };

  // Năm kiểu trời, mỗi màn một kiểu. mau, do: phủ màu gì lên cảnh, đậm bao nhiêu. troi: nền trời của ba bến.
  // sau: thứ đứng yên trên trời, sau núi. truoc: thứ ở trước mọi thứ. den: đèn trên thuyền
  const chim = (x, y, k) => `<path d="M${x},${y} q${5 * k},${-5 * k} ${9 * k},0 q${4 * k},${-5 * k} ${9 * k},0" fill="none" stroke="#5b3a35" stroke-width="${1.8 * k}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const giot = [[12, 8], [58, 40], [96, 2], [140, 62], [178, 24], [226, 50], [262, 6], [306, 70], [344, 30], [388, 58], [424, 14], [470, 44], [506, 76]];
  const TROI = [
    { ten: 'ban ngày', suong: '#f4fbfd' },
    { ten: 'rạng đông', mau: '#ff9474', do: .2, suong: '#fff0dc', troi: [['#ffc39e', '#fff3df'], ['#ffba96', '#fff0da'], ['#ffaca2', '#ffebe1']],
      sau: `<circle cx="262" cy="96" r="46" fill="#fff" opacity=".28"/><circle cx="262" cy="96" r="31" fill="#fff3c4"/>`, truoc: `<g class="chim">${chim(300, 40, 1)}${chim(330, 54, .8)}${chim(278, 60, .7)}</g>` },
    { ten: 'mưa', mau: '#54707f', do: .36, suong: '#dfe8eb', troi: [['#a3b6c1', '#dce6e9'], ['#adb7bb', '#e0e4e1'], ['#aeafbf', '#e3e1e8']],
      truoc: `<g class="mua" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity=".6">${[0, 1, 2, 3, 4].map(m => giot.map(([x, y]) => `<path d="M${x - 24 * m},${y + 90 * m - 90} l-4,15"/>`).join('')).join('')}</g>` },
    { ten: 'hoàng hôn', mau: '#c8411f', do: .26, suong: '#ffdca6', troi: [['#f27a56', '#ffdc9e'], ['#ea714c', '#ffda96'], ['#e2635b', '#ffd3a4']],
      sau: `<circle cx="244" cy="98" r="38" fill="#fff0a8"/>`, truoc: `<g class="chim">${chim(292, 36, 1)}${chim(316, 28, .8)}${chim(312, 50, .8)}${chim(338, 40, .7)}</g>` },
    { ten: 'đêm trăng', mau: '#101845', do: .62, suong: '#33427c', troi: [['#131a47', '#43558f'], ['#161943', '#4d4f88'], ['#1a1745', '#564d89']],
      sau: `<circle cx="258" cy="62" r="34" fill="#fff" opacity=".1"/><circle cx="258" cy="62" r="22" fill="#fdf3cf"/><circle cx="251" cy="57" r="4" fill="#efe2b4"/><circle cx="265" cy="69" r="3" fill="#efe2b4"/><circle cx="264" cy="53" r="2" fill="#efe2b4"/>
        <g class="sao" fill="#fff">${[[20, 22, 1.4], [52, 60, 1], [66, 14, 1.2], [216, 40, 1], [232, 96, 1.2], [300, 24, 1.5], [318, 70, 1], [342, 40, 1.2], [364, 16, 1], [382, 58, 1.5], [388, 96, 1], [24, 104, 1.1], [8, 70, 1], [290, 104, 1]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`,
      den: `<g><circle cx="32" cy="168" r="42" fill="#ffd76a" opacity=".16"/><circle cx="32" cy="168" r="24" fill="#ffd76a" opacity=".28"/><path d="M48,206 V150 Q48,144 42,144 Q32,144 32,154" fill="none" stroke="#7b5a40" stroke-width="3" stroke-linecap="round"/><path d="M26,157 H38 M26,178 H38" stroke="#b5432c" stroke-width="3.4" stroke-linecap="round"/><path d="M26,158 C20,163 20,172 26,177 H38 C44,172 44,163 38,158Z" fill="#ffcf5c"/><path d="M32,179 V186" stroke="#b5432c" stroke-width="2" stroke-linecap="round"/></g>` },
  ];
  const MAT_TROI = ['#ffd66b', '#fff1c9', '#ee6a55'], GIU = ['#ffe2a0']; // mặt trời của ba bến tắt đi khi trời có mặt trời riêng; cửa sổ chùa luôn sáng
  const cap = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  // Phủ màu trời lên mọi màu trong một đoạn SVG
  function nhuom(s, k, nhe = 1) {
    const t = TROI[k]; if (!t.mau) return s; const m = cap(t.mau), e = t.do * nhe;
    return s.replace(/#(?:[0-9a-f]{6}|fff)(?=["'])/g, h => MAT_TROI.includes(h) ? 'none' : GIU.includes(h) ? h : '#' + cap(h === '#fff' ? '#ffffff' : h).map((v, i) => Math.round(v + (m[i] - v) * e).toString(16).padStart(2, '0')).join(''));
  }

  // Thuyền: người lái đội nón lá, cánh buồm trống (chữ được viết lên sau), hai chỗ để thùng
  const THUYEN = k => `<g>${nhuom('<path d="M139,18 V206" stroke="#7b4b2b" stroke-width="6" stroke-linecap="round"/><path d="M139,18 L58,200" stroke="#8a6a4d" stroke-width="1.2" opacity=".55"/>', k, .6)}</g>${TROI[k].den || ''}
    <g class="co"><path d="M142,8 H238 L228,20 L238,32 H142Z" fill="#d9f26c"/><text id="ten-ben" x="185" y="25" text-anchor="middle" font-size="13.5" font-weight="800" fill="#18251e"></text></g>
    <g class="buom"><path d="M84,44 Q139,33 194,46 C201,84 202,126 196,166 Q139,174 84,166 C78,126 77,84 84,44Z" fill="#fffaf0" stroke="#d2ab74" stroke-width="2.6" stroke-linejoin="round"/><path d="M80,74 Q139,66 199,76 M79,105 Q139,98 200,106 M80,136 Q139,130 199,137" fill="none" stroke="#f3e6cc" stroke-width="2.4"/><g id="chu-buom" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(88.9 54.5) scale(.92)"></g></g>
    <g>${nhuom(`<path d="M57,206 C56,194 58,186 66,185 C74,186 77,194 76,206Z" fill="#a4552f"/><circle cx="66.5" cy="180" r="6" fill="#f0c49a"/><path d="M52,179 L66.5,166 L81,179 Q66.5,183.5 52,179Z" fill="#f4dfa4" stroke="#cfa95f" stroke-width="1.6" stroke-linejoin="round"/><path d="M73,192 L84,199" stroke="#f0c49a" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M44,204 H356 C354,216 348,228 338,237 C330,245 318,249 304,249 H102 C80,249 58,236 44,204Z" fill="#8f5532"/><path d="M44,204 H356 L353.5,213 H48.5Z" fill="#c68850"/><path d="M62,228 H334 M80,239 H322" stroke="#7b4628" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="331" cy="223" rx="9" ry="5.4" fill="#fff"/><circle cx="333" cy="223" r="3.3" fill="#18251e"/>`, k, .6)}</g>
    <g transform="translate(210 160)"><g class="thung" id="thung-dau"><rect width="54" height="44" rx="6" fill="#f0d3a2" stroke="#a8794a" stroke-width="2.4"/><path d="M5,9 H49 M5,35 H49" stroke="#d9b277" stroke-width="2" stroke-linecap="round"/><text x="27" y="30.5" text-anchor="middle" font-size="25" font-weight="700" fill="#3a2a1a"></text></g></g>
    <g transform="translate(267 160)"><g class="thung" id="thung-duoi"><rect width="74" height="44" rx="6" fill="#573ab6" stroke="#3d2590" stroke-width="2.4"/><path d="M5,9 H69 M5,35 H69" stroke="#7459cb" stroke-width="2" stroke-linecap="round"/><text x="37" y="30.5" text-anchor="middle" font-size="25" font-weight="800" fill="#fff"></text></g></g>
    <g transform="translate(341 160)"><g class="dau-kiem" id="dau-kiem"><circle r="13" fill="#177245" stroke="#fff" stroke-width="2.6"/><path d="M-5.6,.4 L-1.6,4.6 L6,-4.2" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;

  // Khoảng cách giữa hai bến ở lớp gần là 700, lớp xa là 490: lớp xa trôi chậm hơn nên thấy chiều sâu
  const BEN = [VIET, TRUNG, NHAT], GAN = 700, XA = 490, nenTroi = (k, i) => TROI[k].troi?.[i] || BEN[i].troi;
  const nuoc = k => BEN.map(b => b.bien.map(c => nhuom(`"${c}"`, k).slice(1, -1)));
  window.BIEN = {
    GAN, XA, nuoc, suong: k => TROI[k].suong, ten: k => TROI[k].ten,
    // Toàn cảnh của màn k
    ve: k => `<defs>${BEN.map((_, i) => `<linearGradient id="troi${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${nenTroi(k, i)[0]}"/><stop offset="1" stop-color="${nenTroi(k, i)[1]}"/></linearGradient>`).join('')}</defs>
      ${BEN.map((_, i) => `<rect class="troi" x="-20" y="-20" width="440" height="210" fill="url(#troi${i})"/>`).join('')}
      ${TROI[k].sau || ''}
      ${nhuom(`<g id="lop-may" fill="#fff" opacity=".9">${[[20, 14, 1.05], [272, 26, .9], [446, 20, 1.1], [716, 30, 1], [1130, 26, 1], [1186, 46, .7]].map(a => may(...a)).join('')}</g>`, k)}
      <g id="lop-xa">${BEN.map((b, i) => g(i * XA, nhuom(b.xa, k))).join('')}</g>
      <g id="song-0"><g class="song-troi s0"><path d="${song(176, 5)}"/></g></g>
      <g id="lop-gan">${BEN.map((b, i) => g(i * GAN, nhuom(b.gan, k))).join('')}</g>
      <g id="song-1"><g class="song-troi s1"><path d="${song(210, 7)}"/></g></g>
      <g id="thuyen"><g class="nhap-nho">${THUYEN(k)}</g></g>
      <g id="song-2"><g class="song-troi s2"><path d="${song(238, 8)}"/></g></g>
      <g id="lop-truoc">${BEN.map((b, i) => g(i * GAN, nhuom(b.truoc || '', k))).join('')}</g>${TROI[k].truoc || ''}`,
    // Hình nhỏ của màn k cho bảng chọn màn
    anh: k => { const [a, b, c] = nuoc(k)[0], s = y => `M-4,${y} q7,-4.5 14,0${' t14,0'.repeat(9)} V72 H-4Z`; return `<svg viewBox="0 0 120 68" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="anh${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${nenTroi(k, 0)[0]}"/><stop offset="1" stop-color="${nenTroi(k, 0)[1]}"/></linearGradient></defs><rect width="120" height="68" fill="url(#anh${k})"/>${k === 2 ? '' : `<circle cx="91" cy="${[17, 34, 0, 33, 18][k]}" r="${[8, 11, 0, 14, 9][k]}" fill="${['#ffd66b', '#fff3c4', '', '#fff0a8', '#fdf3cf'][k]}"/>`}${k === 4 ? '<g fill="#fff"><circle cx="16" cy="12" r="1.1"/><circle cx="34" cy="22" r=".9"/><circle cx="70" cy="10" r="1.1"/><circle cx="108" cy="8" r="1"/><circle cx="110" cy="32" r=".9"/></g>' : ''}<path d="${s(46)}" fill="${a}"/><path d="M52,12 V50" stroke="#7b4b2b" stroke-width="2.4" stroke-linecap="round"/><path d="M38,17 Q52,13 67,17.5 Q70,30 67,42 Q52,45 38,42 Q35,29 38,17Z" fill="#fffaf0" stroke="#d2ab74" stroke-width="1.2"/><path d="M28,49 H80 C78,56 73,60 66,60 H42 C35,60 30,56 28,49Z" fill="${nhuom('"#a8683d"', k, .6).slice(1, -1)}"/><path d="${s(57)}" fill="${c}"/>${k === 2 ? `<g stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".75">${[[14, 8], [30, 28], [80, 14], [96, 30], [110, 10], [20, 46], [104, 48], [76, 38]].map(([x, y]) => `<path d="M${x},${y} l-2,8"/>`).join('')}</g>` : ''}</svg>`; },
  };
})();
