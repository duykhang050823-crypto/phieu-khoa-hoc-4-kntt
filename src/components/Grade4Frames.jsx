import React from 'react'
import Editable from './Editable'
import { normalizeVi } from '../data/themes'

export const G4_FRAME_GROUPS = [
  { id: 'knowledge', label: 'Khung Kiến thức & Cảnh báo Khoa học (4)' },
  { id: 'notebook', label: 'Sổ tay Thực địa & Đánh giá (4)' },
  { id: 'banner', label: 'Tiêu đề Chủ đề Khoa học 4 (4)' },
  { id: 'divider', label: 'Dải phân cách & Lưới vẽ Sơ đồ (4)' },
]

const RAW_G4_FRAMES = [
  // 1. Khung Kiến thức & Cảnh báo Khoa học (4)
  ['kh4_f_didyouknow', 'knowledge', 'Khung "Em có biết?"', 'Kèm icon bóng đèn kiến thức mở rộng', 330, 96, 'Em có biết? Hơn 70% bề mặt Trái Đất được bao phủ bởi nước, nhưng nước ngọt dùng được rất ít!'],
  ['kh4_f_learned', 'knowledge', 'Khung "Em đã học"', 'Tóm tắt trọng tâm bài học chuẩn SGK', 330, 102, '• Nước tồn tại ở 3 thể: rắn, lỏng, khí.\n• Nước tuần hoàn liên tục trong tự nhiên.'],
  ['kh4_f_safety', 'knowledge', 'Khung "An toàn thí nghiệm / Cảnh báo"', 'Viền cam/đỏ nổi bật — cảnh báo nấm độc, nhiệt, điện', 330, 96, 'LƯU Ý AN TOÀN: Không tự ý nếm thử vật mẫu, không chạm tay trần vào nước nóng hay nấm lạ!'],
  ['kh4_f_predict', 'knowledge', 'Khung "Dự đoán của nhà khoa học nhí"', 'Ghi nhanh giả thuyết trước khi làm thí nghiệm', 320, 94, 'Em dự đoán điều gì sẽ xảy ra khi thực hiện thí nghiệm này?'],

  // 2. Sổ tay Thực địa & Đánh giá (4)
  ['kh4_f_clipboard', 'notebook', 'Thẻ Bảng kẹp Thí nghiệm', 'Bảng kẹp kim loại phòng Lab gọn gàng', 300, 118, 'BÁO CÁO NHANH: Dụng cụ · Hiện tượng · Kết luận'],
  ['kh4_f_field2col', 'notebook', 'Bảng ghi chú Sổ tay Thực địa', 'Cột trái hiện tượng · Cột phải giải thích', 330, 140, 'Hiện tượng quan sát | Giải thích khoa học'],
  ['kh4_f_highlight', 'notebook', 'Khung Highlight Ghi nhớ nhanh', 'Bút dạ quang xanh ngọc nổi bật ý chính', 305, 80, 'Ghi nhớ: Ánh sáng truyền theo đường thẳng; nhiệt truyền từ vật nóng sang vật lạnh.'],
  ['kh4_f_eval_card', 'notebook', 'Góc Tự đánh giá & Nhận xét GV', 'Khung đánh giá 3 mức độ + lời khen', 330, 106, 'Mức độ hoàn thành: ☐ Rất tốt  ☐ Tốt  ☐ Cần cố gắng · Nhận xét: ………………'],

  // 3. Tiêu đề Chủ đề Khoa học 4 (4)
  ['kh4_f_hdr_matter', 'banner', 'Dải Tiêu đề: Thế giới Chất', 'Tông xanh dương nước biển & giọt nước', 340, 56, 'PHẦN I. KHÁM PHÁ THẾ GIỚI CHẤT'],
  ['kh4_f_hdr_energy', 'banner', 'Dải Tiêu đề: Năng lượng & Ánh sáng', 'Tông vàng nắng & cam nhiệt học', 340, 56, 'PHẦN II. THÍ NGHIỆM NĂNG LƯỢNG'],
  ['kh4_f_hdr_eco', 'banner', 'Dải Tiêu đề: Hệ sinh thái & Nấm', 'Tông xanh lá sinh học & thiên nhiên', 340, 56, 'PHẦN III. SINH VẬT & MÔI TRƯỜNG'],
  ['kh4_f_sci_tip', 'banner', 'Khung thoại Nhà khoa học nhí', 'Gợi ý cách quan sát hoặc đặt câu hỏi', 310, 90, 'Gợi ý: Hãy quan sát kĩ màu sắc, hình dạng và ghi lại ngay những thay đổi em thấy nhé!'],

  // 4. Dải phân cách & Lưới vẽ Sơ đồ (4)
  ['kh4_f_div_water', 'divider', 'Dải phân cách Giọt nước', 'Ngăn phần bài tập theo chủ đề Nước/Khí', 380, 30, ''],
  ['kh4_f_div_leaf', 'divider', 'Dải phân cách Lá xanh', 'Ngăn phần bài tập theo chủ đề Sinh học', 380, 30, ''],
  ['kh4_f_div_wave', 'divider', 'Dải phân cách Sóng âm & Tia sáng', 'Ngăn phần bài tập theo chủ đề Năng lượng', 380, 30, ''],
  ['kh4_f_diagram_pad', 'divider', 'Khung lưới vẽ Sơ đồ Khoa học', 'Lưới 5mm vẽ vòng tuần hoàn, chuỗi thức ăn', 290, 150, 'Vẽ sơ đồ minh họa vào khung dưới đây:'],
]

