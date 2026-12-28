// Dựng toàn bộ trang từ du-lieu.js. Sửa dữ liệu, CSS hay JS xong thì chạy lại:   node build.mjs
// Trang ra là HTML tĩnh: nháy đúp index.html là mở được, không cần máy chủ.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { BO_NGHIA, GOC_AM, HO_MAU, CAU_NOI, BO_KHAC, CHU } from './du-lieu.js';

const GOC = import.meta.dirname; // chạy từ thư mục nào cũng ghi đúng chỗ
const TEN = 'Chữ Hán dễ nhớ';
const KHAU_HIEU = 'Nhớ bộ kiện, đoán được cả họ chữ.';
const MENU = [['bo-nghia', 'Bộ nghĩa'], ['goc-am', 'Gốc âm'], ['ho-chu', 'Họ chữ'], ['cau-noi-am', 'Cầu nối âm']];

// ───────── Tiện ích ─────────
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const khongDau = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const slug = s => khongDau(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const ma = c => 'u' + c.codePointAt(0).toString(16);
const tach = s => (s || '').split(/\s*,\s*/).filter(Boolean);
const HAN = '[\\u2E80-\\u2FDF\\u3400-\\u9FFF\\u{20000}-\\u{3FFFF}]';
const han = (s, lang = 'zh-Hant') => `<span class="han" lang="${lang}">${esc(s)}</span>`;

// Bọc chữ Hán nằm giữa câu tiếng Việt. "经 (giản)", "経 (Nhật)" được gắn đúng ngôn ngữ
// để trình duyệt chọn đúng kiểu chữ của từng nước.
const bocHan = s => esc(s).replace(new RegExp(`(${HAN}+)( \\((giản|Nhật)[^)]*\\))?`, 'gu'), (_, chu, duoi = '', nuoc) =>
  han(chu, nuoc === 'giản' ? 'zh-Hans' : nuoc === 'Nhật' ? 'ja' : 'zh-Hant') + duoi);

// ───────── Nạp và kiểm tra dữ liệu ─────────
const loi = [];
const BO = new Map(); // 人 → bộ kiện
for (const [ds, loai] of [[BO_NGHIA, 'bo-nghia'], [GOC_AM, 'goc-am']]) {
  for (const nhom of ds) for (const b of nhom.bo) {
    if (BO.has(b.chu)) loi.push(`Bộ kiện ${b.chu} bị ghi hai lần`);
    for (const k of ['hv', 'nghia', 'py', 'on', ...(loai === 'bo-nghia' ? ['hinh'] : [])]) if (!b[k]) loi.push(`Bộ kiện ${b.chu} thiếu "${k}"`);
    BO.set(b.chu, { ...b, loai, nhom, file: `${loai}/${slug(tach(b.hv)[0] || '')}-${ma(b.chu).slice(1)}.html` });
  }
}

// Dạng viết trong chữ → bộ gốc (氵 → 水). Lấy từ trường "dang", bỏ phần "trong 汤 (giản)" vì đó là ví dụ.
const dangCua = b => [...(b.dang || '').replace(/[^,]*trong.*$/, '')].filter(c => new RegExp(HAN, 'u').test(c));
const DANG = new Map();
for (const b of BO.values()) for (const d of dangCua(b)) if (!BO.has(d)) DANG.set(d, [...(DANG.get(d) || []), b.chu]);

function docBo(muc, chu) { // '氵' hoặc '月=肉' → { dang, goc }
  const [dang, ghiRo] = muc.split('=');
  if (ghiRo) { if (!BO.has(ghiRo)) loi.push(`Chữ ${chu}: không có bộ ${ghiRo} trong danh sách`); return { dang, goc: ghiRo }; }
  if (BO.has(dang)) return { dang, goc: dang };
  const goc = DANG.get(dang) || [];
  if (goc.length === 1) return { dang, goc: goc[0] };
  if (goc.length > 1) loi.push(`Chữ ${chu}: ${dang} có thể là ${goc.join(' hoặc ')}, ghi rõ kiểu ${dang}=${goc[0]}`);
  else if (!BO_KHAC[dang]) loi.push(`Chữ ${chu}: bộ ${dang} không có trong danh sách (nếu cố ý thì khai nghĩa trong BO_KHAC)`);
  return { dang, goc: null };
}

const TAT_CA = []; // mọi chữ biết cấu tạo: CHU + những bộ kiện có ghi bo/am
const daCo = new Set();
for (const r of [...CHU, ...[...BO.values()].filter(b => b.bo || b.am)]) {
  const laBoKien = BO.has(r.chu);
  if (laBoKien && !r.file) loi.push(`Chữ ${r.chu} đã là bộ kiện: ghi thêm bo/am vào dòng bộ kiện đó, đừng thêm trong CHU`);
  if (daCo.has(r.chu)) loi.push(`Chữ ${r.chu} bị ghi hai lần`);
  daCo.add(r.chu);
  for (const k of ['hv', 'py', 'on', 'nghia']) if (!r[k]) loi.push(`Chữ ${r.chu} thiếu "${k}"`);
  if (r.am && !BO.has(r.am)) loi.push(`Chữ ${r.chu}: gốc âm ${r.am} không có trong danh sách bộ kiện`);
  const bo = (r.bo || '').split(/\s+/).filter(Boolean).map(m => docBo(m, r.chu));
  if (!r.am && !bo.some(b => b.goc)) loi.push(`Chữ ${r.chu} không gắn với bộ kiện nào nên sẽ không hiện ở trang nào`);
  TAT_CA.push({ ...r, bo, laBoKien });
}
for (const h of HO_MAU) if (BO.get(h.chu)?.loai !== 'goc-am') loi.push(`Họ mẫu ${h.chu} không có trong GOC_AM`);
for (const c of CAU_NOI) if (!BO.has(c.vd)) loi.push(`Cầu nối âm ${c.duoi}: ví dụ ${c.vd} không phải bộ kiện`);
if (loi.length) {
  console.error(`Dữ liệu có ${loi.length} lỗi, chưa ghi trang nào:\n- ${loi.join('\n- ')}`);
  process.exit(1);
}

const layAm = b => TAT_CA.filter(r => r.am === b);
const coBo = b => TAT_CA.filter(r => r.am !== b && r.bo.some(x => x.goc === b));
// Bộ khác viết giống hệt khi nằm trong chữ: 月 trăng và 肉 thịt, 阜 và 邑, 王 và 玉
const giongDang = b => [...BO.values()].filter(x => x !== b && [x.chu, ...dangCua(x)].some(d => d === b.chu || dangCua(b).includes(d)));
const HO = new Map(HO_MAU.map(h => [h.chu, h.ghiChu]));
// Chữ hiện đầy đủ nhất ở trang gốc âm; không có gốc âm thì ở trang bộ đầu tiên.
const noiO = r => r.laBoKien ? BO.get(r.chu).file : `${BO.get(r.am || r.bo.find(x => x.goc).goc).file}#${ma(r.chu)}`;

// ───────── Mảnh ghép HTML ─────────
// Tô đậm phần vần để thấy cả họ giống nhau ở đâu: th|anh, q|īng, s|ei.
const PHU_AM = {
  hv: /^(ngh|ng|nh|gh|gi(?=[aeiouy])|kh|ph|qu|th|tr|ch|[bcdghklmnprstvx])/,
  py: /^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])/,
  on: /^(ky|gy|sh|ch|ny|hy|by|py|my|ry|ts|[kgsztjdnhbpmyrwf])/,
};
const toVan = (s, tieng) => tach(s).map(a => {
  const n = khongDau(a).match(PHU_AM[tieng])?.[0].length || 0;
  return `${esc(a.slice(0, n))}<b>${esc(a.slice(n))}</b>`;
}).join(', ');

