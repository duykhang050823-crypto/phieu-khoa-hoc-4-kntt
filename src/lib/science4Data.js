import { uid } from './id'
import { makeRng } from './rng'
import { lessonByNo } from '../data/curriculum'

const mk = (type, prompt, extra = {}) => ({ id: uid(), type, prompt, icon: null, style: {}, ...extra })

/* ---------- Dữ liệu chuẩn SGK Khoa học 4 – KNTT cho đủ 31 bài ---------- */
const LESSON_BANK = {
  1: {
    exp: {
      expName: 'Tìm hiểu tính chất của nước',
      prep: 'Cốc thủy tinh đựng nước sạch, khay nghiêng, thìa muối, thìa cát, khăn giấy.',
      predict: 'Nước có màu, mùi, vị hay hình dạng nhất định không? Muối và cát chất nào tan trong nước?',
      observeAns: 'Nước trong suốt, không màu, không mùi, không vị; chảy từ cao xuống thấp, thấm qua khăn giấy; hòa tan muối, không hòa tan cát.',
      concludeAns: 'Nước không màu, không mùi, không vị, không có hình dạng nhất định; chảy lan ra mọi phía; thấm qua một số vật và hòa tan một số chất.',
    },
    mcqs: [
      { question: 'Tính chất nào sau đây KHÔNG phải của nước sạch?', options: ['Không màu, không mùi, không vị', 'Có hình dạng nhất định', 'Chảy từ cao xuống thấp', 'Hòa tan được muối, đường'], correct: 1 },
      { question: 'Chất nào sau đây hòa tan được trong nước?', options: ['Cát sạch', 'Dầu ăn', 'Đường trắng', 'Sỏi nhỏ'], correct: 2 },
    ],
    tfs: [
      { text: 'Nước có hình dạng của vật chứa nó.', v: true },
      { text: 'Nước có thể thấm qua vải, giấy nhưng không thấm qua ni-lông, thủy tinh.', v: true },
      { text: 'Dầu ăn và cát đều tan hoàn toàn trong nước.', v: false },
    ],
    special: () => mk('sci_classify', 'Phân loại các vật/chất sau theo tính chất của nước:', {
      bank: ['Muối ăn', 'Đường', 'Cát', 'Dầu ăn', 'Bột ngọt', 'Viên sỏi'],
      columns: [
        { title: 'Chất tan trong nước', answers: ['Muối ăn', 'Đường', 'Bột ngọt'] },
        { title: 'Chất không tan trong nước', answers: ['Cát', 'Dầu ăn', 'Viên sỏi'] },
      ],
    }),
    situation: {
      scenario: 'Vì sao người ta làm mái nhà dốc và thường dùng áo mưa bằng ni-lông khi đi dưới trời mưa?',
      answer: 'Mái nhà dốc để nước mưa chảy nhanh từ cao xuống thấp; áo mưa làm bằng ni-lông vì nước không thấm qua ni-lông.',
    },
    shouldDo: [
      { action: 'Sử dụng nước sạch để ăn uống, nấu nướng và tắm giặt.', should: true, reason: 'Nước rất cần cho sự sống và sức khỏe con người.' },
      { action: 'Để vòi nước chảy tràn khi đánh răng.', should: false, reason: 'Gây lãng phí nguồn nước ngọt.' },
    ],
  },
  2: {
    exp: {
      expName: 'Quan sát sự bay hơi và ngưng tụ của nước',
      prep: 'Cốc nước nóng, đĩa sứ lạnh (hoặc nắp vung) đậy lên miệng cốc.',
      predict: 'Điều gì sẽ xuất hiện ở mặt dưới đĩa sứ sau 2 phút?',
      observeAns: 'Có hơi nước bốc lên từ cốc và đọng thành nhiều giọt nước nhỏ ở mặt dưới đĩa sứ.',
      concludeAns: 'Nước lỏng gặp nóng sẽ bay hơi thành thể khí; hơi nước gặp lạnh sẽ ngưng tụ thành nước thể lỏng.',
    },
    mcqs: [
      { question: 'Quá trình nước từ thể lỏng chuyển sang thể khí gọi là gì?', options: ['Nóng chảy', 'Đông đặc', 'Bay hơi', 'Ngưng tụ'], correct: 2 },
      { question: 'Nước đá để ngoài trời nắng tan thành nước lỏng là quá trình nào?', options: ['Đông đặc', 'Nóng chảy', 'Ngưng tụ', 'Bay hơi'], correct: 1 },
    ],
    tfs: [
      { text: 'Nước trong tự nhiên tồn tại ở 3 thể: rắn, lỏng, khí.', v: true },
      { text: 'Hơi nước bay lên cao gặp lạnh tạo thành các giọt nước nhỏ hợp lại thành mây.', v: true },
      { text: 'Sự chuyển từ thể lỏng sang thể rắn gọi là sự nóng chảy.', v: false },
    ],
    special: () => mk('sci_water_state', 'Điền tên các quá trình chuyển thể của nước vào chỗ trống (?):', {}),
    special2: () => mk('sci_water_cycle', 'Hoàn thành sơ đồ vòng tuần hoàn của nước trong tự nhiên:', {}),
    situation: {
      scenario: 'Tại sao khi lấy chai nước lạnh từ tủ lạnh ra ngoài một lúc, bên ngoài thành chai lại có nhiều giọt nước đọng lại?',
      answer: 'Do hơi nước có sẵn trong không khí gặp thành chai lạnh hơn nên ngưng tụ thành các giọt nước nhỏ.',
    },
    shouldDo: [
      { action: 'Phơi quần áo ở nơi thoáng gió, có ánh nắng mặt trời.', should: true, reason: 'Nhiệt độ cao và gió giúp nước bay hơi nhanh hơn.' },
      { action: 'Đậy kín nắp chai nước nóng ngay khi vừa rót nước sôi để tránh ngưng tụ.', should: false, reason: 'Hơi nước vẫn ngưng tụ ở mặt trong nắp chai.' },
    ],
  },
  3: {
    exp: {
      expName: 'Thực hành lọc nước đơn giản bằng vật liệu dễ tìm',
      prep: 'Chai nhựa cắt đôi, bông gòn, cát sạch, sỏi nhỏ, cốc nước đục.',
      predict: 'Nước sau khi chảy qua lớp sỏi, cát, bông sẽ trông như thế nào?',
      observeAns: 'Nước chảy ra trong hơn, phần lớn đất cát và rác bẩn bị giữ lại ở các lớp lọc.',
      concludeAns: 'Lọc giúp tách các chất không tan ra khỏi nước. Muốn uống được cần đun sôi để diệt vi khuẩn.',
    },
    mcqs: [
      { question: 'Cách nào dưới đây vừa loại bỏ cặn bẩn vừa diệt được vi khuẩn để uống an toàn?', options: ['Chỉ lọc qua cát', 'Lọc sạch rồi đun sôi', 'Để lắng tự nhiên', 'Phơi nước ngoài nắng'], correct: 1 },
      { question: 'Nguyên nhân nào gây ô nhiễm nguồn nước?', options: ['Trồng cây ven sông', 'Xả nước thải chưa xử lí ra sông hồ', 'Khóa vòi nước sau khi dùng', 'Thu gom rác đúng nơi quy định'], correct: 1 },
    ],
    tfs: [
      { text: 'Nước bị ô nhiễm thường có màu lạ, mùi hôi hoặc chứa nhiều vi sinh vật gây bệnh.', v: true },
      { text: 'Nước sau khi lọc qua cát và sỏi có thể uống trực tiếp ngay mà không cần đun sôi.', v: false },
      { text: 'Bảo vệ nguồn nước là trách nhiệm của tất cả mọi người.', v: true },
    ],
    special: () => mk('sci_should_do', 'Đánh giá các việc làm sau đối với nguồn nước và giải thích vì sao:', {
      items: [
        { action: 'Khóa vòi nước ngay sau khi rửa tay, không nghịch nước.', should: true, reason: 'Giúp tiết kiệm nguồn nước sạch.' },
        { action: 'Vứt rác thải, xác động vật xuống kênh mương, ao hồ.', should: false, reason: 'Làm ô nhiễm nặng nguồn nước và phát sinh dịch bệnh.' },
        { action: 'Đun sôi nước sạch trước khi uống.', should: true, reason: 'Tiêu diệt vi khuẩn có hại, phòng bệnh đường tiêu hóa.' },
      ],
    }),
    situation: {
      scenario: 'Nếu thấy ống dẫn nước công cộng gần nhà bị vỡ làm nước chảy lênh láng, em sẽ làm gì?',
      answer: 'Em báo ngay cho người lớn hoặc chú bảo vệ, tổ dân phố để kịp thời khóa van và sửa chữa, tránh lãng phí nước sạch.',
    },
    shouldDo: [
      { action: 'Tận dụng nước vo gạo, nước rửa rau để tưới cây.', should: true, reason: 'Vừa tiết kiệm nước vừa tốt cho cây trồng.' },
      { action: 'Đổ dầu mỡ thừa trực tiếp xuống cống thoát nước.', should: false, reason: 'Gây tắc cống và ô nhiễm nguồn nước.' },
    ],
  },
  4: {
    exp: {
      expName: 'Chứng minh không khí có ở xung quanh ta và có thể nén lại',
      prep: 'Túi ni-lông rỗng, bơm tiêm (không kim), chậu nước, miếng bọt biển khô.',
      predict: 'Khi nhúng miếng bọt biển khô xuống nước rồi bóp nhẹ, hiện tượng gì xảy ra?',
      observeAns: 'Có nhiều bọt khí nổi lên mặt nước. Khi bịt đầu bơm tiêm và ấn pít-tông, không khí bên trong bị nén lại.',
      concludeAns: 'Không khí có ở khắp mọi nơi và trong chỗ rỗng của vật; không khí có thể bị nén lại hoặc giãn ra.',
    },
    mcqs: [
      { question: 'Hai thành phần chính của không khí là gì?', options: ['Khí ni-tơ và khí các-bô-níc', 'Khí ô-xi và khí ni-tơ', 'Khí ô-xi và hơi nước', 'Khí các-bô-níc và bụi'], correct: 1 },
      { question: 'Khí nào chiếm tỉ lệ lớn nhất (khoảng 78%) trong không khí?', options: ['Khí ô-xi', 'Khí các-bô-níc', 'Khí ni-tơ', 'Hơi nước'], correct: 2 },
    ],
    tfs: [
      { text: 'Không khí trong suốt, không màu, không mùi, không vị và không có hình dạng nhất định.', v: true },
      { text: 'Khí ô-xi chiếm khoảng 21% thể tích không khí.', v: true },
      { text: 'Không khí không thể bị nén lại hay giãn ra.', v: false },
    ],
    special: () => mk('sci_air_pie', 'Quan sát biểu đồ thành phần không khí và điền tên các loại khí vào ô (?):', {}),
    situation: {
      scenario: 'Vì sao khi bơm hơi vào săm xe đạp hoặc quả bóng đá, chúng lại căng phồng lên và có độ đàn hồi?',
      answer: 'Vì không khí được bơm vào chiếm đầy không gian bên trong và có tính chất bị nén lại nên tạo độ căng, đàn hồi.',
    },
    shouldDo: [
      { action: 'Kiểm tra độ căng lốp xe vừa đủ trước khi đi học.', should: true, reason: 'Giúp xe đi êm, an toàn và không bị nổ lốp.' },
      { action: 'Bơm bóng bay quá căng dưới trời nắng gắt.', should: false, reason: 'Không khí gặp nóng nở ra có thể làm nổ bóng gây nguy hiểm.' },
    ],
  },
  5: {
    exp: {
      expName: 'Thí nghiệm chứng minh không khí duy trì sự cháy',
      prep: '2 cây nến nhỏ giống nhau, 1 cốc thủy tinh lớn, bật lửa (do GV thao tác).',
      predict: 'Úp cốc thủy tinh lên một cây nến đang cháy, điều gì sẽ xảy ra?',
      observeAns: 'Cây nến úp cốc cháy yếu dần rồi tắt hẳn; cây nến ngoài không khí vẫn tiếp tục cháy.',
      concludeAns: 'Khí ô-xi trong không khí giúp duy trì sự cháy. Khi hết khí ô-xi, ngọn lửa sẽ tắt.',
    },
    mcqs: [
      { question: 'Thành phần nào của không khí cần thiết cho sự hô hấp của sinh vật và sự cháy?', options: ['Khí ni-tơ', 'Khí ô-xi', 'Khí các-bô-níc', 'Bụi mịn'], correct: 1 },
      { question: 'Biện pháp nào góp phần bảo vệ bầu không khí trong lành?', options: ['Đốt rác thải nhựa ngoài trời', 'Trồng nhiều cây xanh', 'Thả khói bụi công nghiệp chưa lọc', 'Đun nấu bằng than tổ ong trong phòng kín'], correct: 1 },
    ],
    tfs: [
      { text: 'Không khí có vai trò duy trì sự sống và sự cháy.', v: true },
      { text: 'Khói xe, đốt rơm rạ, rác thải nhựa làm ô nhiễm không khí.', v: true },
      { text: 'Càng ít cây xanh thì không khí càng trong lành.', v: false },
    ],
    special: () => mk('sci_should_do', 'Đánh dấu việc Nên làm / Không nên làm để bảo vệ bầu không khí trong lành:', {
      items: [
        { action: 'Trồng và chăm sóc cây xanh ở trường học và quanh nhà.', should: true, reason: 'Cây xanh quang hợp nhả khí ô-xi và giữ bụi.' },
        { action: 'Đốt rác thải nhựa, túi ni-lông bừa bãi.', should: false, reason: 'Tạo khói độc gây hại hệ hô hấp và ô nhiễm không khí.' },
        { action: 'Đi bộ, đi xe đạp hoặc dùng phương tiện công cộng khi phù hợp.', should: true, reason: 'Giảm khí thải từ động cơ xe cộ.' },
      ],
    }),
    situation: {
      scenario: 'Vì sao khi xảy ra cháy nhỏ, người ta có thể dùng chăn ướt trùm kín lên ngọn lửa để dập tắt?',
      answer: 'Chăn ướt ngăn không cho khí ô-xi tiếp xúc với vật đang cháy và làm giảm nhiệt độ nên ngọn lửa tắt.',
    },
    shouldDo: [
      { action: 'Đeo khẩu trang khi đi qua khu vực nhiều khói bụi.', should: true, reason: 'Bảo vệ đường hô hấp khỏi bụi mịn.' },
      { action: 'Đóng kín mọi cửa sổ trong phòng học đông người cả ngày.', should: false, reason: 'Làm không khí bí, thiếu khí ô-xi.' },
    ],
  },
  6: {
    exp: {
      expName: 'Thí nghiệm tạo sự chuyển động của không khí (Gió)',
      prep: 'Hộp đối lưu có 2 ống khói, 1 cây nến, 1 nén hương đang tỏa khói (do GV hướng dẫn).',
      predict: 'Khói hương sẽ di chuyển theo chiều nào khi đốt nến ở một bên ống?',
      observeAns: 'Không khí ở phía nến nóng lên bay lên cao; khói hương từ ống lạnh bị hút sang thế chỗ tạo thành luồng gió.',
      concludeAns: 'Sự chênh lệch nhiệt độ làm không khí chuyển động từ nơi lạnh đến nơi nóng, tạo thành gió.',
    },
    mcqs: [
      { question: 'Nguyên nhân chính tạo ra gió trong tự nhiên là gì?', options: ['Do cây cối đung đưa', 'Do sự chuyển động của không khí từ nơi lạnh sang nơi nóng', 'Do mây di chuyển', 'Do sóng biển đập vào bờ'], correct: 1 },
      { question: 'Khi có bão lớn sắp đổ bộ, việc làm nào là AN TOÀN nhất?', options: ['Ra biển xem sóng lớn', 'Trú dưới gốc cây to ngoài đường', 'Ở yên trong nhà kiên cố, tránh xa cửa kính', 'Đi thả diều ngoài cánh đồng'], correct: 2 },
    ],
    tfs: [
      { text: 'Không khí chuyển động tạo thành gió.', v: true },
      { text: 'Cấp gió càng lớn thì sức tàn phá của bão càng mạnh.', v: true },
      { text: 'Khi có bão nên đứng dưới cột điện hoặc cây cổ thụ để trú mưa.', v: false },
    ],
    special: () => mk('sci_thermo_wind', 'Hoàn thành bảng Thang cấp gió và dấu hiệu nhận biết:', { mode: 'wind' }),
    situation: {
      scenario: 'Trước khi bão đổ bộ vào địa phương, gia đình em cần chuẩn bị những gì để phòng chống bão an toàn?',
      answer: 'Theo dõi bản tin dự báo thời tiết; chằng chống nhà cửa, cắt tỉa cành cây; dự trữ nước uống, thức ăn, đèn pin, thuốc men; ngắt nguồn điện khi cần.',
    },
    shouldDo: [
      { action: 'Theo dõi bản tin dự báo thời tiết và ở trong nhà an toàn khi có bão.', should: true, reason: 'Phòng tránh tai nạn do gió giật, cây đổ.' },
      { action: 'Ra ngoài chơi, lội qua dòng nước chảy xiết trong mưa bão.', should: false, reason: 'Rất dễ bị cuốn trôi hoặc gặp vật bay va đập.' },
    ],
  },
  7: {
    exp: {
      expName: 'Thực hành tổng hợp: Kiểm tra tính chất của nước và không khí',
      prep: 'Cốc nước, ống hút, túi ni-lông, nhiệt kế.',
      predict: 'Khi thổi qua ống hút vào cốc nước, hiện tượng gì chứng tỏ có không khí?',
      observeAns: 'Xuất hiện các bong bóng khí nổi lên mặt nước và vỡ ra.',
      concludeAns: 'Nước và không khí đều không màu, không mùi, không vị, rất cần cho sự sống nên phải được bảo vệ.',
    },
    mcqs: [
      { question: 'Chu trình nào mô tả đúng vòng tuần hoàn của nước?', options: ['Mưa → Mây → Bay hơi → Sông biển', 'Nước sông biển → Bay hơi → Mây → Mưa → Trở về sông biển', 'Nước đá → Mưa → Mây', 'Mây → Bay hơi → Mưa'], correct: 1 },
      { question: 'Tỉ lệ khí ô-xi trong không khí vào khoảng bao nhiêu?', options: ['1%', '21%', '50%', '78%'], correct: 1 },
    ],
    tfs: [
      { text: 'Nước có thể chuyển đổi qua lại giữa 3 thể rắn, lỏng, khí khi nhiệt độ thay đổi.', v: true },
      { text: 'Trồng cây xanh giúp bảo vệ cả nguồn nước và bầu không khí.', v: true },
      { text: 'Gió cấp 10–12 là gió nhẹ, không gây nguy hiểm.', v: false },
    ],
    special: () => mk('sci_mindmap', 'Hoàn thành sơ đồ tư duy Ôn tập Chủ đề 1: CHẤT', {
      center: 'CHỦ ĐỀ 1: CHẤT',
      branches: [
        { title: 'Nước & Chuyển thể', color: '#0891b2', items: [{ label: '3 thể: Rắn, Lỏng, Khí', hidden: false }, { label: 'Nóng chảy, Đông đặc, Bay hơi, Ngưng tụ', hidden: true }] },
        { title: 'Bảo vệ nguồn nước', color: '#0284c7', items: [{ label: 'Tiết kiệm nước, không xả rác', hidden: true }, { label: 'Lọc sạch & đun sôi trước khi uống', hidden: true }] },
        { title: 'Không khí', color: '#059669', items: [{ label: '78% Ni-tơ, 21% Ô-xi, 1% khí khác', hidden: true }, { label: 'Duy trì sự sống và sự cháy', hidden: false }] },
        { title: 'Gió & Phòng chống bão', color: '#d97706', items: [{ label: 'Không khí chuyển động tạo gió', hidden: true }, { label: 'Chằng chống nhà, ở nơi an toàn', hidden: true }] },
      ],
    }),
    situation: {
      scenario: 'Hãy nêu 2 việc em có thể làm ngay tại trường học để vừa tiết kiệm nước vừa bảo vệ không khí trong lành.',
      answer: '1. Khóa chặt vòi nước sau khi rửa tay. 2. Chăm sóc cây xanh sân trường, bỏ rác đúng nơi quy định và không đốt rác.',
    },
    shouldDo: [
      { action: 'Tham gia ngày Chủ nhật xanh dọn rác khu phố.', should: true, reason: 'Giữ gìn nguồn nước và không khí sạch đẹp.' },
      { action: 'Vứt vỏ chai nhựa xuống hồ nước công viên.', should: false, reason: 'Gây ô nhiễm nguồn nước lâu dài.' },
    ],
  },
  8: {
    exp: {
      expName: 'Thí nghiệm sự truyền ánh sáng qua các vật',
      prep: 'Đèn pin, tấm kính trong, tờ giấy mờ, quyển sách dày (bìa các-tông).',
      predict: 'Ánh sáng đèn pin có truyền qua được cả 3 vật không?',
      observeAns: 'Ánh sáng truyền qua gần như hoàn toàn qua kính trong, qua một phần giấy mờ và bị quyển sách chặn lại tạo bóng tối phía sau.',
      concludeAns: 'Ánh sáng truyền theo đường thẳng. Vật cản sáng tạo ra bóng tối phía sau khi được chiếu sáng.',
    },
    mcqs: [
      { question: 'Vật nào sau đây là nguồn sáng tự nhiên?', options: ['Mặt Trăng', 'Mặt Trời', 'Gương soi', 'Quyển vở'], correct: 1 },
      { question: 'Bóng của một vật thay đổi kích thước khi nào?', options: ['Khi đổi màu bàn học', 'Khi thay đổi vị trí của vật hoặc nguồn sáng', 'Khi mở quạt', 'Không bao giờ thay đổi'], correct: 1 },
    ],
    tfs: [
      { text: 'Trong không khí, ánh sáng truyền theo đường thẳng.', v: true },
      { text: 'Mặt Trăng là vật tự phát sáng.', v: false },
      { text: 'Ta nhìn thấy vật khi có ánh sáng từ vật đó truyền vào mắt ta.', v: true },
    ],
    special: () => mk('sci_classify', 'Phân loại các vật sau theo khả năng cho ánh sáng truyền qua:', {
      bank: ['Tấm kính trong', 'Quyển sách', 'Nước sạch', 'Tấm gỗ dày', 'Túi ni-lông trong', 'Bức tường gạch'],
      columns: [
        { title: 'Vật cho ánh sáng truyền qua', answers: ['Tấm kính trong', 'Nước sạch', 'Túi ni-lông trong'] },
        { title: 'Vật cản sáng', answers: ['Quyển sách', 'Tấm gỗ dày', 'Bức tường gạch'] },
      ],
    }),
    situation: {
      scenario: 'Vì sao khi chiếu đèn pin lại gần bàn tay hơn thì bóng bàn tay trên tường lại to hơn?',
      answer: 'Vì ánh sáng truyền thẳng, khi vật chắn lại gần nguồn sáng thì nó chắn nhiều tia sáng hơn nên vùng bóng tối phía sau mở rộng ra.',
    },
    shouldDo: [
      { action: 'Dùng tấm kính trong làm cửa sổ để đón ánh sáng tự nhiên.', should: true, reason: 'Kính trong cho ánh sáng truyền qua giúp phòng sáng.' },
      { action: 'Nhìn trực tiếp vào ánh sáng Mặt Trời hoặc tia la-de.', should: false, reason: 'Ánh sáng quá mạnh gây tổn thương nghiêm trọng cho mắt.' },
    ],
  },
  9: {
    exp: {
      expName: 'Quan sát ảnh hưởng của ánh sáng đối với cây xanh',
      prep: '2 chậu cây đậu giống nhau: chậu A đặt nơi có ánh nắng, chậu B đặt trong hộp kín tối.',
      predict: 'Sau 5 ngày, lá và thân của hai chậu cây sẽ khác nhau như thế nào?',
      observeAns: 'Chậu A xanh tốt, thân cứng cáp; chậu B lá úa vàng, thân yếu ớt và vươn dài.',
      concludeAns: 'Ánh sáng rất cần thiết cho sự sống, sự quang hợp và phát triển của thực vật.',
    },
    mcqs: [
      { question: 'Tư thế và ánh sáng nào giúp bảo vệ mắt khi học bài buổi tối?', options: ['Tắt hết đèn, chỉ mở điện thoại', 'Đặt đèn bàn bên trái (với người thuận tay phải), ngồi thẳng lưng', 'Nằm đọc sách trên giường', 'Đặt đèn chiếu thẳng vào mắt'], correct: 1 },
      { question: 'Ánh sáng có vai trò nào đối với con người?', options: ['Giúp nhìn thấy mọi vật, sưởi ấm và tổng hợp vitamin D', 'Chỉ để trang trí', 'Không cần thiết vào ban ngày', 'Chỉ cần khi đi ngủ'], correct: 0 },
    ],
    tfs: [
      { text: 'Không có ánh sáng Mặt Trời, thực vật sẽ mau chóng héo úa và chết.', v: true },
      { text: 'Đọc sách trong bóng tối hoặc nơi thiếu ánh sáng dễ gây cận thị.', v: true },
      { text: 'Động vật không cần ánh sáng để di chuyển và tìm thức ăn.', v: false },
    ],
    special: () => mk('sci_should_do', 'Đánh dấu việc Nên làm / Không nên làm để bảo vệ đôi mắt:', {
      items: [
        { action: 'Học bài nơi đủ ánh sáng, giữ khoảng cách từ mắt đến vở 25–30 cm.', should: true, reason: 'Giúp mắt không phải điều tiết quá sức, phòng cận thị.' },
        { action: 'Xem điện thoại, ti vi liên tục nhiều giờ trong phòng tắt đèn.', should: false, reason: 'Ánh sáng xanh và độ tương phản cao làm mỏi mắt, giảm thị lực.' },
        { action: 'Cho mắt nghỉ ngơi nhìn ra xa sau mỗi 30–45 phút học tập.', should: true, reason: 'Giúp cơ mắt thư giãn.' },
      ],
    }),
    situation: {
      scenario: 'Bạn Minh thuận tay phải nhưng lại đặt đèn học ở phía bên tay phải nên bóng tay che mất chữ trong vở. Em hãy khuyên bạn cách đặt đèn đúng.',
      answer: 'Minh nên chuyển đèn học sang phía bên tay trái để ánh sáng chiếu xiên từ trái sang phải, không bị bóng bàn tay che khuất trang vở.',
    },
    shouldDo: [
      { action: 'Tắm nắng nhẹ vào buổi sáng sớm (trước 8 giờ).', should: true, reason: 'Giúp cơ thể tổng hợp vitamin D, xương chắc khỏe.' },
      { action: 'Nhìn thẳng vào đèn pin bật sáng ở cự li gần.', should: false, reason: 'Gây chói và hại võng mạc mắt.' },
    ],
  },
  10: {
    exp: {
      expName: 'Tìm hiểu nguồn phát ra âm thanh',
      prep: 'Trống nhỏ, dùi trống, vài hạt gạo khô (hoặc vụn giấy), thước kẻ dẻo.',
      predict: 'Khi gõ trống, các hạt gạo đặt trên mặt trống sẽ chuyển động ra sao?',
      observeAns: 'Mặt trống rung lên làm các hạt gạo nhảy lên xuống đồng thời phát ra tiếng trống.',
      concludeAns: 'Âm thanh được phát ra khi vật rung động. Âm thanh truyền qua chất khí, chất lỏng và chất rắn.',
    },
    mcqs: [
      { question: 'Âm thanh được tạo ra khi nào?', options: ['Khi vật đứng yên', 'Khi vật rung động', 'Khi vật được sơn màu', 'Khi vật nằm trong bóng tối'], correct: 1 },
      { question: 'Âm thanh có thể truyền qua những môi trường nào?', options: ['Chỉ qua không khí', 'Chỉ qua chất rắn', 'Chất rắn, chất lỏng và chất khí', 'Không truyền qua chất lỏng'], correct: 2 },
    ],
    tfs: [
      { text: 'Khi đặt tay lên cổ họng lúc đang nói, ta cảm nhận được dây thanh quản rung động.', v: true },
      { text: 'Âm thanh truyền đi càng xa thì nghe càng nhỏ dần.', v: true },
      { text: 'Âm thanh không thể truyền qua nước hay mặt bàn gỗ.', v: false },
    ],
    special: () => mk('sci_classify', 'Phân loại các ví dụ về cách phát ra âm thanh và môi trường truyền âm:', {
      bank: ['Gõ mặt trống', 'Gảy dây đàn', 'Áp tai xuống bàn nghe tiếng gõ', 'Cá nghe tiếng chân người trên bờ', 'Thổi sáo', 'Nghe tiếng chuông trong không khí'],
      columns: [
        { title: 'Vật rung động phát âm', answers: ['Gõ mặt trống', 'Gảy dây đàn', 'Thổi sáo'] },
        { title: 'Minh họa sự truyền âm', answers: ['Áp tai xuống bàn nghe tiếng gõ', 'Cá nghe tiếng chân người trên bờ', 'Nghe tiếng chuông trong không khí'] },
      ],
    }),
    situation: {
      scenario: 'Vì sao khi áp một tai xuống mặt bàn gỗ và nhờ bạn gõ nhẹ ở đầu bàn bên kia, ta vẫn nghe rõ tiếng gõ?',
      answer: 'Vì âm thanh có thể truyền qua chất rắn (mặt bàn gỗ) rất tốt đến tai ta.',
    },
    shouldDo: [
      { action: 'Nói chuyện với âm lượng vừa phải trong lớp học.', should: true, reason: 'Giúp mọi người nghe rõ mà không gây ồn ào.' },
      { action: 'Hét to sát vào tai bạn.', should: false, reason: 'Âm thanh quá lớn ở cự li gần có thể làm tổn thương màng nhĩ.' },
    ],
  },
  11: {
    exp: {
      expName: 'Khảo sát vật liệu làm giảm tiếng ồn',
      prep: 'Đồng hồ báo thức (hoặc chuông nhỏ), hộp các-tông, khăn bông mềm.',
      predict: 'Khi bọc chuông bằng khăn bông và đặt trong hộp, âm thanh nghe được thay đổi thế nào?',
      observeAns: 'Tiếng chuông nghe nhỏ và êm hơn hẳn so với khi để bên ngoài.',
      concludeAns: 'Các vật mềm, xốp (vải, bông, xốp) có tác dụng hấp thụ âm thanh và giảm tiếng ồn.',
    },
    mcqs: [
      { question: 'Âm thanh nào dưới đây thuộc loại tiếng ồn có hại cho sức khỏe?', options: ['Tiếng chim hót buổi sáng', 'Tiếng nhạc du dương vừa phải', 'Tiếng khoan cắt bê tông, còi xe inh ỏi kéo dài', 'Tiếng thầy cô giảng bài'], correct: 2 },
      { question: 'Biện pháp nào giúp giảm ô nhiễm tiếng ồn ở trường học và khu dân cư?', options: ['Bấm còi xe liên tục', 'Trồng nhiều cây xanh, đi nhẹ nói khẽ, đóng cửa kính cách âm', 'Mở loa công suất tối đa', 'Gõ bàn ghế thật mạnh'], correct: 1 },
    ],
    tfs: [
      { text: 'Âm thanh giúp con người giao tiếp, học tập, thưởng thức âm nhạc và báo hiệu nguy hiểm.', v: true },
      { text: 'Tiếng ồn lớn kéo dài gây đau đầu, mất ngủ, giảm thính lực và khó tập trung.', v: true },
      { text: 'Đeo tai nghe mở âm lượng tối đa nhiều giờ liền là thói quen tốt.', v: false },
    ],
    special: () => mk('sci_should_do', 'Đánh dấu Nên làm / Không nên làm để phòng chống ô nhiễm tiếng ồn:', {
      items: [
        { action: 'Đi nhẹ, nói khẽ ở bệnh viện, thư viện và giờ nghỉ trưa.', should: true, reason: 'Tôn trọng không gian yên tĩnh và sức khỏe mọi người.' },
        { action: 'Mở loa kẹo kéo hết công suất vào ban đêm.', should: false, reason: 'Gây ô nhiễm tiếng ồn, ảnh hưởng giấc ngủ hàng xóm.' },
        { action: 'Trồng cây xanh quanh trường học và đường phố.', should: true, reason: 'Tán cây giúp cản và hấp thụ bớt tiếng ồn.' },
      ],
    }),
    situation: {
      scenario: 'Nhà bạn Lan ở gần mặt đường lớn có nhiều xe cộ ồn ào. Em hãy gợi ý 2 cách giúp phòng học của Lan yên tĩnh hơn.',
      answer: '1. Lắp cửa kính cách âm và treo rèm vải dày. 2. Trồng thêm cây xanh ở ban công hoặc sân trước nhà.',
    },
    shouldDo: [
      { action: 'Nghe nhạc với âm lượng vừa phải (dưới 60% mức tối đa).', should: true, reason: 'Bảo vệ thính giác lâu dài.' },
      { action: 'Bấm còi xe inh ỏi gần cổng trường học, bệnh viện.', should: false, reason: 'Gây tiếng ồn lớn, vi phạm quy định.' },
    ],
  },
  12: {
    exp: {
      expName: 'Thí nghiệm đo nhiệt độ và sự truyền nhiệt giữa hai vật',
      prep: 'Cốc nước nóng, ca nước lạnh, 2 nhiệt kế đo chất lỏng.',
      predict: 'Khi đặt cốc nước nóng vào trong ca nước lạnh, nhiệt độ của mỗi bên sẽ thay đổi ra sao?',
      observeAns: 'Nhiệt độ cốc nước nóng giảm dần, còn nhiệt độ ca nước lạnh tăng dần cho đến khi bằng nhau.',
      concludeAns: 'Nhiệt luôn truyền từ vật có nhiệt độ cao hơn (nóng hơn) sang vật có nhiệt độ thấp hơn (lạnh hơn).',
    },
    mcqs: [
      { question: 'Đơn vị đo nhiệt độ thường dùng ở Việt Nam là gì?', options: ['Ki-lô-gam (kg)', 'Độ Xê (°C)', 'Lít (l)', 'Mét (m)'], correct: 1 },
      { question: 'Nhiệt độ của nước đá đang tan và nước đang sôi lần lượt là:', options: ['0°C và 100°C', '10°C và 90°C', '37°C và 100°C', '0°C và 50°C'], correct: 0 },
    ],
    tfs: [
      { text: 'Nhiệt độ cơ thể người khỏe mạnh bình thường vào khoảng 37°C.', v: true },
      { text: 'Vật lạnh hơn luôn truyền nhiệt sang vật nóng hơn.', v: false },
      { text: 'Muốn biết chính xác nhiệt độ của một vật ta dùng nhiệt kế.', v: true },
    ],
    special: () => mk('sci_thermo_wind', 'Quan sát các nhiệt kế sau rồi ghi số đo nhiệt độ thích hợp vào ô trống:', { mode: 'thermo' }),
    situation: {
      scenario: 'Khi rót nước sôi vào cốc thủy tinh, nếu nhúng một chiếc thìa kim loại vào cốc rồi cầm cán thìa, ta thấy cán thìa nóng lên. Hãy giải thích.',
      answer: 'Vì nhiệt đã truyền từ nước sôi (nóng hơn) sang phần đầu thìa rồi truyền dọc theo cán thìa đến tay ta.',
    },
    shouldDo: [
      { action: 'Dùng nhiệt kế y tế để kiểm tra khi nghi ngờ bị sốt.', should: true, reason: 'Biết chính xác thân nhiệt để chăm sóc kịp thời.' },
      { action: 'Thử độ nóng của nước đang sôi bằng tay trần.', should: false, reason: 'Gây bỏng nặng rất nguy hiểm.' },
    ],
  },
  13: {
    exp: {
      expName: 'So sánh khả năng dẫn nhiệt của kim loại, gỗ và nhựa',
      prep: 'Cốc nước nóng, 1 thìa inox, 1 thìa nhựa, 1 đũa gỗ.',
      predict: 'Sau 2 phút ngâm trong nước nóng, đầu trên của vật nào nóng nhanh nhất?',
      observeAns: 'Đầu thìa inox nóng lên rất nhanh; còn thìa nhựa và đũa gỗ hầu như không nóng.',
      concludeAns: 'Kim loại (đồng, nhôm, sắt, inox) dẫn nhiệt tốt; gỗ, nhựa, len, không khí dẫn nhiệt kém.',
    },
    mcqs: [
      { question: 'Nhóm vật liệu nào sau đây dẫn nhiệt TỐT?', options: ['Gỗ, nhựa, len', 'Đồng, nhôm, sắt', 'Bông, xốp, cao su', 'Giấy, vải, không khí'], correct: 1 },
      { question: 'Vì sao quai nồi, cán chảo thường được bọc nhựa hoặc gỗ?', options: ['Cho nồi nặng hơn', 'Vì nhựa, gỗ dẫn nhiệt kém giúp cầm không bị bỏng', 'Vì nhựa dẫn nhiệt tốt', 'Để thức ăn chín nhanh hơn'], correct: 1 },
    ],
    tfs: [
      { text: 'Thân nồi, ấm đun nước thường làm bằng nhôm, inox để truyền nhiệt nhanh làm chín thức ăn.', v: true },
      { text: 'Mùa đông mặc nhiều lớp áo len, áo bông giúp giữ ấm cơ thể vì len, bông và không khí dẫn nhiệt kém.', v: true },
      { text: 'Gỗ và nhựa dẫn nhiệt tốt hơn đồng và nhôm.', v: false },
    ],
    special: () => mk('sci_classify', 'Phân loại các vật sau vào hai nhóm Dẫn nhiệt tốt và Dẫn nhiệt kém:', {
      bank: ['Nồi nhôm', 'Thìa inox', 'Chảo đồng', 'Đũa gỗ', 'Cốc nhựa', 'Áo len', 'Bát sứ', 'Khăn bông'],
      columns: [
        { title: 'Vật dẫn nhiệt tốt', answers: ['Nồi nhôm', 'Thìa inox', 'Chảo đồng'] },
        { title: 'Vật dẫn nhiệt kém (Cách nhiệt)', answers: ['Đũa gỗ', 'Cốc nhựa', 'Áo len', 'Bát sứ', 'Khăn bông'] },
      ],
    }),
    situation: {
      scenario: 'Vì sao giỏ ủ ấm tích trà thường được lót bông, xốp hoặc rơm khô xung quanh?',
      answer: 'Vì bông, xốp, rơm và lớp không khí bên trong dẫn nhiệt kém, giúp ngăn nhiệt từ ấm trà tỏa ra ngoài, giữ nước nóng lâu hơn.',
    },
    shouldDo: [
      { action: 'Dùng miếng lót tay bằng vải dày khi nhấc nồi nóng.', should: true, reason: 'Vải dày dẫn nhiệt kém giúp tránh bị bỏng tay.' },
      { action: 'Chạm tay trần vào quai nồi bằng kim loại vừa đun sôi.', should: false, reason: 'Kim loại dẫn nhiệt tốt nên rất nóng, dễ gây bỏng.' },
    ],
  },
  14: {
    exp: {
      expName: 'Thực hành tổng hợp về Năng lượng (Ánh sáng – Âm thanh – Nhiệt)',
      prep: 'Đèn pin, thước kẻ dẻo, nhiệt kế.',
      predict: 'Làm thế nào để tạo ra ánh sáng, âm thanh và đo nhiệt độ phòng học?',
      observeAns: 'Bật đèn pin tạo chùm sáng thẳng; bật thước dẻo rung tạo âm thanh; đọc vạch nhiệt kế biết nhiệt độ phòng.',
      concludeAns: 'Ánh sáng, âm thanh và nhiệt đều có vai trò quan trọng và cần được sử dụng an toàn, tiết kiệm.',
    },
    mcqs: [
      { question: 'Phát biểu nào ĐÚNG về các dạng năng lượng đã học?', options: ['Ánh sáng truyền theo đường cong', 'Âm thanh chỉ truyền trong không khí', 'Nhiệt truyền từ vật nóng sang vật lạnh', 'Gỗ dẫn nhiệt tốt hơn đồng'], correct: 2 },
      { question: 'Cách nào giúp tiết kiệm năng lượng và bảo vệ sức khỏe?', options: ['Tắt đèn, quạt khi ra khỏi phòng', 'Mở ti vi thật to cả đêm', 'Đọc sách nơi tối mờ', 'Để tủ lạnh mở cửa lâu'], correct: 0 },
    ],
    tfs: [
      { text: 'Vật cản sáng tạo ra bóng tối phía sau khi được chiếu sáng.', v: true },
      { text: 'Cần giảm tiếng ồn và giữ đủ ánh sáng khi học tập.', v: true },
      { text: 'Nước đang sôi ở điều kiện thường có nhiệt độ 50°C.', v: false },
    ],
    special: () => mk('sci_mindmap', 'Hoàn thành sơ đồ tư duy Ôn tập Chủ đề 2: NĂNG LƯỢNG', {
      center: 'CHỦ ĐỀ 2: NĂNG LƯỢNG',
      branches: [
        { title: 'Ánh sáng', color: '#d97706', items: [{ label: 'Truyền thẳng, tạo bóng tối', hidden: false }, { label: 'Cần cho sự sống · Bảo vệ mắt', hidden: true }] },
        { title: 'Âm thanh', color: '#0891b2', items: [{ label: 'Phát ra khi vật rung động', hidden: true }, { label: 'Truyền qua rắn, lỏng, khí · Chống ồn', hidden: true }] },
        { title: 'Nhiệt độ & Truyền nhiệt', color: '#e11d48', items: [{ label: 'Đơn vị °C · Đo bằng nhiệt kế', hidden: true }, { label: 'Truyền từ vật nóng → vật lạnh', hidden: false }] },
        { title: 'Dẫn nhiệt tốt / kém', color: '#059669', items: [{ label: 'Tốt: đồng, nhôm, sắt', hidden: true }, { label: 'Kém: gỗ, nhựa, len, không khí', hidden: true }] },
      ],
    }),
    situation: {
      scenario: 'Khi đi học về trời mùa hè nắng gắt, em nên làm gì với rèm cửa, quạt và nước uống để vừa mát vừa tiết kiệm điện?',
      answer: 'Kéo rèm cản nắng gắt, mở cửa đón gió tự nhiên khi trời dịu, bật quạt mức vừa phải và tắt thiết bị điện khi không dùng.',
    },
    shouldDo: [
      { action: 'Tận dụng ánh sáng tự nhiên ban ngày khi học bài.', should: true, reason: 'Tốt cho mắt và tiết kiệm điện năng.' },
      { action: 'Vừa bật điều hòa vừa mở toang cửa sổ.', should: false, reason: 'Nhiệt truyền từ ngoài vào làm tốn điện.' },
    ],
  },
  15: {
    exp: {
      expName: 'Tìm hiểu các yếu tố cần cho sự sống của thực vật',
      prep: '4 chậu cây đậu giống nhau: (1) Đủ sáng, nước, đất; (2) Thiếu nước; (3) Thiếu sáng; (4) Thiếu không khí.',
      predict: 'Chậu cây nào sẽ phát triển xanh tốt nhất sau 1 tuần?',
      observeAns: 'Chậu (1) xanh tốt; các chậu thiếu nước, thiếu sáng hoặc thiếu không khí đều héo úa, vàng lá.',
      concludeAns: 'Thực vật cần ánh sáng, nước, không khí và chất khoáng để sống và phát triển.',
    },
    mcqs: [
      { question: 'Trong quá trình quang hợp (ban ngày), thực vật lấy vào khí nào và thải ra khí nào?', options: ['Lấy ô-xi, thải các-bô-níc', 'Lấy các-bô-níc, thải ô-xi', 'Lấy ni-tơ, thải các-bô-níc', 'Chỉ lấy nước'], correct: 1 },
      { question: 'Bộ phận nào của cây chủ yếu hút nước và chất khoáng từ đất?', options: ['Lá cây', 'Hoa', 'Rễ cây', 'Quả'], correct: 2 },
    ],
    tfs: [
      { text: 'Thực vật có khả năng tự tổng hợp chất dinh dưỡng nhờ quá trình quang hợp.', v: true },
      { text: 'Thực vật chỉ cần nước, không cần ánh sáng và không khí.', v: false },
      { text: 'Thực vật thực hiện quá trình hô hấp cả ngày lẫn đêm.', v: true },
    ],
    special: () => mk('sci_exchange', 'Hoàn thành sơ đồ Quang hợp & Trao đổi chất ở thực vật (điền vào ô ?):', { mode: 'plant' }),
    situation: {
      scenario: 'Vì sao không nên để quá nhiều chậu cây xanh trong phòng ngủ đóng kín cửa vào ban đêm?',
      answer: 'Vì ban đêm không có ánh sáng, cây ngừng quang hợp nhưng vẫn hô hấp: lấy khí ô-xi và thải ra khí các-bô-níc, dễ gây ngột ngạt.',
    },
    shouldDo: [
      { action: 'Đặt chậu cây cảnh gần cửa sổ có ánh sáng và tưới nước đều đặn.', should: true, reason: 'Cung cấp đủ ánh sáng và nước giúp cây quang hợp tốt.' },
      { action: 'Bẻ cành, ngắt lá cây xanh trong công viên.', should: false, reason: 'Làm tổn thương cây và giảm lá quang hợp.' },
    ],
  },
  16: {
    exp: {
      expName: 'Tìm hiểu nhu cầu sống của động vật',
      prep: 'Tranh/ảnh về thú cưng (chó, mèo, cá cảnh) và môi trường sống của chúng.',
      predict: 'Nếu động vật thiếu thức ăn, nước uống, không khí hoặc ánh sáng thì điều gì sẽ xảy ra?',
      observeAns: 'Động vật không tự tổng hợp được thức ăn như thực vật; thiếu các yếu tố sống chúng sẽ yếu đi và chết.',
      concludeAns: 'Động vật cần thức ăn, nước uống, không khí và ánh sáng (nhiệt độ thích hợp) để sống và phát triển.',
    },
    mcqs: [
      { question: 'Điểm khác biệt lớn nhất về dinh dưỡng giữa động vật và thực vật là gì?', options: ['Động vật không cần nước', 'Động vật không tự tổng hợp được chất dinh dưỡng mà phải lấy từ thức ăn', 'Động vật không cần khí ô-xi', 'Thực vật không cần ánh sáng'], correct: 1 },
      { question: 'Trong quá trình hô hấp, động vật lấy vào khí nào và thải ra khí nào?', options: ['Lấy các-bô-níc, thải ô-xi', 'Lấy ô-xi, thải các-bô-níc', 'Lấy ni-tơ, thải ô-xi', 'Lấy hơi nước, thải ô-xi'], correct: 1 },
    ],
    tfs: [
      { text: 'Động vật cần khí ô-xi, nước, thức ăn và ánh sáng để sống.', v: true },
      { text: 'Động vật có thể tự quang hợp để tạo ra thức ăn.', v: false },
      { text: 'Các loài động vật khác nhau có nhu cầu về thức ăn khác nhau (ăn cỏ, ăn thịt, ăn tạp).', v: true },
    ],
    special: () => mk('sci_exchange', 'Hoàn thành sơ đồ Trao đổi chất ở động vật (điền vào ô ?):', { mode: 'animal' }),
    situation: {
      scenario: 'Vì sao bể nuôi cá cảnh thường cần lắp máy sục khí và thay nước định kì?',
      answer: 'Máy sục khí cung cấp thêm khí ô-xi hòa tan trong nước cho cá hô hấp; thay nước giúp loại bỏ chất thải, giữ môi trường nước sạch.',
    },
    shouldDo: [
      { action: 'Cho vật nuôi uống nước sạch và ăn thức ăn phù hợp mỗi ngày.', should: true, reason: 'Đáp ứng nhu cầu sống cơ bản giúp vật nuôi khỏe mạnh.' },
      { action: 'Nhốt vật nuôi trong hộp kín không có lỗ thông khí.', should: false, reason: 'Vật nuôi sẽ bị ngạt vì thiếu khí ô-xi.' },
    ],
  },
  17: {
    exp: {
      expName: 'Thực hành lập kế hoạch chăm sóc một loại cây trồng hoặc vật nuôi',
      prep: 'Sổ ghi chép, bình tưới nước nhỏ, hình ảnh cây trồng/vật nuôi em yêu thích.',
      predict: 'Cây trồng hoặc vật nuôi cần được chăm sóc những việc gì hằng ngày?',
      observeAns: 'Cây cần tưới nước đủ ẩm, đủ sáng, bón phân, bắt sâu; vật nuôi cần thức ăn, nước sạch, vệ sinh chuồng và tiêm phòng.',
      concludeAns: 'Chăm sóc đúng cách dựa trên nhu cầu sống giúp cây trồng, vật nuôi sinh trưởng khỏe mạnh.',
    },
    mcqs: [
      { question: 'Thời điểm nào thích hợp nhất để tưới nước cho cây trồng ngoài trời?', options: ['Giữa trưa nắng gắt', 'Sáng sớm hoặc chiều mát', 'Chỉ tưới khi cây đã héo khô', 'Tưới ngập úng liên tục'], correct: 1 },
      { question: 'Việc làm nào giúp chăm sóc và bảo vệ vật nuôi đúng cách?', options: ['Để chuồng trại ẩm ướt, bẩn thỉu', 'Cho ăn thức ăn ôi thiu', 'Giữ chuồng sạch sẽ, thoáng mát và tiêm phòng định kì', 'Không cần cho uống nước'], correct: 2 },
    ],
    tfs: [
      { text: 'Tưới quá nhiều nước gây ngập úng có thể làm thối rễ cây.', v: true },
      { text: 'Vật nuôi cần được giữ ấm vào mùa đông và che mát vào mùa hè.', v: true },
      { text: 'Cây ưa bóng râm nên trồng giữa bãi đất trống nắng gắt cả ngày.', v: false },
    ],
    special: () => mk('sci_plan_menu', 'Lập Kế hoạch chăm sóc cây trồng hoặc vật nuôi tại gia đình/lớp học:', { mode: 'care' }),
    situation: {
      scenario: 'Chậu hoa hồng ở ban công nhà em gần đây bị vàng lá và có nhiều rệp bám trên ngọn non. Em cần làm gì để cứu cây?',
      answer: 'Kiểm tra đất xem có bị úng hay quá khô không, đặt cây nơi có nắng sáng, lau/bắt sạch rệp hoặc dùng biện pháp sinh học an toàn và bón thêm phân hữu cơ.',
    },
    shouldDo: [
      { action: 'Rửa tay sạch bằng xà phòng sau khi chăm sóc cây và vật nuôi.', should: true, reason: 'Giữ vệ sinh cá nhân, phòng tránh vi khuẩn.' },
      { action: 'Tưới nước cho cây vào giữa trưa nắng gắt.', should: false, reason: 'Nước bốc hơi nhanh, dễ gây sốc nhiệt làm héo lá.' },
    ],
  },
  18: {
    exp: {
      expName: 'So sánh nhu cầu sống của Thực vật và Động vật',
      prep: 'Bảng so sánh, thẻ từ khóa (ánh sáng, nước, ô-xi, các-bô-níc, chất khoáng, thức ăn).',
      predict: 'Thực vật và động vật có những nhu cầu sống nào giống nhau và khác nhau?',
      observeAns: 'Giống: đều cần nước, không khí, ánh sáng, nhiệt độ. Khác: thực vật tự tổng hợp chất dinh dưỡng nhờ quang hợp; động vật phải lấy thức ăn từ sinh vật khác.',
      concludeAns: 'Hiểu đúng nhu cầu sống giúp ta chăm sóc tốt cây trồng, vật nuôi và bảo vệ thiên nhiên.',
    },
    mcqs: [
      { question: 'Yếu tố nào CẢ thực vật và động vật đều cần để duy trì sự sống?', options: ['Phân bón hóa học', 'Nước, không khí, ánh sáng và nhiệt độ thích hợp', 'Thức ăn chế biến sẵn', 'Chỉ cần đất'], correct: 1 },
      { question: 'Loài động vật nào sau đây ăn thực vật?', options: ['Hổ, báo', 'Trâu, bò, thỏ', 'Cá mập', 'Đại bàng'], correct: 1 },
    ],
    tfs: [
      { text: 'Cả thực vật và động vật đều cần trao đổi chất với môi trường để sống.', v: true },
      { text: 'Chỉ có động vật mới cần hô hấp, thực vật thì không.', v: false },
      { text: 'Chăm sóc cây xanh và vật nuôi giúp rèn luyện tình yêu thiên nhiên.', v: true },
    ],
    special: () => mk('sci_mindmap', 'Hoàn thành sơ đồ tư duy Ôn tập Chủ đề 3: THỰC VẬT VÀ ĐỘNG VẬT', {
      center: 'CHỦ ĐỀ 3: THỰC VẬT & ĐỘNG VẬT',
      branches: [
        { title: 'Thực vật cần gì?', color: '#059669', items: [{ label: 'Ánh sáng, nước, không khí, chất khoáng', hidden: false }, { label: 'Quang hợp: lấy CO₂ → thải O₂', hidden: true }] },
        { title: 'Động vật cần gì?', color: '#0891b2', items: [{ label: 'Thức ăn, nước, khí ô-xi, ánh sáng', hidden: true }, { label: 'Không tự tổng hợp được thức ăn', hidden: true }] },
        { title: 'Chăm sóc cây trồng', color: '#16a34a', items: [{ label: 'Tưới nước, bón phân, đủ ánh sáng', hidden: true }, { label: 'Bắt sâu, nhổ cỏ, tỉa cành', hidden: false }] },
        { title: 'Chăm sóc vật nuôi', color: '#d97706', items: [{ label: 'Ăn uống sạch, đủ chất', hidden: true }, { label: 'Chuồng thoáng sạch, tiêm phòng', hidden: true }] },
      ],
    }),
    situation: {
      scenario: 'Vì sao nói thực vật có vai trò vô cùng quan trọng đối với sự sống của động vật và con người?',
      answer: 'Vì thực vật cung cấp khí ô-xi cho hô hấp và là nguồn thức ăn, nơi ở cho nhiều loài động vật và con người.',
    },
    shouldDo: [
      { action: 'Bảo vệ động vật hoang dã và không săn bắt chim thú.', should: true, reason: 'Góp phần giữ cân bằng sinh thái tự nhiên.' },
      { action: 'Bỏ quên không tưới cây lớp học suốt nhiều tuần.', should: false, reason: 'Cây thiếu nước sẽ héo và chết.' },
    ],
  },
  19: {
    exp: {
      expName: 'Quan sát cấu tạo ngoài của nấm mũ bằng kính lúp',
      prep: '1 cây nấm rơm hoặc nấm hương tươi, kính lúp cầm tay, đĩa sạch.',
      predict: 'Cây nấm mũ gồm những bộ phận chính nào? Nấm có màu xanh diệp lục như lá cây không?',
      observeAns: 'Nấm mũ gồm 3 bộ phận chính: mũ nấm, thân nấm và chân nấm. Nấm không có màu xanh lục.',
      concludeAns: 'Nấm rất đa dạng về hình dạng, kích thước, màu sắc; thường sống ở nơi ẩm ướt, giàu chất hữu cơ.',
    },
    mcqs: [
      { question: 'Nấm thường sống ở môi trường nào?', options: ['Nơi khô ráo, nắng gắt', 'Nơi ẩm ướt, giàu chất hữu cơ (đất ẩm, rơm rạ, thân gỗ mục)', 'Trên mặt kính sạch', 'Trong nước sôi'], correct: 1 },
      { question: 'Ba bộ phận chính của một cây nấm mũ là gì?', options: ['Rễ, thân, lá', 'Mũ nấm, thân nấm, chân nấm', 'Hoa, quả, hạt', 'Vỏ, ruột, hạt'], correct: 1 },
    ],
    tfs: [
      { text: 'Nấm có hình dạng, kích thước và màu sắc rất đa dạng.', v: true },
      { text: 'Nấm men có kích thước rất nhỏ, phải quan sát bằng kính hiển vi.', v: true },
      { text: 'Tất cả các loại nấm đều có hình cái ô và màu trắng.', v: false },
    ],
    special: () => mk('sci_mushroom', 'Quan sát hình vẽ và ghi tên các bộ phận chính của nấm mũ vào ô (?):', {}),
    situation: {
      scenario: 'Sau những cơn mưa rào mùa hè, trên thân gỗ mục hoặc đống rơm ẩm thường mọc rất nhiều nấm. Hãy giải thích vì sao.',
      answer: 'Vì mưa tạo độ ẩm cao, kết hợp với thân gỗ mục và rơm rạ giàu chất hữu cơ là điều kiện lí tưởng để nấm phát triển.',
    },
    shouldDo: [
      { action: 'Rửa tay sạch sau khi quan sát mẫu nấm trong giờ thực hành.', should: true, reason: 'Đảm bảo vệ sinh, tránh bào tử hoặc nhựa nấm bám vào tay.' },
      { action: 'Tự ý hái và nếm thử nấm lạ mọc trong rừng.', should: false, reason: 'Có thể gặp phải nấm độc gây ngộ độc nguy hiểm.' },
    ],
  },
  20: {
    exp: {
      expName: 'Tìm hiểu vai trò của nấm men trong làm bánh mì / lên men',
      prep: 'Bột mì, nước ấm, ít đường, men nở (nấm men), bát trộn.',
      predict: 'Sau khi trộn bột với nấm men và ủ ấm 30 phút, khối bột thay đổi thế nào?',
      observeAns: 'Khối bột nở phồng to lên và xuất hiện nhiều lỗ khí nhỏ xốp bên trong.',
      concludeAns: 'Nấm men giúp bột nở xốp khi làm bánh mì và được ứng dụng trong chế biến nhiều thực phẩm.',
    },
    mcqs: [
      { question: 'Loại nấm nào dưới đây là nấm ăn giàu dinh dưỡng?', options: ['Nấm hương, nấm rơm, mộc nhĩ, nấm kim châm', 'Nấm mốc trên bánh mì để lâu', 'Nấm tán trắng độc', 'Nấm đỏ có đốm trắng ngoài rừng'], correct: 0 },
      { question: 'Nấm men được dùng trong chế biến thực phẩm nào sau đây?', options: ['Làm bánh mì, bánh bao', 'Nấu canh rau', 'Làm nước đá', 'Rang lạc'], correct: 0 },
    ],
    tfs: [
      { text: 'Nấm ăn cung cấp nhiều chất đạm, vitamin và chất khoáng có lợi cho sức khỏe.', v: true },
      { text: 'Mộc nhĩ (nấm mèo) và nấm linh chi đều là những loài nấm có ích.', v: true },
      { text: 'Nấm men chỉ gây hại, không có ích gì cho con người.', v: false },
    ],
    special: () => mk('sci_classify', 'Phân loại các loại nấm có ích sau theo công dụng:', {
      bank: ['Nấm rơm', 'Nấm hương', 'Mộc nhĩ', 'Nấm kim châm', 'Nấm men bánh mì', 'Nấm mốc làm tương'],
      columns: [
        { title: 'Nấm dùng làm thức ăn trực tiếp', answers: ['Nấm rơm', 'Nấm hương', 'Mộc nhĩ', 'Nấm kim châm'] },
        { title: 'Nấm dùng trong chế biến thực phẩm', answers: ['Nấm men bánh mì', 'Nấm mốc làm tương'] },
      ],
    }),
    situation: {
      scenario: 'Mẹ nhờ em chọn mua nấm tươi ở siêu thị để nấu canh. Em cần lưu ý những gì để chọn được nấm ngon và an toàn?',
      answer: 'Chọn nấm có nguồn gốc rõ ràng, còn tươi, không bị dập nát, không có mùi hôi hay nhớt, còn hạn sử dụng.',
    },
    shouldDo: [
      { action: 'Rửa sạch và nấu chín kĩ các loại nấm ăn trước khi dùng.', should: true, reason: 'Đảm bảo vệ sinh an toàn thực phẩm.' },
      { action: 'Ăn nấm sống chưa qua sơ chế.', should: false, reason: 'Dễ gây đau bụng hoặc rối loạn tiêu hóa.' },
    ],
  },
  21: {
    exp: {
      expName: 'Quan sát nấm mốc trên thực phẩm để nơi ẩm',
      prep: 'Mẩu bánh mì (hoặc cơm nguội) để trong túi kín nơi ẩm vài ngày (chỉ quan sát qua túi kín, không mở ngửi).',
      predict: 'Trên bề mặt bánh mì để nơi ẩm lâu ngày sẽ xuất hiện dấu hiệu gì?',
      observeAns: 'Xuất hiện các đốm mốc màu xanh, trắng hoặc đen có lông tơ mịn.',
      concludeAns: 'Nấm mốc phát triển mạnh ở nơi ẩm ấm làm hỏng thực phẩm và sinh độc tố. Không ăn thực phẩm đã bị mốc.',
    },
    mcqs: [
      { question: 'Cách bảo quản thực phẩm nào giúp hạn chế nấm mốc phát triển?', options: ['Để nơi ẩm ướt, kín gió', 'Phơi khô, hút chân không hoặc bảo quản lạnh trong tủ lạnh', 'Để thức ăn thừa qua nhiều ngày ngoài trời', 'Vẩy thêm nước vào lạc khô'], correct: 1 },
      { question: 'Khi phát hiện bánh mì hoặc hạt lạc đã bị mốc một góc, ta nên làm gì?', options: ['Cắt bỏ phần mốc rồi ăn phần còn lại', 'Rửa sạch rồi nấu lại', 'Bỏ đi hoàn toàn, không ăn', 'Phơi nắng rồi ăn tiếp'], correct: 2 },
    ],
    tfs: [
      { text: 'Nấm độc thường có màu sắc sặc sỡ, nhưng cũng có nhiều loài nấm độc màu trắng giống nấm ăn.', v: true },
      { text: 'Chỉ cần cắt bỏ chỗ bánh mì bị mốc là phần còn lại hoàn toàn an toàn.', v: false },
      { text: 'Tuyệt đối không hái và ăn nấm dại mọc trong tự nhiên khi không rõ nguồn gốc.', v: true },
    ],
    special: () => mk('sci_classify', 'Phân loại các loại nấm sau thành Nấm ăn an toàn và Nấm có hại / Nấm độc:', {
      bank: ['Nấm rơm', 'Nấm bào ngư', 'Nấm đùi gà', 'Nấm mốc bánh mì', 'Nấm tán trắng độc', 'Nấm mọc dại không rõ nguồn gốc'],
      columns: [
        { title: 'Nấm ăn an toàn', answers: ['Nấm rơm', 'Nấm bào ngư', 'Nấm đùi gà'] },
        { title: 'Nấm gây hại / Nấm độc (Không ăn)', answers: ['Nấm mốc bánh mì', 'Nấm tán trắng độc', 'Nấm mọc dại không rõ nguồn gốc'] },
      ],
    }),
    situation: {
      scenario: 'Trong chuyến dã ngoại trên đồi, một bạn nhỏ thấy cụm nấm màu đỏ chấm trắng rất đẹp định hái mang về nấu canh. Em sẽ nói gì với bạn?',
      answer: 'Em ngăn bạn ngay và giải thích đó có thể là nấm độc gây ngộ độc nguy hiểm đến tính mạng; tuyệt đối không hái, không chạm và không ăn nấm lạ mọc hoang.',
    },
    shouldDo: [
      { action: 'Bảo quản thức ăn thừa trong hộp kín ở ngăn mát tủ lạnh.', should: true, reason: 'Nhiệt độ thấp hạn chế nấm mốc và vi khuẩn phát triển.' },
      { action: 'Ăn lạc, ngũ cốc đã có mùi hôi và đốm mốc.', should: false, reason: 'Chứa độc tố nấm mốc rất có hại cho gan và sức khỏe.' },
    ],
  },
  22: {
    exp: {
      expName: 'Tổng kết thực hành phân biệt nấm có ích và nấm có hại',
      prep: 'Bộ thẻ ảnh các loài nấm (nấm hương, nấm rơm, nấm men, nấm mốc, nấm độc).',
      predict: 'Làm thế nào để sử dụng nấm an toàn và phòng tránh nấm mốc gây hỏng thức ăn?',
      observeAns: 'Chỉ ăn nấm nuôi trồng rõ nguồn gốc; bảo quản khô ráo, thoáng mát hoặc trữ lạnh để chống mốc.',
      concludeAns: 'Nấm có cả loài có ích và loài có hại; cần biết cách tận dụng nấm có ích và phòng tránh nấm độc, nấm mốc.',
    },
    mcqs: [
      { question: 'Điều kiện nào thuận lợi nhất cho nấm mốc phát triển trên thực phẩm?', options: ['Khô ráo, lạnh', 'Nóng ẩm', 'Đóng băng ở -18°C', 'Hút chân không hoàn toàn'], correct: 1 },
      { question: 'Nhóm nào toàn là nấm có ích?', options: ['Nấm rơm, nấm hương, nấm men', 'Nấm mốc, nấm độc, nấm hương', 'Nấm men, nấm mốc cơm', 'Nấm tán trắng, mộc nhĩ'], correct: 0 },
    ],
    tfs: [
      { text: 'Nấm mũ gồm 3 bộ phận chính: mũ nấm, thân nấm và chân nấm.', v: true },
      { text: 'Nấm men có vai trò quan trọng trong làm bánh mì, làm rượu, bia.', v: true },
      { text: 'Nấm mốc giúp thức ăn thơm ngon và bổ dưỡng hơn.', v: false },
    ],
    special: () => mk('sci_mindmap', 'Hoàn thành sơ đồ tư duy Ôn tập Chủ đề 4: NẤM', {
      center: 'CHỦ ĐỀ 4: NẤM',
      branches: [
        { title: 'Đặc điểm chung', color: '#9333ea', items: [{ label: 'Đa dạng hình dạng, màu sắc', hidden: false }, { label: 'Nấm mũ: Mũ, Thân, Chân nấm', hidden: true }] },
        { title: 'Nấm có ích', color: '#059669', items: [{ label: 'Nấm ăn: rơm, hương, mộc nhĩ', hidden: true }, { label: 'Nấm men: làm bánh mì, lên men', hidden: true }] },
        { title: 'Nấm gây hại & Nấm độc', color: '#e11d48', items: [{ label: 'Nấm mốc làm hỏng thực phẩm', hidden: true }, { label: 'Nấm độc gây ngộ độc nguy hiểm', hidden: false }] },
        { title: 'Cách bảo quản thực phẩm', color: '#0891b2', items: [{ label: 'Phơi khô, ướp muối, để tủ lạnh', hidden: true }, { label: 'Không ăn đồ mốc, nấm lạ', hidden: true }] },
      ],
    }),
    situation: {
      scenario: 'Kể tên 3 cách bảo quản thực phẩm ở gia đình em để tránh bị nấm mốc làm hỏng.',
      answer: '1. Cất thịt, cá, rau củ vào tủ lạnh. 2. Phơi khô và đựng kín hạt ngũ cốc, mộc nhĩ. 3. Ướp muối/đường hoặc hút chân không.',
    },
    shouldDo: [
      { action: 'Kiểm tra hạn sử dụng và bề mặt thực phẩm trước khi ăn.', should: true, reason: 'Phát hiện sớm thực phẩm bị mốc, hỏng.' },
      { action: 'Để hộp mứt, bánh quy mở nắp ở nơi ẩm thấp.', should: false, reason: 'Dễ bị ẩm và sinh nấm mốc.' },
    ],
  },
  23: {
    exp: {
      expName: 'Khảo sát 4 nhóm chất dinh dưỡng trong bữa cơm gia đình',
      prep: 'Tranh các món ăn quen thuộc (cơm, thịt, cá, trứng, dầu ăn, rau cải, cam).',
      predict: 'Mỗi món ăn trong mâm cơm cung cấp nhóm chất dinh dưỡng chính nào?',
      observeAns: 'Cơm giàu chất bột đường; thịt cá trứng giàu chất đạm; dầu mỡ giàu chất béo; rau quả giàu vitamin và chất khoáng.',
      concludeAns: 'Cơ thể cần đủ 4 nhóm chất dinh dưỡng (bột đường, đạm, béo, vitamin & chất khoáng) và nước để lớn lên, khỏe mạnh.',
    },
    mcqs: [
      { question: 'Nhóm chất nào cung cấp năng lượng chủ yếu cho mọi hoạt động của cơ thể?', options: ['Chất bột đường', 'Vitamin', 'Chất khoáng', 'Nước'], correct: 0 },
      { question: 'Thức ăn nào giàu chất đạm giúp xây dựng và đổi mới cơ thể?', options: ['Cơm, khoai, ngô', 'Thịt, cá, trứng, sữa, đậu phụ', 'Dầu thực vật, bơ', 'Rau muống, dưa hấu'], correct: 1 },
    ],
    tfs: [
      { text: 'Vitamin và chất khoáng giúp tăng cường sức đề kháng và phòng chống bệnh tật.', v: true },
      { text: 'Chất béo giúp dự trữ năng lượng và hỗ trợ hấp thụ một số vitamin (A, D, E, K).', v: true },
      { text: 'Chỉ cần ăn thật nhiều chất đạm, không cần ăn rau xanh và tinh bột.', v: false },
    ],
    special: () => mk('sci_classify', 'Phân loại các thực phẩm sau vào đúng 4 nhóm chất dinh dưỡng:', {
      bank: ['Cơm trắng', 'Khoai lang', 'Thịt gà', 'Cá thu', 'Dầu thực vật', 'Lạc (đậu phộng)', 'Rau cải xanh', 'Quả cam'],
      columns: [
        { title: 'Chất bột đường', answers: ['Cơm trắng', 'Khoai lang'] },
        { title: 'Chất đạm', answers: ['Thịt gà', 'Cá thu'] },
        { title: 'Chất béo', answers: ['Dầu thực vật', 'Lạc (đậu phộng)'] },
        { title: 'Vitamin & Chất khoáng', answers: ['Rau cải xanh', 'Quả cam'] },
      ],
    }),
    situation: {
      scenario: 'Bạn Nam rất thích ăn thịt rán và cơm nhưng luôn gạt hết rau xanh ra khỏi bát. Em hãy giải thích cho Nam biết tác hại của thói quen này.',
      answer: 'Thiếu rau xanh sẽ khiến cơ thể thiếu vitamin, chất khoáng và chất xơ, dễ bị táo bón, giảm sức đề kháng và dễ ốm vặt.',
    },
    shouldDo: [
      { action: 'Ăn phối hợp đa dạng nhiều loại thức ăn trong mỗi bữa.', should: true, reason: 'Không có một loại thức ăn nào chứa đủ mọi chất dinh dưỡng.' },
      { action: 'Chỉ ăn duy nhất món mình thích suốt cả tuần.', should: false, reason: 'Gây mất cân bằng dinh dưỡng.' },
    ],
  },
  24: {
    exp: {
      expName: 'Thực hành thiết kế Thực đơn cân bằng cho học sinh lớp 4',
      prep: 'Tháp dinh dưỡng cho trẻ 6–11 tuổi, phiếu thiết kế thực đơn 1 ngày.',
      predict: 'Một bữa ăn cân bằng cần phối hợp các nhóm thực phẩm theo tỉ lệ nào?',
      observeAns: 'Ăn đủ ngũ cốc, ăn nhiều rau củ quả, ăn vừa phải đạm & sữa, ăn có mức độ dầu mỡ và hạn chế muối, đường.',
      concludeAns: 'Chế độ ăn uống cân bằng kết hợp uống đủ nước và vận động hằng ngày giúp cơ thể phát triển toàn diện.',
    },
    mcqs: [
      { question: 'Theo Tháp dinh dưỡng cho trẻ em, nhóm thực phẩm nào cần ĂN HẠN CHẾ nhất?', options: ['Rau xanh, quả chín', 'Ngũ cốc', 'Muối và đường', 'Thịt, cá, trứng'], correct: 2 },
      { question: 'Mỗi ngày học sinh lớp 4 nên uống nước như thế nào?', options: ['Chỉ uống nước ngọt có ga', 'Uống đủ nước sạch (khoảng 1,3 – 1,5 lít/ngày)', 'Không cần uống nước nếu đã ăn canh', 'Uống trà sữa thay nước lọc'], correct: 1 },
    ],
    tfs: [
      { text: 'Bữa sáng rất quan trọng vì cung cấp năng lượng cho buổi học.', v: true },
      { text: 'Nên ăn phối hợp cả đạm động vật (thịt, cá) và đạm thực vật (đậu, đỗ).', v: true },
      { text: 'Ăn càng nhiều đồ chiên rán, bánh kẹo ngọt càng tốt cho sức khỏe.', v: false },
    ],
    special: () => mk('sci_pyramid', 'Hoàn thành sơ đồ Tháp Dinh dưỡng cho trẻ 6–11 tuổi (điền vào ô ?):', {}),
    special2: () => mk('sci_plan_menu', 'Thiết kế Thực đơn cân bằng cho một ngày của em:', { mode: 'menu' }),
    situation: {
      scenario: 'Buổi sáng bạn Hùng thường bỏ bữa để ngủ thêm rồi đến giờ ra chơi mới uống một chai nước ngọt. Thói quen đó ảnh hưởng thế nào?',
      answer: 'Bỏ bữa sáng làm cơ thể thiếu năng lượng, mệt mỏi, khó tập trung học tập; uống nước ngọt nhiều đường dễ gây sâu răng và thừa cân.',
    },
    shouldDo: [
      { action: 'Ăn đủ 3 bữa chính, tăng cường rau củ quả và uống nước lọc.', should: true, reason: 'Đảm bảo chế độ ăn uống cân bằng, lành mạnh.' },
      { action: 'Thường xuyên ăn đồ ăn nhanh, uống nước ngọt có ga thay cơm.', should: false, reason: 'Nhiều dầu mỡ và đường, dễ gây béo phì.' },
    ],
  },
  25: {
    exp: {
      expName: 'Tìm hiểu nguyên nhân và dấu hiệu một số bệnh liên quan đến dinh dưỡng',
      prep: 'Phiếu thông tin về bệnh thừa cân béo phì, suy dinh dưỡng thấp còi và thiếu máu thiếu sắt.',
      predict: 'Ăn thiếu chất hoặc ăn thừa năng lượng, ít vận động sẽ dẫn đến những bệnh gì?',
      observeAns: 'Ăn thừa chất bột đường, béo và ít vận động gây thừa cân béo phì; ăn thiếu chất gây suy dinh dưỡng, thiếu sắt gây thiếu máu.',
      concludeAns: 'Ăn uống cân bằng, đủ chất, hợp vệ sinh kết hợp tập thể dục hằng ngày giúp phòng tránh bệnh dinh dưỡng.',
    },
    mcqs: [
      { question: 'Nguyên nhân chính dẫn đến bệnh thừa cân, béo phì ở trẻ em là gì?', options: ['Ăn nhiều rau xanh và uống đủ nước', 'Ăn quá nhiều đồ ngọt, dầu mỡ và ít vận động thể lực', 'Ngủ đủ giấc', 'Chơi thể thao đều đặn'], correct: 1 },
      { question: 'Bệnh thiếu máu dinh dưỡng thường do cơ thể thiếu chất nào?', options: ['Chất sắt', 'Muối ăn', 'Đường trắng', 'Chất béo'], correct: 0 },
    ],
    tfs: [
      { text: 'Trẻ bị suy dinh dưỡng thấp còi thường có chiều cao, cân nặng thấp hơn chuẩn và hay ốm vặt.', v: true },
      { text: 'Thừa cân béo phì làm tăng nguy cơ mắc các bệnh tim mạch, tiểu đường.', v: true },
      { text: 'Để giảm cân nhanh, học sinh nên nhịn ăn hoàn toàn cả ngày.', v: false },
    ],
    special: () => mk('sci_classify', 'Phân loại các nguyên nhân/dấu hiệu sau theo hai nhóm bệnh dinh dưỡng:', {
      bank: ['Ăn quá nhiều đồ chiên rán, nước ngọt', 'Ít vận động, ngồi lâu xem màn hình', 'Ăn thiếu bữa, kiêng khem quá mức', 'Cơ thể gầy yếu, chậm tăng chiều cao', 'Cân nặng vượt xa mức chuẩn', 'Thiếu chất đạm và vi chất'],
      columns: [
        { title: 'Thừa cân – Béo phì', answers: ['Ăn quá nhiều đồ chiên rán, nước ngọt', 'Ít vận động, ngồi lâu xem màn hình', 'Cân nặng vượt xa mức chuẩn'] },
        { title: 'Suy dinh dưỡng – Thấp còi', answers: ['Ăn thiếu bữa, kiêng khem quá mức', 'Cơ thể gầy yếu, chậm tăng chiều cao', 'Thiếu chất đạm và vi chất'] },
      ],
    }),
    situation: {
      scenario: 'Một người bạn bị thừa cân đang rất tự ti. Em hãy khuyên bạn 3 việc nên làm để cải thiện sức khỏe một cách khoa học.',
      answer: '1. Giảm đồ ngọt, nước có ga và thức ăn chiên rán. 2. Ăn nhiều rau xanh, trái cây ít ngọt và ăn đúng bữa. 3. Tập thể dục, chơi thể thao ít nhất 30–60 phút mỗi ngày.',
    },
    shouldDo: [
      { action: 'Vận động thể lực ít nhất 60 phút mỗi ngày (chạy bộ, bơi, đá cầu…).', should: true, reason: 'Giúp tiêu hao năng lượng dư thừa, phát triển chiều cao.' },
      { action: 'Trêu chọc bạn bị thừa cân hoặc suy dinh dưỡng.', should: false, reason: 'Làm tổn thương bạn; cần động viên và giúp đỡ bạn.' },
    ],
  },
  26: {
    exp: {
      expName: 'Thực hành kiểm tra nhãn mác và dấu hiệu Thực phẩm an toàn',
      prep: 'Một số vỏ hộp sữa, gói bánh còn hạn và hết hạn (mẫu minh họa), tranh thực phẩm tươi/ôi.',
      predict: 'Khi mua thực phẩm đóng gói, em cần đọc những thông tin nào trên bao bì?',
      observeAns: 'Cần xem tên sản phẩm, ngày sản xuất, hạn sử dụng, thành phần, nơi sản xuất và tình trạng bao bì còn nguyên vẹn.',
      concludeAns: 'Thực phẩm an toàn là thực phẩm tươi sạch, rõ nguồn gốc, còn hạn sử dụng, được bảo quản và chế biến hợp vệ sinh.',
    },
    mcqs: [
      { question: 'Dấu hiệu nào cho thấy thực phẩm KHÔNG an toàn?', options: ['Rau củ tươi, không dập nát', 'Thịt cá có mùi ôi, màu sắc khác thường hoặc đồ hộp bị phồng', 'Sữa còn hạn sử dụng, bao bì nguyên vẹn', 'Thức ăn nấu chín, đậy lồng bàn sạch'], correct: 1 },
      { question: 'Nguyên tắc quan trọng khi ăn uống để phòng ngộ độc thực phẩm là gì?', options: ['Ăn chín, uống sôi, rửa tay sạch trước khi ăn', 'Ăn đồ bán rong không che đậy', 'Dùng chung dao thớt đồ sống và đồ chín', 'Ăn thực phẩm hết hạn nhưng chưa có mùi'], correct: 0 },
    ],
    tfs: [
      { text: 'Cần dùng riêng dao, thớt cho thực phẩm sống và thức ăn đã nấu chín.', v: true },
      { text: 'Thực phẩm có ruồi nhặng đậu vào vẫn an toàn nếu phủi đi.', v: false },
      { text: 'Rửa sạch tay bằng xà phòng trước khi ăn và sau khi đi vệ sinh giúp phòng bệnh đường tiêu hóa.', v: true },
    ],
    special: () => mk('sci_should_do', 'Đánh dấu việc Nên làm / Không nên làm để đảm bảo an toàn thực phẩm:', {
      items: [
        { action: 'Kiểm tra ngày sản xuất và hạn sử dụng trước khi mua sữa, bánh.', should: true, reason: 'Tránh mua phải hàng quá hạn gây ngộ độc.' },
        { action: 'Mua xiên que, đồ ăn vặt không che đậy bụi bẩn trước cổng trường.', should: false, reason: 'Không rõ nguồn gốc, dễ nhiễm khuẩn gây đau bụng.' },
        { action: 'Rửa sạch rau quả dưới vòi nước chảy và ăn chín, uống sôi.', should: true, reason: 'Loại bỏ bụi bẩn, vi khuẩn và dư lượng thuốc bảo vệ thực vật.' },
      ],
    }),
    situation: {
      scenario: 'Hộp sữa tươi trong tủ lạnh chỉ còn 1 ngày nữa là hết hạn nhưng bị phồng nắp và có mùi chua. Em có nên uống không? Vì sao?',
      answer: 'Không nên uống. Dù còn hạn trên vỏ nhưng hộp bị phồng và có mùi chua chứng tỏ sữa đã bị hỏng, nhiễm khuẩn do bảo quản không tốt.',
    },
    shouldDo: [
      { action: 'Đậy kín thức ăn bằng lồng bàn hoặc màng bọc thực phẩm.', should: true, reason: 'Tránh ruồi, gián, bụi bẩn mang mầm bệnh.' },
      { action: 'Ăn hoa quả chưa rửa sạch vỏ.', should: false, reason: 'Dễ nhiễm vi khuẩn, giun sán.' },
    ],
  },
  27: {
    exp: {
      expName: 'Thực hành nhận diện nguy cơ và kĩ năng Phòng tránh đuối nước',
      prep: 'Áo phao chuẩn, tranh các tình huống gần ao hồ, sông suối, bể bơi.',
      predict: 'Khi gặp người bị đuối nước, trẻ em có nên tự nhảy xuống cứu không? Nên làm gì?',
      observeAns: 'Không tự ý nhảy xuống nước cứu vì rất dễ bị kéo chìm. Cần hô hoán gọi người lớn và ném vật nổi (phao, can nhựa, sào dài) từ trên bờ.',
      concludeAns: 'Luôn tuân thủ nguyên tắc an toàn khi bơi, mặc áo phao khi đi tàu thuyền và không chơi gần ao hồ, sông suối nguy hiểm.',
    },
    mcqs: [
      { question: 'Khi thấy bạn bị trượt chân rơi xuống ao sâu, việc làm ĐÚNG nhất của em là gì?', options: ['Nhảy ngay xuống ao kéo bạn lên', 'Đứng yên khóc', 'Hô to gọi người lớn đến cứu, đồng thời tìm phao/cành cây dài đưa từ trên bờ', 'Chạy về nhà không nói với ai'], correct: 2 },
      { question: 'Nguyên tắc an toàn nào cần thực hiện khi đi bơi?', options: ['Bơi ngay khi vừa ăn no', 'Khởi động kĩ trước khi xuống nước và chỉ bơi ở nơi có người lớn, cứu hộ giám sát', 'Đùa nghịch ấn đầu bạn xuống nước', 'Tự ý ra sông sâu tập bơi một mình'], correct: 1 },
    ],
    tfs: [
      { text: 'Mặc áo phao đúng quy cách khi đi đò, tàu, thuyền trên sông biển.', v: true },
      { text: 'Trẻ em biết bơi rồi thì có thể tự đi bơi ở sông hồ không cần người lớn.', v: false },
      { text: 'Đậy nắp kín giếng nước, bể chứa nước, chum vại ở gia đình để phòng đuối nước.', v: true },
    ],
    special: () => mk('sci_should_do', 'Đánh giá các hành động sau về Phòng tránh đuối nước và giải thích:', {
      items: [
        { action: 'Chỉ tập bơi ở bể bơi an toàn, có người lớn và nhân viên cứu hộ.', should: true, reason: 'Được hướng dẫn đúng kĩ thuật và hỗ trợ kịp thời.' },
        { action: 'Rủ nhau ra sông, suối, hố công trình tắm vào mùa mưa lũ.', should: false, reason: 'Nước chảy xiết, đáy sâu trơn trượt rất dễ đuối nước.' },
        { action: 'Hô hoán gọi người lớn và ném vật nổi khi thấy người gặp nạn dưới nước.', should: true, reason: 'Cứu người an toàn mà không gây nguy hiểm cho bản thân.' },
      ],
    }),
    situation: {
      scenario: 'Đi học về gặp trời mưa to, đoạn đường gần suối bị ngập sâu và nước chảy xiết. Một số bạn định lội qua cho nhanh. Em sẽ xử lí thế nào?',
      answer: 'Em khuyên các bạn tuyệt đối không lội qua dòng nước chảy xiết mà đứng ở nơi cao ráo, an toàn chờ nước rút hoặc gọi điện nhờ bố mẹ, thầy cô đón.',
    },
    shouldDo: [
      { action: 'Học bơi và học kĩ năng nổi tự cứu dưới sự hướng dẫn của thầy cô.', should: true, reason: 'Trang bị kĩ năng sinh tồn quan trọng.' },
      { action: 'Chơi đuổi bắt trên bờ ao trơn trượt.', should: false, reason: 'Rất dễ trượt chân ngã xuống nước.' },
    ],
  },
  28: {
    exp: {
      expName: 'Tự kiểm tra thói quen dinh dưỡng và an toàn hằng ngày',
      prep: 'Bảng kiểm thói quen ăn uống, vận động và an toàn phòng tránh đuối nước.',
      predict: 'Bản thân em đã thực hiện tốt những thói quen nào và cần cải thiện điều gì?',
      observeAns: 'Ăn đủ 4 nhóm chất, uống đủ nước, chọn thực phẩm an toàn, vận động mỗi ngày và nắm vững kĩ năng phòng tránh đuối nước.',
      concludeAns: 'Chủ động chăm sóc sức khỏe và giữ an toàn giúp cơ thể khỏe mạnh, học tập hiệu quả.',
    },
    mcqs: [
      { question: 'Bốn nhóm chất dinh dưỡng chính gồm những nhóm nào?', options: ['Bột đường, Đạm, Béo, Vitamin và chất khoáng', 'Đường, Muối, Nước, Sữa', 'Thịt, Cá, Rau, Cơm', 'Canxi, Sắt, Kẽm, I-ốt'], correct: 0 },
      { question: 'Cách phòng tránh chung cho cả bệnh béo phì và suy dinh dưỡng là gì?', options: ['Ăn uống cân bằng, đa dạng thực phẩm và vận động hợp lí', 'Chỉ ăn rau', 'Uống nhiều nước ngọt', 'Ngủ thật nhiều'], correct: 0 },
    ],
    tfs: [
      { text: 'Thực phẩm an toàn cần tươi sạch, rõ nguồn gốc và được chế biến hợp vệ sinh.', v: true },
      { text: 'Mặc áo phao khi đi tàu thuyền giúp phòng tránh đuối nước.', v: true },
      { text: 'Bỏ bữa sáng giúp học tập tỉnh táo hơn.', v: false },
    ],
    special: () => mk('sci_mindmap', 'Hoàn thành sơ đồ tư duy Ôn tập Chủ đề 5: CON NGƯỜI VÀ SỨC KHỎE', {
      center: 'CHỦ ĐỀ 5: CON NGƯỜI & SỨC KHỎE',
      branches: [
        { title: '4 Nhóm chất dinh dưỡng', color: '#e11d48', items: [{ label: 'Bột đường · Đạm · Béo · Vitamin & Khoáng', hidden: false }, { label: 'Ăn đa dạng, uống đủ nước', hidden: true }] },
        { title: 'Ăn uống cân bằng & Bệnh', color: '#d97706', items: [{ label: 'Theo Tháp dinh dưỡng 6–11 tuổi', hidden: true }, { label: 'Phòng béo phì, suy dinh dưỡng, thiếu máu', hidden: true }] },
        { title: 'Thực phẩm an toàn', color: '#059669', items: [{ label: 'Tươi sạch, còn hạn, rõ nguồn gốc', hidden: true }, { label: 'Ăn chín, uống sôi, rửa tay sạch', hidden: false }] },
        { title: 'Phòng tránh đuối nước', color: '#0891b2', items: [{ label: 'Mặc áo phao, không chơi gần ao hồ', hidden: true }, { label: 'Gặp nạn: hô hoán + ném vật nổi', hidden: true }] },
      ],
    }),
    situation: {
      scenario: 'Hãy thiết kế một khẩu hiệu ngắn gọn (1 câu) tuyên truyền về ăn uống lành mạnh hoặc phòng tránh đuối nước cho lớp em.',
      answer: 'Ví dụ: "Ăn đủ chất, chọn đồ sạch, chăm vận động — Cơ thể khỏe mạnh mỗi ngày!" hoặc "Vui hè an toàn — Nói không với đuối nước!".',
    },
    shouldDo: [
      { action: 'Khám sức khỏe định kì và theo dõi chiều cao, cân nặng.', should: true, reason: 'Kịp thời điều chỉnh chế độ dinh dưỡng.' },
      { action: 'Ăn đồ ăn ôi thiu để tránh lãng phí.', should: false, reason: 'Dễ gây ngộ độc thực phẩm nguy hiểm.' },
    ],
  },
  29: {
    exp: {
      expName: 'Xây dựng mô hình Chuỗi thức ăn trong tự nhiên',
      prep: 'Thẻ hình sinh vật: Cỏ, Lúa, Châu chấu, Chuột, Ếch, Rắn, Đại bàng, Mũi tên giấy.',
      predict: 'Các sinh vật trong tự nhiên liên kết với nhau về mặt thức ăn như thế nào?',
      observeAns: 'Cỏ là thức ăn của châu chấu, châu chấu là thức ăn của ếch, ếch là thức ăn của rắn, rắn là thức ăn của đại bàng.',
      concludeAns: 'Chuỗi thức ăn gồm nhiều sinh vật có mối quan hệ thức ăn với nhau, mũi tên chỉ từ sinh vật bị ăn sang sinh vật ăn nó.',
    },
    mcqs: [
      { question: 'Trong chuỗi thức ăn: Lúa → Chuột → Rắn → Diều hâu, mũi tên "→" có nghĩa là gì?', options: ['Đứng cạnh nhau', 'Là thức ăn của', 'Lớn hơn', 'Sống cùng tổ với'], correct: 1 },
      { question: 'Chuỗi thức ăn nào dưới đây viết ĐÚNG thứ tự trong tự nhiên?', options: ['Rắn → Ếch → Châu chấu → Cỏ', 'Cỏ → Châu chấu → Ếch → Rắn', 'Châu chấu → Cỏ → Rắn → Ếch', 'Đại bàng → Cỏ → Thỏ'], correct: 1 },
    ],
    tfs: [
      { text: 'Mỗi sinh vật trong chuỗi thức ăn là một mắt xích.', v: true },
      { text: 'Một loài sinh vật có thể tham gia vào nhiều chuỗi thức ăn khác nhau.', v: true },
      { text: 'Trong chuỗi thức ăn, mũi tên hướng từ con thú ăn thịt sang cây cỏ.', v: false },
    ],
    special: () => mk('sci_foodchain', 'Điền tên sinh vật còn thiếu (?) để hoàn thành chuỗi thức ăn trong tự nhiên:', {
      links: [
        { name: 'Cỏ', hidden: false },
        { name: 'Châu chấu', hidden: true },
        { name: 'Ếch', hidden: false },
        { name: 'Rắn', hidden: true },
        { name: 'Đại bàng', hidden: false },
      ],
    }),
    situation: {
      scenario: 'Trên cánh đồng lúa có các sinh vật: Lúa, sâu ăn lá, chim sâu, rắn. Em hãy sắp xếp thành một chuỗi thức ăn hoàn chỉnh.',
      answer: 'Lúa → Sâu ăn lá → Chim sâu → Rắn.',
    },
    shouldDo: [
      { action: 'Bảo vệ các loài sinh vật có ích như chim sâu, ếch, mèo, rắn không độc trên đồng ruộng.', should: true, reason: 'Giúp kiểm soát sâu bọ, chuột hại mùa màng tự nhiên.' },
      { action: 'Săn bắt tận diệt ếch nhái và chim đồng.', should: false, reason: 'Làm sâu bọ bùng phát và phá vỡ chuỗi thức ăn.' },
    ],
  },
  30: {
    exp: {
      expName: 'Phân tích vai trò của thực vật trong chuỗi thức ăn',
      prep: 'Sơ đồ 3 chuỗi thức ăn khác nhau (đồng cỏ, ao hồ, rừng cây).',
      predict: 'Mắt xích đầu tiên của hầu hết các chuỗi thức ăn là nhóm sinh vật nào? Nếu thiếu nó thì sao?',
      observeAns: 'Mắt xích đầu tiên luôn là thực vật (cỏ, lúa, rong, tảo, cây xanh). Nếu không có thực vật, các động vật phía sau sẽ mất nguồn thức ăn.',
      concludeAns: 'Thực vật đứng đầu chuỗi thức ăn vì có khả năng tự tổng hợp chất dinh dưỡng nhờ quang hợp, cung cấp thức ăn cho các sinh vật khác.',
    },
    mcqs: [
      { question: 'Vì sao thực vật thường là mắt xích đầu tiên trong chuỗi thức ăn?', options: ['Vì thực vật di chuyển nhanh', 'Vì thực vật có khả năng tự tổng hợp chất dinh dưỡng từ ánh sáng, nước, khí các-bô-níc', 'Vì thực vật ăn động vật', 'Vì thực vật sống ở khắp nơi'], correct: 1 },
      { question: 'Nếu toàn bộ cây cỏ trên một đồng cỏ bị tàn phá, điều gì sẽ xảy ra với chuỗi thức ăn "Cỏ → Thỏ → Cáo"?', options: ['Thỏ và cáo phát triển mạnh hơn', 'Thỏ thiếu thức ăn giảm mạnh, kéo theo cáo cũng thiếu thức ăn', 'Không ảnh hưởng gì', 'Cáo chuyển sang ăn cỏ'], correct: 1 },
    ],
    tfs: [
      { text: 'Thực vật là mắt xích mở đầu quan trọng trong hầu hết các chuỗi thức ăn tự nhiên.', v: true },
      { text: 'Phá rừng bừa bãi làm mất cân bằng chuỗi thức ăn và đe dọa sự sống của nhiều loài động vật.', v: true },
      { text: 'Động vật ăn thịt có thể sống bình thường ngay cả khi trên Trái Đất không còn thực vật.', v: false },
    ],
    special: () => mk('sci_foodchain', 'Hoàn thành chuỗi thức ăn ở môi trường nước và xác định mắt xích thực vật:', {
      links: [
        { name: 'Tảo / Rong biển', hidden: true },
        { name: 'Cá nhỏ', hidden: false },
        { name: 'Cá lớn', hidden: true },
        { name: 'Chim bói cá', hidden: false },
      ],
    }),
    situation: {
      scenario: 'Vì sao việc trồng rừng, phủ xanh đồi trọc lại giúp bảo vệ được cả các loài động vật quý hiếm?',
      answer: 'Vì cây rừng là mắt xích đầu tiên cung cấp nguồn thức ăn, khí ô-xi và nơi trú ẩn cho động vật ăn thực vật, từ đó duy trì toàn bộ chuỗi thức ăn trong rừng.',
    },
    shouldDo: [
      { action: 'Tham gia trồng cây gây rừng và bảo vệ cây xanh quanh trường.', should: true, reason: 'Góp phần giữ vững nền tảng của chuỗi thức ăn và môi trường.' },
      { action: 'Đốt rừng làm nương rẫy bừa bãi.', should: false, reason: 'Hủy hoại thực vật, làm mất nơi ở và thức ăn của động vật.' },
    ],
  },
  31: {
    exp: {
      expName: 'Dự án nhỏ: Lập sơ đồ chuỗi thức ăn và cam kết bảo vệ môi trường',
      prep: 'Giấy A4, bút màu, thẻ sinh vật ở địa phương em.',
      predict: 'Nếu một mắt xích trong chuỗi thức ăn bị mất đi, toàn bộ chuỗi thức ăn sẽ bị ảnh hưởng thế nào?',
      observeAns: 'Các mắt xích liên quan trực tiếp sẽ bị mất cân bằng (loài phía trước tăng quá mức, loài phía sau thiếu thức ăn).',
      concludeAns: 'Bảo vệ thực vật và đa dạng sinh vật chính là bảo vệ cân bằng tự nhiên và cuộc sống con người.',
    },
    mcqs: [
      { question: 'Hành động nào góp phần giữ cân bằng các chuỗi thức ăn trong tự nhiên?', options: ['Phun thuốc trừ sâu tràn lan', 'Bảo vệ rừng, không săn bắt động vật hoang dã, hạn chế rác thải nhựa', 'Xả nước thải ra sông', 'Đánh bắt cá bằng xung điện'], correct: 1 },
      { question: 'Trong chuỗi thức ăn: Rau cải → Sâu xanh → Chim sâu → Diều hâu, sinh vật nào là mắt xích mở đầu?', options: ['Sâu xanh', 'Chim sâu', 'Rau cải', 'Diều hâu'], correct: 2 },
    ],
    tfs: [
      { text: 'Mọi sinh vật trong tự nhiên đều có vai trò nhất định trong chuỗi thức ăn.', v: true },
      { text: 'Con người cũng là một mắt xích trong nhiều chuỗi thức ăn và cần bảo vệ môi trường.', v: true },
      { text: 'Giết hết các loài chim ăn sâu sẽ giúp mùa màng bội thu hơn.', v: false },
    ],
    special: () => mk('sci_mindmap', 'Hoàn thành sơ đồ tư duy Ôn tập Chủ đề 6: SINH VẬT VÀ MÔI TRƯỜNG', {
      center: 'CHỦ ĐỀ 6: SINH VẬT & MÔI TRƯỜNG',
      branches: [
        { title: 'Chuỗi thức ăn', color: '#16a34a', items: [{ label: 'Mối quan hệ thức ăn giữa sinh vật', hidden: false }, { label: 'Mũi tên → nghĩa là "là thức ăn của"', hidden: true }] },
        { title: 'Vai trò của Thực vật', color: '#059669', items: [{ label: 'Mắt xích mở đầu chuỗi thức ăn', hidden: true }, { label: 'Tự tổng hợp chất dinh dưỡng (quang hợp)', hidden: true }] },
        { title: 'Cân bằng tự nhiên', color: '#0891b2', items: [{ label: 'Mất 1 mắt xích ảnh hưởng cả chuỗi', hidden: true }, { label: 'Các sinh vật phụ thuộc lẫn nhau', hidden: false }] },
        { title: 'Hành động bảo vệ', color: '#d97706', items: [{ label: 'Trồng cây, bảo vệ rừng', hidden: true }, { label: 'Không săn bắt bừa bãi, giảm rác thải', hidden: true }] },
      ],
    }),
    situation: {
      scenario: 'Ở một vùng nông thôn, người dân bắt gần hết rắn để bán khiến chuột đồng sinh sôi rất nhanh và phá hại mùa màng. Hãy dùng kiến thức về chuỗi thức ăn để giải thích.',
      answer: 'Trong chuỗi thức ăn "Lúa → Chuột → Rắn", rắn là thiên địch ăn chuột. Khi rắn bị bắt hết, chuột không còn kẻ thù tự nhiên nên sinh sản quá nhanh và phá hại lúa.',
    },
    shouldDo: [
      { action: 'Phân loại rác, hạn chế túi ni-lông và trồng thêm cây xanh.', should: true, reason: 'Bảo vệ môi trường sống cho mọi sinh vật.' },
      { action: 'Đánh bắt cá con bằng lưới mắt nhỏ hoặc xung điện.', should: false, reason: 'Làm cạn kiệt nguồn lợi thủy sản và đứt gãy chuỗi thức ăn.' },
    ],
  },
}

