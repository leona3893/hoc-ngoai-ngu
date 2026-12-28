// Ba màn của trò nghe đoán từ. Mỗi từ là một từ Hán Việt mà tiếng Nhật, tiếng Trung cũng dùng, nghe kỹ thì nhận ra.
// Muốn thêm từ: chép một khối, thêm tranh cùng tên vào hinh.js.
//
// Mỗi màn:  ten — tên màn;  bia — tranh trên nút chọn màn;  mo — câu giới thiệu;  mau — từ mẫu trong bong bóng;  ket — điều rút ra, theo từng tiếng
// Mỗi từ:   chu — chữ Hán;  viet, nhat, trung — âm đọc, cách nhau một khoảng trắng theo từng chữ;  goi — cách gọi thường ngày, khi âm Hán Việt ít dùng
//           nhatViet, trungViet — cách viết ở Nhật, ở Trung Quốc khi khác chữ gốc;  kana — chữ đưa cho máy đọc khi chữ Hán dễ bị đọc nhầm
//           lac — hai từ đặt cạnh cho người chơi phân biệt;  meo — mẹo nghe, theo từng tiếng;  nho — câu nhớ chữ
// Trong câu chữ, {…} tô tím (âm đọc).
window.MAN = [
  {
    ma: 'mot-ngay', ten: 'Một ngày của vẹt', bia: '電話',
    mo: 'Ba tiếng, một gốc. Bạn bật loa rồi chọn tiếng cho vẹt nói.', mau: { chu: '安全', viet: 'an toàn', nhat: 'an zen', trung: 'ān quán' },
    ket: {
      nhat: 'Nghe tiếng Nhật, bạn nhớ hai điều. Đuôi -ng kéo dài ra: {đồng} thành {dō}. Đuôi -c, -t mọc thêm một tiếng: {học} thành {gaku}, {sát} thành {satsu}.',
      trung: 'Nghe tiếng Trung, bạn nhớ hai điều. Đuôi -ng còn nguyên: {đồng} thành {tóng}. Đuôi -c, -t rụng mất: {học} thành {xué}, {sát} thành {chá}.',
    },
    tu: [
      { chu: '注意', viet: 'chú ý', nhat: 'chū i', trung: 'zhù yì', lac: ['同意', '意見'], meo: { nhat: '{Chú} kéo dài thành {chū}, {ý} thành {i}.', trung: '{Chú} thành {zhù}, {ý} thành {yì}, nghe gần y tiếng Việt.' }, nho: '注 có nước 氵, 意 có trái tim 心: rót hết lòng mình vào một chỗ.' },
      { chu: '電話', viet: 'điện thoại', nhat: 'den wa', trung: 'diàn huà', trungViet: '电话', lac: ['學生', '同意'], meo: { nhat: '{Điện} thành {den}. {Thoại} thì teo lại chỉ còn {wa}.', trung: '{Điện} thành {diàn}, {thoại} thành {huà}.' }, nho: '電 có mưa 雨, 話 có lời nói 言: lời nói chạy bằng điện.' },
      { chu: '同意', viet: 'đồng ý', nhat: 'dō i', trung: 'tóng yì', lac: ['注意', '電話'], meo: { nhat: 'Tiếng Nhật không có đuôi -ng, {đồng} kéo dài thành {dō}.', trung: 'Tiếng Trung giữ đuôi -ng: {đồng} thành {tóng}.' }, nho: '同 là cùng, 意 là ý: hai người chung một ý.' },
      { chu: '學生', viet: 'học sinh', nhat: 'gaku sei', trung: 'xué sheng', nhatViet: '学生', trungViet: '学生', lac: ['警察', '音樂'], meo: { nhat: 'Đuôi -c mọc thêm một tiếng: {học} thành {gaku}. Người Nhật hay dùng từ này cho sinh viên.', trung: 'Đuôi -c rụng mất: {học} thành {xué}.' }, nho: '學 có đứa trẻ 子 ngồi dưới mái, 生 là mầm cây mọc lên: học để lớn.' },
      { chu: '結婚', viet: 'kết hôn', nhat: 'kek kon', trung: 'jié hūn', trungViet: '结婚', lac: ['警察', '意見'], meo: { nhat: '{Kết} vốn là ketsu, đứng trước k thì nuốt đuôi thành {kek}.', trung: 'Âm k thành j, đuôi -t rụng mất: {kết} thành {jié}.' }, nho: '結 có sợi tơ 糸, 婚 có người nữ 女: buộc sợi tơ hồng cho hai người.' },
      { chu: '警察', viet: 'cảnh sát', nhat: 'kei satsu', trung: 'jǐng chá', lac: ['學生', '結婚'], meo: { nhat: 'Đuôi -nh thành i: {cảnh} thành {kei}. Đuôi -t mọc thêm: {sát} thành {satsu}.', trung: '{Cảnh} thành {jǐng}. Đuôi -t rụng mất: {sát} thành {chá}.' }, nho: '警 có lời nói 言 để nhắc người ta coi chừng, 察 là nhìn cho kỹ.' },
      { chu: '意見', viet: 'ý kiến', nhat: 'i ken', trung: 'yì jiàn', trungViet: '意见', lac: ['結婚', '同意'], meo: { nhat: '{Ý} thành {i}, {kiến} thành {ken}.', trung: '{Ý} thành {yì}, k thành j nên {kiến} thành {jiàn}.' }, nho: '見 có con mắt 目: ý của mình khi nhìn một chuyện.' },
      { chu: '音樂', viet: 'âm nhạc', nhat: 'on gaku', trung: 'yīn yuè', nhatViet: '音楽', trungViet: '音乐', lac: ['學生', '意見'], meo: { nhat: 'Đuôi -m thành n: {âm} thành {on}. Đuôi -c mọc thêm: {nhạc} thành {gaku}.', trung: 'Đuôi -m thành n: {âm} thành {yīn}. Đuôi -c rụng mất: {nhạc} thành {yuè}.' }, nho: '樂 vẽ dây tơ căng trên khung gỗ 木, tức là cây đàn.' },
    ],
  },
  {
    ma: 'so-thu', ten: 'Sở thú của vẹt', bia: '獅子',
    mo: 'Thấy con nào vẹt đọc tên con đó. Vài con nó gọi bằng tên chữ: {long} là rồng, {tượng} là voi.', mau: { chu: '動物', viet: 'động vật', nhat: 'dō butsu', trung: 'dòng wù', trungViet: '动物' },
    ket: {
      nhat: 'Tiếng Nhật không có âm l, nên l thành r: {lạc} thành {raku}, {long} thành {ryū}. Còn b hay thành h: {báo} thành {hyō}.',
      trung: 'Nhiều con nghe gần y tiếng Việt: {hémǎ}, {bào}, {lóng}. Con nào có đuôi -c thì bỏ đuôi đi: {lạc} thành {luò}.',
    },
    tu: [
      { chu: '駱駝', viet: 'lạc đà', nhat: 'raku da', trung: 'luò tuo', trungViet: '骆驼', kana: 'ラクダ', lac: ['麒麟', '河馬'], meo: { nhat: 'Âm l thành r, đuôi -c mọc thêm một tiếng: {lạc} thành {raku}.', trung: 'Đuôi -c rụng mất: {lạc} thành {luò}.' }, nho: 'Cả hai chữ đều có con ngựa 馬 đứng bên trái.' },
      { chu: '河馬', viet: 'hà mã', nhat: 'ka ba', trung: 'hé mǎ', trungViet: '河马', kana: 'カバ', lac: ['駱駝', '獅子'], meo: { nhat: 'Âm h thành k, m thành b: {hà mã} thành {kaba}.', trung: '{Hà} thành {hé}, {mã} thành {mǎ}.' }, nho: '河 là sông, 馬 là ngựa: con ngựa sống dưới sông.' },
      { chu: '麒麟', viet: 'kỳ lân', nhat: 'ki rin', trung: 'qí lín', kana: 'キリン', lac: ['獅子', '駱駝'], meo: { nhat: 'Âm l thành r: {lân} thành {rin}. Người Nhật dùng đúng từ này để gọi hươu cao cổ.', trung: '{Kỳ} thành {qí}, {lân} thành {lín}.' }, nho: 'Cả hai chữ đều có con hươu 鹿 đứng bên trái.' },
      { chu: '獅子', viet: 'sư tử', nhat: 'shi shi', trung: 'shī zi', trungViet: '狮子', lac: ['鸚鵡', '麒麟'], meo: { nhat: '{Sư} với {tử} đều thành {shi}. Từ này nằm trong shishimai, điệu múa sư tử của Nhật.', trung: '{Sư} thành {shī}, {tử} đọc lướt thành {zi}.' }, nho: '獅 có con thú 犭 bên trái, bên phải là 師 chỉ âm sư.' },
      { chu: '龍', viet: 'long', goi: 'rồng', nhat: 'ryū', trung: 'lóng', nhatViet: '竜', trungViet: '龙', kana: 'りゅう', lac: ['象', '豹'], meo: { nhat: 'Âm l thành r, đuôi -ng kéo dài: {long} thành {ryū}.', trung: '{Long} với {lóng} nghe gần như một.' }, nho: 'Hạ Long là chỗ con rồng 龍 đáp xuống.' },
      { chu: '豹', viet: 'báo', nhat: 'hyō', trung: 'bào', kana: 'ヒョウ', lac: ['龍', '象'], meo: { nhat: 'Âm b hay thành h: {báo} thành {hyō}.', trung: '{Báo} với {bào} chỉ khác dấu.' }, nho: '豸 bên trái chỉ loài thú, chữ con mèo 貓 cũng có nó: báo với mèo là bà con.' },
      { chu: '象', viet: 'tượng', goi: 'voi', nhat: 'zō', trung: 'xiàng', kana: 'ゾウ', lac: ['豹', '龍'], meo: { nhat: 'Đuôi -ng kéo dài: {tượng} thành {zō}.', trung: 'Âm t thành x: {tượng} thành {xiàng}, giống {tâm} thành {xīn}.' }, nho: 'Quân tượng trên bàn cờ tướng chính là con voi 象.' },
      { chu: '鸚鵡', viet: 'anh vũ', goi: 'vẹt', nhat: 'ō mu', trung: 'yīng wǔ', trungViet: '鹦鹉', kana: 'オウム', lac: ['河馬', '麒麟'], meo: { nhat: 'Vẹt vừa xưng tên mình đó! {Anh} kéo dài thành {ō}, v thành m nên {vũ} thành {mu}.', trung: 'Vẹt vừa xưng tên mình đó! {Anh} thành {yīng}, v thành w nên {vũ} thành {wǔ}.' }, nho: 'Cả hai chữ đều có con chim 鳥 đứng bên phải.' },
    ],
  },
  {
    ma: 'vo-duong', ten: 'Võ đường của vẹt', bia: '忍者',
    mo: 'Toàn từ bạn từng nghe trong phim, thử xem tiếng Việt gọi là gì.', mau: { chu: '武器', viet: 'vũ khí', nhat: 'bu ki', trung: 'wǔ qì' },
    ket: {
      nhat: '{Đạo} là {dō}, nên {jūdō} với {kendō} đều là một “đạo”. Còn đuôi -m thành n: {kiếm} thành {ken}, {lâm} thành {rin}.',
      trung: 'Âm nh hay thành r: {nhẫn} thành {rěn}, {nhu} thành {róu}. Còn đuôi -m thành n: {kiếm} thành {jiàn}, {lâm} thành {lín}.',
    },
    tu: [
      { chu: '柔道', viet: 'nhu đạo', nhat: 'jū dō', trung: 'róu dào', lac: ['劍道', '忍者'], meo: { nhat: 'Âm nh thành j: {nhu} thành {jū}. {Đạo} thành {dō}.', trung: 'Âm nh thành r: {nhu} thành {róu}. {Đạo} thành {dào}.' }, nho: '柔 là mềm, có cái cây 木 uốn được mà không gãy.' },
      { chu: '忍者', viet: 'nhẫn giả', nhat: 'nin ja', trung: 'rěn zhě', lac: ['柔道', '少林'], meo: { nhat: '{Nhẫn} thành {nin}, {giả} thành {ja}: ninja là người biết nhẫn.', trung: 'Âm nh thành r: {nhẫn} thành {rěn}. {Giả} thành {zhě}.' }, nho: '忍 có lưỡi dao 刃 đặt trên trái tim 心: đau mà vẫn nhịn.' },
      { chu: '劍道', viet: 'kiếm đạo', nhat: 'ken dō', trung: 'jiàn dào', nhatViet: '剣道', trungViet: '剑道', lac: ['柔道', '將軍'], meo: { nhat: 'Đuôi -m thành n: {kiếm} thành {ken}.', trung: 'Âm k thành j, đuôi -m thành n: {kiếm} thành {jiàn}.' }, nho: '劍 có con dao 刂 đứng bên phải.' },
      { chu: '將軍', viet: 'tướng quân', nhat: 'shō gun', trung: 'jiāng jūn', nhatViet: '将軍', trungViet: '将军', lac: ['少林', '劍道'], meo: { nhat: 'Đuôi -ng kéo dài: {tướng} thành {shō}. {Quân} thành {gun}.', trung: '{Tướng} thành {jiāng}, {quân} thành {jūn}.' }, nho: '軍 có chiếc xe 車: cả đoàn quân đi theo chiến xa.' },
      { chu: '武術', viet: 'võ thuật', nhat: 'bu jutsu', trung: 'wǔ shù', trungViet: '武术', lac: ['太極', '將軍'], meo: { nhat: 'Âm v thành b: {võ} thành {bu}. Đuôi -t mọc thêm: {thuật} thành {jutsu}.', trung: 'Đây là wushu bạn hay nghe. Âm v thành w: {võ} thành {wǔ}. Đuôi -t rụng mất: {thuật} thành {shù}.' }, nho: '武 có chữ 止 là dừng: giỏi võ để dừng đánh nhau.' },
      { chu: '太極', viet: 'thái cực', nhat: 'tai kyoku', trung: 'tài jí', trungViet: '太极', lac: ['武術', '坐禪'], meo: { nhat: 'Đuôi -c mọc thêm một tiếng: {cực} thành {kyoku}.', trung: 'Đuôi -c rụng mất: {cực} thành {jí}. Taijiquan là thái cực quyền.' }, nho: '太 là chữ 大 to lớn thêm một chấm: đã lớn còn lớn hơn.' },
      { chu: '少林', viet: 'Thiếu Lâm', nhat: 'shō rin', trung: 'shào lín', kana: 'しょうりん', lac: ['將軍', '太極'], meo: { nhat: '{Thiếu} thành {shō}. Âm l thành r, -m thành n: {lâm} thành {rin}.', trung: '{Thiếu} thành {shào}. Đuôi -m thành n: {lâm} thành {lín}.' }, nho: '林 là hai cái cây 木: ngôi chùa nằm trong rừng.' },
      { chu: '坐禪', viet: 'tọa thiền', nhat: 'za zen', trung: 'zuò chán', nhatViet: '座禅', trungViet: '坐禅', lac: ['忍者', '武術'], meo: { nhat: '{Tọa} thành {za}, {thiền} thành {zen}. Chữ “zen” nhiều nước hay dùng là từ đây ra.', trung: '{Tọa} thành {zuò}, {thiền} thành {chán}.' }, nho: '坐 là hai người 人 ngồi trên đất 土.' },
    ],
  },
];