const baAm = b => `${esc(b.hv)} · ${esc(b.py)} · ${esc(b.on)}`;
const dangChu = r => {
  if (!r.gian && !r.nhat) return '';
  const cac = r.gian === r.nhat ? [`giản, Nhật ${han(r.gian, 'zh-Hans')}`] : [r.gian && `giản ${han(r.gian, 'zh-Hans')}`, r.nhat && `Nhật ${han(r.nhat, 'ja')}`].filter(Boolean);
  return `<small class="dang">${cac.map(x => `<span>${x}</span>`).join(' ')}</small>`;
};

// Một mảnh trong công thức chữ, bấm vào là tới trang của bộ đó. Xanh = bộ nghĩa, tím = gốc âm.
const manh = ({ dang, goc }, laAm, dangXem, kemNghia) => {
  const b = goc && BO.get(goc), nghia = b ? b.nghia : BO_KHAC[dang];
  const chu = `${han(dang)} ${esc(kemNghia ? nghia : b ? tach(b.hv)[0] : nghia)}`;
  const lop = `manh${laAm ? ' am' : ''}`;
  return b && goc !== dangXem ? `<a class="${lop}" href="../${b.file}">${chu}</a>` : `<span class="${lop}">${chu}</span>`;
};

const theChu = (r, dangXem) => {
  const cac = [...r.bo.map(b => manh(b, false, dangXem)), ...(r.am ? [manh({ dang: r.am, goc: r.am }, true, dangXem)] : [])];
  const chu = r.laBoKien ? `<a class="han" lang="zh-Hant" href="../${BO.get(r.chu).file}">${r.chu}</a>` : han(r.chu);
  return `<li class="the-chu" id="${ma(r.chu)}"><div class="to">${chu}${dangChu(r)}</div>
        <div><b>${esc(r.hv)}</b><span class="hai-am">${esc(r.py)} · ${esc(r.on)}</span><span class="nghia">${bocHan(r.nghia)}</span>${cac.length > 1 ? `<span class="ghep">${cac.join('')}</span>` : ''}</div></li>`;
};

const tuHayGap = t => {
  const khac = [t.gian && `giản ${han(t.gian, 'zh-Hans')}`, t.nhat && `Nhật ${han(t.nhat, 'ja')}`].filter(Boolean).join(' · ');
  return `<span class="tu">${han(t.chu)} ${esc(t.hv)}</span>${t.nghia !== t.hv ? ` <span class="nghia">${esc(t.nghia)}</span>` : ''}${khac ? `<small class="dang">${khac}</small>` : ''}`;
};

// Trên điện thoại mỗi dòng của bảng thành một thẻ, nên ghi role để trình đọc màn hình vẫn hiểu là bảng.
// cot: [[tên cột, class]…], dong: [{ id, o: [nội dung từng ô] }…]
const bang = (lop, cot, dong) => `<table class="${lop}" role="table"><thead role="rowgroup"><tr role="row">${cot.map(([t, c]) => `<th role="columnheader" scope="col" class="${c}">${esc(t)}</th>`).join('')}</tr></thead>
      <tbody role="rowgroup">
      ${dong.map(({ id, o }) => `<tr role="row"${id ? ` id="${id}"` : ''}>${o.map((x, i) => `<td role="cell" class="${cot[i][1]}"${x ? '' : ' data-trong'}><span class="nhan" aria-hidden="true">${esc(cot[i][0])}</span>${x || '—'}</td>`).join('')}</tr>`).join('\n      ')}
      </tbody></table>`;

function bangHo(ds, goc) {
  const coTu = ds.some(r => r.tu);
  const cot = [['Chữ', 'c-chu'], ['Hán Việt', 'c-hv'], ['Pinyin', 'c-py'], ["On'yomi", 'c-on'], ['Nghĩa', 'c-nghia'], ['Bộ nghĩa', 'c-bo'], ...(coTu ? [['Từ hay gặp', 'c-tu']] : [])];
  return bang('ho', cot, ds.map(r => ({ id: ma(r.chu), o: [`<div class="to">${han(r.chu)}${dangChu(r)}</div>`, toVan(r.hv, 'hv'), toVan(r.py, 'py'), toVan(r.on, 'on'), bocHan(r.nghia),
    r.bo.map(b => manh(b, false, goc, true)).join(''), ...(coTu ? [r.tu ? tuHayGap(r.tu) : ''] : [])] })));
}

const oTim = (up, lon) => `<div class="tim-khung${lon ? '' : ' gon'}">
        <form class="tim" role="search" data-goc="${up}"><label class="an" for="tim">Tìm chữ theo chữ Hán, Hán Việt, pinyin, on'yomi hoặc nghĩa</label><input id="tim" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${lon ? 'Thử: 青, thanh, qing, sei, nước' : 'Tìm chữ, âm, nghĩa'}" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="tim-ds" /><button type="submit">Tra chữ</button></form>
        <div class="tim-kq" hidden><p class="tim-dem" role="status"></p><div id="tim-ds" role="listbox" aria-label="Kết quả"></div></div>
      </div>`;