/* ---------- Sinh khối bài tập mẫu chuẩn cho từng bài & từng loại phiếu ---------- */
export function generateScience4Blocks(lessonNo, goal = 'explore', seed = 7) {
  const rng = makeRng(seed * 977 + Number(lessonNo) * 31 + String(goal).charCodeAt(0))
  const lesson = lessonByNo(lessonNo)
  const data = LESSON_BANK[lesson.no] || LESSON_BANK[1]

  const mcqPool = data.mcqs || LESSON_BANK[1].mcqs
  const pickMcq = (idxOffset = 0) => {
    const chosen = mcqPool[(Math.abs(seed) + idxOffset) % mcqPool.length]
    const keys = ['A', 'B', 'C', 'D']
    return mk('mcq', 'Khoanh tròn vào chữ cái đặt trước câu trả lời đúng:', {
      shape: rng.pick(['cloud', 'star', 'leaf']),
      question: chosen.question,
      options: chosen.options.map((text, i) => ({ key: keys[i], text })),
      correct: chosen.correct,
    })
  }

  const tfBlock = () => mk('truefalse', 'Đúng ghi Đ, sai ghi S vào ô tròn trước mỗi phát biểu sau:', {
    items: rng.shuffle([...(data.tfs || [])]).map((it) => ({ text: it.text, v: it.v })),
  })

  const labBlock = () => mk('sci_lab', 'Thực hành thí nghiệm và hoàn thành Nhật kí Khoa học:', {
    expName: data.exp.expName,
    prep: data.exp.prep,
    predict: data.exp.predict,
    predictAns: 'Học sinh nêu dự đoán ban đầu của mình.',
    observe: '',
    observeAns: data.exp.observeAns,
    conclude: '',
    concludeAns: data.exp.concludeAns,
    verified: 'same',
  })

  const situationBlock = () => mk('sci_situation', 'Vận dụng kiến thức Khoa học 4 để giải thích hiện tượng / xử lí tình huống:', {
    scenario: data.situation.scenario,
    answer: data.situation.answer,
    lines: 3,
  })

  const shouldDoBlock = () => mk('sci_should_do', 'Đánh dấu ✓ vào cột Nên / Không nên và giải thích vì sao:', {
    items: (data.shouldDo || []).map((x) => ({ ...x })),
  })

  // 1. PHIẾU THÍ NGHIỆM – THỰC HÀNH
  if (goal === 'exp') {
    const blocks = [labBlock()]
    if (data.special) blocks.push(data.special())
    blocks.push(tfBlock())
    return blocks
  }

  // 2. PHIẾU VẬN DỤNG – XỬ LÍ TÌNH HUỐNG
  if (goal === 'apply') {
    const blocks = [situationBlock(), shouldDoBlock()]
    if (data.special2) blocks.push(data.special2())
    else blocks.push(pickMcq(1))
    return blocks
  }

  // 3. PHIẾU ÔN TẬP CHỦ ĐỀ
  if (goal === 'review') {
    const topicReviewMap = { 1: 7, 2: 14, 3: 18, 4: 22, 5: 28, 6: 31 }
    const revNo = topicReviewMap[lesson.topic] || 7
    const revData = LESSON_BANK[revNo] || data
    return [
      revData.special(),
      pickMcq(0),
      tfBlock(),
      situationBlock(),
    ]
  }

  // 4. MẶC ĐỊNH: PHIẾU KHÁM PHÁ & LUYỆN TẬP
  const blocks = [pickMcq(0), tfBlock()]
  if (data.special) blocks.push(data.special())
  if (data.special2) blocks.push(data.special2())
  else blocks.push(situationBlock())
  return blocks
}

