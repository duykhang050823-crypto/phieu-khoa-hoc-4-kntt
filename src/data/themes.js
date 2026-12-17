// Kho Phong cách phiếu Khoa học 4 – KNTT (24 mẫu chuyên biệt theo 6 Chủ đề SGK + kho mở rộng).
// Giữ nguyên 7 ID cốt lõi (space, school, forest, ocean, farm, festival, bw) để tương thích 100% tính năng & mẫu đã lưu.

export function normalizeVi(str = '') {
  return String(str)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim()
}

export const THEME_CATEGORIES = [
  { id: 'all', label: 'Tất cả' },
  { id: 'kh4_matter', label: 'Thí nghiệm & Chất (6)' },
  { id: 'kh4_energy', label: 'Năng lượng & Nhiệt (6)' },
  { id: 'kh4_eco', label: 'Rừng xanh & Nấm (6)' },
  { id: 'kh4_health', label: 'Sức khỏe & Sổ tay (6)' },
  { id: 'nature', label: 'Thiên nhiên kì thú' },
  { id: 'stem', label: 'STEM & Rô-bốt' },
  { id: 'academic', label: 'Sổ tay Học thuật' },
  { id: 'minimal', label: 'Tối giản & Photocopy' },
  { id: 'washi', label: 'Sổ tay Washi Tape' },
  { id: 'dino', label: 'Khủng long & Thám hiểm' },
  { id: 'vietnam', label: 'Khám phá Việt Nam' },
  { id: 'comic', label: 'Truyện tranh & Năng động' },
]