const logo = up => `<a class="brand" href="${up}index.html"><span class="mark" aria-hidden="true">${han('人')}</span> ${TEN}</a>`;

// rieng: thẻ CSS và JS riêng của trang, dùng thay cho hai file của ô tìm
function trang({ up, muc, tieuDe, moTa, duong, than, rieng }) {
  const menu = MENU.map(([m, t]) => `<a href="${up}${m}/index.html"${m === muc ? ' aria-current="true"' : ''}>${t}</a>`).join('');
  const crumb = duong ? `<div class="tren"><nav class="crumb" aria-label="Đường dẫn">${duong.map(([t, h]) => h ? `<a href="${h}">${t}</a>` : `<span aria-current="page">${t}</span>`).join(' › ')}</nav>${oTim(up)}</div>` : '';
  return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(tieuDe)} — ${TEN}</title>
  <meta name="description" content="${esc(moTa)}" />
  <link rel="icon" href="${up}favicon.svg" type="image/svg+xml" />
  <link rel="stylesheet" href="${up}styles.css" />
  ${rieng || `<script src="${up}chi-muc.js" defer></script>
  <script src="${up}tra.js" defer></script>`}
</head>
<body>
  <div class="wrap">
    <header>${logo(up)}<nav class="nav" aria-label="Mục chính">${menu}</nav></header>
    <main>
      ${crumb}
      ${than}
    </main>
    <footer>
      <div class="foot-grid">
        <div class="foot-brand">${logo(up)}<p>${KHAU_HIEU}</p></div>
        <nav class="foot-col" aria-label="Khám phá"><p class="foot-h">Khám phá</p>${menu}</nav>
        <div class="foot-col"><p class="foot-h">Cùng nhà</p><a href="https://leona3893.github.io/don-gian-hoa/">IT nói tiếng người</a></div>
        <div class="foot-col"><p class="foot-h">Nguồn</p><p>Âm đọc và từ ghép dùng dữ liệu của KANJIDIC2, JMdict, CC-CEDICT và Unihan. <a href="${up}cau-noi-am/index.html#nguon">Xem nguồn và giấy phép</a></p></div>
      </div>
    </footer>
  </div>
</body>
</html>
`;
}

// ───────── Các trang ─────────
const TRANG = new Map(); // đường dẫn file → nội dung
const idNhom = nhom => slug(nhom.chuDe || nhom.tieuDe.replace('Hán Việt', ''));
const tenNhom = nhom => nhom.chuDe || nhom.tieuDe.replace(/^Hán Việt (kết thúc (bằng )?)?/, '').replace(/^./, c => c.toUpperCase());
const soBo = ds => ds.reduce((n, g) => n + g.bo.length, 0);
const soNghia = soBo(BO_NGHIA), soAm = soBo(GOC_AM);

const theBo = b => `<a class="the-bo" href="${b.file.split('/')[1]}"><span class="to">${han(b.chu)}${dangCua(b).length ? `<small class="han" lang="zh-Hant">${dangCua(b).join(' ')}</small>` : ''}</span><b>${esc(b.hv)}</b><span>${esc(b.nghia)}</span></a>`;
const theGoc = b => `<a class="the-goc" href="${b.file.split('/')[1]}">${han(b.chu)}<span><b>${esc(b.hv)}</b><span class="hai-am">${esc(b.py)} · ${esc(b.on)}</span></span><span class="han ho-hang" lang="zh-Hant">${layAm(b.chu).slice(0, 6).map(r => r.chu).join(' ')}</span></a>`;
const nhayToi = (ds, ten) => `<nav class="chips" aria-label="${ten}">${ds.map(g => `<a class="chip" href="#${idNhom(g)}">${esc(tenNhom(g))}</a>`).join('')}</nav>`;
const dauMuc = (ten, dem) => `<div class="section-head"><h2>${ten}</h2><span class="count">${dem}</span></div>`;

// Các trò chơi trên trang chủ: thư mục, tên file bìa, tên trò (đúng như trên trang trò), một câu mời
const TRO = [
  ['doan-am', 'thuyen', 'Đoán âm từ tiếng Việt', 'Chở chữ qua ba bến Việt, Trung, Nhật, đoán âm từng bến.'],
  ['rap-chu', 'bia', 'Ráp mảnh thành chữ', 'Thêm một mảnh, nhân vật biến hình theo nghĩa chữ mới.'],
  ['nghe-tu', 'bia', 'Nghe vẹt đoán từ', 'Vẹt nói tiếng Nhật, tiếng Trung. Bạn đoán tiếng Việt là gì.'],
  ['lac-ho', 'bia', 'Tìm chữ lạc họ', 'Sói đeo mặt nạ trà trộn vào đàn. Bạn nhìn chữ mà tìm ra nó.'],
];

// Trang chủ
{
  const mau = BO.get('青');
  const buoc = [
    ['bo-nghia', '氵', '', `${soNghia} bộ nghĩa`, `Nhớ hình để đoán nghĩa. Thấy ${han('氵')} là nghĩ tới nước.`],
    ['goc-am', '青', ' am', `${soAm} gốc âm`, `Nhớ âm để đoán cách đọc. Thấy ${han('青')} là nghĩ tới thanh, qīng, sei.`],
    ['ho-chu', '清', ' hai', `${HO_MAU.length} họ chữ mẫu`, `Học cả nhóm một lần. ${han('清')} là nước ${han('氵')} cộng âm ${han('青')}.`],
  ];
  TRANG.set('index.html', trang({
    up: '', tieuDe: 'Học chữ theo bộ kiện và họ chữ',
    moTa: `Học chữ Hán cho cả tiếng Trung và tiếng Nhật: ${soNghia + soAm} bộ kiện, họ chữ cùng gốc âm, tra theo Hán Việt, pinyin và on'yomi.`,
    than: `<section class="hero">
        <div><p class="eyebrow">Dùng chung cho tiếng Trung và tiếng Nhật</p><h1>Chữ Hán không khó.<br>Chỉ cần học <span class="accent">theo họ.</span></h1><p class="sub">Nhớ ${soNghia + soAm} bộ kiện, rồi học chữ theo từng nhóm. Âm Hán Việt bạn biết sẵn là cầu nối sang pinyin và on'yomi.</p>
      ${oTim('', true)}</div>
        <aside class="hero-card"><p class="nho">Học thử một họ</p><h2>${han('青')} thanh</h2>
          <table><thead class="an"><tr><th scope="col">Chữ</th><th scope="col">Hán Việt</th><th scope="col">Pinyin</th><th scope="col">On'yomi</th></tr></thead><tbody>${layAm('青').filter(r => !r.on.includes(',')).slice(0, 4).map(r => `<tr><td>${han(r.chu)}</td><td>${toVan(r.hv, 'hv')}</td><td>${toVan(r.py, 'py')}</td><td>${toVan(tach(r.on)[0], 'on')}</td></tr>`).join('')}</tbody></table>
          <a href="${mau.file}">Đọc cả họ ${han('青')} →</a></aside>
      </section>
      <section class="section">
        ${dauMuc('Học theo ba bước', `${soNghia + soAm} bộ kiện, ${CHU.length} chữ`)}
        <ol class="buoc">${buoc.map(([m, c, lop, t, p]) => `<li><a class="term${lop}" href="${m}/index.html"><span class="o-chu nho${lop}">${han(c)}</span><h3>${t}</h3><p>${p}</p></a></li>`).join('')}</ol>
        <p class="cap">${soNghia + soAm} bộ kiện này cộng các nét đơn ghép trọn được 78% chữ Jōyō của Nhật và 80% chữ Trung thông dụng, tính theo dạng phồn thể.</p>
      </section>
      <section class="section">
        ${dauMuc('Học qua trò chơi', `${TRO.length} trò`)}
        <div class="tro">${TRO.map(([m, bia, ten, moi]) => `<a class="term" href="${m}/index.html"><span class="bia"><img src="${m}/${bia}.svg" alt="" width="400" height="270" /></span><h3>${ten}</h3><p>${moi}</p></a>`).join('')}</div>
        <p class="cap">Với đuôi -ng, -n, -m, -c, -t, nhìn âm Hán Việt là đoán đúng âm cuối của pinyin và on'yomi từ 94% trở lên. <a href="cau-noi-am/index.html">Xem&nbsp;cầu&nbsp;nối&nbsp;âm</a></p>
      </section>
      <section class="section">
        ${dauMuc('Bộ nghĩa theo chủ đề', `${soNghia} bộ`)}
        <div class="grid">${BO_NGHIA.map(g => `<a class="term" href="bo-nghia/index.html#${idNhom(g)}"><span class="mau-chu han" lang="zh-Hant">${g.bo.slice(0, 5).map(b => b.chu).join(' ')}</span><h3>${esc(g.chuDe)}</h3><p>${g.bo.length} bộ</p></a>`).join('')}</div>
      </section>
      <section class="section">
        ${dauMuc('Gốc âm theo vần Hán Việt', `${soAm} gốc âm`)}
        <div class="grid">${GOC_AM.map(g => `<a class="term am" href="goc-am/index.html#${idNhom(g)}"><span class="mau-chu han" lang="zh-Hant">${g.bo.slice(0, 5).map(b => b.chu).join(' ')}</span><h3>${esc(tenNhom(g))}</h3><p>${g.bo.length} gốc âm</p></a>`).join('')}</div>
      </section>`,
  }));
}

