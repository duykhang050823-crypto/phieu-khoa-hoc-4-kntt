// 6 Chủ đề – 31 Bài học chuẩn SGK Khoa học 4 – Kết nối tri thức với cuộc sống (KNTT).
const L = (no, title, kind) => ({ no, title, kind })

export const TOPICS = [
  {
    no: 1,
    title: 'CHẤT',
    short: 'Chất',
    color: '#0891b2',
    lessons: [
      L(1, 'Tính chất của nước và nước với cuộc sống', 'kh4_01'),
      L(2, 'Sự chuyển thể của nước và vòng tuần hoàn của nước trong tự nhiên', 'kh4_02'),
      L(3, 'Sự ô nhiễm và bảo vệ nguồn nước. Một số cách làm sạch nước', 'kh4_03'),
      L(4, 'Không khí có ở đâu? Tính chất và thành phần của không khí', 'kh4_04'),
      L(5, 'Vai trò của không khí và bảo vệ bầu không khí trong lành', 'kh4_05'),
      L(6, 'Gió, bão và phòng chống bão', 'kh4_06'),
      L(7, 'Ôn tập chủ đề Chất', 'kh4_07'),
    ],
  },
  {
    no: 2,
    title: 'NĂNG LƯỢNG',
    short: 'Năng lượng',
    color: '#d97706',
    lessons: [
      L(8, 'Ánh sáng và sự truyền ánh sáng', 'kh4_08'),
      L(9, 'Vai trò của ánh sáng', 'kh4_09'),
      L(10, 'Âm thanh và sự truyền âm thanh', 'kh4_10'),
      L(11, 'Âm thanh trong cuộc sống', 'kh4_11'),
      L(12, 'Nhiệt độ và sự truyền nhiệt', 'kh4_12'),
      L(13, 'Vật dẫn nhiệt tốt, vật dẫn nhiệt kém', 'kh4_13'),
      L(14, 'Ôn tập chủ đề Năng lượng', 'kh4_14'),
    ],
  },
  {
    no: 3,
    title: 'THỰC VẬT VÀ ĐỘNG VẬT',
    short: 'Thực vật & Động vật',
    color: '#059669',
    lessons: [
      L(15, 'Thực vật cần gì để sống?', 'kh4_15'),
      L(16, 'Động vật cần gì để sống?', 'kh4_16'),
      L(17, 'Chăm sóc cây trồng, vật nuôi', 'kh4_17'),
      L(18, 'Ôn tập chủ đề Thực vật và động vật', 'kh4_18'),
    ],
  },
  {
    no: 4,
    title: 'NẤM',
    short: 'Nấm',
    color: '#9333ea',
    lessons: [
      L(19, 'Đặc điểm chung của nấm', 'kh4_19'),
      L(20, 'Nấm ăn và nấm trong chế biến thực phẩm', 'kh4_20'),
      L(21, 'Nấm gây hỏng thực phẩm và nấm độc', 'kh4_21'),
      L(22, 'Ôn tập chủ đề Nấm', 'kh4_22'),
    ],
  },
  {
    no: 5,
    title: 'CON NGƯỜI VÀ SỨC KHỎE',
    short: 'Con người & Sức khỏe',
    color: '#e11d48',
    lessons: [
      L(23, 'Vai trò của chất dinh dưỡng đối với cơ thể', 'kh4_23'),
      L(24, 'Chế độ ăn uống cân bằng', 'kh4_24'),
      L(25, 'Một số bệnh liên quan đến dinh dưỡng', 'kh4_25'),
      L(26, 'Thực phẩm an toàn', 'kh4_26'),
      L(27, 'Phòng tránh đuối nước', 'kh4_27'),
      L(28, 'Ôn tập chủ đề Con người và sức khỏe', 'kh4_28'),
    ],
  },
  {
    no: 6,
    title: 'SINH VẬT VÀ MÔI TRƯỜNG',
    short: 'Sinh vật & Môi trường',
    color: '#16a34a',
    lessons: [
      L(29, 'Chuỗi thức ăn trong tự nhiên', 'kh4_29'),
      L(30, 'Vai trò của thực vật trong chuỗi thức ăn', 'kh4_30'),
      L(31, 'Ôn tập chủ đề Sinh vật và môi trường', 'kh4_31'),
    ],
  },
]

export const LESSONS = TOPICS.flatMap((t) =>
  t.lessons.map((l) => ({ ...l, topic: t.no, topicTitle: t.title, topicShort: t.short })),
)

export const lessonByNo = (no) => LESSONS.find((l) => l.no === Number(no)) || LESSONS[0]

// 4 Loại Phiếu Học Tập đặc thù Khoa học 4 – KNTT
export const GOALS = [
  { id: 'exp', label: 'Thí nghiệm – Thực hành', short: 'Thí nghiệm', desc: 'Dự đoán → Quan sát → Kết luận' },
  { id: 'explore', label: 'Khám phá & Luyện tập', short: 'Khám phá', desc: 'Trắc nghiệm, Đ/S, sơ đồ, phân loại' },
  { id: 'apply', label: 'Vận dụng – Tình huống', short: 'Vận dụng', desc: 'Giải thích hiện tượng, Nên/Không nên' },
  { id: 'review', label: 'Ôn tập Chủ đề', short: 'Ôn tập CĐ', desc: 'Sơ đồ tư duy hệ thống hóa kiến thức' },
]

export const SHEET_TYPES = GOALS