export const G4_FRAME_PRESETS = RAW_G4_FRAMES.map(([id, group, label, desc, w, h, text]) => ({
  id, group, label, desc, w, h, text,
  searchKey: normalizeVi(`${label} ${desc} ${group}`),
}))

export function G4FrameContent({ item, onUpdate, lineArt }) {
  const f = item.frameId || item.shape
  const st = item.style || {}
  const fs = st.fontSize ? `${st.fontSize}pt` : '11.5pt'
  const txtCol = lineArt ? '#000000' : (st.color || '#0f172a')

  // 1. Khung "Em có biết?" (kèm bóng đèn SVG)
  if (f === 'kh4_f_didyouknow') {
    return (
      <div
        className="flex h-full w-full flex-col overflow-hidden rounded-xl border-2"
        style={{ borderColor: lineArt ? '#000' : '#0891b2', background: lineArt ? '#fff' : (st.bg || '#ecfeff'), WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
      >
        <div className="flex items-center gap-1.5 px-2.5 py-1 font-head text-[0.8em] font-extrabold tracking-wide" style={{ background: lineArt ? '#fff' : '#0891b2', color: lineArt ? '#000' : '#fff', borderBottom: lineArt ? '1.5px solid #000' : 'none' }}>
          <svg viewBox="0 0 24 24" className="h-4 w-4 flex-none" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M9 18h6M10 21h4M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z" />
          </svg>
          <span>EM CÓ BIẾT?</span>
        </div>
        <div className="flex flex-1 items-center px-3 py-1.5 font-semibold" style={{ fontSize: fs, color: txtCol }}>
          <Editable value={item.text} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 2. Khung "Em đã học"
  if (f === 'kh4_f_learned') {
    return (
      <div
        className="flex h-full w-full flex-col overflow-hidden rounded-xl border-2"
        style={{ borderColor: lineArt ? '#000' : '#059669', background: lineArt ? '#fff' : (st.bg || '#ecfdf5'), WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
      >
        <div className="flex items-center gap-1.5 px-2.5 py-1 font-head text-[0.8em] font-extrabold tracking-wide" style={{ background: lineArt ? '#fff' : '#059669', color: lineArt ? '#000' : '#fff', borderBottom: lineArt ? '1.5px solid #000' : 'none' }}>
          <svg viewBox="0 0 24 24" className="h-4 w-4 flex-none" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
          <span>EM ĐÃ HỌC (TRỌNG TÂM)</span>
        </div>
        <div className="flex flex-1 items-center whitespace-pre-line px-3 py-1.5 font-semibold" style={{ fontSize: fs, color: txtCol }}>
          <Editable value={item.text} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 3. Khung "An toàn thí nghiệm / Cảnh báo nấm độc"
  if (f === 'kh4_f_safety') {
    return (
      <div
        className="flex h-full w-full flex-col overflow-hidden rounded-xl border-2"
        style={{ borderColor: lineArt ? '#000' : '#dc2626', background: lineArt ? '#fff' : (st.bg || '#fef2f2'), WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
      >
        <div className="flex items-center gap-1.5 px-2.5 py-1 font-head text-[0.8em] font-extrabold tracking-wide" style={{ background: lineArt ? '#fff' : '#dc2626', color: lineArt ? '#000' : '#fff', borderBottom: lineArt ? '1.5px solid #000' : 'none' }}>
          <svg viewBox="0 0 24 24" className="h-4 w-4 flex-none" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01" />
          </svg>
          <span>AN TOÀN THÍ NGHIỆM / CẢNH BÁO</span>
        </div>
        <div className="flex flex-1 items-center px-3 py-1.5 font-bold" style={{ fontSize: fs, color: lineArt ? '#000' : '#991b1b' }}>
          <Editable value={item.text} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 4. Khung "Dự đoán của nhà khoa học nhí"
  if (f === 'kh4_f_predict') {
    return (
      <div
        className="flex h-full w-full flex-col overflow-hidden rounded-xl border-2 border-dashed"
        style={{ borderColor: lineArt ? '#000' : '#d97706', background: lineArt ? '#fff' : (st.bg || '#fffbeb'), WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
      >
        <div className="flex items-center gap-1.5 border-b border-dashed px-2.5 py-1 font-head text-[0.8em] font-extrabold" style={{ borderColor: lineArt ? '#000' : '#f59e0b', color: lineArt ? '#000' : '#b45309' }}>
          <span>🔬 DỰ ĐOÁN CỦA NHÀ KHOA HỌC NHÍ</span>
        </div>
        <div className="flex flex-1 items-center px-3 py-1.5 font-semibold" style={{ fontSize: fs, color: txtCol }}>
          <Editable value={item.text} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 5. Thẻ Bảng kẹp Thí nghiệm (Lab Clipboard)
  if (f === 'kh4_f_clipboard') {
    return (
      <div className="relative flex h-full w-full flex-col pt-2.5">
        <div className="mx-auto -mb-2 z-10 h-4 w-16 rounded-t-lg border-2" style={{ borderColor: lineArt ? '#000' : '#334155', background: lineArt ? '#fff' : '#cbd5e1' }} />
        <div className="flex flex-1 items-center rounded-xl border-2 bg-white px-3 py-2 pt-3" style={{ borderColor: lineArt ? '#000' : '#059669' }}>
          <div className="w-full font-semibold" style={{ fontSize: fs, color: txtCol }}>
            <Editable value={item.text} multiline onCommit={(text) => onUpdate({ text })} />
          </div>
        </div>
      </div>
    )
  }

  // 6. Bảng ghi chú Sổ tay Thực địa (2 cột)
  if (f === 'kh4_f_field2col') {
    const [leftTxt = 'Hiện tượng quan sát', rightTxt = 'Giải thích khoa học'] = String(item.text || '').split('|')
    return (
      <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border-2 bg-white" style={{ borderColor: lineArt ? '#000' : '#0f766e' }}>
        <div className="grid grid-cols-[1fr_1.4fr] border-b font-head text-[0.76em] font-extrabold" style={{ borderColor: lineArt ? '#000' : '#99f6e4', background: lineArt ? '#fff' : '#f0fdfa', color: lineArt ? '#000' : '#0f766e' }}>
          <div className="border-r px-2 py-1" style={{ borderColor: lineArt ? '#000' : '#99f6e4' }}>
            <Editable value={leftTxt.trim()} onCommit={(t) => onUpdate({ text: `${t} | ${rightTxt.trim()}` })} />
          </div>
          <div className="px-2 py-1">
            <Editable value={rightTxt.trim()} onCommit={(t) => onUpdate({ text: `${leftTxt.trim()} | ${t}` })} />
          </div>
        </div>
        <div className="grid flex-1 grid-cols-[1fr_1.4fr]">
          <div className="border-r p-2" style={{ borderColor: lineArt ? '#000' : '#cbd5e1' }} />
          <div className="p-2" />
        </div>
      </div>
    )
  }

  // 7. Khung Highlight Ghi nhớ nhanh
  if (f === 'kh4_f_highlight') {
    return (
      <div className="flex h-full w-full items-center rounded-xl border border-slate-300 bg-white px-3.5 py-2" style={{ borderLeft: `6px solid ${lineArt ? '#000' : '#10b981'}`, borderColor: lineArt ? '#000' : undefined }}>
        <div className="w-full rounded px-1.5 py-0.5 font-bold" style={{ background: lineArt ? '#fff' : 'linear-gradient(180deg, transparent 54%, #a7f3d0 54%)', fontSize: fs, color: txtCol }}>
          <Editable value={item.text} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 8. Góc Tự đánh giá & Nhận xét GV
  if (f === 'kh4_f_eval_card') {
    return (
      <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border-2 bg-white" style={{ borderColor: lineArt ? '#000' : '#0284c7' }}>
        <div className="px-2.5 py-1 font-head text-[0.78em] font-extrabold" style={{ background: lineArt ? '#fff' : '#e0f2fe', color: lineArt ? '#000' : '#0369a1', borderBottom: `1.5px solid ${lineArt ? '#000' : '#7dd3fc'}` }}>
          ⭐ GÓC TỰ ĐÁNH GIÁ &amp; NHẬN XÉT CỦA THẦY/CÔ
        </div>
        <div className="flex flex-1 items-center px-3 py-1.5 font-semibold" style={{ fontSize: fs, color: txtCol }}>
          <Editable value={item.text} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 9–11. Dải Tiêu đề Chủ đề Khoa học 4
  if (['kh4_f_hdr_matter', 'kh4_f_hdr_energy', 'kh4_f_hdr_eco'].includes(f)) {
    const cfg = {
      kh4_f_hdr_matter: { bg: '#e0f2fe', bd: '#0284c7', tx: '#0c4a6e' },
      kh4_f_hdr_energy: { bg: '#fef3c7', bd: '#d97706', tx: '#78350f' },
      kh4_f_hdr_eco: { bg: '#dcfce7', bd: '#059669', tx: '#064e3b' },
    }[f]
    return (
      <div
        className="flex h-full w-full items-center justify-center rounded-xl border-2 px-4 font-head font-extrabold tracking-wide"
        style={{
          borderColor: lineArt ? '#000' : cfg.bd,
          background: lineArt ? '#fff' : (st.bg || cfg.bg),
          color: lineArt ? '#000' : (st.color || cfg.tx),
          fontSize: fs,
          WebkitPrintColorAdjust: 'exact',
          printColorAdjust: 'exact',
        }}
      >
        <Editable value={item.text} onCommit={(text) => onUpdate({ text })} />
      </div>
    )
  }

  // 12. Khung thoại Nhà khoa học nhí
  if (f === 'kh4_f_sci_tip') {
    return (
      <div className="relative flex h-full w-full items-center rounded-2xl border-2 px-3.5 py-2" style={{ borderColor: lineArt ? '#000' : '#059669', background: lineArt ? '#fff' : '#f0fdf4' }}>
        <div className="w-full font-semibold" style={{ fontSize: fs, color: txtCol }}>
          <Editable value={item.text} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 13–15. Dải phân cách Khoa học (Giọt nước / Lá xanh / Sóng âm)
  if (f === 'kh4_f_div_water') {
    const c = lineArt ? '#000' : '#0284c7'
    return (
      <svg viewBox="0 0 380 28" className="h-full w-full" preserveAspectRatio="none">
        <path d="M4 14 Q44 4 84 14 T164 14" fill="none" stroke={c} strokeWidth="2" />
        <path d="M190 4 C190 4 182 15 182 19 a8 8 0 0 0 16 0 C198 15 190 4 190 4z" fill={lineArt ? '#fff' : '#38bdf8'} stroke={c} strokeWidth="1.8" />
        <path d="M216 14 Q256 4 296 14 T376 14" fill="none" stroke={c} strokeWidth="2" />
      </svg>
    )
  }
  if (f === 'kh4_f_div_leaf') {
    const c = lineArt ? '#000' : '#059669'
    return (
      <svg viewBox="0 0 380 28" className="h-full w-full" preserveAspectRatio="none">
        <line x1="6" y1="14" x2="168" y2="14" stroke={c} strokeWidth="2" strokeDasharray="5 3" />
        <path d="M180 18 C180 8 190 4 202 6 C200 18 190 22 180 18 Z" fill={lineArt ? '#fff' : '#4ade80'} stroke={c} strokeWidth="1.8" />
        <line x1="212" y1="14" x2="374" y2="14" stroke={c} strokeWidth="2" strokeDasharray="5 3" />
      </svg>
    )
  }
  if (f === 'kh4_f_div_wave') {
    const c = lineArt ? '#000' : '#d97706'
    return (
      <svg viewBox="0 0 380 28" className="h-full w-full" preserveAspectRatio="none">
        <path d="M6 14 L152 14 L162 5 L172 23 L182 5 L192 23 L202 5 L212 23 L222 14 L374 14" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }

  // 16. Khung lưới vẽ Sơ đồ Khoa học
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border-2 bg-white" style={{ borderColor: lineArt ? '#000' : '#0891b2' }}>
      <div className="border-b px-2.5 py-1 font-head text-[0.78em] font-extrabold" style={{ borderColor: lineArt ? '#000' : '#a5f3fc', background: lineArt ? '#fff' : '#ecfeff', color: lineArt ? '#000' : '#0e7490' }}>
        <Editable value={item.text || 'Vẽ sơ đồ minh họa vào khung dưới đây:'} onCommit={(text) => onUpdate({ text })} />
      </div>
      <div
        className="flex-1"
        style={{
          backgroundImage: `linear-gradient(to right, ${lineArt ? 'rgba(0,0,0,0.12)' : 'rgba(8,145,178,0.16)'} 1px, transparent 1px), linear-gradient(to bottom, ${lineArt ? 'rgba(0,0,0,0.12)' : 'rgba(8,145,178,0.16)'} 1px, transparent 1px)`,
          backgroundSize: '18px 18px',
        }}
      />
    </div>
  )
}
