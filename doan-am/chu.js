// Năm màn của trò đoán âm. Muốn thêm màn: chép một khối, thêm nét chữ vào net.js, thêm một kiểu trời vào bien.js.
//
// Mỗi màn:  van — vần trên màn;  ra — đuôi tiếng Trung, đuôi tiếng Nhật, hiện sau khi chơi xong
//           mo — câu mở đầu;  ket — số liệu đếm trên các chữ của site, chỉ tính âm chính
// Mỗi chữ:  viet, trung, nhat — [đầu âm, đuôi âm]
//           sai1, sai2 — hai đuôi gây nhiễu ở bến Trung, bến Nhật: cùng đầu âm và đều là âm có thật
//           so — số nét đầu tô xanh (phần nghĩa), phần sau tô tím (phần âm); 0 là chữ liền khối
//           tu — từ quen;  goi — câu thay cho từ quen khi tiếng Việt ít dùng;  dan — câu nói trước
//           buong — bến mà chữ không theo lối (1 Trung, 2 Nhật);  nhat2 — âm Nhật hay dùng hơn
//           them1, them2 — câu nói thêm khi tới bến Trung, bến Nhật
//           kana — để máy đọc tiếng Nhật;  noi — chữ đồng âm để máy đọc tiếng Trung, khi chữ gốc có hai cách đọc
// Trong câu chữ, {…} là tiếng cần để ý.
window.MAN = [
  {
    ma: 'anh', van: '-anh, -inh', ra: ['-ing', '-ei'], mo: 'Bắc Kinh, người Trung gọi là Běijīng: k{inh} thành j{īng}.',
    ket: 'Site có 55 chữ vần -anh, -inh, -ênh: 53 chữ tiếng Trung đọc -ing hoặc -eng, 42 chữ tiếng Nhật đọc -ei.',
    chu: [
      { chu: '清', so: 3, nghia: 'trong, sạch', tu: 'tiết {Thanh} minh, {thanh} khiết', viet: ['th', 'anh'], trung: ['q', 'īng'], sai1: ['iān', 'iū'], nhat: ['s', 'ei'], sai2: ['an', 'ō'], kana: 'せい' },
      { chu: '精', so: 6, nghia: 'tinh, kỹ', tu: '{tinh} thần, {tinh} hoa', viet: ['t', 'inh'], trung: ['j', 'īng'], sai1: ['iāo', 'iān'], nhat: ['s', 'ei'], sai2: ['en', 'ō'], kana: 'せい' },
      { chu: '情', so: 3, nghia: 'tình cảm', tu: '{tình} cảm, nhiệt {tình}', viet: ['t', 'ình'], trung: ['q', 'íng'], sai1: ['ián', 'ín'], nhat: ['s', 'ei'], sai2: ['an', 'en'], nhat2: ['j', 'ō'], kana: 'じょう', them2: 'Riêng chữ này người Nhật hay đọc <b>jō</b> hơn.' },
      { chu: '請', so: 7, nghia: 'mời, xin', tu: 'đi {thỉnh} kinh, {thỉnh} cầu', viet: ['th', 'ỉnh'], trung: ['q', 'ǐng'], sai1: ['ǐn', 'iǎn'], nhat: ['s', 'ei'], sai2: ['ō', 'an'], kana: 'せい' },
      { chu: '晴', so: 4, nghia: 'trời quang', goi: 'Âm Hán Việt là {tình}, tiếng Việt hầu như không dùng. Nhưng phần tím trên buồm vẫn là 青, nên cứ đoán như cả họ.', viet: ['t', 'ình'], trung: ['q', 'íng'], sai1: ['iú', 'ín'], nhat: ['s', 'ei'], sai2: ['en', 'an'], kana: 'せい' },
      { chu: '明', so: 0, nghia: 'sáng', dan: 'Giờ thử chữ ngoài họ 青.', tu: 'thông {minh}, văn {minh}', viet: ['m', 'inh'], trung: ['m', 'íng'], sai1: ['ín', 'ián'], nhat: ['m', 'ei'], sai2: ['an', 'en'], kana: 'めい' },
      { chu: '庭', so: 3, nghia: 'sân, nhà', tu: 'gia {đình}', viet: ['đ', 'ình'], trung: ['t', 'íng'], sai1: ['ián', 'óu'], nhat: ['t', 'ei'], sai2: ['ō', 'en'], kana: 'てい' },
      { chu: '生', so: 0, nghia: 'sống, sinh ra', tu: 'học {sinh}, {sinh} nhật', viet: ['s', 'inh'], trung: ['sh', 'ēng'], sai1: ['ān', 'ōu'], nhat: ['s', 'ei'], sai2: ['an', 'ō'], kana: 'せい', them1: 'Tiếng Trung không có âm <b>shing</b>, nên sau sh, ch, zh thì -ing thành <b>-eng</b>.' },
    ],
  },
  {
    ma: 'ang', van: '-ang, -ương', ra: ['-ang', '-ō'], mo: 'Thượng Hải, người Trung gọi là Shànghǎi: th{ượng} thành sh{àng}.',
    ket: 'Site có 70 chữ vần -ang, -ương, -oang, -uông: cả 70 chữ tiếng Trung đều đọc -ang, tiếng Nhật đều đọc -ō.',
    chu: [
      { chu: '方', so: 0, nghia: 'vuông, hướng', tu: 'địa {phương}, đối {phương}', viet: ['ph', 'ương'], trung: ['f', 'āng'], sai1: ['ān', 'ēi'], nhat: ['h', 'ō'], sai2: ['an', 'ei'], kana: 'ほう' },
      { chu: '長', so: 0, nghia: 'dài', tu: 'Vạn Lý {Trường} Thành, {trường} thọ', viet: ['tr', 'ường'], trung: ['ch', 'áng'], sai1: ['éng', 'án'], nhat: ['ch', 'ō'], sai2: ['ū', 'in'], kana: 'ちょう', noi: '常' },
      { chu: '張', so: 3, nghia: 'giương ra, mở rộng', dan: 'Phần tím 長 bạn vừa gặp.', tu: 'khai {trương}, chủ {trương}', viet: ['tr', 'ương'], trung: ['zh', 'āng'], sai1: ['ēn', 'āo'], nhat: ['ch', 'ō'], sai2: ['oku', 'in'], kana: 'ちょう' },
      { chu: '洋', so: 3, nghia: 'đại dương', tu: 'đại {dương}, Thái Bình {Dương}', viet: ['d', 'ương'], trung: ['y', 'áng'], sai1: ['íng', 'áo'], nhat: ['y', 'ō'], sai2: ['ū', 'aku'], kana: 'よう' },
      { chu: '江', so: 3, nghia: 'sông lớn', tu: 'Tiền {Giang}, {giang} sơn', viet: ['gi', 'ang'], trung: ['ji', 'āng'], sai1: ['ān', 'āo'], nhat: ['k', 'ō'], sai2: ['en', 'in'], kana: 'こう' },
      { chu: '光', so: 0, nghia: 'ánh sáng', tu: '{quang} cảnh, vinh {quang}', viet: ['qu', 'ang'], trung: ['gu', 'āng'], sai1: ['ān', 'āi'], nhat: ['k', 'ō'], sai2: ['ei', 'an'], kana: 'こう' },
      { chu: '香', so: 0, nghia: 'mùi thơm', tu: '{hương} vị, sông {Hương}', viet: ['h', 'ương'], trung: ['xi', 'āng'], sai1: ['ān', 'ōng'], nhat: ['k', 'ō'], sai2: ['un', 'ai'], kana: 'こう' },
      { chu: '良', so: 0, nghia: 'tốt lành', tu: '{lương} tâm, cải {lương}', viet: ['l', 'ương'], trung: ['li', 'áng'], sai1: ['án', 'áo'], nhat: ['ry', 'ō'], sai2: ['ū', 'oku'], kana: 'りょう' },
    ],
  },
  {
    ma: 'ao', van: '-ao, -iêu', ra: ['-ao', '-ō'], mo: 'Nhu đạo, người Nhật gọi là jūdō: đ{ạo} thành d{ō}.',
    ket: 'Site có 92 chữ vần -ao, -iêu: 91 chữ tiếng Trung đọc -ao, 89 chữ tiếng Nhật đọc -ō.',
    chu: [
      { chu: '小', so: 0, nghia: 'nhỏ', tu: '{tiểu} học, {tiểu} thuyết', viet: ['t', 'iểu'], trung: ['xi', 'ǎo'], sai1: ['ǎng', 'ǎn'], nhat: ['sh', 'ō'], sai2: ['ū', 'in'], kana: 'しょう' },
      { chu: '高', so: 0, nghia: 'cao', tu: '{cao} cấp, {cao} nguyên', viet: ['c', 'ao'], trung: ['g', 'āo'], sai1: ['ōu', 'āi'], nhat: ['k', 'ō'], sai2: ['ai', 'in'], kana: 'こう' },
      { chu: '好', so: 0, nghia: 'tốt, thích', tu: 'hoàn {hảo}, hữu {hảo}', viet: ['h', 'ảo'], trung: ['h', 'ǎo'], sai1: ['ǎi', 'ǒu'], nhat: ['k', 'ō'], sai2: ['en', 'an'], kana: 'こう', them1: 'Chính là <b>hǎo</b> trong câu chào nǐ hǎo.' },
      { chu: '老', so: 0, nghia: 'già', tu: '{lão} hoá, trưởng {lão}', viet: ['l', 'ão'], trung: ['l', 'ǎo'], sai1: ['ǎn', 'ěi'], nhat: ['r', 'ō'], sai2: ['ai', 'en'], kana: 'ろう' },
      { chu: '刀', so: 0, nghia: 'dao', tu: 'đại {đao}, {đao} kiếm', viet: ['đ', 'ao'], trung: ['d', 'āo'], sai1: ['ōng', 'āi'], nhat: ['t', 'ō'], sai2: ['ai', 'en'], kana: 'とう' },
      { chu: '交', so: 0, nghia: 'trao đổi', tu: '{giao} thông, ngoại {giao}', viet: ['gi', 'ao'], trung: ['ji', 'āo'], sai1: ['āng', 'ā'], nhat: ['k', 'ō'], sai2: ['ei', 'un'], kana: 'こう' },
      { chu: '校', so: 4, nghia: 'trường học', dan: 'Phần tím 交 bạn vừa gặp.', tu: '{hiệu} trưởng, {hiệu} phó', viet: ['h', 'iệu'], trung: ['xi', 'ào'], sai1: ['àng', 'ù'], nhat: ['k', 'ō'], sai2: ['ai', 'en'], kana: 'こう', noi: '笑', them2: 'Trường học tiếng Nhật là gak<b>kō</b>.' },
      { chu: '告', so: 0, nghia: 'báo cho biết', tu: 'quảng {cáo}, báo {cáo}', viet: ['c', 'áo'], trung: ['g', 'ào'], sai1: ['òng', 'ài'], nhat: ['k', 'oku'], sai2: ['ō', 'an'], buong: [2], kana: 'こく', them1: 'Sang tiếng Nhật thì cẩn thận, chữ này bướng, không theo lối.', them2: 'Quảng cáo tiếng Nhật là kō<b>koku</b>.' },
    ],
  },
  {
    ma: 'an', van: '-an, -oan', ra: ['-an', '-an'], mo: 'Hán tự, người Nhật gọi là kanji: h{án} thành k{an}.',
    ket: 'Site có 45 chữ vần -an, -oan: 44 chữ tiếng Trung đọc -an, 42 chữ tiếng Nhật cũng đọc -an.',
    chu: [
      { chu: '安', so: 0, nghia: 'yên', tu: '{an} toàn, bình {an}', viet: ['', 'an'], trung: ['', 'ān'], sai1: ['āng', 'āi'], nhat: ['', 'an'], sai2: ['ō', 'ei'], kana: 'あん' },
      { chu: '反', so: 0, nghia: 'ngược lại', tu: '{phản} đối, {phản} ứng', viet: ['ph', 'ản'], trung: ['f', 'ǎn'], sai1: ['ěn', 'ǎng'], nhat: ['h', 'an'], sai2: ['en', 'ō'], kana: 'はん' },
      { chu: '半', so: 0, nghia: 'một nửa', tu: '{bán} cầu, {bán} kết', viet: ['b', 'án'], trung: ['b', 'àn'], sai1: ['ào', 'èng'], nhat: ['h', 'an'], sai2: ['ei', 'ō'], kana: 'はん' },
      { chu: '看', so: 0, nghia: 'xem, nhìn', tu: '{khán} giả, {khán} đài', viet: ['kh', 'án'], trung: ['k', 'àn'], sai1: ['ào', 'àng'], nhat: ['k', 'an'], sai2: ['ei', 'un'], kana: 'かん' },
      { chu: '官', so: 0, nghia: 'quan chức', tu: 'sĩ {quan}, {quan} lại', viet: ['qu', 'an'], trung: ['gu', 'ān'], sai1: ['āng', 'āi'], nhat: ['k', 'an'], sai2: ['ō', 'in'], kana: 'かん' },
      { chu: '管', so: 6, nghia: 'ống, trông coi', dan: 'Phần tím 官 bạn vừa gặp.', tu: '{quản} lý, bảo {quản}', viet: ['qu', 'ản'], trung: ['gu', 'ǎn'], sai1: ['ǎng', 'ǎi'], nhat: ['k', 'an'], sai2: ['en', 'ai'], kana: 'かん' },
      { chu: '完', so: 3, nghia: 'xong, trọn vẹn', tu: '{hoàn} thành, {hoàn} hảo', viet: ['h', 'oàn'], trung: ['w', 'án'], sai1: ['áng', 'éi'], nhat: ['k', 'an'], sai2: ['ō', 'in'], kana: 'かん' },
      { chu: '本', so: 0, nghia: 'gốc, sách', dan: 'Chữ cuối là chữ bướng, không theo lối.', tu: 'Nhật {Bản}, cơ {bản}', viet: ['b', 'ản'], trung: ['b', 'ěn'], sai1: ['ǎn', 'ǎng'], nhat: ['h', 'on'], sai2: ['an', 'ō'], buong: [1, 2], kana: 'ほん', them1: 'Nhật Bản, người Trung gọi là Rì<b>běn</b>. Còn người Nhật gọi nước mình là gì, bạn nhớ không?', them2: 'Đúng là chữ này trong Ni<b>hon</b>.' },
    ],
  },
  {
    ma: 'ien', van: '-iên, -uyên', ra: ['-ian, -uan', '-en'], mo: 'Tiên sinh, người Nhật gọi là sensei: t{iên} thành s{en}.',
    ket: 'Site có 44 chữ vần -iên, -uyên: cả 44 chữ tiếng Trung đều đọc -ian, -uan hoặc -an, 37 chữ tiếng Nhật đọc -en.',
    chu: [
      { chu: '天', so: 0, nghia: 'trời', tu: '{thiên} nhiên, {thiên} tài', viet: ['th', 'iên'], trung: ['t', 'iān'], sai1: ['īng', 'iāo'], nhat: ['t', 'en'], sai2: ['an', 'ō'], kana: 'てん' },
      { chu: '年', so: 0, nghia: 'năm', tu: 'thanh {niên}, thiếu {niên}', viet: ['n', 'iên'], trung: ['n', 'ián'], sai1: ['íng', 'iú'], nhat: ['n', 'en'], sai2: ['in', 'ō'], kana: 'ねん' },
      { chu: '電', so: 0, nghia: 'điện', tu: '{điện} thoại, {điện} ảnh', viet: ['đ', 'iện'], trung: ['d', 'iàn'], sai1: ['ìng', 'iào'], nhat: ['d', 'en'], sai2: ['an', 'ō'], kana: 'でん' },
      { chu: '見', so: 0, nghia: 'nhìn thấy', tu: 'ý {kiến}, sáng {kiến}', viet: ['k', 'iến'], trung: ['j', 'iàn'], sai1: ['ìn', 'iào'], nhat: ['k', 'en'], sai2: ['an', 'in'], kana: 'けん' },
      { chu: '現', so: 4, nghia: 'hiện ra', dan: 'Phần tím 見 bạn vừa gặp.', tu: '{hiện} đại, xuất {hiện}', viet: ['h', 'iện'], trung: ['x', 'iàn'], sai1: ['ìng', 'iàng'], nhat: ['g', 'en'], sai2: ['an', 'ō'], kana: 'げん' },
      { chu: '元', so: 0, nghia: 'đầu, gốc', tu: '{nguyên} thủ, trạng {nguyên}', viet: ['ng', 'uyên'], trung: ['y', 'uán'], sai1: ['íng', 'óu'], nhat: ['g', 'en'], sai2: ['ō', 'in'], kana: 'げん', them1: 'Tiền Trung Quốc tính bằng <b>yuán</b>, cũng chữ này.' },
      { chu: '船', so: 6, nghia: 'thuyền', tu: '{thuyền} trưởng, du {thuyền}', viet: ['th', 'uyền'], trung: ['ch', 'uán'], sai1: ['uí', 'uáng'], nhat: ['s', 'en'], sai2: ['an', 'ei'], kana: 'せん' },
      { chu: '院', so: 3, nghia: 'toà nhà có sân', tu: 'bệnh {viện}, học {viện}', viet: ['v', 'iện'], trung: ['y', 'uàn'], sai1: ['ìng', 'òng'], nhat: ['', 'in'], sai2: ['en', 'ō'], buong: [2], kana: 'いん', them1: 'Sang tiếng Nhật thì cẩn thận, chữ này bướng, không theo lối.', them2: 'Bệnh viện tiếng Nhật là byō<b>in</b>.' },
    ],
  },
];
