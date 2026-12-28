// Ba màn của trò ráp chữ. Mỗi màn là một họ chữ: gốc âm đứng yên, thay mảnh nghĩa thì ra chữ khác.
// Muốn thêm màn: chép một khối, thêm nét vào net.js, thêm nhân vật và cảnh vào hinh.js.
//
// Mỗi màn:  goc — gốc âm;  ten — nhân vật;  am — ba âm Việt, Trung, Nhật, mỗi âm là [đầu âm, đuôi âm];  kana — để máy đọc tiếng Nhật
//           mo — câu giới thiệu;  ket — câu tổng kết
// Mỗi chữ:  manh — bộ nghĩa ráp vào;  nghia — nghĩa trong câu hỏi;  ngan — nghĩa trên thẻ xanh, khi cần ngắn hơn
//           tu — từ quen có tiếng đó, bỏ trống là tiếng Việt ít dùng;  meo — câu nhớ;  them — câu nói thêm;  ta — tả cảnh bằng lời
//           o — ô của gốc âm [trái, trên, phải, dưới] khi mảnh không đứng bên trái;  gian — dạng giản thể
//           noi — chữ để máy đọc tiếng Trung, khi chữ gốc có hai cách đọc
// Trong câu chữ, {…} tô tím (phần âm), […] tô xanh (phần nghĩa).
window.TEN_MANH = { '扌': 'tay', '飠': 'đồ ăn', '氵': 'nước', '月': 'thịt', '石': 'đá', '日': 'mặt trời', '忄': 'trái tim', '言': 'lời nói', '米': 'gạo', '⻊': 'chân', '辶': 'đường', '木': 'cây', '目': 'mắt' };
window.MAN = [
  {
    ma: 'bao', goc: '包', ten: 'bánh bao', am: [['b', 'ao'], ['b', 'āo'], ['h', 'ō']], kana: 'ほう', ta: 'bánh bao ngồi trong xửng tre',
    mo: 'Nó là chữ 包, đọc là {bao}. Ráp thêm một mảnh là nó biến hình.',
    ket: 'Cả năm chữ tiếng Nhật đều đọc là hō. Thấy 包 trong một chữ lạ, cứ đoán quanh bao, bāo, hō.',
    chu: [
      { chu: '抱', manh: '扌', nghia: 'ôm', am: [['b', 'ão'], ['b', 'ào'], ['h', 'ō']], kana: 'ほう', tu: 'hoài {bão}', meo: 'Bánh bao mọc [tay] là ôm liền.', ta: 'bánh bao ôm một bé bánh bao con' },
      { chu: '飽', manh: '飠', nghia: 'no', am: [['b', 'ão'], ['b', 'ǎo'], ['h', 'ō']], kana: 'ほう', tu: '{bão} hoà', meo: '[Ăn] hết bốn bát cơm, bụng bánh bao căng tròn.', gian: '饱', ta: 'bánh bao bụng căng tròn, bên cạnh là chồng bát đã ăn hết' },
      { chu: '泡', manh: '氵', nghia: 'bọt', am: [['b', 'ào'], ['p', 'ào'], ['h', 'ō']], kana: 'ほう', meo: 'Thả bánh bao xuống [nước], bọt nổi đầy chậu.', ta: 'bánh bao tắm trong chậu gỗ, bọt bay khắp nơi', noi: '砲' },
      { chu: '胞', manh: '月', nghia: 'bọc thai, tế bào', ngan: 'bọc thai', am: [['b', 'ào'], ['b', 'āo'], ['h', 'ō']], kana: 'ほう', tu: 'tế {bào}, đồng {bào}', meo: 'Cái bọc bằng [thịt] ủ mấy bé bao con. Cùng một bọc sinh ra thì gọi là đồng bào.', them: 'Mảnh 月 này là thịt, không phải mặt trăng.', ta: 'bánh bao mang trong bụng một cái bọc hồng, có bốn bé bánh bao đang ngủ' },
      { chu: '砲', manh: '石', nghia: 'súng lớn', am: [['ph', 'áo'], ['p', 'ào'], ['h', 'ō']], kana: 'ほう', tu: 'đại {pháo}, {pháo} binh', meo: 'Ngày chưa có thuốc súng, pháo là cỗ máy bắn [đá].', gian: '炮', ta: 'bánh bao đội mũ lính, đứng cạnh khẩu pháo đang bắn đá' },
    ],
  },
  {
    ma: 'mam', goc: '青', ten: 'mầm cây', am: [['th', 'anh'], ['q', 'īng'], ['s', 'ei']], kana: 'せい', ta: 'mầm cây xanh mới nhú khỏi mặt đất',
    mo: 'Nó là chữ 青, đọc là {thanh}, nghĩa là xanh. Ráp thêm một mảnh là nó biến hình.',
    ket: 'Cả năm chữ tiếng Trung đều có đuôi -ing. Thấy 青 trong một chữ lạ, cứ đoán quanh thanh, qīng, sei.',
    chu: [
      { chu: '晴', manh: '日', nghia: 'trời quang', am: [['t', 'ình'], ['q', 'íng'], ['s', 'ei']], kana: 'せい', meo: '[Mặt trời] ló ra, mây dạt hết, trời xanh ngắt.', ta: 'mầm cây đeo kính râm, giơ hai tay dưới nắng, trời xanh ngắt' },
      { chu: '清', manh: '氵', nghia: 'trong, sạch', ngan: 'trong', am: [['th', 'anh'], ['q', 'īng'], ['s', 'ei']], kana: 'せい', tu: '{thanh} khiết, tiết {Thanh} minh', meo: '[Nước] trong tới mức thấy rõ từng con cá dưới đáy.', ta: 'mầm cây tắm trong hồ nước trong vắt, thấy cả cá bơi dưới đáy' },
      { chu: '情', manh: '忄', nghia: 'tình cảm', am: [['t', 'ình'], ['q', 'íng'], ['j', 'ō']], kana: 'じょう', tu: '{tình} cảm, nhiệt {tình}', meo: 'Mầm cây ôm một [trái tim]: biết thương, biết nhớ.', them: 'Họ này tiếng Nhật đọc là sei, riêng 情 hay đọc jō.', ta: 'mầm cây ôm một trái tim đỏ' },
      { chu: '請', manh: '言', nghia: 'mời, xin', am: [['th', 'ỉnh'], ['q', 'ǐng'], ['s', 'ei']], kana: 'せい', tu: '{thỉnh} cầu, đi {thỉnh} kinh', meo: 'Mầm cây mở [lời] mời bạn uống trà.', gian: '请', ta: 'mầm cây cúi chào, nói lời mời uống trà bên bàn trà nhỏ' },
      { chu: '精', manh: '米', nghia: 'tinh, kỹ', am: [['t', 'inh'], ['j', 'īng'], ['s', 'ei']], kana: 'せい', tu: '{tinh} hoa, {tinh} thần', meo: 'Soi từng hạt [gạo] để nhặt ra hạt trắng nhất, kỹ tới mức ấy.', ta: 'mầm cây cầm kính lúp soi từng hạt gạo' },
    ],
  },
  {
    ma: 'rua', goc: '兆', ten: 'con rùa', am: [['tr', 'iệu'], ['zh', 'ào'], ['ch', 'ō']], kana: 'ちょう', ta: 'con rùa đứng trên bãi biển, bụng có vết nứt hình chữ 兆',
    mo: 'Vết nứt trên bụng nó là chữ 兆, đọc là {triệu}. Ngày xưa người ta hơ lửa yếm rùa, nhìn vết nứt mà đoán điềm.',
    ket: 'Họ này đọc lệch hơn, lúc khiêu lúc đào, nhưng đuôi vẫn đều: -iêu, -ao sang tiếng Trung là -ao, sang tiếng Nhật là -ō.',
    chu: [
      { chu: '跳', manh: '⻊', nghia: 'nhảy', am: [['kh', 'iêu'], ['t', 'iào'], ['ch', 'ō']], kana: 'ちょう', tu: '{khiêu} vũ', meo: 'Rùa có đôi [chân] khoẻ, nhảy dây cả buổi.', ta: 'con rùa nhảy dây trên bãi cát' },
      { chu: '逃', manh: '辶', nghia: 'chạy trốn', am: [['đ', 'ào'], ['t', 'áo'], ['t', 'ō']], kana: 'とう', o: [31, 0, 103, 84], tu: '{đào} tẩu, {đào} ngũ', meo: 'Rùa chạy trốn ra [đường], vội tới mức bỏ quên cả mai.', them: 'Mảnh này không đứng bên trái mà vòng xuống đỡ bên dưới.', ta: 'con rùa mặc quần đùi chạy trốn trên đường, bỏ lại cái mai' },
      { chu: '桃', manh: '木', nghia: 'quả đào', am: [['đ', 'ào'], ['t', 'áo'], ['t', 'ō']], kana: 'とう', tu: 'hoa {đào}', meo: 'Rùa đứng dưới gốc [cây], ôm quả đào to gần bằng cái bụng.', ta: 'con rùa ôm quả đào to dưới gốc cây đào' },
      { chu: '挑', manh: '扌', nghia: 'thách đấu', am: [['kh', 'iêu'], ['t', 'iǎo'], ['ch', 'ō']], kana: 'ちょう', tu: '{khiêu} chiến, {khiêu} khích', meo: 'Rùa đeo găng vào [tay], thách ai dám đấu.', them: 'Khi nghĩa là chọn, người Trung đọc tiāo.', ta: 'con rùa đeo găng đấm bốc, buộc khăn đỏ, giơ hai tay', noi: '窕' },
      { chu: '眺', manh: '目', nghia: 'nhìn xa', am: [['th', 'iếu'], ['t', 'iào'], ['ch', 'ō']], kana: 'ちょう', meo: 'Rùa trèo lên tảng đá, đưa ống nhòm lên [mắt] ngắm núi.', ta: 'con rùa đứng trên tảng đá, ngắm núi xa bằng ống nhòm' },
    ],
  },
];