// Trang danh sách bộ nghĩa, gốc âm
TRANG.set('bo-nghia/index.html', trang({
  up: '../', muc: 'bo-nghia', tieuDe: `${soNghia} bộ nghĩa`, moTa: `${soNghia} bộ nghĩa chia theo chủ đề, kèm hình gợi nhớ, Hán Việt, pinyin và on'yomi.`,
  duong: [['Trang chủ', '../index.html'], ['Bộ nghĩa']],
  than: `<div class="dau-trang"><h1>${soNghia} bộ nghĩa</h1><p class="sub">Bộ nghĩa cho biết chữ thuộc về chuyện gì: có ${han('氵')} thường liên quan tới nước, có ${han('言')} thường liên quan tới lời nói. Trong mỗi chủ đề, bộ gặp nhiều xếp trước.</p></div>
      ${nhayToi(BO_NGHIA, 'Nhảy tới chủ đề')}
      ${BO_NGHIA.map(g => `<section class="nhom" id="${idNhom(g)}">${dauMuc(esc(g.chuDe), `${g.bo.length} bộ`)}<div class="luoi-bo">${g.bo.map(b => theBo(BO.get(b.chu))).join('')}</div></section>`).join('\n      ')}`,
}));
TRANG.set('goc-am/index.html', trang({
  up: '../', muc: 'goc-am', tieuDe: `${soAm} gốc âm`, moTa: `${soAm} gốc âm chia theo vần Hán Việt, kèm các chữ cùng họ.`,
  duong: [['Trang chủ', '../index.html'], ['Gốc âm']],
  than: `<div class="dau-trang"><h1>${soAm} gốc âm</h1><p class="sub">Gốc âm cho biết chữ đọc gần giống gì. Thấy ${han('青')} trong một chữ lạ thì đoán ngay âm quanh "thanh, qīng, sei". Trong mỗi vần, họ đông xếp trước.</p></div>
      ${nhayToi(GOC_AM, 'Nhảy tới vần')}
      ${GOC_AM.map(g => `<section class="nhom" id="${idNhom(g)}">${dauMuc(esc(g.tieuDe), `${g.bo.length} gốc âm`)}<p class="cap">${bocHan(g.ghiChu)}</p><div class="luoi-goc">${g.bo.map(b => theGoc(BO.get(b.chu))).join('')}</div></section>`).join('\n      ')}`,
}));

// Trang họ chữ mẫu
TRANG.set('ho-chu/index.html', trang({
  up: '../', muc: 'ho-chu', tieuDe: `${HO_MAU.length} họ chữ mẫu`, moTa: `${HO_MAU.length} họ chữ cùng gốc âm, đủ Hán Việt, pinyin, on'yomi, nghĩa và từ hay gặp.`,
  duong: [['Trang chủ', '../index.html'], ['Họ chữ']],
  than: `<div class="dau-trang"><h1>${HO_MAU.length} họ chữ mẫu</h1><p class="sub">Mỗi họ học một lần cả nhóm, so ba cột âm với nhau. Xếp từ họ đều âm nhất đến họ lệch âm nhất, cứ học theo số thứ tự.</p></div>
      <ol class="ds-ho">${HO_MAU.map((h, i) => { const b = BO.get(h.chu); return `<li><a href="../${b.file}"><span class="o-chu nho am">${han(b.chu)}</span><span><b>${i + 1}. ${baAm(b)}</b><span class="han ho-hang" lang="zh-Hant">${layAm(b.chu).map(r => r.chu).join(' ')}</span><span class="nghia">${bocHan(h.ghiChu)}</span></span></a></li>`; }).join('')}</ol>`,
}));

