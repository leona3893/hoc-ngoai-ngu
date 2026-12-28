// Ba màn của trò tìm chữ lạc họ. Mỗi họ chữ là một đàn thú, con nào cũng đeo bảng ghi một chữ; sói đeo mặt nạ trà trộn vào đàn.
// Muốn thêm đàn: chép một khối, chọn loài thú có trong hinh.js (hoặc vẽ thêm), chữ trong đàn phải lấy âm từ gốc của đàn.
//
// Mỗi màn:  ten — tên màn;  nen — khung cảnh;  bia — con thú trên nút chọn màn;  mau — ba con cừu và con sói làm ví dụ lúc vào màn;  mo — câu giới thiệu;  ket — điều rút ra
// Mỗi đàn:  loai — loài thú;  goi — tên gọi;  goc, viet — gốc âm và âm Hán Việt của nó;  nhac — câu nhắc lúc đi tìm;  noi — câu sói nói lúc bị bắt;  nho — câu nhớ cả họ
//           con — các chữ trong họ (lượt đầu dùng bốn chữ đầu);  soi — các chữ giả dạng (lượt đầu dùng chữ đầu);  that — con thật sau mặt nạ, không ghi thì là sói
// Mỗi chữ:  viet, trung, nhat — âm đọc;  kana — chữ đưa cho máy đọc tiếng Nhật;  docTrung — chữ cùng âm đưa cho máy đọc tiếng Trung, khi chữ gốc có nhiều âm
//           cat — mảnh cần tô màu nằm ở đâu trong chữ, xem tach.js;  vi — vì sao chữ này lạc họ;  nhac — câu nhắc riêng khi con sói này trà trộn
// Trong câu chữ, {…} tô tím (âm đọc và mảnh chung của họ), |…| tô cam (mảnh lạc).
window.MAN = [
  {
    ma: 'dong-co', ten: 'Đồng cỏ', nen: 'co', bia: 'ngong',
    mo: 'Ba con cừu đều mang {羊} nên kêu na ná nhau. |海| không có {羊}, kêu khác hẳn. Nó là sói đeo mặt nạ.',
    mau: {
      loai: 'cuu', con: [
        { chu: '洋', viet: 'dương', cat: 'R33' }, { chu: '養', viet: 'dưỡng', cat: 'T50,46,50~8' }, { chu: '樣', viet: 'dạng', cat: 'V42,45' },
      ], soi: { chu: '海', viet: 'hải', cat: 'R33' },
    },
    ket: 'Chữ có chung một mảnh thì hay đọc na ná nhau. Gặp chữ lạ mà thấy mảnh quen, bạn đoán âm được liền.',
    dan: [
      {
        loai: 'ngong', goi: 'ngỗng', goc: '我', viet: 'ngã', nhac: 'Bốn con ngỗng thật đeo chữ có chung một mảnh. Bạn bấm vào con còn lại.',
        noi: 'Cạp cạp... thôi lộ rồi!', nho: '鵝 {nga} là con ngỗng, nó kêu nga nga.',
        con: [
          { chu: '鵝', viet: 'nga', trung: 'é', nhat: 'ga', kana: 'ガ', nghia: 'con ngỗng', cat: 'L49' },
          { chu: '餓', viet: 'ngạ', trung: 'è', nhat: 'ga', kana: 'ガ', nghia: 'đói', cat: 'R46' },
          { chu: '俄', viet: 'nga', trung: 'é', nhat: 'ga', kana: 'ガ', nghia: 'nước Nga', cat: 'R32' },
          { chu: '娥', viet: 'nga', trung: 'é', nhat: 'ga', kana: 'ガ', nghia: 'người đẹp', cat: 'R42' },
          { chu: '蛾', viet: 'nga', trung: 'é', nhat: 'ga', kana: 'ガ', nghia: 'con ngài', cat: 'R42' },
        ],
        soi: [
          { chu: '飲', viet: 'ẩm', trung: 'yǐn', nhat: 'in', kana: 'イン', nghia: 'uống', cat: 'R50', vi: '飲 là uống. Nó có 飠 giống 餓, nhưng bên phải là |欠| chứ không phải {我}.' },
          { chu: '鴨', viet: 'áp', trung: 'yā', nhat: 'ō', kana: 'オウ', nghia: 'con vịt', cat: 'L46,32,68', vi: '鴨 là con vịt. Nó có 鳥 giống 鵝, nhưng bên trái là |甲| chứ không phải {我}.' },
          { chu: '找', viet: 'trảo', trung: 'zhǎo', nhat: 'sō', kana: 'ソウ', nghia: 'tìm', cat: 'R38', vi: '找 là tìm. Nhìn thoáng thì y như {我}, thật ra là bàn tay 扌 đứng cạnh |戈|.' },
        ],
      },
      {
        loai: 'ong', goi: 'ong', goc: '夆', viet: 'phùng', nhac: 'Sói chui vào đàn ong, tưởng không ai thấy.',
        noi: 'Vo ve... hết chích được ai rồi.', nho: '蜂 {phong} là con ong, có 虫 là bộ sâu bọ.',
        con: [
          { chu: '蜂', viet: 'phong', trung: 'fēng', nhat: 'hō', kana: 'ホウ', nghia: 'con ong', cat: 'R42' },
          { chu: '峰', viet: 'phong', trung: 'fēng', nhat: 'hō', kana: 'ホウ', nghia: 'đỉnh núi', cat: 'R36' },
          { chu: '逢', viet: 'phùng', trung: 'féng', nhat: 'hō', kana: 'ホウ', nghia: 'gặp', cat: 'V30,78' },
          { chu: '鋒', viet: 'phong', trung: 'fēng', nhat: 'hō', kana: 'ホウ', nghia: 'mũi nhọn', cat: 'R46' },
          { chu: '縫', viet: 'phùng', trung: 'féng', nhat: 'hō', kana: 'ホウ', docTrung: '逢', nghia: 'khâu', cat: 'V52,78' },
        ],
        soi: [
          { chu: '蛙', viet: 'oa', trung: 'wā', nhat: 'a', kana: 'ア', nghia: 'con ếch', cat: 'R42', vi: '蛙 là con ếch. Nó có 虫 giống 蜂, nhưng bên phải là |圭| chứ không phải {夆}.' },
          { chu: '釘', viet: 'đinh', trung: 'dīng', nhat: 'tei', kana: 'テイ', nghia: 'cây đinh', cat: 'R48', vi: '釘 là cây đinh. Nó có 金 giống 鋒, nhưng bên phải là |丁| chứ không phải {夆}.' },
          { chu: '道', viet: 'đạo', trung: 'dào', nhat: 'dō', kana: 'ドウ', nghia: 'con đường', cat: 'V30,80', vi: '道 là con đường. Nó có 辶 giống 逢, nhưng bên trong là |首| chứ không phải {夆}.' },
        ],
      },
      {
        loai: 'huou', goi: 'hươu cao cổ', goc: '喬', viet: 'kiều', nhac: 'Có một con đeo cổ giả, nhìn bảng chữ là biết.',
        noi: 'Đeo cổ giả mỏi quá trời.', nho: '喬 {kiều} là cao, nên cả họ là hươu cao cổ.',
        con: [
          { chu: '橋', viet: 'kiều', trung: 'qiáo', nhat: 'kyō', kana: 'キョウ', nghia: 'cây cầu', cat: 'R40' },
          { chu: '驕', viet: 'kiêu', trung: 'jiāo', nhat: 'kyō', kana: 'キョウ', nghia: 'kiêu ngạo', cat: 'R46' },
          { chu: '嬌', viet: 'kiều', trung: 'jiāo', nhat: 'kyō', kana: 'キョウ', nghia: 'yểu điệu', cat: 'R42' },
          { chu: '矯', viet: 'kiểu', trung: 'jiǎo', nhat: 'kyō', kana: 'キョウ', nghia: 'uốn cho thẳng', cat: 'R44' },
          { chu: '僑', viet: 'kiều', trung: 'qiáo', nhat: 'kyō', kana: 'キョウ', nghia: 'ở nước ngoài', cat: 'R32' },
        ],
        soi: [
          { chu: '短', viet: 'đoản', trung: 'duǎn', nhat: 'tan', kana: 'タン', nghia: 'ngắn', cat: 'R44', vi: '短 là ngắn. Nó có 矢 giống 矯, nhưng bên phải là |豆|. Ngắn mà đòi vô họ {喬} cao kều.' },
          { chu: '桃', viet: 'đào', trung: 'táo', nhat: 'tō', kana: 'トウ', nghia: 'trái đào', cat: 'R40', vi: '桃 là trái đào. Nó có 木 giống 橋, nhưng bên phải là |兆| chứ không phải {喬}.' },
          { chu: '駐', viet: 'trú', trung: 'zhù', nhat: 'chū', kana: 'チュウ', nghia: 'đóng quân', cat: 'R48', vi: '駐 là đóng quân. Nó có 馬 giống 驕, nhưng bên phải là |主| chứ không phải {喬}.' },
        ],
      },
      {
        loai: 'voi', goi: 'voi', goc: '牙', viet: 'nha', nhac: 'Mảnh chung lần này đổi chỗ, khi ở dưới, khi ở bên. Bạn nhìn kỹ nhé.',
        noi: 'Cái vòi này mua ngoài chợ đó.', nho: '牙 {nha} là răng, như nha sĩ. Răng to nhất là ngà voi.',
        con: [
          { chu: '芽', viet: 'nha', trung: 'yá', nhat: 'ga', kana: 'ガ', nghia: 'mầm cây', cat: 'B32' },
          { chu: '雅', viet: 'nhã', trung: 'yǎ', nhat: 'ga', kana: 'ガ', nghia: 'thanh nhã', cat: 'L47' },
          { chu: '鴉', viet: 'nha', trung: 'yā', nhat: 'a', kana: 'ア', nghia: 'con quạ', cat: 'L48,38,72' },
          { chu: '訝', viet: 'nhạ', trung: 'yà', nhat: 'ga', kana: 'ガ', nghia: 'ngạc nhiên', cat: 'R42' },
          { chu: '呀', viet: 'nha', trung: 'ya', nhat: 'ga', kana: 'ガ', nghia: 'tiếng “à, nha”', cat: 'R36' },
        ],
        soi: [
          { chu: '花', viet: 'hoa', trung: 'huā', nhat: 'ka', kana: 'カ', nghia: 'bông hoa', cat: 'B32', vi: '花 là bông hoa. Nó có 艹 giống 芽, nhưng bên dưới là |化| chứ không phải {牙}.' },
          { chu: '鳴', viet: 'minh', trung: 'míng', nhat: 'mei', kana: 'メイ', nghia: 'hót, kêu', cat: 'Q36,78', vi: '鳴 là chim hót. Nó có 鳥 giống 鴉, nhưng bên trái là |口| chứ không phải {牙}.' },
          { chu: '雄', viet: 'hùng', trung: 'xióng', nhat: 'yū', kana: 'ユウ', nghia: 'con đực', cat: 'L47', vi: '雄 là hùng trong anh hùng. Nó có 隹 giống 雅, nhưng bên trái là |厷| chứ không phải {牙}.' },
        ],
      },
    ],
  },
  {
    ma: 'rung-gia', ten: 'Rừng già', nen: 'rung', bia: 'ran',
    mo: 'Sói khôn hơn rồi. |群| có {羊} thật mà đọc khác hẳn. Nhìn không ra thì bạn cho cả đàn kêu.',
    mau: {
      loai: 'cuu', con: [
        { chu: '洋', viet: 'dương', cat: 'R33' }, { chu: '養', viet: 'dưỡng', cat: 'T50,46,50~8' }, { chu: '樣', viet: 'dạng', cat: 'V42,45' },
      ], soi: { chu: '群', viet: 'quần', cat: 'R50' },
    },
    ket: 'Có chung mảnh chưa chắc cùng họ: 肥 nhìn như có 巴, 襲 có 龍 thật, mà đọc khác hẳn. Còn nghi thì bạn nghe âm.',
    dan: [
      {
        loai: 'heo', goi: 'heo', goc: '亥', viet: 'hợi', nhac: 'Sói bắt đầu biết chọn chữ na ná. Bạn nhìn kỹ mảnh bên phải.',
        noi: 'Ụt ịt... tui đang giảm cân mà.', nho: '亥 {hợi} là tuổi Hợi, con heo.',
        con: [
          { chu: '孩', viet: 'hài', trung: 'hái', nhat: 'gai', kana: 'ガイ', nghia: 'trẻ con', cat: 'R40' },
          { chu: '該', viet: 'cai', trung: 'gāi', nhat: 'gai', kana: 'ガイ', nghia: 'nên, phải', cat: 'R46' },
          { chu: '骸', viet: 'hài', trung: 'hái', nhat: 'gai', kana: 'ガイ', nghia: 'xương cốt', cat: 'R46' },
          { chu: '駭', viet: 'hãi', trung: 'hài', nhat: 'gai', kana: 'ガイ', nghia: 'sợ hãi', cat: 'R48' },
        ],
        soi: [
          { chu: '弦', viet: 'huyền', trung: 'xián', nhat: 'gen', kana: 'ゲン', nghia: 'dây đàn', cat: 'R40', vi: '弦 là dây đàn. Bên phải là |玄|, cũng đội cái nắp 亠 nên nhìn thoáng giống {亥}.' },
          { chu: '依', viet: 'y', trung: 'yī', nhat: 'i', kana: 'イ', nghia: 'dựa vào', cat: 'R32', vi: '依 là dựa vào. Bên phải là |衣|, cũng đội cái nắp 亠 nên nhìn thoáng giống {亥}.' },
          { chu: '孫', viet: 'tôn', trung: 'sūn', nhat: 'son', kana: 'ソン', nghia: 'cháu', cat: 'R40', vi: '孫 là cháu. Nó có 子 giống 孩, nhưng bên phải là |系| chứ không phải {亥}.' },
        ],
      },
      {
        loai: 'khi', goi: 'khỉ', goc: '禺', viet: 'ngu', nhac: 'Chữ nào nhìn cũng hao hao. Bạn chưa chắc thì cho cả đàn kêu.',
        noi: 'Khẹc khẹc... cho xin trái chuối rồi đi.', nho: '禺 {ngu} trong sách xưa là tên một loài khỉ.',
        con: [
          { chu: '遇', viet: 'ngộ', trung: 'yù', nhat: 'gū', kana: 'グウ', nghia: 'gặp', cat: 'V30,80' },
          { chu: '偶', viet: 'ngẫu', trung: 'ǒu', nhat: 'gū', kana: 'グウ', nghia: 'đôi, tình cờ', cat: 'R32' },
          { chu: '愚', viet: 'ngu', trung: 'yú', nhat: 'gu', kana: 'グ', nghia: 'dại dột', cat: 'T62' },
          { chu: '寓', viet: 'ngụ', trung: 'yù', nhat: 'gū', kana: 'グウ', nghia: 'ở trọ', cat: 'B34,23,34' },
          { chu: '隅', viet: 'ngung', trung: 'yú', nhat: 'gū', kana: 'グウ', nghia: 'góc', cat: 'R32' },
        ],
        soi: [
          { chu: '萬', viet: 'vạn', trung: 'wàn', nhat: 'man', kana: 'マン', nghia: 'mười ngàn', cat: 'B28', vi: '萬 là vạn, mười ngàn. Bên dưới y như {禺}, nhưng cả chữ vốn vẽ con bọ cạp, không phải con khỉ.' },
          { chu: '離', viet: 'ly', trung: 'lí', nhat: 'ri', kana: 'リ', nghia: 'rời xa', cat: 'L50', vi: '離 là rời xa, như chia ly. Bên trái là |离|, nhìn thoáng thì giống {禺}.' },
          { chu: '邁', viet: 'mại', trung: 'mài', nhat: 'mai', kana: 'マイ', nghia: 'bước tới', cat: 'V30,80', vi: '邁 là bước tới. Nhìn y như 遇, nhưng bên trong là |萬| chứ không phải {禺}.' },
        ],
      },
      {
        loai: 'ran', goi: 'rắn', goc: '巴', viet: 'ba', nhac: 'Con nào nhìn cũng như có 巴. Lần này phải cho cả đàn kêu mới biết.',
        noi: 'Xì xì... bò nãy giờ trầy hết bụng.', nho: '巴 {ba} trong sách xưa là con rắn nuốt được cả voi.',
        con: [
          { chu: '把', viet: 'bả', trung: 'bǎ', nhat: 'ha', kana: 'ハ', nghia: 'cầm, nắm', cat: 'R38' },
          { chu: '爸', viet: 'ba', trung: 'bà', nhat: 'ha', kana: 'ハ', nghia: 'ba, bố', cat: 'B46' },
          { chu: '芭', viet: 'ba', trung: 'bā', nhat: 'ba', kana: 'バ', nghia: 'cây chuối', cat: 'B32' },
          { chu: '爬', viet: 'ba', trung: 'pá', nhat: 'ha', kana: 'ハ', nghia: 'bò, leo', cat: 'V42,74' },
          { chu: '吧', viet: 'ba', trung: 'ba', nhat: 'ha', kana: 'ハ', nghia: 'tiếng “nhé, đi”', cat: 'R36' },
        ],
        soi: [
          { chu: '肥', viet: 'phì', trung: 'féi', nhat: 'hi', kana: 'ヒ', nghia: 'mập', cat: 'R42', vi: '肥 là mập. Bên phải nay viết y như {巴}, nhưng xưa là chữ khác nên không đọc {ba}.' },
          { chu: '色', viet: 'sắc', trung: 'sè', nhat: 'shoku', kana: 'ショク', nghia: 'màu', cat: 'D13,31~7', vi: '色 là màu sắc. Bên dưới nay viết y như {巴}, nhưng xưa là hình người quỳ nên không đọc {ba}.' },
          { chu: '絕', viet: 'tuyệt', trung: 'jué', nhat: 'zetsu', kana: 'ゼツ', nghia: 'cắt đứt', cat: 'R46', vi: '絕 là cắt đứt, như tuyệt giao. Góc dưới nay viết y như {巴}, nhưng xưa là chữ khác nên không đọc {ba}.' },
        ],
      },
      {
        loai: 'rong', goi: 'rồng', goc: '龍', viet: 'long', nhac: 'Chữ nào cũng rậm rịt. Bạn chưa chắc thì cho cả đàn kêu.',
        noi: 'Râu dán keo đó, đừng giật!', nho: '龍 {long} là con rồng, như Hạ Long, Thăng Long.',
        con: [
          { chu: '籠', viet: 'lung', trung: 'lóng', nhat: 'rō', kana: 'ロウ', nghia: 'cái lồng', cat: 'B28' },
          { chu: '聾', viet: 'lung', trung: 'lóng', nhat: 'rō', kana: 'ロウ', nghia: 'điếc', cat: 'T64' },
          { chu: '壟', viet: 'lũng', trung: 'lǒng', nhat: 'rō', kana: 'ロウ', nghia: 'luống đất', cat: 'T66' },
          { chu: '寵', viet: 'sủng', trung: 'chǒng', nhat: 'chō', kana: 'チョウ', nghia: 'cưng chiều', cat: 'B32,21,32' },
          { chu: '瓏', viet: 'lung', trung: 'lóng', nhat: 'rō', kana: 'ロウ', nghia: 'lung linh', cat: 'R32' },
          { chu: '嚨', viet: 'lung', trung: 'lóng', nhat: 'rō', kana: 'ロウ', nghia: 'cổ họng', cat: 'R30' },
        ],
        soi: [
          { chu: '襲', viet: 'tập', trung: 'xí', nhat: 'shū', kana: 'シュウ', nghia: 'đánh úp', cat: 'T60', nhac: 'Con nào cũng có 龍 thật. Lần này phải cho cả đàn kêu mới biết.', vi: '襲 là đánh úp, như tập kích. Nó chôm được {龍} thật, nhưng chữ này không đọc theo {龍}.' },
          { chu: '籃', viet: 'lam', trung: 'lán', nhat: 'ran', kana: 'ラン', nghia: 'cái giỏ', cat: 'B32', vi: '籃 là cái giỏ. Nó có ⺮ giống 籠, nhưng bên dưới là |監| chứ không phải {龍}.' },
          { chu: '職', viet: 'chức', trung: 'zhí', nhat: 'shoku', kana: 'ショク', nghia: 'chức việc', cat: 'R36', vi: '職 là chức việc. Nó có 耳 giống 聾, nhưng bên phải là |戠| chứ không phải {龍}.' },
        ],
      },
    ],
  },
  {
    ma: 'dem-trang', ten: 'Đêm trăng', nen: 'dem', bia: 'meo',
    mo: 'Trời tối dễ nhìn lầm. 佯 mang {羊}, ba nét ngang. 伴 mang |半|, chỉ hai nét ngang. Sói đêm nay khác đàn có chút xíu vậy thôi.',
    mau: {
      loai: 'cuu', con: [
        { chu: '洋', viet: 'dương', cat: 'R33' }, { chu: '佯', viet: 'dương', cat: 'R32' }, { chu: '養', viet: 'dưỡng', cat: 'T50,46,50~8' },
      ], soi: { chu: '伴', viet: 'bạn', cat: 'R32' },
    },
    ket: 'Khác một nét là sang họ khác: 令 với 今, 甲 với 由, 良 với 艮. Bạn nhìn kỹ mảnh âm rồi hẵng đoán.',
    dan: [
      {
        loai: 'meo', goi: 'mèo', goc: '令', viet: 'lệnh', nhac: 'Mèo nào cũng đeo chuông. Có một con mà chữ thiếu đúng một nét.',
        noi: 'Meo... à không, hú!', nho: '鈴 {linh} là cái chuông, mèo đeo chuông kêu linh linh.',
        con: [
          { chu: '鈴', viet: 'linh', trung: 'líng', nhat: 'rei', kana: 'レイ', nghia: 'cái chuông', cat: 'R46' },
          { chu: '零', viet: 'linh', trung: 'líng', nhat: 'rei', kana: 'レイ', nghia: 'số không', cat: 'B48' },
          { chu: '齡', viet: 'linh', trung: 'líng', nhat: 'rei', kana: 'レイ', nghia: 'tuổi', cat: 'R56' },
          { chu: '冷', viet: 'lãnh', trung: 'lěng', nhat: 'rei', kana: 'レイ', nghia: 'lạnh', cat: 'R28' },
          { chu: '領', viet: 'lãnh', trung: 'lǐng', nhat: 'ryō', kana: 'リョウ', nghia: 'dẫn dắt', cat: 'L46' },
        ],
        soi: [
          { chu: '吟', viet: 'ngâm', trung: 'yín', nhat: 'gin', kana: 'ギン', nghia: 'ngâm thơ', cat: 'R34', vi: '吟 là ngâm thơ. Bên phải là |今|, thiếu một nét so với {令}.' },
          { chu: '琴', viet: 'cầm', trung: 'qín', nhat: 'kin', kana: 'キン', nghia: 'cây đàn', cat: 'B46', vi: '琴 là cây đàn. Bên dưới là |今|, thiếu một nét so với {令}.' },
          { chu: '念', viet: 'niệm', trung: 'niàn', nhat: 'nen', kana: 'ネン', nghia: 'nhớ', cat: 'T59,64,59', vi: '念 là nhớ. Bên trên là |今|, thiếu một nét so với {令}.' },
        ],
      },
      {
        loai: 'rua', goi: 'rùa', goc: '甲', viet: 'giáp', nhac: 'Rùa thật rụt đầu, chỉ thò đuôi. Con nào chữ ló đầu lên là sói.',
        noi: 'Cõng cái mai này nặng ghê.', nho: '甲 {giáp} là vỏ cứng, như mai rùa, như áo giáp.',
        con: [
          { chu: '押', viet: 'áp', trung: 'yā', nhat: 'ō', kana: 'オウ', nghia: 'ấn, đè', cat: 'R38' },
          { chu: '鴨', viet: 'áp', trung: 'yā', nhat: 'ō', kana: 'オウ', nghia: 'con vịt', cat: 'L46,32,68' },
          { chu: '岬', viet: 'giáp', trung: 'jiǎ', nhat: 'kō', kana: 'コウ', nghia: 'mũi đất', cat: 'R38' },
          { chu: '匣', viet: 'hạp', trung: 'xiá', nhat: 'kō', kana: 'コウ', nghia: 'cái hộp', cat: 'H20,16,84' },
        ],
        soi: [
          { chu: '抽', viet: 'trừu', trung: 'chōu', nhat: 'chū', kana: 'チュウ', nghia: 'rút ra', cat: 'R38', vi: '抽 là rút ra. Nét giữa của |由| ló lên trên, còn {甲} chỉ thò xuống dưới.' },
          { chu: '伸', viet: 'thân', trung: 'shēn', nhat: 'shin', kana: 'シン', nghia: 'duỗi ra', cat: 'R32', vi: '伸 là duỗi ra. Nét giữa của |申| ló cả trên lẫn dưới, còn {甲} chỉ thò xuống dưới.' },
          { chu: '油', viet: 'du', trung: 'yóu', nhat: 'yu', kana: 'ユ', nghia: 'dầu', cat: 'R32', vi: '油 là dầu. Nét giữa của |由| ló lên trên, còn {甲} chỉ thò xuống dưới.' },
        ],
      },
      {
        loai: 'ma', goi: 'ma', goc: '麻', viet: 'ma', nhac: 'Ma mà cũng có ma giả. Bạn nhìn kỹ cái mái nhà và thứ ở dưới mái.',
        noi: 'Hù! Ủa, không sợ hả?', nho: '魔 {ma} là con ma, có 鬼 là quỷ. Cả đàn kêu ma ma ma.',
        con: [
          { chu: '魔', viet: 'ma', trung: 'mó', nhat: 'ma', kana: 'マ', nghia: 'ma quỷ', cat: 'G17,47' },
          { chu: '磨', viet: 'ma', trung: 'mó', nhat: 'ma', kana: 'マ', nghia: 'mài', cat: 'G17,58' },
          { chu: '摩', viet: 'ma', trung: 'mó', nhat: 'ma', kana: 'マ', nghia: 'xoa', cat: 'G17,50' },
          { chu: '嘛', viet: 'ma', trung: 'ma', nhat: 'ma', kana: 'マ', nghia: 'tiếng “mà”', cat: 'R33,22,78' },
        ],
        soi: [
          { chu: '歷', viet: 'lịch', trung: 'lì', nhat: 'reki', kana: 'レキ', nghia: 'trải qua', cat: 'G14,61', vi: '歷 là trải qua, như lịch sử. Mái |厂| thiếu cái chấm, dưới mái là hai bông lúa |禾|, khác {麻}.' },
          { chu: '曆', viet: 'lịch', trung: 'lì', nhat: 'reki', kana: 'レキ', nghia: 'cuốn lịch', cat: 'G16,56', vi: '曆 là cuốn lịch. Mái |厂| thiếu cái chấm, dưới mái là hai bông lúa |禾|, khác {麻}.' },
          { chu: '塵', viet: 'trần', trung: 'chén', nhat: 'jin', kana: 'ジン', nghia: 'bụi', cat: 'G14,68', vi: '塵 là bụi. Cũng có mái và chấm, nhưng đó là con nai |鹿| chạy trên đất 土, khác {麻}.' },
        ],
      },
      {
        loai: 'soi', goi: 'sói', goc: '良', viet: 'lương', that: 'cuu', nhac: 'Đàn này sói thật hết. Có một con cừu đi lạc, chữ thiếu đúng một cái chấm.',
        noi: 'Be be... tui đi lạc thiệt mà.', nho: '狼 {lang} là chó sói, có 犭 là bộ con thú.',
        con: [
          { chu: '狼', viet: 'lang', trung: 'láng', nhat: 'rō', kana: 'ロウ', nghia: 'chó sói', cat: 'R36' },
          { chu: '浪', viet: 'lãng', trung: 'làng', nhat: 'rō', kana: 'ロウ', nghia: 'sóng', cat: 'R32' },
          { chu: '朗', viet: 'lãng', trung: 'lǎng', nhat: 'rō', kana: 'ロウ', nghia: 'sáng sủa', cat: 'L52,46,68' },
          { chu: '郎', viet: 'lang', trung: 'láng', nhat: 'rō', kana: 'ロウ', nghia: 'chàng trai', cat: 'L56' },
          { chu: '娘', viet: 'nương', trung: 'niáng', nhat: 'jō', kana: 'ジョウ', nghia: 'cô gái', cat: 'R40' },
        ],
        soi: [
          { chu: '恨', viet: 'hận', trung: 'hèn', nhat: 'kon', kana: 'コン', nghia: 'giận, tiếc', cat: 'R38', vi: '恨 là hận. Bên phải là |艮|, thiếu cái chấm trên đầu so với {良}.' },
          { chu: '銀', viet: 'ngân', trung: 'yín', nhat: 'gin', kana: 'ギン', nghia: 'bạc', cat: 'R48', vi: '銀 là bạc, như ngân hàng. Bên phải là |艮|, thiếu cái chấm trên đầu so với {良}.' },
          { chu: '根', viet: 'căn', trung: 'gēn', nhat: 'kon', kana: 'コン', nghia: 'rễ', cat: 'R40', vi: '根 là rễ cây. Bên phải là |艮|, thiếu cái chấm trên đầu so với {良}.' },
        ],
      },
    ],
  },
];
