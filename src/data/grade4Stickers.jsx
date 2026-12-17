import React from 'react'
import { normalizeVi } from './themes'

export const G4_STICKER_CATS = [
  { id: 'all', label: 'Tất cả (60)' },
  { id: 'matter', label: 'Nước & Khí (10)' },
  { id: 'energy', label: 'Năng lượng (10)' },
  { id: 'bio', label: 'Sinh vật (10)' },
  { id: 'fungi', label: 'Thế giới Nấm (10)' },
  { id: 'health', label: 'Sức khỏe (10)' },
  { id: 'lab', label: 'Phòng Lab & Huy hiệu (10)' },
]

// 60 Sticker SVG Khoa học 4 – KNTT (nền trong suốt 100%, không có khung trắng bao quanh)
const RAW_G4_STICKERS = [
  // 1. Nước, Không khí & Thời tiết (10)
  ['kh4s_drop', 'matter', 'Giọt nước sạch', 'giot nuoc sach tinh khiet'],
  ['kh4s_ice', 'matter', 'Khối nước đá', 'nuoc da the ran dong dac'],
  ['kh4s_raincloud', 'matter', 'Đám mây mưa', 'dam may mua tuan hoan'],
  ['kh4s_faucet', 'matter', 'Vòi nước tiết kiệm', 'voi nuoc tiet kiem bao ve'],
  ['kh4s_pinwheel', 'matter', 'Chong chóng gió', 'chong chong gio khong khi'],
  ['kh4s_syringe', 'matter', 'Bơm tiêm thí nghiệm', 'bom tiem nen khong khi'],
  ['kh4s_filter', 'matter', 'Bình lọc nước tự chế', 'binh loc nuoc sach cat soi'],
  ['kh4s_cyclone', 'matter', 'Cơn bão xoáy mini', 'bao xoay gio cap bao'],
  ['kh4s_airtree', 'matter', 'Cây xanh lọc khí', 'cay xanh loc khong khi oxi'],
  ['kh4s_candle', 'matter', 'Ngọn nến đang cháy', 'ngon nen duy tri su chay'],

  // 2. Ánh sáng, Âm thanh & Nhiệt (10)
  ['kh4s_sun', 'energy', 'Mặt Trời tỏa sáng', 'mat troi anh sang nang luong'],
  ['kh4s_flashlight', 'energy', 'Đèn pin chiếu tia thẳng', 'den pin tia sang truyen thang'],
  ['kh4s_desklamp', 'energy', 'Đèn học bảo vệ mắt', 'den hoc bao ve mat can thi'],
  ['kh4s_drum', 'energy', 'Chiếc trống rung động', 'trong am thanh rung dong'],
  ['kh4s_guitar', 'energy', 'Đàn ghi-ta', 'dan ghi ta day dan am thanh'],
  ['kh4s_flute', 'energy', 'Sáo trúc', 'sao truc thoi sao am thanh'],
  ['kh4s_speaker', 'energy', 'Loa sóng âm', 'loa song am tieng on'],
  ['kh4s_thermo', 'energy', 'Nhiệt kế đo độ C', 'nhiet ke do nhiet do c'],
  ['kh4s_pot', 'energy', 'Nồi nấu ăn', 'noi nau an dan nhiet tot'],
  ['kh4s_thermos', 'energy', 'Bình giữ nhiệt', 'binh giu nhiet cach nhiet'],

  // 3. Thực vật, Động vật & Chuỗi thức ăn (10)
  ['kh4s_sprout', 'bio', 'Chậu cây đậu nảy mầm', 'chau cay dau nay mam thuc vat'],
  ['kh4s_leaf', 'bio', 'Chiếc lá quang hợp', 'la cay quang hop oxi'],
  ['kh4s_sunflower', 'bio', 'Hoa hướng dương', 'hoa huong duong anh sang'],
  ['kh4s_rice', 'bio', 'Cây lúa', 'cay lua chuoi thuc an'],
  ['kh4s_grasshopper', 'bio', 'Con châu chấu', 'chau chau con trung chuoi thuc an'],
  ['kh4s_frog', 'bio', 'Con ếch xanh', 'con ech xanh dong vat'],
  ['kh4s_bird', 'bio', 'Con chim sâu', 'chim sau bat sau'],
  ['kh4s_fish', 'bio', 'Con cá vàng', 'con ca vang moi truong nuoc'],
  ['kh4s_cow', 'bio', 'Con bò sữa', 'con bo sua an co'],
  ['kh4s_rabbit', 'bio', 'Chú thỏ', 'chu tho dong vat an co'],

  // 4. Thế giới Nấm (10)
  ['kh4s_straw_mush', 'fungi', 'Nấm rơm', 'nam rom nam an'],
  ['kh4s_shiitake', 'fungi', 'Nấm hương', 'nam huong dong co'],
  ['kh4s_enoki', 'fungi', 'Nấm kim châm', 'nam kim cham'],
  ['kh4s_woodear', 'fungi', 'Nấm tai mèo', 'nam tai meo moc nhi'],
  ['kh4s_reishi', 'fungi', 'Nấm linh chi', 'nam linh chi duoc lieu'],
  ['kh4s_poison_mush', 'fungi', 'Nấm độc đỏ chấm trắng', 'nam doc canh bao nguy hiem'],
  ['kh4s_bread', 'fungi', 'Ổ bánh mì nở (nấm men)', 'banh mi no nam men len men'],
  ['kh4s_mold_bread', 'fungi', 'Lát bánh mì mốc', 'banh mi moc nam moc hong'],
  ['kh4s_fridge', 'fungi', 'Tủ lạnh bảo quản', 'tu lanh bao quan thuc pham'],
  ['kh4s_loupe', 'fungi', 'Kính lúp soi nấm', 'kinh lup quan sat nam'],

  // 5. Dinh dưỡng, Sức khỏe & An toàn (10)
  ['kh4s_ricebowl', 'health', 'Bát cơm (bột đường)', 'bat com chat bot duong'],
  ['kh4s_protein', 'health', 'Thịt, cá, trứng (đạm)', 'thit ca trung chat dam'],
  ['kh4s_veggies', 'health', 'Đĩa rau củ quả (vitamin)', 'rau cu qua vitamin chat khoang'],
  ['kh4s_milk', 'health', 'Hộp sữa tươi', 'hop sua tuoi dinh duong'],
  ['kh4s_waterbottle', 'health', 'Chai nước lọc', 'chai nuoc loc uong du nuoc'],
  ['kh4s_lifebuoy', 'health', 'Phao bơi phòng đuối nước', 'phao boi phong tranh duoi nuoc'],
  ['kh4s_noswim', 'health', 'Biển báo cấm bơi nước sâu', 'bien bao cam boi nuoc sau an toan'],
  ['kh4s_exercise', 'health', 'Bạn nhỏ tập thể dục', 'tap the duc van dong suc khoe'],
  ['kh4s_scale', 'health', 'Chiếc cân sức khỏe', 'can suc khoe can nang'],
  ['kh4s_height', 'health', 'Thước đo chiều cao', 'thuoc do chieu cao phat trien'],

  // 6. Phòng Thí nghiệm & Huy hiệu Khoa học (10)
  ['kh4s_testtube', 'lab', 'Ống nghiệm', 'ong nghiem phong lab thi nghiem'],
  ['kh4s_flask', 'lab', 'Bình tam giác', 'binh tam giac thi nghiem hoa hoc'],
  ['kh4s_microscope', 'lab', 'Kính hiển vi', 'kinh hien vi phong thi nghiem'],
  ['kh4s_goggles', 'lab', 'Kính bảo hộ', 'kinh bao ho an toan thi nghiem'],
  ['kh4s_clipboard', 'lab', 'Bảng kẹp ghi chép', 'bang kep ghi chep nhat ki'],
  ['kh4s_badge_sci', 'lab', 'Huy hiệu "Nhà Khoa học nhí"', 'huy hieu nha khoa hoc nhi'],
  ['kh4s_badge_green', 'lab', 'Huy hiệu "Chiến binh Xanh"', 'huy hieu chien binh xanh moi truong'],
  ['kh4s_stamp_lab', 'lab', 'Tem "Thí nghiệm chuẩn!"', 'tem thi nghiem chuan khen thuong'],
  ['kh4s_stamp_exp', 'lab', 'Tem "Giải thích rất hay!"', 'tem giai thich rat hay'],
  ['kh4s_trophy', 'lab', 'Cúp Vàng Khoa học 4', 'cup vang khoa hoc 4'],
]