// Trang cầu nối âm + quy ước + nguồn
TRANG.set('cau-noi-am/index.html', trang({
  up: '../', muc: 'cau-noi-am', tieuDe: 'Cầu nối âm Hán Việt', moTa: "Bảng đoán âm cuối pinyin và on'yomi từ âm cuối Hán Việt, đo trên 2.128 chữ Jōyō.",
  duong: [['Trang chủ', '../index.html'], ['Cầu nối âm']],
  than: `<article class="article"><h1>Cầu nối âm</h1><p class="sub">Nhìn âm cuối Hán Việt là đoán được âm cuối của hai tiếng kia.</p>
      ${bang('ho cau', [['Hán Việt', 'c-duoi'], ['Pinyin', 'c-nua'], ["On'yomi", 'c-nua'], ['Ví dụ', 'c-vd']], CAU_NOI.map(c => { const b = BO.get(c.vd); return { o: [`<b>${esc(c.duoi)}</b>`, esc(c.py), esc(c.on), `<a href="../${b.file}">${han(b.chu)}</a> ${esc(tach(b.hv)[0])}, ${esc(tach(b.py)[0])}, ${esc(tach(b.on)[0])}`] }; }))}
      <p class="cap">Tỷ lệ đo trên 2.128 chữ Jōyō. Bảng chỉ nói về âm cuối; phụ âm đầu và thanh điệu vẫn phải học theo chữ.</p>
      <h2 id="quy-uoc">Quy ước trên site</h2>
      <ul>
        <li>Chữ viết ở dạng phồn thể, vì bộ kiện còn nguyên nhất ở dạng này. Dạng giản thể và dạng Nhật ghi ngay bên dưới khi khác.</li>
        <li>On'yomi viết bằng chữ Latin; ō, ū là nguyên âm kéo dài.</li>
        <li>Chữ có nhiều âm chỉ ghi âm chính.</li>
        <li>${bocHan('儿, 厂, 广, 几 ở đây là bộ kiện. Trong giản thể chúng còn là chữ riêng, đọc khác: ér (兒), chǎng (廠), guǎng (廣), jǐ (幾).')}</li>
        <li>Hình gợi nhớ là mẹo nhớ, không phải lúc nào cũng đúng nguồn gốc chữ.</li>
      </ul>
      <h2 id="nguon">Nguồn và giấy phép</h2>
      <ul>
        <li>Hán Việt: <a href="https://github.com/ph0ngp/hanviet-pinyin-wordlist">hanviet-pinyin-wordlist</a>, © 2024 Phong Phan, <a href="https://github.com/ph0ngp/hanviet-pinyin-wordlist/blob/main/LICENSE">giấy phép MIT</a> (tổng hợp từ từ điển của Thiều Chửu, Trần Văn Chánh, Nguyễn Quốc Hùng); đối chiếu thêm với KANJIDIC2</li>
        <li>Pinyin: <a href="https://www.unicode.org/charts/unihan.html">Unihan</a>, © Unicode, Inc., <a href="https://www.unicode.org/license.txt">Unicode License V3</a></li>
        <li>On'yomi: <a href="https://www.edrdg.org/wiki/index.php/KANJIDIC_Project">KANJIDIC2</a> và Unihan</li>
        <li>Cấu tạo chữ: <a href="https://github.com/skishore/makemeahanzi">Make Me a Hanzi</a>, <a href="https://github.com/cjkvi/cjkvi-ids">cjkvi-ids</a></li>
        <li>Từ ghép: <a href="https://cc-cedict.org/">CC-CEDICT</a> và <a href="https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project">JMdict</a></li>
      </ul>
      <p>KANJIDIC2 và JMdict là tài sản của Electronic Dictionary Research and Development Group, được dùng ở đây theo <a href="https://www.edrdg.org/edrdg/licence.html">giấy phép của nhóm</a>. Hai bộ này và CC-CEDICT đều theo giấy phép <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.vi">CC BY-SA 4.0</a>; phần dữ liệu lấy từ đó đã được chọn lọc, chỉnh sửa và vẫn theo giấy phép này.</p></article>`,
}));

// Bảng ba âm kèm nút nghe, hai trò chơi dùng chung
const loa = t => `<button class="loa" type="button" aria-label="Nghe tiếng ${t}" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z" fill="currentColor"/><path d="M15 9a4.2 4.2 0 0 1 0 6M17.5 6.5a7.7 7.7 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>`;
const bangAm = id => `<dl class="ba-am ba-ben" id="${id}"><div><dt>Việt</dt><dd lang="vi"></dd></div><div><dt>Trung</dt><dd lang="zh-Latn"></dd>${loa('Trung')}</div><div><dt>Nhật</dt><dd lang="ja-Latn"></dd>${loa('Nhật')}</div></dl>`;