// [id, cat, name, desc, accent, secondary, soft, band, paper, deco4, border, frame, lineArt]
const RAW_THEMES = [
  // === 1. PHÒNG THÍ NGHIỆM & THẾ GIỚI CHẤT (6 mẫu — Nước, Không khí, Gió bão) ===
  ['kh4_mat_water', 'kh4_matter', 'Giọt nước & Tuần hoàn Xanh', 'Xanh dương nước biển – xanh cyan tươi mát, nền trắng sạch vẽ sơ đồ', '#0284c7', '#06b6d4', '#f0f9ff', '#e0f2fe', '#ffffff', ['cloud', 'boat', 'sun', 'leaf'], 'wave', 'solid', false],
  ['kh4_mat_air', 'kh4_matter', 'Bong bóng Khí & Bầu trời', 'Xanh ngọc cyan – xanh da trời dịu nhẹ, gợi cảm hứng không khí trong lành', '#0891b2', '#38bdf8', '#ecfeff', '#cffafe', '#ffffff', ['cloud', 'balloon', 'sun', 'star'], 'dotted', 'dashed', false],
  ['kh4_mat_lab', 'kh4_matter', 'Phòng Thí nghiệm Ống nghiệm', 'Xanh ngọc phòng lab – xanh lam hiện đại, khung vát góc STEM sắc nét', '#0f766e', '#0284c7', '#f0fdfa', '#ccfbf1', '#ffffff', ['robot', 'star', 'book', 'cube'], 'chamfer', 'solid', false],
  ['kh4_mat_ice', 'kh4_matter', 'Chuyển thể Rắn – Lỏng – Khí', 'Xanh băng tinh khiết – lam đậm tương phản rõ khi in màu & đen trắng', '#0369a1', '#0d9488', '#f0f9ff', '#bae6fd', '#ffffff', ['cloud', 'star', 'sun', 'boat'], 'double_offset', 'solid', false],
  ['kh4_mat_wind', 'kh4_matter', 'Chong chóng Gió & Khí tượng', 'Xanh biển sâu – ngọc lam năng động, chuẩn chủ đề Gió bão & Thời tiết', '#1d4ed8', '#0891b2', '#eff6ff', '#cffafe', '#ffffff', ['cloud', 'sun', 'tree', 'star'], 'dash_dot', 'solid', false],
  ['kh4_mat_clean', 'kh4_matter', 'Bảo vệ Nguồn nước Sạch', 'Xanh ngọc bích – xanh lục bảo thanh thoát, vùng giữa trắng sáng tối đa', '#059669', '#0284c7', '#ecfdf5', '#e0f2fe', '#ffffff', ['leaf', 'cloud', 'sun', 'flower'], 'soft_round', 'solid', false],

  // === 2. NĂNG LƯỢNG, ÁNH SÁNG, ÂM THANH & NHIỆT (6 mẫu) ===
  ['kh4_eng_sun', 'kh4_energy', 'Tia sáng Mặt Trời rực rỡ', 'Vàng nắng ấm – xanh navy hiện đại, nổi bật bài Ánh sáng & Bóng tối', '#d97706', '#1e3a8a', '#fffbeb', '#fef3c7', '#ffffff', ['sun', 'star', 'cloud', 'flower'], 'stars', 'solid', false],
  ['kh4_eng_sound', 'kh4_energy', 'Sóng Âm thanh & Nốt nhạc', 'Xanh navy âm học – cam rực năng động, sắc nét cho bài Âm thanh', '#1e3a8a', '#ea580c', '#eff6ff', '#ffedd5', '#ffffff', ['drum', 'star', 'balloon', 'sun'], 'double_offset', 'solid', false],
  ['kh4_eng_thermo', 'kh4_energy', 'Nhiệt kế & Sự truyền nhiệt', 'Cam ấm – xanh cyan đối lập Nóng/Lạnh trực quan, dễ đọc', '#ea580c', '#0891b2', '#fff7ed', '#cffafe', '#ffffff', ['sun', 'star', 'robot', 'book'], 'chamfer', 'solid', false],
  ['kh4_eng_prism', 'kh4_energy', 'Ánh sáng & Bảo vệ Đôi mắt', 'Vàng hổ phách – xanh cổ vịt dịu mắt, phù hợp bài Vai trò ánh sáng', '#b45309', '#0f766e', '#fffbeb', '#ccfbf1', '#ffffff', ['sun', 'book', 'pencil', 'star'], 'soft_round', 'solid', false],
  ['kh4_eng_insul', 'kh4_energy', 'Vật dẫn nhiệt & Cách nhiệt', 'Đỏ cam nhiệt học – xám thép hiện đại, chuẩn bảng phân loại vật liệu', '#c2410c', '#334155', '#fff7ed', '#f1f5f9', '#ffffff', ['cube', 'sun', 'robot', 'star'], 'solid_bold', 'solid', false],
  ['kh4_eng_stem', 'kh4_energy', 'Năng lượng Sạch STEM 4', 'Xanh navy – vàng chanh năng lượng tái tạo, sạch sẽ và hiện đại', '#1e40af', '#ca8a04', '#eff6ff', '#fef9c3', '#ffffff', ['sun', 'rocket', 'star', 'tree'], 'double', 'double', false],

  // === 3. HỆ SINH THÁI RỪNG XANH & THẾ GIỚI NẤM (6 mẫu) ===
  ['kh4_eco_forest', 'kh4_eco', 'Hệ sinh thái Rừng xanh', 'Xanh lá sinh học – nâu gỗ tự nhiên, chuẩn bài Thực vật & Quang hợp', '#059669', '#92400e', '#ecfdf5', '#dcfce7', '#ffffff', ['tree', 'leaf', 'sun', 'flower'], 'vines', 'solid', false],
  ['kh4_eco_chain', 'kh4_eco', 'Chuỗi thức ăn Tự nhiên', 'Xanh lục tươi – vàng đất đồng cỏ, dễ đọc sơ đồ sinh vật nối mũi tên', '#16a34a', '#ca8a04', '#f0fdf4', '#fef9c3', '#ffffff', ['leaf', 'bee', 'flower', 'sun'], 'corner_leaf', 'solid', false],
  ['kh4_eco_mushroom', 'kh4_eco', 'Thế giới Nấm rừng kì thú', 'Nâu gỗ nấm hương – xanh rêu rừng ẩm, tinh tế cho Chủ đề 4: Nấm', '#92400e', '#15803d', '#fffbeb', '#dcfce7', '#fffefb', ['mushroom', 'leaf', 'tree', 'sun'], 'sketch_hand', 'dashed', false],
  ['kh4_eco_flora', 'kh4_eco', 'Vườn ươm Thực vật nhí', 'Xanh lá non – xanh ngọc tươi sáng, phù hợp bài Chăm sóc cây trồng', '#15803d', '#0d9488', '#f0fdf4', '#ccfbf1', '#ffffff', ['flower', 'leaf', 'bee', 'sun'], 'soft_round', 'solid', false],
  ['kh4_eco_fauna', 'kh4_eco', 'Thế giới Động vật quanh em', 'Xanh rêu ô-liu – cam đất ấm áp, gần gũi với bài Động vật & Vật nuôi', '#4d7c0f', '#c2410c', '#f7fee7', '#ffedd5', '#ffffff', ['rabbit', 'cat', 'tree', 'leaf'], 'dash_dot', 'dashed', false],
  ['kh4_eco_earth', 'kh4_eco', 'Chiến binh Xanh bảo vệ Môi trường', 'Xanh lục bảo – xanh dương địa cầu, phong cách sinh thái hiện đại', '#047857', '#0284c7', '#ecfdf5', '#e0f2fe', '#ffffff', ['tree', 'planet', 'leaf', 'sun'], 'double', 'double', false],

  // === 4. SỨC KHỎE, DINH DƯỠNG & SỔ TAY NHÀ KHOA HỌC NHÍ (6 mẫu) ===
  ['kh4_hlth_nutri', 'kh4_health', 'Tháp Dinh dưỡng Tươi sạch', 'Xanh lá rau củ – cam trái cây tinh tế, chuẩn Chủ đề Con người & Sức khỏe', '#16a34a', '#ea580c', '#f0fdf4', '#ffedd5', '#ffffff', ['apple', 'carrot', 'leaf', 'sun'], 'soft_round', 'solid', false],
  ['kh4_hlth_food', 'kh4_health', 'Thực phẩm An toàn 4 nhóm chất', 'Xanh ngọc sạch sẽ – đỏ dâu điểm nhấn nhẹ, dễ phân loại dinh dưỡng', '#0d9488', '#e11d48', '#f0fdfa', '#ffe4e6', '#ffffff', ['apple', 'flower', 'star', 'leaf'], 'stitch', 'dashed', false],
  ['kh4_hlth_safe', 'kh4_health', 'An toàn & Phòng tránh Đuối nước', 'Xanh biển cứu hộ – cam phao nổi bật, rõ ràng cho bài Kĩ năng an toàn', '#0369a1', '#ea580c', '#f0f9ff', '#ffedd5', '#ffffff', ['boat', 'sun', 'star', 'cloud'], 'solid_bold', 'solid', false],
  ['kh4_hlth_field', 'kh4_health', 'Sổ tay Thực địa (Field Notebook)', 'Xanh rêu trầm – nâu sổ da cổ điển, khung kẹp ghi chép khoa học gọn gàng', '#3f6212', '#78350f', '#f7fee7', '#fef3c7', '#fffffe', ['book', 'pencil', 'leaf', 'star'], 'classic_notebook', 'solid', false],
  ['kh4_hlth_clip', 'kh4_health', 'Bảng kẹp Báo cáo Thí nghiệm', 'Xám chì phòng lab – xanh lục bảo chuyên nghiệp, tiêu đề bảng kẹp rõ nét', '#334155', '#059669', '#f8fafc', '#d1fae5', '#ffffff', ['book', 'pencil', 'star', 'robot'], 'double_offset', 'solid', false],
  ['kh4_hlth_junior', 'kh4_health', 'Sổ tay Nhà Khoa học nhí', 'Xanh ngọc bích – vàng ghi chú highlight, trẻ trung hấp dẫn HS lớp 4', '#059669', '#eab308', '#ecfdf5', '#fef9c3', '#ffffff', ['star', 'pencil', 'book', 'sun'], 'soft_shadow', 'solid', false],

  // A. Truyện tranh & Siêu anh hùng Toán học (6)
  ['comic_hero_blue', 'comic', 'Siêu anh hùng Xanh – Vàng', 'Khung truyện tranh Comic năng động, chấm halftone góc', '#1d4ed8', '#eab308', '#eff6ff', '#fef08a', '#ffffff', ['star', 'rocket', 'robot', 'sun'], 'solid_bold', 'solid', false],
  ['comic_orange_navy', 'comic', 'Biệt đội Cam – Navy', 'Bảng hiệu Comic cam rực – xanh navy cá tính lớp 3', '#ea580c', '#1e3a8a', '#fff7ed', '#dbeafe', '#fffdf9', ['rocket', 'star', 'cube', 'sun'], 'zigzag', 'solid', false],
  ['comic_purple_mint', 'comic', 'Biệt đội Tím – Bạc hà', 'Tím siêu năng lực – xanh bạc hà tươi sáng hiện đại', '#7c3aed', '#10b981', '#f5f3ff', '#d1fae5', '#fcfbff', ['star', 'planet', 'robot', 'balloon'], 'double_offset', 'solid', false],
  ['comic_lightning', 'comic', 'Tia chớp Siêu tính nhẩm', 'Vàng tia chớp – đỏ nổi bật tinh thần chinh phục', '#b45309', '#dc2626', '#fefce8', '#fee2e2', '#fffef8', ['sun', 'star', 'rocket', 'drum'], 'solid_bold', 'solid', false],
  ['comic_starburst', 'comic', 'Bùng nổ Ngôi sao Comic', 'Xanh lam điện – hồng cam rực rỡ kiểu truyện tranh', '#0284c7', '#f97316', '#f0f9ff', '#ffedd5', '#ffffff', ['star', 'balloon', 'sun', 'robot'], 'stars', 'solid', false],
  ['comic_detective', 'comic', 'Thám tử Truyện tranh', 'Xanh ngọc đậm – vàng bảng hiệu phá án sắc nét', '#0f766e', '#ca8a04', '#f0fdfa', '#fef08a', '#fafefe', ['book', 'star', 'pencil', 'robot'], 'chamfer', 'solid', false],

  // B. Đấu trường Game Pixel & Lập trình nhí (6)
  ['pixel_arena', 'pixel', 'Đấu trường Pixel Level 3', 'Khối vuông bo nhẹ phong cách game học tập XP xanh lục', '#15803d', '#0284c7', '#f0fdf4', '#dcfce7', '#fafefb', ['cube', 'star', 'robot', 'box'], 'chamfer', 'solid', false],
  ['pixel_craft', 'pixel', 'Thế giới Khối vuông Craft', 'Xanh cỏ Pixel – nâu đất gỗ quen thuộc, dịu mắt', '#166534', '#92400e', '#ecfdf5', '#fef3c7', '#fafef9', ['cube', 'tree', 'box', 'star'], 'chain_link', 'solid', false],
  ['pixel_xp3', 'pixel', 'Thanh điểm XP Chinh phục', 'Chàm công nghệ – xanh ngọc năng lượng lên cấp', '#4338ca', '#0d9488', '#eef2ff', '#ccfbf1', '#fafaff', ['robot', 'star', 'cube', 'rocket'], 'double_offset', 'solid', false],
  ['pixel_coder', 'pixel', 'Lập trình nhí 8-bit', 'Xanh cyan màn hình code – tím neon dịu tinh tế', '#0891b2', '#7c3aed', '#ecfeff', '#ede9fe', '#f8feff', ['robot', 'cube', 'star', 'pencil'], 'chamfer', 'solid', false],
  ['pixel_quest', 'pixel', 'Nhiệm vụ Kho báu 8-bit', 'Vàng xu game – xanh navy sâu sắc nét rõ chữ', '#ca8a04', '#1e3a8a', '#fefce8', '#dbeafe', '#fffef9', ['star', 'cube', 'box', 'planet'], 'solid_bold', 'solid', false],
  ['pixel_cyber', 'pixel', 'Học viện Rô-bốt Pixel', 'Tím indigo hiện đại – cam điểm thưởng nổi bật', '#6d28d9', '#ea580c', '#f5f3ff', '#ffedd5', '#ffffff', ['robot', 'rocket', 'cube', 'star'], 'corner_robot', 'solid', false],

  // C. Thế giới Khủng long & Nhà thám hiểm (6)
  ['dino_trex', 'dino', 'Công viên Khủng long T-Rex', 'Xanh rêu rừng cổ đại – cam đất thám hiểm khỏe khoắn', '#166534', '#c2410c', '#f0fdf4', '#ffedd5', '#fafdf8', ['tree', 'leaf', 'sun', 'star'], 'vines', 'solid', false],
  ['dino_fern', 'dino', 'Rừng dương xỉ tiền sử', 'Xanh lá rêu trầm – vàng cát ấm áp dễ đọc', '#15803d', '#a16207', '#ecfccb', '#fef08a', '#fcfdf8', ['leaf', 'tree', 'mushroom', 'sun'], 'corner_leaf', 'solid', false],
  ['dino_fossil', 'dino', 'Bản đồ Hóa thạch cổ', 'Nâu gỗ cổ điển – vàng cát khảo cổ tinh tế', '#78350f', '#ca8a04', '#fef3c7', '#fde68a', '#fffdf6', ['star', 'leaf', 'book', 'sun'], 'sketch_hand', 'dashed', false],
  ['dino_volcano', 'dino', 'Thung lũng Núi lửa nhỏ', 'Đỏ đất nham thạch – xanh rêu thiên nhiên cân bằng', '#b91c1c', '#15803d', '#fef2f2', '#dcfce7', '#fffdfb', ['sun', 'tree', 'star', 'leaf'], 'zigzag', 'solid', false],
  ['dino_safari', 'dino', 'Chuyến đi Safari Lớp 3', 'Vàng ô-liu dã ngoại – nâu gỗ bản đồ khám phá', '#4d7c0f', '#92400e', '#f7fee7', '#fef3c7', '#fcfef8', ['tree', 'squirrel', 'leaf', 'sun'], 'dash_dot', 'dashed', false],
  ['dino_camp', 'dino', 'Trại Khảo cổ nhí', 'Xanh thông rừng – cam lửa trại ấm áp sinh động', '#0f766e', '#ea580c', '#f0fdfa', '#fed7aa', '#fafefe', ['tree', 'star', 'cloud', 'leaf'], 'bunting_flags', 'solid', false],

  // D. Sổ tay Washi Tape & Học viện Sáng tạo (6)
  ['washi_check', 'washi', 'Washi Tape Caro Học trò', 'Phong cách Bullet Journal dán băng dính caro xanh dương', '#2563eb', '#f59e0b', '#eff6ff', '#fef3c7', '#ffffff', ['pencil', 'book', 'star', 'flower'], 'stitch', 'dashed', false],
  ['washi_stars', 'washi', 'Washi Tape Ngôi sao vàng', 'Sổ tay sáng tạo dán băng dính sao tím – vàng tinh tế', '#6d28d9', '#eab308', '#f5f3ff', '#fef9c3', '#ffffff', ['star', 'pencil', 'book', 'cloud'], 'soft_shadow', 'solid', false],
  ['washi_polka', 'washi', 'Washi Tape Chấm bi Mint', 'Xanh bạc hà chấm bi sạch sẽ, gọn gàng hiện đại', '#0d9488', '#ec4899', '#f0fdfa', '#fce7f3', '#ffffff', ['flower', 'pencil', 'star', 'leaf'], 'dotted', 'dotted', false],
  ['washi_spiral', 'washi', 'Sổ tay Lò xo Kẹp giấy', 'Xanh navy cổ điển – viền sổ tay học thuật tinh gọn', '#1e40af', '#0284c7', '#eff6ff', '#e0f2fe', '#ffffff', ['book', 'pencil', 'cube', 'star'], 'classic_notebook', 'solid', false],
  ['washi_pastel', 'washi', 'Góc Ghi chú Pastel Lớp 3', 'Cam đào dịu nhẹ – xanh trời sáng tạo không rối mắt', '#ea580c', '#0284c7', '#fff7ed', '#e0f2fe', '#fffefb', ['pencil', 'star', 'apple', 'book'], 'soft_round', 'solid', false],
  ['washi_academy', 'washi', 'Học viện Sáng tạo nhí', 'Indigo học thuật – xanh ngọc tươi mới chuẩn studio', '#4f46e5', '#0d9488', '#eef2ff', '#ccfbf1', '#ffffff', ['book', 'pencil', 'cube', 'star'], 'double', 'double', false],

  // 1. Khám phá Việt Nam (10)
  ['vn_fansipan', 'vietnam', 'Đỉnh Phan-xi-păng', 'Xanh núi Tây Bắc – cam bình minh chinh phục', '#0f766e', '#ea580c', '#f0fdfa', '#fed7aa', '#fafefe', ['tree', 'cloud', 'sun', 'star'], 'zigzag', 'solid', false],
  ['vn_cantho', 'vietnam', 'Cầu Cần Thơ', 'Xanh sông Hậu – vàng nắng phương Nam rực rỡ', '#0369a1', '#ca8a04', '#e0f2fe', '#fef08a', '#f8fdff', ['boat', 'sun', 'cloud', 'leaf'], 'wave', 'solid', false],
  ['vn_halong', 'vietnam', 'Vịnh Hạ Long', 'Xanh ngọc bích kỳ quan – xanh trời thanh bình', '#0d9488', '#0284c7', '#ccfbf1', '#bae6fd', '#f7fefe', ['boat', 'sun', 'fish', 'cloud'], 'sea_wave', 'solid', false],
  ['vn_hoian', 'vietnam', 'Phố cổ Hội An', 'Vàng tường cổ ấm áp – đỏ đèn lồng rực rỡ', '#b45309', '#dc2626', '#fef3c7', '#fde68a', '#fffdf6', ['lantern', 'boat', 'flower', 'star'], 'lanterns', 'solid', false],
  ['vn_mydinh', 'vietnam', 'Sân vận động Mỹ Đình', 'Xanh sân cỏ thể thao – đỏ cờ sao năng động', '#15803d', '#dc2626', '#dcfce7', '#fecaca', '#f9fefb', ['sphere', 'star', 'drum', 'sun'], 'solid_bold', 'solid', false],
  ['vn_dalat', 'vietnam', 'Đồi thông Đà Lạt', 'Xanh thông trầm dịu – kem sương sớm tinh tế', '#166534', '#0f766e', '#ecfdf5', '#a7f3d0', '#fafefc', ['tree', 'flower', 'cloud', 'leaf'], 'corner_leaf', 'solid', false],
  ['vn_phuquoc', 'vietnam', 'Đảo ngọc Phú Quốc', 'Xanh lam biển đảo – cam hoàng hôn rực sáng', '#0891b2', '#ea580c', '#ecfeff', '#fed7aa', '#f8feff', ['sun', 'boat', 'starfish', 'crab'], 'sea_wave', 'solid', false],
  ['vn_hue', 'vietnam', 'Cố đô Huế mộng mơ', 'Tím trầm cố đô – vàng cung đình trang nhã', '#6d28d9', '#ca8a04', '#f5f3ff', '#fef08a', '#fcfbff', ['lantern', 'flower', 'boat', 'cloud'], 'double', 'double', false],
  ['vn_mekong', 'vietnam', 'Chợ nổi miền Tây', 'Xanh sông nước Cửu Long – cam trái cây chín', '#0f766e', '#d97706', '#ecfdf5', '#fed7aa', '#fafefc', ['boat', 'apple', 'sun', 'leaf'], 'wave', 'solid', false],
  ['vn_hagiang', 'vietnam', 'Cao nguyên đá Hà Giang', 'Xám đá hùng vĩ – hồng tam giác mạch dịu nhẹ', '#334155', '#be185d', '#f1f5f9', '#fce7f3', '#ffffff', ['flower', 'tree', 'cloud', 'sun'], 'chamfer', 'solid', false],

  // 2. STEM & Rô-bốt (10)
  ['space', 'stem', 'Vũ trụ & Rô-bốt STEM', 'Tím chàm khám phá – xanh quỹ đạo năng động', '#4f46e5', '#0284c7', '#eef2ff', '#e0e7ff', '#fafbff', ['rocket', 'astronaut', 'robot', 'planet'], 'stars', 'solid', false],
  ['stem_lab', 'stem', 'Phòng thí nghiệm xanh', 'Xanh ngọc khoa học – lam sáng hiện đại', '#0f766e', '#2563eb', '#f0fdfa', '#ccfbf1', '#f9fefe', ['robot', 'cube', 'sphere', 'cylinder'], 'double', 'double', false],
  ['stem_circuit', 'stem', 'Mạch điện pastel', 'Xanh cyan công nghệ – vàng đồng mạch điện', '#0891b2', '#ca8a04', '#ecfeff', '#fef08a', '#f8feff', ['robot', 'cube', 'star', 'box'], 'chamfer', 'solid', false],
  ['stem_satellite', 'stem', 'Vệ tinh quỹ đạo', 'Xanh navy không gian – tím ánh sao sắc nét', '#1e3a8a', '#7c3aed', '#eff6ff', '#e0e7ff', '#f8faff', ['planet', 'rocket', 'astronaut', 'star'], 'galaxy_band', 'solid', false],
  ['stem_coding', 'stem', 'Lập trình nhí', 'Tím indigo logic – xanh ngọc tươi sáng', '#6d28d9', '#0d9488', '#f5f3ff', '#ccfbf1', '#fcfbff', ['robot', 'cube', 'star', 'rocket'], 'corner_robot', 'solid', false],
  ['stem_blueprint', 'stem', 'Bản thiết kế Blueprint', 'Xanh kỹ thuật chuẩn xác – trắng tinh gọn', '#1d4ed8', '#0284c7', '#eff6ff', '#dbeafe', '#f8fbff', ['cube', 'cylinder', 'box', 'pencil'], 'double_offset', 'solid', false],
  ['stem_mars', 'stem', 'Thám hiểm sao Hỏa', 'Đỏ gạch hành tinh đỏ – xanh vũ trụ sâu', '#c2410c', '#1e40af', '#ffedd5', '#fed7aa', '#fffcfa', ['rocket', 'planet', 'astronaut', 'robot'], 'dash_dot', 'dashed', false],
  ['stem_solar', 'stem', 'Năng lượng mặt trời', 'Cam năng lượng – xanh trời quang đãng', '#ea580c', '#0284c7', '#fff7ed', '#fde68a', '#fffdf9', ['sun', 'rocket', 'planet', 'star'], 'solid_bold', 'solid', false],
  ['stem_geo3d', 'stem', 'Hình khối không gian 3D', 'Xanh cổ vịt – vàng hình học trực quan', '#0369a1', '#ca8a04', '#f0f9ff', '#fef08a', '#ffffff', ['cube', 'cylinder', 'sphere', 'box'], 'chain_link', 'solid', false],
  ['stem_inventor', 'stem', 'Nhà sáng chế nhí', 'Xanh lục bảo – cam sáng tạo nổi bật', '#047857', '#ea580c', '#ecfdf5', '#fed7aa', '#fafefc', ['robot', 'pencil', 'cube', 'star'], 'corner_star', 'solid', false],

  // 3. Thám tử & Giải mã (10)
  ['det_treasure', 'detective', 'Bản đồ kho báu', 'Nâu bản đồ cổ – vàng kho báu khám phá', '#92400e', '#ca8a04', '#fef3c7', '#fde68a', '#fffdf5', ['boat', 'star', 'tree', 'crab'], 'sketch_hand', 'dashed', false],
  ['det_cipher', 'detective', 'Sổ tay mật mã', 'Xanh than bí ẩn – vàng mã hóa sắc nét', '#1e293b', '#d97706', '#f1f5f9', '#fef08a', '#ffffff', ['book', 'pencil', 'star', 'cube'], 'classic_notebook', 'solid', false],
  ['det_maze', 'detective', 'Mê cung cổ đại', 'Xanh rêu đá cổ – cam đuốc thám hiểm', '#166534', '#c2410c', '#ecfdf5', '#fed7aa', '#fafef9', ['cube', 'star', 'leaf', 'sun'], 'chamfer', 'solid', false],
  ['det_roman', 'detective', 'La Mã cổ đại', 'Đỏ rượu vang cổ điển – vàng đồng La Mã', '#991b1b', '#b45309', '#fef2f2', '#fde68a', '#fffdf8', ['book', 'star', 'drum', 'sun'], 'double', 'double', false],
  ['det_magnifier', 'detective', 'Kính lúp thám tử', 'Xanh navy điều tra – xanh ngọc manh mối', '#1e40af', '#0f766e', '#eff6ff', '#ccfbf1', '#f8fbff', ['book', 'pencil', 'star', 'robot'], 'double_offset', 'solid', false],
  ['det_footprint', 'detective', 'Dấu chân bí ẩn', 'Nâu đất rừng – xanh lá dã ngoại', '#78350f', '#15803d', '#fef3c7', '#dcfce7', '#fffdf7', ['squirrel', 'leaf', 'tree', 'star'], 'dash_dot', 'dashed', false],
  ['det_nightcode', 'detective', 'Mật thư đêm sao', 'Tím đêm huyền bí – vàng ánh sao sáng', '#4338ca', '#ca8a04', '#eef2ff', '#fef08a', '#fafaff', ['star', 'planet', 'cloud', 'book'], 'stars', 'solid', false],
  ['det_vault', 'detective', 'Hầm ngầm khoa học', 'Xám thép hiện đại – xanh cyan mật khẩu', '#334155', '#0891b2', '#f1f5f9', '#cffafe', '#ffffff', ['cube', 'box', 'robot', 'star'], 'chain_link', 'solid', false],
  ['det_goldkey', 'detective', 'Chiếc chìa khóa vàng', 'Vàng đồng sang trọng – xanh chàm nổi bật', '#a16207', '#1d4ed8', '#fefce8', '#dbeafe', '#fffef7', ['star', 'book', 'cube', 'pencil'], 'corner_star', 'solid', false],
  ['det_casefile', 'detective', 'Hồ sơ phá án Toán 3', 'Xanh xám hồ sơ – đỏ dấu đóng sắc sảo', '#475569', '#dc2626', '#f8fafc', '#fee2e2', '#ffffff', ['book', 'pencil', 'star', 'box'], 'stitch', 'dashed', false],

  // 4. Sổ tay Học thuật (10)
  ['aca_bullet', 'academic', 'Bullet Journal tối giản', 'Xanh lam trầm – xám ghi chú tinh gọn', '#0f766e', '#475569', '#f0fdfa', '#e2e8f0', '#ffffff', ['pencil', 'book', 'star', 'cube'], 'soft_shadow', 'solid', false],
  ['aca_oly', 'academic', 'Giấy ô ly tiểu học', 'Xanh mực học trò – xanh kẻ ô ly quen thuộc', '#1d4ed8', '#0284c7', '#eff6ff', '#dbeafe', '#ffffff', ['pencil', 'book', 'star', 'apple'], 'classic_notebook', 'solid', false],
  ['aca_dotgrid', 'academic', 'Lưới Dot-grid hiện đại', 'Tím than sạch sẽ – cam đánh dấu rõ nét', '#3730a3', '#ea580c', '#eef2ff', '#ffedd5', '#ffffff', ['cube', 'pencil', 'book', 'star'], 'dotted', 'dotted', false],
  ['aca_board', 'academic', 'Bảng xanh hiện đại', 'Xanh bảng lớp chuẩn – vàng phấn ấm áp', '#166534', '#ca8a04', '#ecfdf5', '#dcfce7', '#f9fefb', ['book', 'pencil', 'star', 'apple'], 'classic_notebook', 'solid', false],
  ['aca_compass', 'academic', 'Compa – Ê ke hình học', 'Xanh kỹ thuật – vàng thước kẻ chuẩn mực', '#0369a1', '#ca8a04', '#f0f9ff', '#fef08a', '#ffffff', ['cube', 'cylinder', 'sphere', 'box'], 'chamfer', 'solid', false],
  ['school', 'academic', 'Lớp 3 học thuật', 'Xanh dương năng động – vàng điểm nhấn sáng', '#1e40af', '#d97706', '#eff6ff', '#fde68a', '#ffffff', ['book', 'pencil', 'star', 'cube'], 'double_offset', 'solid', false],
  ['aca_mathnote', 'academic', 'Sổ tay Toán học', 'Xanh mực tím – bố cục gọn gàng khoa học', '#4f46e5', '#0284c7', '#eef2ff', '#dbeafe', '#ffffff', ['pencil', 'cube', 'book', 'star'], 'stitch', 'dashed', false],
  ['aca_library', 'academic', 'Thư viện tri thức', 'Nâu kệ sách cổ điển – xanh ngọc thư thái', '#92400e', '#0f766e', '#fef3c7', '#ccfbf1', '#fffdf8', ['book', 'pencil', 'apple', 'star'], 'double', 'double', false],
  ['aca_desk', 'academic', 'Góc học tập gọn gàng', 'Xanh mint sạch sẽ – xám slate hiện đại', '#0d9488', '#334155', '#f0fdfa', '#ccfbf1', '#ffffff', ['book', 'pencil', 'cube', 'star'], 'soft_round', 'solid', false],
  ['aca_highlight', 'academic', 'Bút màu ghi chú', 'Cam năng lượng – xanh lam phân mục rõ ràng', '#ea580c', '#0284c7', '#fff7ed', '#bae6fd', '#fffdf9', ['pencil', 'star', 'book', 'flower'], 'corner_pencil', 'solid', false],

  // 5. Thiên nhiên kì thú (10)
  ['forest', 'nature', 'Rừng nhiệt đới', 'Xanh rêu tươi – nâu gỗ ấm, viền dây leo lá cây', '#15803d', '#78350f', '#ecfccb', '#d9f99d', '#fcfdf8', ['squirrel', 'tree', 'leaf', 'mushroom'], 'vines', 'solid', false],
  ['ocean', 'nature', 'Đại dương sâu', 'Xanh biển sâu – cam san hô, viền sóng nước', '#0369a1', '#ea580c', '#e0f2fe', '#bae6fd', '#f8fdff', ['submarine', 'seahorse', 'starfish', 'crab'], 'wave', 'solid', false],
  ['nat_solarsys', 'nature', 'Hệ Mặt Trời kì thú', 'Chàm vũ trụ – vàng mặt trời & hành tinh', '#3730a3', '#d97706', '#eef2ff', '#fef08a', '#fafaff', ['sun', 'planet', 'star', 'rocket'], 'galaxy_band', 'solid', false],
  ['nat_pine', 'nature', 'Đồi thông sương sớm', 'Xanh thông trầm – xanh ngọc dịu nhẹ', '#166534', '#0d9488', '#ecfdf5', '#a7f3d0', '#fafefc', ['tree', 'cloud', 'leaf', 'sun'], 'double', 'double', false],
  ['nat_coral', 'nature', 'Rạn san hô nhiệt đới', 'Cam san hô tươi – xanh ngọc biển trong', '#ea580c', '#0d9488', '#ffedd5', '#99f6e4', '#fffcfa', ['starfish', 'crab', 'fish', 'seahorse'], 'sea_wave', 'solid', false],
  ['nat_waterfall', 'nature', 'Thác nước hùng vĩ', 'Xanh lam mát lành – xanh ngọc bọt nước', '#0284c7', '#0f766e', '#e0f2fe', '#ccfbf1', '#f7fdff', ['cloud', 'tree', 'leaf', 'sun'], 'wave', 'solid', false],
  ['nat_sunflower', 'nature', 'Cánh đồng hướng dương', 'Vàng hướng dương – xanh lá khỏe khoắn', '#b45309', '#65a30d', '#fef9c3', '#fde047', '#fffef5', ['flower', 'sun', 'bee', 'leaf'], 'corner_flower', 'solid', false],
  ['nat_rainbow', 'nature', 'Cầu vồng sau mưa', 'Tím sáng hài hòa – xanh trời tươi mát', '#7c3aed', '#0284c7', '#f3e8ff', '#e0f2fe', '#ffffff', ['sun', 'cloud', 'star', 'balloon'], 'cloud_puff', 'solid', false],
  ['nat_spring', 'nature', 'Sắc xuân hoa đào', 'Hồng đào trang nhã – xanh lá non dịu mắt', '#be185d', '#15803d', '#fdf2f8', '#dcfce7', '#fffcfd', ['flower', 'leaf', 'bee', 'sun'], 'spring_wreath', 'solid', false],
  ['nat_autumn', 'nature', 'Thu vàng lá phong', 'Cam đất ấm áp – vàng thu thanh lịch', '#c2410c', '#ca8a04', '#ffedd5', '#fed7aa', '#fffdf8', ['leaf', 'squirrel', 'sun', 'tree'], 'corner_leaf', 'solid', false],

  // 6. Thể thao & Trại hè (10)
  ['spt_camp6', 'sport', 'Trại hè tháng 6', 'Xanh lều trại – cam lửa trại sôi nổi', '#166534', '#ea580c', '#dcfce7', '#fed7aa', '#fafef9', ['tree', 'star', 'sun', 'kite'], 'bunting_flags', 'solid', false],
  ['spt_chess', 'sport', 'Cờ vua trí tuệ', 'Xám than chiến thuật – vàng cúp vô địch', '#1e293b', '#ca8a04', '#f1f5f9', '#fef08a', '#ffffff', ['cube', 'star', 'book', 'sphere'], 'double', 'double', false],
  ['spt_football', 'sport', 'Sân cỏ bóng đá', 'Xanh sân cỏ – xanh navy vạch sân khỏe khoắn', '#15803d', '#0f172a', '#dcfce7', '#bbf7d0', '#f9fefb', ['sphere', 'star', 'sun', 'balloon'], 'solid_bold', 'solid', false],
  ['spt_rowing', 'sport', 'Chèo thuyền vượt sóng', 'Xanh biển thể thao – cam áo phao năng động', '#0284c7', '#ea580c', '#e0f2fe', '#fed7aa', '#f8fdff', ['boat', 'sun', 'fish', 'cloud'], 'sea_wave', 'solid', false],
  ['spt_race', 'sport', 'Đường đua tốc độ', 'Đỏ thể thao – xám đường đua cá tính', '#dc2626', '#334155', '#fee2e2', '#e2e8f0', '#ffffff', ['train', 'star', 'rocket', 'sun'], 'dash_dot', 'dashed', false],
  ['spt_picnic', 'sport', 'Cắm trại dã ngoại', 'Xanh thông dã ngoại – vàng nắng ngoài trời', '#047857', '#d97706', '#ecfdf5', '#fef3c7', '#f9fefb', ['tree', 'sun', 'leaf', 'cloud'], 'fence', 'solid', false],
  ['spt_swim', 'sport', 'Bơi lội mùa hè', 'Xanh hồ bơi mát – cam phao bơi nổi bật', '#0891b2', '#f97316', '#ecfeff', '#ffedd5', '#f8feff', ['fish', 'sun', 'starfish', 'cloud'], 'wave', 'solid', false],
  ['spt_bike', 'sport', 'Đạp xe cuối tuần', 'Xanh ngọc sáng – vàng nắng mai tươi mới', '#0d9488', '#d97706', '#f0fdfa', '#fef3c7', '#f9fefe', ['sun', 'tree', 'cloud', 'flower'], 'soft_round', 'solid', false],
  ['spt_badminton', 'sport', 'Cầu lông năng động', 'Xanh dương sân đấu – xanh chanh tươi trẻ', '#1d4ed8', '#65a30d', '#eff6ff', '#ecfccb', '#ffffff', ['sphere', 'star', 'sun', 'cloud'], 'double_offset', 'solid', false],
  ['spt_kite', 'sport', 'Thả diều cuối tuần', 'Xanh trời rộng – đỏ cam cánh diều bay cao', '#0369a1', '#ea580c', '#f0f9ff', '#fed7aa', '#ffffff', ['kite', 'cloud', 'sun', 'leaf'], 'dotted', 'dotted', false],

  // 7. Nông trại & Đời sống (10)
  ['farm', 'life', 'Thu hoạch mùa màng', 'Vàng lúa chín – xanh lá mạ, viền hàng rào gỗ', '#b45309', '#65a30d', '#fef9c3', '#d9f99d', '#fffef7', ['windmill', 'chick', 'wheat', 'carrot'], 'fence', 'solid', false],
  ['lif_market', 'life', 'Siêu thị mini Toán 3', 'Xanh siêu thị – cam thẻ giá thực tế sinh động', '#0f766e', '#ea580c', '#f0fdfa', '#fed7aa', '#ffffff', ['apple', 'cheese', 'box', 'star'], 'double_offset', 'solid', false],
  ['lif_lemonade', 'life', 'Quầy nước chanh', 'Vàng chanh tươi mát – xanh bạc hà giải nhiệt', '#ca8a04', '#0d9488', '#fefce8', '#ccfbf1', '#fffef8', ['sun', 'leaf', 'star', 'flower'], 'scallop', 'solid', false],
  ['lif_bakery', 'life', 'Tiệm bánh ngọt ngào', 'Nâu caramel ấm áp – cam mật ong thân thiện', '#9a3412', '#d97706', '#ffedd5', '#fde68a', '#fffcfa', ['cheese', 'wheat', 'star', 'heart'], 'stitch', 'dashed', false],
  ['lif_orange', 'life', 'Vườn cam trĩu quả', 'Cam chín mọng – xanh vườn cây tươi khỏe', '#c2410c', '#15803d', '#ffedd5', '#dcfce7', '#fffdf8', ['apple', 'leaf', 'sun', 'bee'], 'vines', 'solid', false],
  ['lif_morning', 'life', 'Chợ quê buổi sáng', 'Nâu mộc mạc – xanh rau củ gần gũi đời sống', '#92400e', '#16a34a', '#fef3c7', '#dcfce7', '#fffdf7', ['carrot', 'apple', 'wheat', 'sun'], 'fence', 'solid', false],
  ['lif_windmill', 'life', 'Cối xay gió đồng quê', 'Xanh trời quang – đỏ cối xay nổi bật', '#0369a1', '#dc2626', '#e0f2fe', '#fecaca', '#f9fdff', ['windmill', 'cloud', 'flower', 'wheat'], 'double', 'double', false],
  ['lif_honey', 'life', 'Mật ong rừng nguyên chất', 'Vàng mật ong – nâu tổ ong ấm áp', '#b45309', '#eab308', '#fef9c3', '#fde68a', '#fffef5', ['bee', 'beehive', 'flower', 'sun'], 'corner_bee', 'solid', false],
  ['lif_kitchen', 'life', 'Bếp ăn khoa học', 'Đỏ cà chua dịu – xanh ngọc gọn gàng', '#dc2626', '#0f766e', '#fef2f2', '#ccfbf1', '#fffcfc', ['apple', 'carrot', 'cheese', 'star'], 'soft_round', 'solid', false],
  ['lif_stationery', 'life', 'Cửa hàng văn phòng phẩm', 'Xanh dương tươi – vàng bút chì quen thuộc', '#2563eb', '#ca8a04', '#eff6ff', '#fef08a', '#ffffff', ['pencil', 'book', 'box', 'cube'], 'corner_pencil', 'solid', false],

  // 8. Lịch sử & Lễ hội Việt (10)
  ['his_giong', 'history', 'Thánh Gióng vươn vai', 'Xanh tre làng Gióng – đỏ son hào khí Việt', '#166534', '#dc2626', '#ecfdf5', '#fecaca', '#fafef9', ['leaf', 'drum', 'sun', 'star'], 'double_offset', 'solid', false],
  ['his_coloa', 'history', 'Thành Cổ Loa', 'Nâu đất thành cổ – vàng đồng trống Đông Sơn', '#92400e', '#ca8a04', '#fef3c7', '#fde68a', '#fffdf6', ['drum', 'star', 'tree', 'sun'], 'double', 'double', false],
  ['his_midautumn', 'history', 'Đêm hội Trung thu', 'Đỏ đèn ông sao – vàng trăng rằm ấm áp', '#b91c1c', '#d97706', '#fef2f2', '#fef08a', '#fffdf7', ['lantern', 'star', 'drum', 'cloud'], 'midautumn_star', 'solid', false],
  ['his_tet', 'history', 'Chợ Tết quê hương', 'Đỏ son may mắn – vàng hoa mai rực rỡ', '#dc2626', '#eab308', '#fee2e2', '#fef08a', '#fffdf6', ['banhchung', 'flower', 'lantern', 'drum'], 'tet_apricot', 'solid', false],
  ['festival', 'history', 'Lễ hội Việt Nam', 'Đỏ cam dịu – vàng ấm, viền hoa mai & đèn lồng', '#c2410c', '#ca8a04', '#ffedd5', '#fed7aa', '#fffdf8', ['lantern', 'banhchung', 'drum', 'lantern'], 'lanterns', 'solid', false],
  ['his_teachers', 'history', 'Ngày hội Tri ân 20/11', 'Hồng mận trang trọng – xanh bảng lớp thân thương', '#be185d', '#0f766e', '#fce7f3', '#ccfbf1', '#fffbfd', ['flower', 'book', 'heart', 'pencil'], 'corner_flower', 'solid', false],
  ['his_children', 'history', 'Quốc tế Thiếu nhi 1/6', 'Xanh tươi trẻ – cam bóng bay rộn ràng', '#0284c7', '#ea580c', '#e0f2fe', '#fed7aa', '#f9fdff', ['balloon', 'star', 'kite', 'sun'], 'balloon_chain', 'solid', false],
  ['his_folk', 'history', 'Trò chơi dân gian', 'Nâu đất – xanh tre mộc mạc vui tươi', '#9a3412', '#15803d', '#ffedd5', '#dcfce7', '#fffdf8', ['kite', 'drum', 'leaf', 'sun'], 'bunting_flags', 'solid', false],
  ['his_ceramic', 'history', 'Gốm xanh Bát Tràng', 'Xanh lam men gốm – trắng sứ tinh tế', '#1e40af', '#0369a1', '#eff6ff', '#dbeafe', '#ffffff', ['flower', 'leaf', 'fish', 'star'], 'classic_notebook', 'solid', false],
  ['his_kite', 'history', 'Diều sáo đồng quê', 'Xanh gió đồng – vàng chiều thả diều', '#0369a1', '#ca8a04', '#e0f2fe', '#fef9c3', '#f9fdff', ['kite', 'cloud', 'wheat', 'sun'], 'corner_cloud', 'dashed', false],

  // 9. Động vật thông minh (10)
  ['ani_squirrel', 'animals', 'Sóc thám hiểm', 'Nâu hạt dẻ – xanh rêu khu rừng thông minh', '#92400e', '#4d7c0f', '#fef3c7', '#d9f99d', '#fdfdf7', ['squirrel', 'leaf', 'mushroom', 'tree'], 'corner_leaf', 'solid', false],
  ['ani_owl', 'animals', 'Cú mèo tri thức', 'Chàm đêm dịu – vàng ánh đèn đọc sách', '#3730a3', '#d97706', '#eef2ff', '#fef3c7', '#fafaff', ['book', 'star', 'tree', 'pencil'], 'double', 'double', false],
  ['ani_dolphin', 'animals', 'Cá heo thông minh', 'Xanh dương đại dương – xanh ngọc năng động', '#0284c7', '#0d9488', '#e0f2fe', '#ccfbf1', '#f7fcff', ['fish', 'starfish', 'cloud', 'sun'], 'wave', 'solid', false],
  ['ani_monkey', 'animals', 'Khỉ leo cây tinh nghịch', 'Nâu ấm – xanh tán lá rừng nhiệt đới', '#b45309', '#15803d', '#fef3c7', '#dcfce7', '#fffdf7', ['tree', 'leaf', 'apple', 'sun'], 'vines', 'solid', false],
  ['ani_panda', 'animals', 'Gấu trúc rừng tre', 'Xanh trúc thanh mát – đen trắng tinh tế', '#15803d', '#334155', '#dcfce7', '#bbf7d0', '#fbfffc', ['leaf', 'tree', 'heart', 'star'], 'vines', 'solid', false],
  ['ani_fox', 'animals', 'Cáo đỏ tinh anh', 'Cam rừng rực rỡ – xanh lá thông sâu', '#c2410c', '#15803d', '#ffedd5', '#fed7aa', '#fffcf8', ['squirrel', 'leaf', 'mushroom', 'tree'], 'zigzag', 'solid', false],
  ['ani_bee', 'animals', 'Ong vàng kiến trúc sư', 'Vàng mật ong – nâu tổ ong lục giác thông minh', '#b45309', '#ca8a04', '#fef9c3', '#fde68a', '#fffef5', ['bee', 'beehive', 'flower', 'cube'], 'corner_bee', 'solid', false],
  ['ani_turtle', 'animals', 'Rùa biển vượt sóng', 'Xanh lục biển – xanh lam dịu nhẹ', '#047857', '#0369a1', '#d1fae5', '#bae6fd', '#f7fefb', ['fish', 'seahorse', 'leaf', 'starfish'], 'sea_wave', 'solid', false],
  ['ani_cat', 'animals', 'Mèo tam thể nhanh trí', 'Cam mơ ấm áp – xanh cổ vịt thân thiện', '#c2410c', '#0f766e', '#ffedd5', '#ccfbf1', '#fffdf9', ['cat', 'fish', 'star', 'pencil'], 'soft_round', 'solid', false],
  ['ani_frog', 'animals', 'Ếch xanh bên hồ', 'Xanh lá mạ – xanh hồ nước mát mẻ', '#15803d', '#0284c7', '#dcfce7', '#bae6fd', '#f9fefb', ['frog', 'leaf', 'flower', 'fish'], 'wave', 'solid', false],

  // 10. Tối giản & Đề kiểm tra (10 mẫu viền hình học sắc nét, tối ưu máy photocopy đen trắng)
  ['bw', 'minimal', 'Tối giản tiết kiệm mực', 'Nét mảnh đen trắng, không nền, tối ưu photocopy', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['star', 'cube', 'book', 'pencil'], 'bw_simple', 'dashed', true],
  ['min_exam', 'minimal', 'Đề kiểm tra chuẩn Lớp 3', 'Khung viền sắc nét chuẩn đề kiểm tra định kì', '#0f172a', '#334155', '#ffffff', '#ffffff', '#ffffff', ['book', 'pencil', 'star', 'cube'], 'bw_exam', 'solid', true],
  ['min_geo', 'minimal', 'Viền hình học sắc nét', 'Họa tiết hình học line-art siêu rõ khi photo', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['cube', 'cylinder', 'sphere', 'box'], 'bw_geo', 'solid', true],
  ['min_classic', 'minimal', 'Khung vở truyền thống', 'Viền liền thanh mảnh, thoáng mắt cho số 4–5 chữ số', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['book', 'star', 'pencil', 'apple'], 'bw_classic', 'solid', true],
  ['min_notebook', 'minimal', 'Khung đôi báo tường', 'Viền đôi trang trọng, tiết kiệm mực in tối đa', '#111827', '#4b5563', '#ffffff', '#ffffff', '#ffffff', ['book', 'pencil', 'star', 'flower'], 'bw_notebook', 'double', true],
  ['min_pencil', 'minimal', 'Nét bút chì hình học', 'Viền bút chì line-art sạch sẽ, không bệt xám', '#1f2937', '#4b5563', '#ffffff', '#ffffff', '#ffffff', ['pencil', 'book', 'cube', 'star'], 'bw_pencil', 'solid', true],
  ['min_dots', 'minimal', 'Viền chấm tròn tối giản', 'Chấm tròn hình học đen trắng cân đối, gọn gàng', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['star', 'cube', 'sphere', 'book'], 'bw_dots', 'solid', true],
  ['min_stars', 'minimal', 'Viền ngôi sao Photocopy', 'Ngôi sao nét mảnh đen trắng cho phiếu thưởng', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['star', 'rocket', 'planet', 'robot'], 'bw_stars', 'solid', true],
  ['min_floral', 'minimal', 'Viền hoa lá nét mảnh', 'Hoa lá line-art sắc nét, học sinh có thể tự tô', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['flower', 'leaf', 'tree', 'bee'], 'bw_floral', 'solid', true],
  ['min_cutout', 'minimal', 'Nét đứt thực hành cắt dán', 'Viền nét đứt rõ ràng cho bài tập thực hành hình học', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['cube', 'box', 'star', 'pencil'], 'bw_cutout', 'dashed', true],
]

export const THEMES = Object.fromEntries(
  RAW_THEMES.map(([id, cat, name, desc, accent, secondary, soft, band, paper, deco, border, frame, lineArt]) => [
    id,
    {
      id,
      cat,
      name,
      short: name,
      desc,
      accent,
      secondary,
      soft,
      band,
      paper,
      deco,
      border,
      frame,
      lineArt,
      searchKey: normalizeVi(`${name} ${desc} ${cat}`),
    },
  ]),
)

export const THEME_IDS = RAW_THEMES.map((t) => t[0])
export const THEME_LIST = THEME_IDS.map((id) => THEMES[id])