export const G4_STICKERS = RAW_G4_STICKERS.map(([id, cat, label, kw]) => ({
  id,
  cat,
  label,
  searchKey: normalizeVi(`${label} ${kw} ${cat}`),
}))

export const G4_STICKER_MAP = Object.fromEntries(G4_STICKERS.map((s) => [s.id, s]))

function renderGlyph(id, la) {
  const s = (c) => (la ? '#000' : c)
  const f = (c) => (la ? '#fff' : c)

  switch (id) {
    // 1. NƯỚC, KHÔNG KHÍ & THỜI TIẾT
    case 'kh4s_drop':
      return (<><path d="M32 6C32 6 12 28 12 40a20 20 0 0 0 40 0C52 28 32 6 32 6z" fill={f('#38bdf8')} stroke={s('#0369a1')} strokeWidth="2.5" /><path d="M22 40a9 9 0 0 0 9 9" fill="none" stroke={s('#fff')} strokeWidth="2.5" strokeLinecap="round" /></>)
    case 'kh4s_ice':
      return (<><rect x="10" y="14" width="28" height="28" rx="5" fill={f('#bae6fd')} stroke={s('#0284c7')} strokeWidth="2.4" /><rect x="26" y="24" width="28" height="28" rx="5" fill={f('#7dd3fc')} stroke={s('#0369a1')} strokeWidth="2.4" /><path d="M16 21h9M33 31h8" stroke={s('#fff')} strokeWidth="2.2" strokeLinecap="round" /></>)
    case 'kh4s_raincloud':
      return (<><path d="M18 36c-7 0-12-5-12-11s5-11 12-11c2-7 9-12 17-12 9 0 16 6 17 14 6 1 10 5 10 10 0 6-5 10-12 10H18z" fill={f('#cbd5e1')} stroke={s('#475569')} strokeWidth="2.2" /><path d="M20 42l-4 12M32 42l-4 14M44 42l-4 12" stroke={s('#0284c7')} strokeWidth="2.8" strokeLinecap="round" /></>)
    case 'kh4s_faucet':
      return (<><path d="M10 26h26c8 0 12 4 12 10v6h-8v-5c0-2-2-3-5-3H10z" fill={f('#94a3b8')} stroke={s('#334155')} strokeWidth="2.2" /><path d="M20 14h16M28 14v12" stroke={s('#0284c7')} strokeWidth="3.2" strokeLinecap="round" /><path d="M44 46c0 5-4 8-4 10a4 4 0 0 0 8 0c0-2-4-5-4-10z" fill={f('#38bdf8')} stroke={s('#0369a1')} strokeWidth="1.8" /></>)
    case 'kh4s_pinwheel':
      return (<><line x1="32" y1="30" x2="32" y2="60" stroke={s('#78350f')} strokeWidth="3.2" strokeLinecap="round" /><path d="M32 30L32 8L46 20z" fill={f('#ef4444')} stroke={s('#991b1b')} strokeWidth="1.8" /><path d="M32 30L54 30L42 44z" fill={f('#f59e0b')} stroke={s('#b45309')} strokeWidth="1.8" /><path d="M32 30L32 52L18 40z" fill={f('#10b981')} stroke={s('#047857')} strokeWidth="1.8" /><path d="M32 30L10 30L22 16z" fill={f('#0ea5e9')} stroke={s('#0369a1')} strokeWidth="1.8" /><circle cx="32" cy="30" r="4" fill={f('#fff')} stroke={s('#334155')} strokeWidth="2" /></>)
    case 'kh4s_syringe':
      return (<g transform="rotate(-35 32 32)"><rect x="24" y="14" width="16" height="30" rx="2" fill={f('#e0f2fe')} stroke={s('#0369a1')} strokeWidth="2.2" /><line x1="32" y1="4" x2="32" y2="14" stroke={s('#475569')} strokeWidth="2.5" /><line x1="25" y1="54" x2="39" y2="54" stroke={s('#0284c7')} strokeWidth="3" strokeLinecap="round" /><line x1="32" y1="44" x2="32" y2="54" stroke={s('#0284c7')} strokeWidth="2.5" /><path d="M24 22h6M24 28h6M24 34h6" stroke={s('#0369a1')} strokeWidth="1.6" /></g>)
    case 'kh4s_filter':
      return (<><polygon points="16,8 48,8 38,34 26,34" fill={f('#e0f2fe')} stroke={s('#0369a1')} strokeWidth="2.2" /><path d="M18 14h28l-2 6H20z" fill={f('#94a3b8')} /><path d="M21 20h22l-2 6H23z" fill={f('#fde68a')} /><path d="M24 26h16l-2 6H26z" fill={f('#fff')} /><rect x="18" y="38" width="28" height="20" rx="3" fill={f('#bae6fd')} stroke={s('#0369a1')} strokeWidth="2.2" /><path d="M32 34v6" stroke={s('#0284c7')} strokeWidth="2.5" strokeDasharray="2 2" /></>)
    case 'kh4s_cyclone':
      return (<><path d="M32 32m-22 0a22 22 0 1 1 38-14" fill="none" stroke={s('#0284c7')} strokeWidth="3.5" strokeLinecap="round" /><path d="M32 32m-14 0a14 14 0 1 0 24 10" fill="none" stroke={s('#0891b2')} strokeWidth="3.2" strokeLinecap="round" /><circle cx="32" cy="32" r="5" fill={f('#38bdf8')} stroke={s('#0369a1')} strokeWidth="2" /></>)
    case 'kh4s_airtree':
      return (<><rect x="28" y="40" width="8" height="18" rx="2" fill={f('#92400e')} stroke={s('#78350f')} strokeWidth="2" /><circle cx="32" cy="26" r="16" fill={f('#4ade80')} stroke={s('#15803d')} strokeWidth="2.2" /><circle cx="21" cy="32" r="10" fill={f('#22c55e')} stroke={s('#15803d')} strokeWidth="2" /><circle cx="43" cy="32" r="10" fill={f('#22c55e')} stroke={s('#15803d')} strokeWidth="2" /><text x="32" y="30" textAnchor="middle" fontSize="11" fontWeight="800" fill={s('#064e3b')}>O₂</text></>)
    case 'kh4s_candle':
      return (<><rect x="23" y="28" width="18" height="30" rx="3" fill={f('#fef3c7')} stroke={s('#b45309')} strokeWidth="2.2" /><path d="M32 6C32 6 24 16 24 21a8 8 0 0 0 16 0C40 16 32 6 32 6z" fill={f('#f97316')} stroke={s('#c2410c')} strokeWidth="2" /><path d="M32 13c0 0-3 4-3 7a3 3 0 0 0 6 0c0-3-3-7-3-7z" fill={f('#fde047')} /></>)

    // 2. ÁNH SÁNG, ÂM THANH & NHIỆT
    case 'kh4s_sun':
      return (<><circle cx="32" cy="32" r="14" fill={f('#fde047')} stroke={s('#ca8a04')} strokeWidth="2.4" />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const r = (a * Math.PI) / 180; return <line key={a} x1={32 + Math.cos(r) * 18} y1={32 + Math.sin(r) * 18} x2={32 + Math.cos(r) * 26} y2={32 + Math.sin(r) * 26} stroke={s('#f59e0b')} strokeWidth="2.8" strokeLinecap="round" /> })}</>)
    case 'kh4s_flashlight':
      return (<><rect x="8" y="24" width="24" height="16" rx="3" fill={f('#38bdf8')} stroke={s('#0369a1')} strokeWidth="2.2" /><polygon points="32,22 40,18 40,46 32,42" fill={f('#0284c7')} stroke={s('#0369a1')} strokeWidth="2" /><path d="M44 22l14-6M44 32h16M44 42l14 6" stroke={s('#f59e0b')} strokeWidth="2.8" strokeLinecap="round" /></>)
    case 'kh4s_desklamp':
      return (<><path d="M16 56h28" stroke={s('#334155')} strokeWidth="4" strokeLinecap="round" /><path d="M24 56L18 32L36 16" fill="none" stroke={s('#475569')} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><path d="M30 12l16 14-14 6-8-14z" fill={f('#0d9488')} stroke={s('#115e59')} strokeWidth="2" /><path d="M40 30l8 10M34 34l4 10" stroke={s('#f59e0b')} strokeWidth="2.2" strokeLinecap="round" /></>)
    case 'kh4s_drum':
      return (<><ellipse cx="32" cy="22" rx="22" ry="9" fill={f('#fef3c7')} stroke={s('#b45309')} strokeWidth="2.2" /><path d="M10 22v22c0 5 10 9 22 9s22-4 22-9V22" fill={f('#ef4444')} stroke={s('#991b1b')} strokeWidth="2.2" /><path d="M14 28l9 18 9-18 9 18 9-18" fill="none" stroke={s('#fef08a')} strokeWidth="2" /><line x1="16" y1="8" x2="32" y2="20" stroke={s('#78350f')} strokeWidth="2.6" strokeLinecap="round" /><circle cx="32" cy="20" r="3" fill={f('#fbbf24')} /></>)
    case 'kh4s_guitar':
      return (<g transform="rotate(-35 32 32)"><rect x="29" y="4" width="6" height="24" fill={f('#92400e')} stroke={s('#451a03')} strokeWidth="1.8" /><circle cx="32" cy="36" r="10" fill={f('#f59e0b')} stroke={s('#92400e')} strokeWidth="2.2" /><circle cx="32" cy="48" r="13" fill={f('#f59e0b')} stroke={s('#92400e')} strokeWidth="2.2" /><circle cx="32" cy="42" r="4" fill={f('#451a03')} /></g>)
    case 'kh4s_flute':
      return (<g transform="rotate(-25 32 32)"><rect x="6" y="28" width="52" height="9" rx="4" fill={f('#fde047')} stroke={s('#a16207')} strokeWidth="2.2" /><circle cx="22" cy="32.5" r="1.8" fill={s('#78350f')} /><circle cx="30" cy="32.5" r="1.8" fill={s('#78350f')} /><circle cx="38" cy="32.5" r="1.8" fill={s('#78350f')} /><circle cx="46" cy="32.5" r="1.8" fill={s('#78350f')} /></g>)
    case 'kh4s_speaker':
      return (<><polygon points="10,24 22,24 36,12 36,52 22,40 10,40" fill={f('#38bdf8')} stroke={s('#0369a1')} strokeWidth="2.4" strokeLinejoin="round" /><path d="M43 22a14 14 0 0 1 0 20M50 15a22 22 0 0 1 0 34" fill="none" stroke={s('#0891b2')} strokeWidth="2.8" strokeLinecap="round" /></>)
    case 'kh4s_thermo':
      return (<><rect x="26" y="8" width="12" height="36" rx="6" fill={f('#fff')} stroke={s('#334155')} strokeWidth="2.4" /><circle cx="32" cy="48" r="10" fill={f('#ef4444')} stroke={s('#334155')} strokeWidth="2.4" /><rect x="29" y="20" width="6" height="24" fill={f('#ef4444')} /><path d="M40 16h5M40 24h4M40 32h5" stroke={s('#334155')} strokeWidth="2" /></>)
    case 'kh4s_pot':
      return (<><rect x="14" y="26" width="36" height="24" rx="4" fill={f('#cbd5e1')} stroke={s('#334155')} strokeWidth="2.4" /><path d="M10 26h44M26 18h12v8H26z" fill={f('#94a3b8')} stroke={s('#334155')} strokeWidth="2.2" /><path d="M8 32h6M50 32h6" stroke={s('#ea580c')} strokeWidth="3.5" strokeLinecap="round" /></>)
    case 'kh4s_thermos':
      return (<><rect x="20" y="16" width="24" height="40" rx="5" fill={f('#0891b2')} stroke={s('#164e63')} strokeWidth="2.4" /><rect x="22" y="8" width="20" height="9" rx="3" fill={f('#cbd5e1')} stroke={s('#334155')} strokeWidth="2.2" /><line x1="20" y1="30" x2="44" y2="30" stroke={s('#cffafe')} strokeWidth="2.5" /></>)

    // 3. THỰC VẬT, ĐỘNG VẬT & CHUỖI THỨC ĂN
    case 'kh4s_sprout':
      return (<><polygon points="18,38 46,38 42,56 22,56" fill={f('#ea580c')} stroke={s('#9a3412')} strokeWidth="2.2" /><path d="M32 38V20" stroke={s('#15803d')} strokeWidth="3" /><path d="M32 24C20 24 16 14 24 12c6-1 8 6 8 12z" fill={f('#4ade80')} stroke={s('#15803d')} strokeWidth="2" /><path d="M32 22C44 22 48 12 40 10c-6-1-8 6-8 12z" fill={f('#22c55e')} stroke={s('#15803d')} strokeWidth="2" /></>)
    case 'kh4s_leaf':
      return (<><path d="M12 52C12 24 28 10 52 10c0 24-14 42-40 42z" fill={f('#4ade80')} stroke={s('#15803d')} strokeWidth="2.4" /><path d="M12 52L46 18M24 40l-4-10M34 30l-4-9M28 36l10 3" stroke={s('#15803d')} strokeWidth="2" strokeLinecap="round" /></>)
    case 'kh4s_sunflower':
      return (<><line x1="32" y1="36" x2="32" y2="58" stroke={s('#15803d')} strokeWidth="3.5" strokeLinecap="round" />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <ellipse key={a} cx="32" cy="12" rx="5" ry="9" fill={f('#facc15')} stroke={s('#ca8a04')} strokeWidth="1.6" transform={`rotate(${a} 32 26)`} />)}<circle cx="32" cy="26" r="9" fill={f('#78350f')} stroke={s('#451a03')} strokeWidth="2" /></>)
    case 'kh4s_rice':
      return (<><path d="M24 58Q24 26 44 10" fill="none" stroke={s('#ca8a04')} strokeWidth="2.8" strokeLinecap="round" />{[16, 24, 32, 40].map((y, i) => <React.Fragment key={y}><ellipse cx={42 - i * 4} cy={y} rx="5" ry="2.5" fill={f('#fde047')} stroke={s('#a16207')} strokeWidth="1.4" transform={`rotate(-30 ${42 - i * 4} ${y})`} /><ellipse cx={34 - i * 3} cy={y + 4} rx="5" ry="2.5" fill={f('#fde047')} stroke={s('#a16207')} strokeWidth="1.4" transform={`rotate(30 ${34 - i * 3} ${y + 4})`} /></React.Fragment>)}</>)
    case 'kh4s_grasshopper':
      return (<><ellipse cx="34" cy="36" rx="18" ry="8" fill={f('#84cc16')} stroke={s('#3f6212')} strokeWidth="2.2" /><circle cx="16" cy="32" r="6" fill={f('#65a30d')} stroke={s('#3f6212')} strokeWidth="2" /><path d="M13 26L8 16M17 26L15 16M36 32L48 18L56 44M26 42l-4 10M36 42l4 10" fill="none" stroke={s('#3f6212')} strokeWidth="2.2" strokeLinecap="round" /></>)
    case 'kh4s_frog':
      return (<><ellipse cx="32" cy="40" rx="20" ry="14" fill={f('#4ade80')} stroke={s('#15803d')} strokeWidth="2.4" /><circle cx="22" cy="24" r="6" fill={f('#4ade80')} stroke={s('#15803d')} strokeWidth="2" /><circle cx="42" cy="24" r="6" fill={f('#4ade80')} stroke={s('#15803d')} strokeWidth="2" /><circle cx="22" cy="24" r="2.2" fill="#000" /><circle cx="42" cy="24" r="2.2" fill="#000" /><path d="M22 42q10 6 20 0" fill="none" stroke={s('#15803d')} strokeWidth="2.2" strokeLinecap="round" /></>)
    case 'kh4s_bird':
      return (<><ellipse cx="32" cy="36" rx="16" ry="12" fill={f('#38bdf8')} stroke={s('#0369a1')} strokeWidth="2.2" /><circle cx="20" cy="24" r="8" fill={f('#38bdf8')} stroke={s('#0369a1')} strokeWidth="2.2" /><polygon points="12,24 5,27 12,30" fill={f('#f59e0b')} stroke={s('#b45309')} strokeWidth="1.6" /><polygon points="48,34 58,28 54,40" fill={f('#0284c7')} stroke={s('#0369a1')} strokeWidth="1.8" /><circle cx="18" cy="23" r="1.8" fill="#000" /></>)
    case 'kh4s_fish':
      return (<><ellipse cx="28" cy="32" rx="18" ry="12" fill={f('#fb923c')} stroke={s('#c2410c')} strokeWidth="2.2" /><polygon points="44,32 58,20 58,44" fill={f('#fdba74')} stroke={s('#c2410c')} strokeWidth="2.2" /><circle cx="18" cy="29" r="2.2" fill="#000" /><path d="M26 26q4 6 0 12" fill="none" stroke={s('#c2410c')} strokeWidth="1.8" /></>)
    case 'kh4s_cow':
      return (<><rect x="16" y="24" width="32" height="22" rx="8" fill={f('#fff')} stroke={s('#334155')} strokeWidth="2.2" /><circle cx="26" cy="34" r="5" fill={s('#334155')} /><circle cx="40" cy="30" r="4" fill={s('#334155')} /><rect x="10" y="16" width="16" height="14" rx="5" fill={f('#fff')} stroke={s('#334155')} strokeWidth="2.2" /><path d="M20 46v10M28 46v10M40 46v10M46 46v10" stroke={s('#334155')} strokeWidth="2.8" strokeLinecap="round" /></>)
    case 'kh4s_rabbit':
      return (<><ellipse cx="32" cy="40" rx="16" ry="14" fill={f('#fef3c7')} stroke={s('#92400e')} strokeWidth="2.2" /><ellipse cx="24" cy="18" rx="4.5" ry="12" fill={f('#fef3c7')} stroke={s('#92400e')} strokeWidth="2" /><ellipse cx="40" cy="18" rx="4.5" ry="12" fill={f('#fef3c7')} stroke={s('#92400e')} strokeWidth="2" /><circle cx="26" cy="38" r="2" fill="#000" /><circle cx="38" cy="38" r="2" fill="#000" /><circle cx="32" cy="42" r="2" fill={s('#f43f5e')} /></>)

    // 4. THẾ GIỚI NẤM
    case 'kh4s_straw_mush':
      return (<><path d="M24 32v22h16V32z" fill={f('#fef3c7')} stroke={s('#92400e')} strokeWidth="2.2" /><path d="M14 34C14 14 22 8 32 8s18 6 18 26z" fill={f('#d6d3d1')} stroke={s('#57534e')} strokeWidth="2.2" /></>)
    case 'kh4s_shiitake':
      return (<><rect x="26" y="34" width="12" height="22" rx="3" fill={f('#fef3c7')} stroke={s('#78350f')} strokeWidth="2.2" /><path d="M8 34C8 18 18 12 32 12s24 6 24 22Q32 28 8 34z" fill={f('#92400e')} stroke={s('#451a03')} strokeWidth="2.2" /><path d="M26 20l12 6M38 20l-12 6" stroke={s('#fde68a')} strokeWidth="1.8" /></>)
    case 'kh4s_enoki':
      return (<><path d="M22 56V26M32 56V20M42 56V28" stroke={s('#a16207')} strokeWidth="3.5" strokeLinecap="round" /><circle cx="22" cy="22" r="6" fill={f('#fef9c3')} stroke={s('#a16207')} strokeWidth="2" /><circle cx="32" cy="16" r="6.5" fill={f('#fef9c3')} stroke={s('#a16207')} strokeWidth="2" /><circle cx="42" cy="24" r="6" fill={f('#fef9c3')} stroke={s('#a16207')} strokeWidth="2" /></>)
    case 'kh4s_woodear':
      return (<><path d="M14 44C8 30 16 14 32 14c16 0 24 14 18 28-6 12-30 14-36 2z" fill={f('#57534e')} stroke={s('#292524')} strokeWidth="2.4" /><path d="M22 36c2-8 10-12 18-10" fill="none" stroke={s('#a8a29e')} strokeWidth="2" strokeLinecap="round" /></>)
    case 'kh4s_reishi':
      return (<><path d="M32 56V32" stroke={s('#7f1d1d')} strokeWidth="5" strokeLinecap="round" /><path d="M10 34C10 18 20 14 32 14s22 4 22 20c-8 4-36 4-44 0z" fill={f('#b91c1c')} stroke={s('#7f1d1d')} strokeWidth="2.2" /><path d="M16 26q16-6 32 0" fill="none" stroke={s('#fde047')} strokeWidth="2.2" /></>)
    case 'kh4s_poison_mush':
      return (<><rect x="26" y="34" width="12" height="22" rx="3" fill={f('#fff')} stroke={s('#334155')} strokeWidth="2.2" /><path d="M10 34C10 16 20 10 32 10s22 6 22 24z" fill={f('#ef4444')} stroke={s('#991b1b')} strokeWidth="2.2" /><circle cx="22" cy="22" r="3" fill="#fff" /><circle cx="36" cy="18" r="2.8" fill="#fff" /><circle cx="44" cy="26" r="2.5" fill="#fff" /><polygon points="50,40 60,58 40,58" fill={f('#fde047')} stroke={s('#b91c1c')} strokeWidth="2" /><text x="50" y="55" textAnchor="middle" fontSize="11" fontWeight="900" fill={s('#b91c1c')}>!</text></>)
    case 'kh4s_bread':
      return (<><path d="M10 40C10 22 20 16 32 16s22 6 22 24v8H10z" fill={f('#f59e0b')} stroke={s('#92400e')} strokeWidth="2.4" /><path d="M22 22l-4 10M34 20l-4 10M44 24l-4 10" stroke={s('#fef3c7')} strokeWidth="2.4" strokeLinecap="round" /></>)
    case 'kh4s_mold_bread':
      return (<><path d="M16 14h32a6 6 0 0 1 4 10v28H12V24a6 6 0 0 1 4-10z" fill={f('#fde68a')} stroke={s('#92400e')} strokeWidth="2.2" /><circle cx="26" cy="28" r="5" fill={f('#4d7c0f')} stroke={s('#365314')} strokeWidth="1.5" /><circle cx="38" cy="36" r="6" fill={f('#3f6212')} stroke={s('#1a2e05')} strokeWidth="1.5" /><circle cx="24" cy="42" r="3.5" fill={f('#65a30d')} /></>)
    case 'kh4s_fridge':
      return (<><rect x="16" y="8" width="32" height="48" rx="4" fill={f('#e0f2fe')} stroke={s('#0369a1')} strokeWidth="2.4" /><line x1="16" y1="26" x2="48" y2="26" stroke={s('#0369a1')} strokeWidth="2.2" /><line x1="22" y1="15" x2="22" y2="22" stroke={s('#0284c7')} strokeWidth="2.8" strokeLinecap="round" /><line x1="22" y1="32" x2="22" y2="42" stroke={s('#0284c7')} strokeWidth="2.8" strokeLinecap="round" /></>)
    case 'kh4s_loupe':
      return (<><circle cx="28" cy="26" r="16" fill={f('#e0f2fe')} stroke={s('#0f766e')} strokeWidth="3.2" /><line x1="40" y1="38" x2="56" y2="54" stroke={s('#0f766e')} strokeWidth="5" strokeLinecap="round" /><path d="M22 20a8 8 0 0 1 8-4" fill="none" stroke={s('#fff')} strokeWidth="2.4" strokeLinecap="round" /></>)

    // 5. DINH DƯỠNG, SỨC KHỎE & AN TOÀN
    case 'kh4s_ricebowl':
      return (<><path d="M12 34c0-10 9-16 20-16s20 6 20 16z" fill={f('#fff')} stroke={s('#64748b')} strokeWidth="2.2" /><path d="M8 34h48c0 12-10 20-24 20S8 46 8 34z" fill={f('#38bdf8')} stroke={s('#0369a1')} strokeWidth="2.4" /><line x1="36" y1="10" x2="54" y2="24" stroke={s('#92400e')} strokeWidth="2.5" strokeLinecap="round" /></>)
    case 'kh4s_protein':
      return (<><ellipse cx="26" cy="34" rx="16" ry="12" fill={f('#fb7185')} stroke={s('#be123c')} strokeWidth="2.2" /><ellipse cx="46" cy="24" rx="8" ry="11" fill={f('#fff')} stroke={s('#d97706')} strokeWidth="2" /><circle cx="46" cy="26" r="4.5" fill={f('#facc15')} /></>)
    case 'kh4s_veggies':
      return (<><ellipse cx="32" cy="44" rx="24" ry="10" fill={f('#dcfce7')} stroke={s('#16a34a')} strokeWidth="2.2" /><circle cx="22" cy="34" r="8" fill={f('#ef4444')} stroke={s('#991b1b')} strokeWidth="1.8" /><circle cx="38" cy="32" r="9" fill={f('#22c55e')} stroke={s('#15803d')} strokeWidth="1.8" /><polygon points="30,38 48,38 39,22" fill={f('#f97316')} stroke={s('#c2410c')} strokeWidth="1.8" /></>)
    case 'kh4s_milk':
      return (<><polygon points="20,16 32,8 44,16 44,54 20,54" fill={f('#fff')} stroke={s('#0284c7')} strokeWidth="2.4" strokeLinejoin="round" /><rect x="20" y="28" width="24" height="14" fill={f('#bae6fd')} /><text x="32" y="39" textAnchor="middle" fontSize="9" fontWeight="800" fill={s('#0369a1')}>SỮA</text></>)
    case 'kh4s_waterbottle':
      return (<><rect x="25" y="8" width="14" height="7" rx="2" fill={f('#0284c7')} stroke={s('#0369a1')} strokeWidth="2" /><rect x="20" y="15" width="24" height="41" rx="6" fill={f('#e0f2fe')} stroke={s('#0284c7')} strokeWidth="2.4" /><rect x="20" y="28" width="24" height="14" fill={f('#7dd3fc')} /></>)
    case 'kh4s_lifebuoy':
      return (<><circle cx="32" cy="32" r="22" fill={f('#fff')} stroke={s('#ea580c')} strokeWidth="4" /><circle cx="32" cy="32" r="10" fill="none" stroke={s('#ea580c')} strokeWidth="3" /><path d="M25 11h14M25 53h14M11 25v14M53 25v14" stroke={s('#ea580c')} strokeWidth="6" /></>)
    case 'kh4s_noswim':
      return (<><circle cx="32" cy="32" r="24" fill={f('#fff')} stroke={s('#dc2626')} strokeWidth="4.5" /><path d="M16 40q8-5 16 0t16 0" fill="none" stroke={s('#0284c7')} strokeWidth="2.5" /><circle cx="32" cy="24" r="4" fill={s('#0f172a')} /><line x1="15" y1="15" x2="49" y2="49" stroke={s('#dc2626')} strokeWidth="4.5" /></>)
    case 'kh4s_exercise':
      return (<><circle cx="32" cy="14" r="6" fill={f('#fed7aa')} stroke={s('#9a3412')} strokeWidth="2" /><path d="M32 20v18M16 26l16 4 16-4M32 38l-10 16M32 38l10 16" stroke={s('#059669')} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></>)
    case 'kh4s_scale':
      return (<><rect x="12" y="14" width="40" height="40" rx="8" fill={f('#ccfbf1')} stroke={s('#0f766e')} strokeWidth="2.4" /><path d="M22 28a10 10 0 0 1 20 0z" fill={f('#fff')} stroke={s('#0f766e')} strokeWidth="2" /><line x1="32" y1="28" x2="36" y2="21" stroke={s('#dc2626')} strokeWidth="2.2" /></>)
    case 'kh4s_height':
      return (<><rect x="22" y="6" width="20" height="52" rx="3" fill={f('#fef08a')} stroke={s('#ca8a04')} strokeWidth="2.4" />{[14, 22, 30, 38, 46].map((y) => <line key={y} x1="22" y1={y} x2="32" y2={y} stroke={s('#a16207')} strokeWidth="2" />)}</>)

    // 6. PHÒNG THÍ NGHIỆM & HUY HIỆU KHOA HỌC
    case 'kh4s_testtube':
      return (<g transform="rotate(20 32 32)"><path d="M24 10h16v34a8 8 0 0 1-16 0z" fill={f('#e0f2fe')} stroke={s('#0369a1')} strokeWidth="2.4" /><path d="M24 30h16v14a8 8 0 0 1-16 0z" fill={f('#10b981')} /><line x1="20" y1="10" x2="44" y2="10" stroke={s('#0369a1')} strokeWidth="3" strokeLinecap="round" /></g>)
    case 'kh4s_flask':
      return (<><path d="M24 10h16v12l14 28a4 4 0 0 1-3.5 6H13.5A4 4 0 0 1 10 50l14-28z" fill={f('#ecfdf5')} stroke={s('#059669')} strokeWidth="2.4" /><path d="M16 42h32l5 10H11z" fill={f('#34d399')} /><circle cx="28" cy="36" r="2.5" fill={f('#fff')} /><circle cx="36" cy="32" r="2" fill={f('#fff')} /></>)
    case 'kh4s_microscope':
      return (<><path d="M14 54h36" stroke={s('#334155')} strokeWidth="4" strokeLinecap="round" /><path d="M38 54V36a14 14 0 0 0-12-14" fill="none" stroke={s('#0f766e')} strokeWidth="4" /><rect x="20" y="10" width="9" height="22" rx="2" transform="rotate(-20 24 21)" fill={f('#0891b2')} stroke={s('#164e63')} strokeWidth="2" /><line x1="18" y1="42" x2="36" y2="42" stroke={s('#334155')} strokeWidth="3" /></>)
    case 'kh4s_goggles':
      return (<><rect x="6" y="22" width="23" height="18" rx="6" fill={f('#bae6fd')} stroke={s('#0369a1')} strokeWidth="2.6" /><rect x="35" y="22" width="23" height="18" rx="6" fill={f('#bae6fd')} stroke={s('#0369a1')} strokeWidth="2.6" /><path d="M29 30h6" stroke={s('#0369a1')} strokeWidth="3" /></>)
    case 'kh4s_clipboard':
      return (<><rect x="14" y="12" width="36" height="44" rx="4" fill={f('#fef3c7')} stroke={s('#92400e')} strokeWidth="2.4" /><rect x="24" y="6" width="16" height="10" rx="3" fill={f('#94a3b8')} stroke={s('#334155')} strokeWidth="2" /><path d="M22 26h20M22 34h20M22 42h14" stroke={s('#059669')} strokeWidth="2.4" strokeLinecap="round" /></>)
    case 'kh4s_badge_sci':
      return (<><circle cx="32" cy="32" r="24" fill={f('#ecfdf5')} stroke={s('#059669')} strokeWidth="3" /><circle cx="32" cy="32" r="19" fill="none" stroke={s('#10b981')} strokeWidth="1.5" strokeDasharray="3 2" /><text x="32" y="29" textAnchor="middle" fontSize="8" fontWeight="900" fill={s('#065f46')}>NHÀ KH</text><text x="32" y="40" textAnchor="middle" fontSize="9.5" fontWeight="900" fill={s('#0891b2')}>NHÍ</text></>)
    case 'kh4s_badge_green':
      return (<><polygon points="32,6 54,18 54,44 32,58 10,44 10,18" fill={f('#dcfce7')} stroke={s('#16a34a')} strokeWidth="3" /><text x="32" y="30" textAnchor="middle" fontSize="7.5" fontWeight="900" fill={s('#166534')}>CHIẾN BINH</text><text x="32" y="42" textAnchor="middle" fontSize="9.5" fontWeight="900" fill={s('#15803d')}>XANH</text></>)
    case 'kh4s_stamp_lab':
      return (<><rect x="6" y="18" width="52" height="28" rx="6" fill={f('#e0f2fe')} stroke={s('#0284c7')} strokeWidth="2.8" transform="rotate(-6 32 32)" /><text x="32" y="30" textAnchor="middle" fontSize="7.5" fontWeight="900" fill={s('#0369a1')} transform="rotate(-6 32 32)">THÍ NGHIỆM</text><text x="32" y="40" textAnchor="middle" fontSize="8.5" fontWeight="900" fill={s('#059669')} transform="rotate(-6 32 32)">CHUẨN!</text></>)
    case 'kh4s_stamp_exp':
      return (<><rect x="6" y="18" width="52" height="28" rx="6" fill={f('#fef3c7')} stroke={s('#d97706')} strokeWidth="2.8" transform="rotate(5 32 32)" /><text x="32" y="30" textAnchor="middle" fontSize="7.5" fontWeight="900" fill={s('#b45309')} transform="rotate(5 32 32)">GIẢI THÍCH</text><text x="32" y="40" textAnchor="middle" fontSize="8.5" fontWeight="900" fill={s('#dc2626')} transform="rotate(5 32 32)">RẤT HAY!</text></>)
    case 'kh4s_trophy':
    default:
      return (<><path d="M18 12h28v14c0 9-6 16-14 16s-14-7-14-16z" fill={f('#facc15')} stroke={s('#a16207')} strokeWidth="2.4" /><path d="M18 16h-6c0 8 3 12 6 12M46 16h6c0 8-3 12-6 12" fill="none" stroke={s('#ca8a04')} strokeWidth="2.4" /><path d="M32 42v10M22 52h20v4H22z" fill={f('#ca8a04')} stroke={s('#a16207')} strokeWidth="2" /><text x="32" y="29" textAnchor="middle" fontSize="10" fontWeight="900" fill={s('#78350f')}>KH4</text></>)
  }
}

export function G4StickerSvg({ id, size = '100%', lineArt = false }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={lineArt ? 'svg-lineart' : ''}
      style={{ display: 'block', background: 'transparent', overflow: 'visible' }}
      aria-label={G4_STICKER_MAP[id]?.label || id}
    >
      {renderGlyph(id, lineArt)}
    </svg>
  )
}