// Trò đoán âm. Phần chơi nằm ở doan-am/*.js, đây chỉ dựng khung trang
{
  TRANG.set('doan-am/index.html', trang({
    up: '../', tieuDe: 'Trò chơi đoán âm từ tiếng Việt', moTa: "Thuyền chở chữ Hán qua ba bến Việt, Trung, Nhật. Bạn dựa vào âm Hán Việt để đoán pinyin và on'yomi.",
    rieng: ['<link rel="stylesheet" href="doan-am.css" />', ...['net', 'chu', 'bien', 'doan-am'].map(f => `<script src="${f}.js" defer></script>`)].join('\n  '),
    than: `<div class="doan-dau"><h1>Đoán âm từ tiếng Việt</h1><span class="tag" id="ten-man"></span><p class="brief"><span id="mo"></span> Nhiều chữ khác cũng đổi như vậy.</p></div>
      <noscript><p class="analogy">Trò này cần bật JavaScript mới chơi được.</p></noscript>
      <section class="doan" aria-label="Trò đoán âm">
        <svg class="bien" id="bien" viewBox="0 0 400 270" preserveAspectRatio="xMidYMid slice" role="img"></svg>
        <div class="ban-doan">
          <p class="loi" id="loi" role="status"></p>
          <div class="hang-hoi"><h2 class="cau-hoi" id="cau-hoi"></h2><p class="thu-tu" id="thu-tu"></p></div>
          <div class="chon-am" id="chon-am" role="group" aria-labelledby="cau-hoi"><button type="button"></button><button type="button"></button><button type="button"></button></div>
          <button class="tiep" id="tiep" type="button" hidden></button><button class="tiep lai" id="lai" type="button" hidden>Chơi lại màn này</button>
          ${bangAm('ba-ben')}
        </div>
        <p class="chu-thich">Cách chơi: bấm âm bạn đoán, thuyền sẽ chở chữ sang bến đó rồi lộ đáp án. Chữ trên buồm giữ nguyên, hai thùng âm thì đổi nhãn theo từng bến. Để ý thùng tím, nó đổi rất đều.</p>
      </section>
      <section class="cac-man" aria-labelledby="muc-man">${dauMuc('<span id="muc-man">Chọn màn</span>', '8 chữ mỗi màn')}<ol id="ds-man"></ol></section>
      <section class="so" id="so" aria-labelledby="muc-so" hidden>${dauMuc('<span id="muc-so">Các chữ đã qua ba bến</span>', '')}<ul></ul></section>
      <p class="cap">Nét chữ họ ${han('青')} dựa trên <a href="https://kanjivg.tagaini.net/">KanjiVG</a>, © Ulrich Apel, giấy phép <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.vi">CC BY-SA 3.0</a>. Điểm chỉ lưu trên máy bạn.</p>`,
  }));
}

// Trò ráp chữ. Phần chơi nằm ở rap-chu/*.js; nút, bảng âm, thẻ chọn màn dùng chung kiểu với trò đoán âm
TRANG.set('rap-chu/index.html', trang({
  up: '../', tieuDe: 'Trò chơi ráp mảnh thành chữ', moTa: 'Mỗi họ chữ Hán là một nhân vật. Ráp thêm một mảnh nghĩa, nhân vật biến hình theo nghĩa của chữ mới.',
  rieng: ['../doan-am/doan-am', 'rap-chu'].map(f => `<link rel="stylesheet" href="${f}.css" />`).concat(['net', 'hinh', 'chu', 'rap-chu'].map(f => `<script src="${f}.js" defer></script>`)).join('\n  '),
  than: `<div class="doan-dau"><h1>Ráp mảnh thành chữ</h1><span class="tag" id="ten-man"></span><p class="brief">Đổi một mảnh là ra chữ khác, âm vẫn gần giống.</p></div>
      <noscript><p class="analogy">Trò này cần bật JavaScript mới chơi được.</p></noscript>
      <section class="rap" aria-label="Trò ráp chữ">
        <div class="de"><div class="de-hinh tinh" id="de-hinh" role="img" hidden></div><div class="hang-hoi"><h2 class="cau-hoi" id="cau-hoi"></h2><p class="thu-tu" id="thu-tu"></p></div></div>
        <svg class="bien" id="san" viewBox="0 0 400 270" preserveAspectRatio="xMidYMid slice" role="img"></svg>
        <div class="khay" id="khay" role="group" aria-labelledby="cau-hoi" hidden></div>
        <p class="loi" id="loi" role="status"></p>
        <div class="hang-nut"><button class="tiep" id="tiep" type="button"></button><button class="tiep lai" id="lai" type="button" hidden>Chơi lại màn này</button></div>
        ${bangAm('ba-am')}
        <p class="chu-thich">Cách chơi: kéo một mảnh vào ô trống trên bảng, hoặc bấm vào mảnh đó. Mảnh nào cũng ráp ra chữ thật, nên ráp sai vẫn gặp thêm một chữ. <b class="n">Xanh lá</b> là phần nghĩa, <b class="a">tím</b> là phần âm.</p>
      </section>
      <section class="cac-man rap-man tinh" aria-labelledby="muc-man">${dauMuc('<span id="muc-man">Chọn màn</span>', '5 chữ mỗi màn')}<ol id="ds-man"></ol></section>
      <section class="bo-anh tinh" id="bo-anh" aria-labelledby="muc-anh" hidden>${dauMuc('<span id="muc-anh"></span>', '')}<ul></ul></section>
      <p class="cap">Hình và câu nhớ là mẹo, không phải lúc nào cũng đúng nguồn gốc chữ. Điểm chỉ lưu trên máy bạn.</p>`,
}));

// Trò nghe đoán từ. Phần chơi nằm ở nghe-tu/*.js, đây chỉ dựng khung trang; bảng âm và khung mượn của hai trò trước
{
  const nut = (id, ten, hinh, them = '') => `<button type="button" id="${id}"${them}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${hinh}</svg>${ten}</button>`;
  TRANG.set('nghe-tu/index.html', trang({
    up: '../', tieuDe: 'Trò chơi nghe vẹt đoán từ', moTa: 'Vẹt nói tiếng Nhật hoặc tiếng Trung, bạn nghe và đoán xem đó là từ nào trong tiếng Việt.',
    rieng: ['../doan-am/doan-am', '../rap-chu/rap-chu', 'nghe-tu'].map(f => `<link rel="stylesheet" href="${f}.css" />`).concat(['hinh', 'tu', 'nghe-tu'].map(f => `<script src="${f}.js" defer></script>`)).join('\n  '),
    than: `<div class="doan-dau"><h1>Nghe vẹt đoán từ</h1><span class="tag" id="ten-man"></span><p class="brief">Nghe tiếng Nhật, tiếng Trung mà đoán ra tiếng Việt.</p></div>
      <noscript><p class="analogy">Trò này cần bật JavaScript mới chơi được.</p></noscript>
      <section class="nghe" aria-label="Trò nghe đoán từ">
        <div class="hang-hoi"><h2 class="cau-hoi" id="cau-hoi"></h2><p class="thu-tu" id="thu-tu"></p></div>
        <svg class="bien" id="san" viewBox="0 0 400 270" preserveAspectRatio="xMidYMid slice" role="img"></svg>
        <div class="nut-nghe" id="nut-nghe" role="group" aria-label="Nghe vẹt nói" hidden>${nut('nghe-lai', 'Nghe lại', '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.7 7.7 0 0 1 0 11"/>')}${nut('nghe-cham', 'Chậm', '<path d="M4 15.5a6.8 6.8 0 0 1 13.6 0Z" fill="currentColor"/><path d="M17.6 15.5c.2-3.6 4.4-4 4.4-1.4 0 1.7-1.7 2-3.4 2H4M7 16v2.6M14.6 16v2.6"/>')}${nut('xem-chu', 'Xem chữ', '<path d="M2.5 12S6 6.2 12 6.2 21.5 12 21.5 12 18 17.8 12 17.8 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.5"/>', ' aria-pressed="false"')}</div>
        <div class="the-tu tinh" id="the-tu" role="group" aria-labelledby="cau-hoi" hidden></div>
        <p class="loi" id="loi" role="status"></p>
        <div class="chon-tieng tinh" id="chon-tieng" role="group" aria-label="Chọn tiếng cho vẹt nói"></div>
        <div class="hang-nut"><button class="tiep" id="tiep" type="button" hidden></button><button class="tiep lai" id="tieng-kia" type="button" hidden></button></div>
        ${bangAm('ba-am')}
        <p class="chu-thich">Cách chơi: nghe vẹt nói rồi bấm vào từ tiếng Việt cùng gốc. Chọn sai thì vẹt đọc cho nghe từ bạn vừa chọn, rồi nói lại từ đang hỏi. Mỗi từ trúng ngay lần đầu, vẹt được một trái ớt.</p>
      </section>
      <section class="cac-man rap-man nghe-man tinh" aria-labelledby="muc-man">${dauMuc('<span id="muc-man">Chọn màn</span>', '8 từ mỗi màn')}<ol id="ds-man"></ol></section>
      <section class="bo-anh so-tu tinh" id="bo-anh" aria-labelledby="muc-anh" hidden>${dauMuc('<span id="muc-anh">Sổ từ của vẹt</span>', 'Bấm vào âm để nghe lại')}<ul></ul></section>
      <p class="cap">Vẹt nói bằng giọng đọc của trình duyệt, nên mỗi máy nghe mỗi khác. Câu nhớ là mẹo, không phải lúc nào cũng đúng nguồn gốc chữ. Điểm chỉ lưu trên máy bạn.</p>`,
  }));
}

