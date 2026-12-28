// Hình vẽ của từng bộ, khung 109 × 109 trùng với khung nét chữ trong net.js.
// vach: các đường sẽ chảy thành nét chữ. Mỗi vạch: dáng trong hình, dáng chữ cổ, dáng chữ bây giờ.
//   Dáng là một đường SVG, hoặc nhiều khúc nối nhau. [số nét, từ, đến] là lấy đúng nét chữ thật,
//   'g' là chỗ gập của nét, từ > đến là đi ngược (để hai sườn núi khép lại thành một nét).
// duoi, tren: phần tô màu nằm dưới và nằm trên các vạch, mờ dần khi hình chảy thành chữ.
(() => {
  const XUONG = '#f3e8d2', TRANG = '#ffffff', CO = '#4a3423', NAY = '#18251e';
  const v = (hinh, co, nay, mau, w) => ({ dang: [hinh, co, nay], mau: [mau, CO, NAY], w: [w, 5.4, 6.4] });
  const dat = (mau, y = 88) => `<rect x="-70" y="${y}" width="300" height="60" fill="${mau}"/>`;
  const may = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})" fill="#fff"><circle cx="6" cy="6" r="5"/><circle cx="13" cy="4" r="6.5"/><circle cx="20" cy="6.5" r="4.6"/><rect x="5" y="6" width="16" height="5.2" rx="2.6"/></g>`;

  const nangTia = [...Array(12)].map((_, i) => `<path d="M${i % 2 ? '52.6,20.5 L56,12.5 L59.4' : '51.6,20.5 L56,7.5 L60.4'},20.5 Z" transform="rotate(${i * 30} 56 55)"/>`).join('');
  const matTroi = {
    vach: (co, nay) => [
      [['M36.9,35.9 A27,27 0 0 0 36.9,74.1'], co[0], nay[0], '#ef8f2a', 4.2],
      [['M36.9,35.9 A27,27 0 0 1 75.1,35.9', 'M75.1,35.9 A27,27 0 0 1 75.1,74.1'], co[1], nay[1], '#ef8f2a', 4.2],
      [['M54.6,55 L57.4,55'], co[2], nay[2], '#ef8f2a', 9.5],
      [['M36.9,74.1 A27,27 0 0 0 75.1,74.1'], co[3], nay[3], '#ef8f2a', 4.2],
    ],
    duoi: `<g class="xoay" style="transform-origin:56px 55px" fill="#ffc540" stroke="#ffc540" stroke-width="2.4" stroke-linejoin="round">${nangTia}</g><circle cx="56" cy="55" r="27" fill="#ffd95c"/><path d="M38,44 A21,21 0 0 1 58,33.5" fill="none" stroke="#fff3c4" stroke-width="4" stroke-linecap="round"/>`,
  };
  const giot = (x, y, k = 1, xoay = 0) => `<path transform="translate(${x} ${y}) rotate(${xoay}) scale(${k})" d="M0,-13 C3.4,-6.4 6.6,-2.6 6.6,2.2 A6.6,6.6 0 0 1 -6.6,2.2 C-6.6,-2.6 -3.4,-6.4 0,-13Z" fill="#56b0e4"/>`;
  const bong = (x, y, k = 1) => `<path transform="translate(${x} ${y}) scale(${k})" d="M-3.4,1.6 A3.6,3.6 0 0 0 -.6,5" fill="none" stroke="#e4f5fd" stroke-width="1.8" stroke-linecap="round"/>`;

  const tan = (x, y) => `<path transform="translate(${x} ${y})" d="M1.6,-14 C1.4,-8 5.4,-4 5,1.8 A5,5 0 0 1 -5,1.8 C-5,-3 -.6,-6 1.6,-14Z" fill="#ffa63f"/>`;

  window.HINH = {
    '山': {
      nen: ['#dceff8', XUONG, TRANG], bong: .3,
      vach: [
        v(['M28,88 L54.5,16', 'M54.5,16 L81,88'], ['M35,89 L57,16', 'M57,16 L69,88'], [[0, 1, 0], [0, 0, 1]], '#2f6b4c', 3.4),
        v(['M34.6,70 L21.5,46', 'M21.5,46 L3,88', 'M3,88 L106,88'], ['M43,61 L23,30', 'M23,30 L9,91', 'M9,91 L100,89'], [[1, 'g', 0], [1, 0, 'g'], [1, 'g', 1]], '#2f6b4c', 3.4),
        v(['M74.4,70 L89,42', 'M89,42 L106,88'], ['M65,61 L88,32', 'M88,32 L100,89'], [[2, 1, 0], [2, 0, 1]], '#2f6b4c', 3.4),
      ],
      duoi: `<circle cx="88" cy="18" r="8.5" fill="#ffd66b"/>${may(6, 14, .95)}${dat('#cbe5b9')}
        <path d="M3,88 L21.5,46 L44.4,88Z M65,88 L89,42 L106,88Z" fill="#a5d3b1"/><path d="M28,88 L54.5,16 L81,88Z" fill="#6fb389"/><path d="M54.5,16 L81,88 H58 L62,62 L55,48Z" fill="#5a9f76"/>
        <path d="M54.5,16 L63.3,40 L58.6,35.8 L54.8,42.5 L50.4,35.8 L45.7,40Z M21.5,46 L28,58 L24,55.2 L21.2,59.6 L18.6,55.2 L16.2,58Z M89,42 L94,55.5 L90.6,52.6 L88,57.4 L85.2,52.6 L82,55.5Z" fill="#fff"/>`,
    },
    '水': {
      nen: ['#e3f3fb', XUONG, TRANG], bong: .26,
      vach: [
        v('M62,-8 C45,16 42,35 53,51 C64,67 63,84 47,103', 'M60,8 C48,24 43,38 52,53 C62,70 62,84 49,103', [0, 0, 1], '#56b0e4', 20),
        v('M24,31 L23.6,34', 'M31,22 L28,42', [1, 0, 'g'], '#56b0e4', 12),
        v('M22.4,74 L22,77', 'M40,73 L36,96', [1, 'g', 1], '#56b0e4', 12),
        v('M84,28 L84.4,31', 'M70.5,31 L73,48', [2, 0, 1], '#56b0e4', 12),
        v('M88,70 L88.4,73', 'M79.5,73 L77.6,99', [3, 0, 1], '#56b0e4', 12),
      ],
      duoi: `<ellipse cx="46" cy="106" rx="44" ry="10" fill="#b5dff4"/><ellipse cx="46" cy="106" rx="29" ry="5.6" fill="#8ccbed"/>${giot(24, 31)}${giot(22.4, 74)}${giot(84, 28)}${giot(88, 70)}`,
      tren: `<g class="chay" fill="none" stroke="#e4f5fd" stroke-width="2.6" stroke-linecap="round"><path d="M55,-2 C43,18 41,34 50,49 C60,65 60,80 49,95"/><path d="M63,4 C52,19 49,33 57,47 C66,62 67,76 58,93" stroke-opacity=".6"/></g>${bong(24, 31)}${bong(22.4, 74)}${bong(84, 28)}${bong(88, 70)}`,
    },
    '木': {
      nen: ['#e2f3f8', XUONG, TRANG], bong: .26,
      vach: [
        v(['M27,33 C34,44 44,50 54.5,53', 'M54.5,53 C65,50 75,44 82,33'], ['M34,13 C40,26 46,36 51.5,46', 'M51.5,46 C60,36 70,24 78,12'], [[0, 0, .5], [0, .5, 1]], '#8f5f3b', 6),
        v('M54.5,26 C54,45 54.5,64 54.5,88', 'M52,6 L51,103', [1, 0, 1], '#8f5f3b', 10),
        v('M54.5,85 C49,93 41,95 29,105', 'M51,76 C46,84 40,91 32,99', [2, 0, 1], '#8f5f3b', 5.6),
        v('M54.5,85 C60,93 68,95 80,105', 'M51,76 C55,83 60,89 66,95', [3, 0, 1], '#8f5f3b', 5.6),
      ],
      duoi: `${dat('#ecdabd')}<rect x="-70" y="85" width="300" height="5" fill="#93cb73"/><g class="dua" style="transform-origin:54px 60px"><g fill="#5cab68"><circle cx="54.5" cy="21" r="20"/><circle cx="29" cy="32" r="17"/><circle cx="80" cy="32" r="17"/><circle cx="54.5" cy="38" r="17"/></g><g fill="#86c97f"><circle cx="48" cy="15" r="11"/><circle cx="24" cy="26" r="9"/><circle cx="76" cy="25" r="9"/></g></g>`,
      tren: `<g class="dua" style="transform-origin:54px 60px"><g fill="#a8dc94"><circle cx="27" cy="33" r="5.4"/><circle cx="82" cy="33" r="5.4"/><circle cx="54.5" cy="25" r="6.4"/></g><g fill="#f2704f"><circle cx="38" cy="25" r="3"/><circle cx="68" cy="19" r="3"/><circle cx="88" cy="41" r="3"/><circle cx="22" cy="43" r="3"/></g></g>`,
    },
    '火': {
      nen: ['#fff1dd', XUONG, TRANG], bong: .3,
      vach: [
        v('M12.4,53 L12.8,56', 'M7,12 C8.6,20 9.8,27 10.6,35', [0, 0, 1], '#ffa63f', 9),
        v('M96.6,43 L96.2,46', 'M99,10 C99.8,18 100.4,26 100.8,35', [1, 0, 1], '#ffa63f', 9),
        v('M57,5 C53,27 24,38 24,67 C24,86 39,97 54.5,97', 'M51,27 C46,40 42,50 39,58 C30,54 20,44 10.6,34 C10.6,52 12,70 16,82 C20,94 34,99 53,99', [2, 0, 1], '#df5320', 3.8),
        v('M57,5 C60,24 85,41 85,67 C85,86 70,97 54.5,97', 'M51,27 C57,42 62,56 71,58 C80,58 90,44 100.8,34 C103,52 104,70 102,85 C88,93 70,98 53,99', [3, 0, 1], '#df5320', 3.8),
      ],
      duoi: `${tan(12.4, 53)}${tan(96.6, 43)}<ellipse cx="54.5" cy="104" rx="42" ry="6" fill="#f3d6ac"/><g fill="#8a5a3a"><rect x="19" y="95" width="71" height="9" rx="4.5" transform="rotate(9 54.5 99.5)"/><rect x="19" y="95" width="71" height="9" rx="4.5" transform="rotate(-9 54.5 99.5)" fill="#9d6a45"/></g>
        <path d="M57,5 C53,27 24,38 24,67 C24,86 39,97 54.5,97 C70,97 85,86 85,67 C85,41 60,24 57,5Z" fill="#ff8a3b"/><g class="phap" style="transform-origin:54.5px 93px"><path d="M56,34 C54,50 36,56 36,74 C36,87 45,93.5 54.5,93.5 C64,93.5 73,87 73,74 C73,59 58,51 56,34Z" fill="#ffb84a"/><path d="M54.5,59 C53,68 45,72 45,81 C45,88 49.5,91.5 54.5,91.5 C59.5,91.5 64,88 64,81 C64,73 56,68 54.5,59Z" fill="#ffe894"/></g>`,
    },
    '日': {
      nen: ['#dcf0fa', XUONG, TRANG], bong: .34,
      vach: matTroi.vach(
        ['M15,15 L10,91', ['M15,15 C42,11 74,13 99,20', 'M99,20 L97,88'], 'M35,54 C49,58 66,58 80,55', 'M10,91 C40,95 74,94 97,88'],
        [[0, 0, 1], [[1, 0, 'g'], [1, 'g', 1]], [2, 0, 1], [3, 0, 1]]).map(a => v(...a)),
      duoi: matTroi.duoi,
    },
    '門': {
      nen: ['#fbeed9', XUONG, TRANG], bong: .3,
      vach: [
        v('M17,10 L17,103', 'M25,8 L27,102', [0, 0, 1], '#6f4228', 6.4),
        v(['M17,18 L50,18', 'M50,18 L50,96'], ['M26,23 L51,23', 'M51,23 L49,88'], [[1, 0, 'g'], [1, 'g', 1]], '#6f4228', 3.4),
        v('M17,44 L50,44', 'M27,56 L50,55', [2, 0, 1], '#6f4228', 3.4),
        v('M17,96 L50,96', 'M27,87 L49,86', [3, 0, 1], '#6f4228', 3.4),
        v('M59,18 L59,96', 'M62,21 L62,88', [4, 0, 1], '#6f4228', 3.4),
        v('M59,18 L92,18', 'M62,21 L86,17', [5, 0, 'g'], '#6f4228', 3.4),
        v('M92,10 L92,103', 'M86,9 L86,102', [5, 'g', 1], '#6f4228', 6.4),
        v('M59,44 L92,44', 'M62,54 L86,53', [6, 0, 1], '#6f4228', 3.4),
        v('M59,96 L92,96', 'M62,87 L86,86', [7, 0, 1], '#6f4228', 3.4),
      ],
      duoi: `${dat('#dfcdaa', 101)}<rect x="14" y="14" width="81" height="87" fill="#fff0b3"/><path d="M50,101 L59,101 L66,115 L43,115Z" fill="#fff0b3"/><path d="M4,9 Q54.5,-9 105,9 L100,14 H9Z" fill="#b5523b"/><path d="M4,9 Q54.5,-9 105,9" fill="none" stroke="#8d3a29" stroke-width="3" stroke-linecap="round"/>
        <g fill="#cd9160"><rect x="17" y="18" width="33" height="78"/><rect x="59" y="18" width="33" height="78"/></g><g fill="#b97b4a"><rect x="23" y="23" width="21" height="16" rx="2"/><rect x="23" y="50" width="21" height="40" rx="2"/><rect x="65" y="23" width="21" height="16" rx="2"/><rect x="65" y="50" width="21" height="40" rx="2"/></g>`,
      tren: `<g fill="none" stroke="#ffd257" stroke-width="2.6"><circle cx="43" cy="65" r="4.4"/><circle cx="66" cy="65" r="4.4"/></g><g fill="#ffd257"><circle cx="43" cy="60" r="2.2"/><circle cx="66" cy="60" r="2.2"/></g>`,
    },
    '青': {
      nen: ['#eaf6e4', XUONG, TRANG], bong: .24,
      vach: [
        v(['M27,8 C36,21 45,26 54.5,27', 'M54.5,27 C64,26 73,21 82,8'], ['M41,9 C42,22 48,28 58.5,28', 'M58.5,28 C69,28 76,22 78,9'], [[0, 0, .5], [0, .5, 1]], '#2e8a50', 3.6),
        v('M54.5,4 L54.5,56', 'M59,7 L58,53', [1, 0, 1], '#2e8a50', 4.4),
        v(['M22,30 C32,41 43,45 54.5,46', 'M54.5,46 C66,45 77,41 87,30'], ['M45,41 L58,41', 'M58,41 L72,40'], [[2, 0, .5], [2, .5, 1]], '#2e8a50', 3.6),
        v('M20,58 L89,58', 'M42,53 L72,52', [3, 0, 1], '#5f7a6d', 7),
        v('M28,62 L30,103', 'M29,57 L25,100', [4, 0, 1], '#5f7a6d', 3.6),
        v(['M28,62 L81,62', 'M81,62 L79,103'], ['M27,64 L84,63', 'M84,55 L82,103'], [[5, 0, 'g'], [5, 'g', 1]], '#5f7a6d', 3.6),
        v('M29,76 L80,76', 'M43,77 L72,77', [6, 0, 1], '#5f7a6d', 3),
        v('M30,90 L79,90', 'M27,91 L83,90', [7, 0, 1], '#5f7a6d', 3),
      ],
      duoi: `${dat('#cfe6bd', 101)}<g class="dua" style="transform-origin:54.5px 58px"><path d="M27,8 C42,6 53,14 54.5,27 C40,28 30,20 27,8Z M82,8 C67,6 56,14 54.5,27 C69,28 79,20 82,8Z" fill="#7ccb79"/><path d="M22,30 C39,26 53,34 54.5,46 C39,48 26,42 22,30Z M87,30 C70,26 56,34 54.5,46 C70,48 83,42 87,30Z" fill="#5cb568"/></g>
        <path d="M28,60 H81 L79,103 H30Z" fill="#c3d2ca"/><path d="M29,62 H45 V76 H29Z M62,62 H80 V76 H62Z M30,90 H52 V103 H30Z M37,76 H60 V90 H37Z M70,76 H79 V90 H70Z M64,90 H79 V103 H64Z" fill="#aebfb6"/>`,
    },
  };

  // Hình của phần nghĩa trong họ 青. Mỗi vạch chảy thành đúng một nét (hoặc một khúc nét) của chữ thật.
  const n = (hinh, nay, mau, w, lop) => ({ hinh, nay, mau, w, lop });
  window.HINH_NGHIA = {
    '氵': { ten: 'nước', nen: '#e3f3fb',
      vach: [n('M58,28 L58.4,32', [0, 0, 1], '#56b0e4', 17), n('M30,56 L30.4,60', [1, 0, 1], '#56b0e4', 17), n('M68,82 L68.4,86', [2, 0, 1], '#56b0e4', 17)],
      duoi: giot(58, 28, 1.42) + giot(30, 56, 1.42) + giot(68, 82, 1.42), tren: bong(58, 28, 1.4) + bong(30, 56, 1.4) + bong(68, 82, 1.4) },
    '日': { ten: 'mặt trời', nen: '#dcf0fa',
      vach: matTroi.vach([], [[0, 0, 1], [[1, 0, 'g'], [1, 'g', 1]], [2, 0, 1], [3, 0, 1]]).map(([h, , nay, mau, w]) => n(h, nay, mau, w)), duoi: matTroi.duoi },
    '忄': { ten: 'trái tim', nen: '#ffe9ec',
      vach: [
        n('M54.5,35 C46,12 13,18 16,47 C18,66 40,78 54.5,94', [0, 0, 1], '#cf3f57', 4.2),
        n('M54.5,35 C63,12 96,18 93,47 C91,66 69,78 54.5,94', [1, 0, 1], '#cf3f57', 4.2),
        n('M54.5,37 L54.5,90', [2, 0, 1], '#e85d73', 3.4),
      ],
      duoi: `<path class="toa" style="transform-origin:54.5px 56px" d="M54.5,35 C46,12 13,18 16,47 C18,66 40,78 54.5,94 C69,78 91,66 93,47 C96,18 63,12 54.5,35Z" fill="none" stroke="#f5798b" stroke-width="3"/><g><path d="M54.5,35 C46,12 13,18 16,47 C18,66 40,78 54.5,94 C69,78 91,66 93,47 C96,18 63,12 54.5,35Z" fill="#f5798b"/><path d="M26,44 C25,34 31,28 38,28" fill="none" stroke="#ffd3da" stroke-width="5" stroke-linecap="round"/></g>` },
    '言': { ten: 'lời nói', nen: '#fff0e4',
      vach: [
        n('M54.5,8 L54.5,11', [0, 0, 1], '#ef7f4f', 7),
        n('M20,38 C36,14 73,14 89,38', [1, 0, 1], '#ef7f4f', 4.2, 'vang c'),
        n('M30,46 C42,29 67,29 79,46', [2, 0, 1], '#ef7f4f', 4.2, 'vang b'),
        n('M40,54 C47,44 62,44 69,54', [3, 0, 1], '#ef7f4f', 4.2, 'vang'),
        n('M25,66 C27,82 34,92 43,96', [4, 0, 1], '#b92f47', 4.4),
        n(['M25,66 C44,71 65,71 84,66', 'M84,66 C82,82 75,92 66,96'], [[5, 0, 'g'], [5, 'g', 1]], '#b92f47', 4.4),
        n('M43,96 C50,99 59,99 66,96', [6, 0, 1], '#b92f47', 4.4),
      ],
      duoi: `<path d="M25,66 C44,71 65,71 84,66 C82,82 75,92 66,96 C59,99 50,99 43,96 C34,92 27,82 25,66Z" fill="#8c2036"/><path d="M27,67 C45,71.4 64,71.4 82,67 L79.5,75 C64,78 45,78 29.5,75Z" fill="#fff"/><path d="M39,93 C43,84 66,84 70,93 C62,99 47,99 39,93Z" fill="#f58ba0"/>` },
    '米': { ten: 'gạo', nen: '#fdf3d6',
      vach: [
        n('M36,18 L43,29', [0, 0, 1], '#f0bd45', 13), n('M73,18 L66,29', [1, 0, 1], '#f0bd45', 13),
        n(['M20,42 C32,52 44,55 54.5,55', 'M54.5,55 C65,55 77,52 89,42'], [[2, 0, .5], [2, .5, 1]], '#7f9b36', 4),
        n('M54.5,8 L54.5,103', [3, 0, 1], '#7f9b36', 4.4),
        n('M43,67 L34,80', [4, 0, 1], '#f0bd45', 13), n('M66,67 L75,80', [5, 0, 1], '#f0bd45', 13),
      ],
      duoi: `<path d="M20,42 C34,38 48,44 54.5,55 C42,57 28,53 20,42Z M89,42 C75,38 61,44 54.5,55 C67,57 81,53 89,42Z" fill="#b7cf6b"/><g fill="#f0bd45"><ellipse cx="54.5" cy="11" rx="6.4" ry="9.4"/><ellipse cx="45" cy="93" rx="5.4" ry="8" transform="rotate(32 45 93)"/><ellipse cx="64" cy="93" rx="5.4" ry="8" transform="rotate(-32 64 93)"/></g>`,
      tren: `<g fill="none" stroke="#fff3cc" stroke-width="2.4" stroke-linecap="round"><path d="M36,17 L39.5,22.5"/><path d="M73,17 L69.5,22.5"/><path d="M41.5,67 L36.5,74.5"/><path d="M67.5,67 L72.5,74.5"/></g>` },
  };
})();