/* ---------- Khởi tạo 14 khối sư phạm Khoa học 4 khi bấm thêm từ Tab "Thành phần" ---------- */
export function newScienceBlockOfType(type) {
  switch (type) {
    case 'sci_lab':
      return mk('sci_lab', 'Thực hành thí nghiệm và hoàn thành Nhật kí Khoa học:', {
        expName: 'Tìm hiểu sự chuyển thể của nước / tính chất vật liệu',
        prep: 'Cốc thủy tinh, nước sạch, nhiệt kế, khay đựng.',
        predict: 'Em dự đoán hiện tượng gì sẽ xảy ra?',
        predictAns: 'Học sinh ghi dự đoán cá nhân trước khi làm thí nghiệm.',
        observeAns: 'Ghi chép chính xác hiện tượng quan sát được bằng mắt/dụng cụ đo.',
        concludeAns: 'Rút ra kết luận khoa học chuẩn kiến thức bài học.',
        verified: 'same',
      })
    case 'sci_water_state':
      return mk('sci_water_state', 'Điền tên các quá trình chuyển thể của nước vào chỗ trống (?):')
    case 'sci_water_cycle':
      return mk('sci_water_cycle', 'Hoàn thành sơ đồ Vòng tuần hoàn của nước trong tự nhiên (?):')
    case 'sci_air_pie':
      return mk('sci_air_pie', 'Quan sát biểu đồ và điền tên các thành phần của không khí (?):')
    case 'sci_exchange':
      return mk('sci_exchange', 'Hoàn thành sơ đồ Quang hợp & Trao đổi chất (?):', { mode: 'plant' })
    case 'sci_mushroom':
      return mk('sci_mushroom', 'Ghi tên các bộ phận chính của nấm mũ vào ô trống (?):')
    case 'sci_pyramid':
      return mk('sci_pyramid', 'Hoàn thành Tháp Dinh dưỡng cho trẻ 6–11 tuổi (?):')
    case 'sci_foodchain':
      return mk('sci_foodchain', 'Hoàn thành Sơ đồ Chuỗi thức ăn trong tự nhiên (?):')
    case 'sci_thermo_wind':
      return mk('sci_thermo_wind', 'Quan sát Nhiệt kế (°C) / Thang cấp gió bão và điền vào chỗ trống:', { mode: 'thermo' })
    case 'sci_classify':
      return mk('sci_classify', 'Phân loại các đối tượng sau vào đúng nhóm khoa học:')
    case 'sci_should_do':
      return mk('sci_should_do', 'Đánh dấu ✓ vào cột Nên / Không nên và giải thích vì sao:')
    case 'sci_plan_menu':
      return mk('sci_plan_menu', 'Lập Thực đơn cân bằng / Kế hoạch chăm sóc cây trồng, vật nuôi:', { mode: 'menu' })
    case 'sci_situation':
      return mk('sci_situation', 'Vận dụng kiến thức khoa học để giải thích hiện tượng thực tế:')
    case 'sci_mindmap':
      return mk('sci_mindmap', 'Hoàn thành sơ đồ tư duy Hệ thống hóa kiến thức Chủ đề:')
    default:
      return null
  }
}