// Trò tìm chữ lạc họ. Phần chơi nằm ở lac-ho/*.js, đây chỉ dựng khung trang; nút và khung mượn của hai trò đầu
TRANG.set('lac-ho/index.html', trang({
  up: '../', tieuDe: 'Trò chơi tìm chữ lạc họ', moTa: 'Mỗi họ chữ Hán là một đàn thú, con nào cũng đeo bảng ghi một chữ. Bạn nhìn chữ mà tìm ra con sói đeo mặt nạ.',
  rieng: ['../doan-am/doan-am', '../rap-chu/rap-chu', 'lac-ho'].map(f => `<link rel="stylesheet" href="${f}.css" />`).concat(['hinh', 'dan', 'tach', 'lac-ho'].map(f => `<script src="${f}.js" defer></script>`)).join('\n  '),
  than: `<div class="doan-dau"><h1>Tìm chữ lạc họ</h1><span class="tag" id="ten-man"></span><p class="brief">Sói đeo mặt nạ trà trộn vào đàn. Bạn nhìn chữ trên bảng mà tìm ra nó.</p></div>
      <noscript><p class="analogy">Trò này cần bật JavaScript mới chơi được.</p></noscript>
      <section class="lac" aria-label="Trò tìm chữ lạc họ">
        <div class="hang-hoi"><h2 class="cau-hoi" id="cau-hoi"></h2><p class="thu-tu" id="thu-tu"></p></div>
        <div class="san-khau"><svg class="bien" id="san" viewBox="0 0 400 314" preserveAspectRatio="xMidYMid slice" role="img"></svg><div class="nut-con" id="nut-con" role="group" aria-labelledby="cau-hoi" hidden></div></div>
        <button class="nut-keu" id="nut-keu" type="button" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4c5 0 9 3 9 7s-4 7-9 7c-.9 0-1.8-.1-2.6-.3L5 20.5l.7-4.2C4 15 3 13.1 3 11c0-4 4-7 9-7Z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/></svg>Cho cả đàn kêu</button>
        <p class="loi" id="loi" role="status"></p>
        <div class="hang-nut"><button class="tiep" id="tiep" type="button"></button><button class="tiep lai" id="lai" type="button" hidden>Chơi lại màn này</button></div>
        <table class="bang-dan" id="bang-dan" hidden></table>
        <p class="chu-thich" id="cach-choi">Cách chơi: bấm vào con bạn nghi. Bấm nhầm con thật thì nó giận, rồi chỉ cho bạn mảnh chung của cả đàn. Nhìn không ra thì bấm Cho cả đàn kêu. Bắt trúng ngay lần đầu, chó được một khúc xương.</p>
      </section>
      <section class="cac-man rap-man lac-man tinh" aria-labelledby="muc-man">${dauMuc('<span id="muc-man">Chọn màn</span>', '4 đàn mỗi màn')}<ol id="ds-man"></ol></section>
      <section class="bo-anh so-dan tinh" id="bo-anh" aria-labelledby="muc-anh" hidden>${dauMuc('<span id="muc-anh">Sổ bầy đàn</span>', '')}<ul></ul></section>
      <p class="cap">Câu nhớ là mẹo, không phải lúc nào cũng đúng nguồn gốc chữ. Điểm chỉ lưu trên máy bạn.</p>`,
}));

// Trang từng bộ kiện
for (const loai of ['bo-nghia', 'goc-am']) {
  const ds = [...BO.values()].filter(b => b.loai === loai);
  ds.forEach((b, i) => {
    const laAm = loai === 'goc-am', ten = tach(b.hv)[0], h1 = `${laAm ? 'Họ' : 'Bộ'} ${ten}`;
    const am = layAm(b.chu), co = coBo(b.chu), viDu = [...am, ...co].slice(0, 4).map(r => `${r.chu} ${tach(r.hv)[0]}`).join(', ');
    const muc = [];
    if (am.length) muc.push(`<section>${dauMuc(laAm ? 'Các chữ trong họ' : `Chữ lấy âm từ ${han(b.chu)}`, `${am.length} chữ`)}
      ${laAm ? bangHo(am, b.chu) : `<ul class="luoi-chu">${am.map(r => theChu(r, b.chu)).join('\n      ')}</ul>`}</section>`);
    if (co.length) muc[laAm ? 'push' : 'unshift'](`<section>${dauMuc(laAm ? `Chữ khác có ${han(b.chu)}` : 'Chữ có bộ này', `${co.length} chữ`)}
      <ul class="luoi-chu">${co.map(r => theChu(r, b.chu)).join('\n      ')}</ul></section>`);
    const ke = (x, nhan, lop) => x ? `<a class="${lop}" href="${x.file.split('/')[1]}"><small>${nhan}</small>${han(x.chu)} ${esc(tach(x.hv)[0])}</a>` : '<span></span>';
    TRANG.set(b.file, trang({
      up: '../', muc: loai, tieuDe: `${h1} ${b.chu}: ${b.nghia}`,
      moTa: `${h1} ${b.chu} nghĩa là ${b.nghia}. Pinyin ${b.py}, on'yomi ${b.on}.${viDu ? ` Có trong ${viDu}.` : ''}`,
      duong: [['Trang chủ', '../index.html'], [laAm ? 'Gốc âm' : 'Bộ nghĩa', 'index.html'], [esc(tenNhom(b.nhom)), `index.html#${idNhom(b.nhom)}`], [`${han(b.chu)} ${esc(ten)}`]],
      than: `<article>
      <div class="dau-bo"><div class="o-chu${laAm ? ' am' : ''}">${han(b.chu)}</div>
        <div><span class="tag${laAm ? ' am' : ''}">${HO.has(b.chu) ? 'Họ chữ mẫu' : laAm ? 'Gốc âm' : esc(b.nhom.chuDe)}</span><h1>${esc(h1)}</h1><p class="brief">${bocHan(b.nghia)}</p>${b.dang ? `<p class="dang-khac">Dạng khác: ${bocHan(b.dang.replace(/(^|, )trong /g, '$1xem trong '))}</p>` : ''}
        <dl class="ba-am"><div><dt>Hán Việt</dt><dd>${toVan(b.hv, 'hv')}</dd></div><div><dt>Pinyin</dt><dd>${toVan(b.py, 'py')}</dd></div><div><dt>On'yomi</dt><dd>${toVan(b.on, 'on')}</dd></div></dl></div></div>
      ${b.hinh ? `<div class="analogy"><strong>Hình gợi nhớ:</strong> ${bocHan(b.hinh)}.</div>` : ''}${laAm ? `<div class="analogy am"><strong>Để ý:</strong> ${HO.has(b.chu) ? bocHan(HO.get(b.chu)) : `${bocHan(b.nhom.ghiChu)} <a href="../cau-noi-am/index.html">Xem cầu nối âm</a>`}</div>` : ''}
      ${giongDang(b).map(x => `<div class="analogy${laAm ? ' am' : ''}"><strong>Dễ nhầm:</strong> ${x.dang ? '' : `dạng ${han(x.chu)} của bộ này trông giống hệt `}<a href="../${x.file}">${han(x.chu)} ${esc(tach(x.hv)[0])}</a> (${esc(x.nghia)})${x.dang ? ` khi nằm trong chữ cũng viết là ${bocHan(x.dang)}` : ''}.</div>`).join('')}
      ${muc.join('\n      ')}
      <nav class="bai-nav" aria-label="Bộ trước và sau">${ke(ds[i - 1], laAm ? '← Gốc âm trước' : '← Bộ trước', 'truoc')}${ke(ds[i + 1], laAm ? 'Gốc âm sau →' : 'Bộ sau →', 'sau')}</nav></article>`,
    }));
  });
}

// Chỉ mục cho ô tìm: [chữ, dạng khác, hv, py, on, nghĩa, địa chỉ, nhãn]
const chiMuc = [
  ...[...BO.values()].map(b => [b.chu, dangCua(b).join(''), b.hv, b.py, b.on, b.nghia, b.file, b.loai === 'goc-am' ? 'gốc âm' : 'bộ nghĩa']),
  ...TAT_CA.filter(r => !r.laBoKien).map(r => [r.chu, (r.gian || '') + (r.nhat || ''), r.hv, r.py, r.on, r.nghia, noiO(r), r.am ? `họ ${r.am}` : `bộ ${r.bo.find(x => x.goc).dang}`]),
];
TRANG.set('chi-muc.js', `// File do build.mjs sinh ra, đừng sửa tay.\nwindow.CHI_MUC=${JSON.stringify(chiMuc)};\n`);

// ───────── Dấu phiên bản cho CSS và JS ─────────
// GitHub Pages cho trình duyệt giữ mỗi file 10 phút. Không có dấu này thì người quay lại nhận trang mới mà vẫn dùng CSS cũ, bố cục vỡ.
// Dấu tính từ nội dung: file nào đổi thì địa chỉ của nó đổi theo, trình duyệt phải tải bản mới. Bỏ \r để máy Windows và Linux ra cùng một dấu.
const dauCua = f => createHash('sha1').update((TRANG.get(f) ?? fs.readFileSync(path.join(GOC, f), 'utf8')).replaceAll('\r\n', '\n')).digest('hex').slice(0, 8);
TRANG.set('mau/index.html', fs.readFileSync(path.join(GOC, 'mau/index.html'), 'utf8')); // trang viết tay, build chỉ thay dấu
for (const [f, noiDung] of TRANG) if (f.endsWith('.html')) TRANG.set(f, noiDung.replace(/((?:href|src)=")([^":?]+\.(?:css|js))(?:\?v=\w+)?(?=")/g,
  (_, truoc, file) => `${truoc}${file}?v=${dauCua(path.posix.join(path.posix.dirname(f), file))}`));

// ───────── Ghi file, dọn trang cũ không còn dùng ─────────
let doi = 0, xoa = 0;
for (const [f, noiDung] of TRANG) {
  const p = path.join(GOC, f);
  if (fs.existsSync(p) && fs.readFileSync(p, 'utf8') === noiDung) continue;
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, noiDung);
  doi++;
}
for (const [m] of MENU) for (const f of fs.readdirSync(path.join(GOC, m))) {
  // chỉ đụng tới trang do build sinh ra (tên có đuôi mã chữ), file khác để yên
  if (/-[0-9a-f]{4,5}\.html$/.test(f) && !TRANG.has(`${m}/${f}`)) { fs.unlinkSync(path.join(GOC, m, f)); xoa++; }
}
console.log(`Xong: ${TRANG.size - 1} trang, ${chiMuc.length} mục tra cứu. Đổi ${doi} file${xoa ? `, xoá ${xoa} trang cũ` : ''}.`);
