import React, { useMemo, useState } from 'react'
import { FlaskConical, Frame, Search, Sparkles, Sticker, X } from 'lucide-react'
import { normalizeVi } from '../data/themes'
import { G4_STICKER_CATS, G4_STICKERS, G4StickerSvg } from '../data/grade4Stickers'
import { G4_FRAME_GROUPS, G4_FRAME_PRESETS } from './Grade4Frames'

const SUB_TABS = [
  { id: 'sci4', label: 'Khối KH 4', icon: FlaskConical },
  { id: 'basic', label: 'Dạng bài tập', icon: Sparkles },
  { id: 'frames', label: 'Khung & Hình', icon: Frame },
  { id: 'stickers', label: 'Sticker Lớp 4', icon: Sticker },
]

// 12 Khối sư phạm SVG Khoa học 4 – KNTT (+ 2 khối Vận dụng / Ôn tập)
const SCIENCE_12 = [
  { id: 'sci_lab', label: '1. Khung Nhật kí Thí nghiệm (Lab Sheet)', desc: 'Chuẩn bị · Dự đoán · Quan sát · Kết luận + Kiểm chứng' },
  { id: 'sci_water_state', label: '2. Sơ đồ Sự chuyển thể của nước', desc: 'Rắn ↔ Lỏng ↔ Khí · 4 nhãn Nóng chảy, Đông đặc, Bay hơi, Ngưng tụ (?)' },
  { id: 'sci_water_cycle', label: '3. Sơ đồ Vòng tuần hoàn của nước', desc: 'SVG 5 bước: Sông biển → Bay hơi → Mây trắng → Mây đen → Mưa (?)' },
  { id: 'sci_air_pie', label: '4. Biểu đồ Thành phần Không khí', desc: 'SVG tròn chia tỉ lệ 78% Ni-tơ · 21% Ô-xi · 1% Khí khác (?)' },
  { id: 'sci_exchange', label: '5. Sơ đồ Quang hợp & Trao đổi chất', desc: 'LẤY VÀO → [Thực vật / Động vật] → THẢI RA · Chuyển đổi 2 chế độ' },
  { id: 'sci_mushroom', label: '6. Sơ đồ Cấu tạo Nấm mũ', desc: 'SVG cây nấm rõ nét chỉ vào Mũ nấm, Thân nấm, Chân nấm (?)' },
  { id: 'sci_pyramid', label: '7. Sơ đồ Tháp Dinh dưỡng (6–11 tuổi)', desc: 'Tháp 5 tầng từ Muối/Đường đến Ngũ cốc + Nước/Vận động (?)' },
  { id: 'sci_foodchain', label: '8. Sơ đồ Chuỗi thức ăn trong tự nhiên', desc: 'Chuỗi 3–6 mắt xích nối mũi tên · Sửa tên hoặc ẩn ô (?)' },
  { id: 'sci_thermo_wind', label: '9. Thẻ Nhiệt kế (°C) & Thang cấp gió', desc: 'Chỉnh cột thủy ngân 0–100°C hoặc bảng đối chiếu cấp gió bão' },
  { id: 'sci_classify', label: '10. Bảng Phân loại Khoa học (2–4 cột)', desc: 'Dẫn nhiệt · Cản sáng · 4 nhóm chất dinh dưỡng · Nấm ăn/độc' },
  { id: 'sci_should_do', label: '11. Bảng Đánh giá "Nên / Không nên làm"', desc: '3 cột: Việc làm | Ô tích Nên/Không nên | Giải thích vì sao' },
  { id: 'sci_plan_menu', label: '12. Khung Thực đơn / Kế hoạch chăm sóc', desc: 'Lập thực đơn cân bằng 1 ngày hoặc kế hoạch chăm sóc cây, vật nuôi' },
  { id: 'sci_situation', label: '13. Khung Xử lí tình huống thực tế', desc: 'Giải thích hiện tượng tự nhiên & vận dụng vào đời sống' },
  { id: 'sci_mindmap', label: '14. Sơ đồ tư duy Ôn tập Chủ đề', desc: 'Hệ thống hóa kiến thức 4 nhánh kèm nhãn đục lỗ (?)' },
]

// Các dạng bài tập trắc nghiệm, Đúng/Sai, nối cặp bổ trợ
const BASIC_SCI_BLOCKS = [
  { id: 'mcq', label: 'Trắc nghiệm 4 đáp án (A, B, C, D)', desc: 'Chọn đáp án đúng · Đồng bộ khoanh đỏ Đáp án GV' },
  { id: 'truefalse', label: 'Bài tập Đúng / Sai (Đ – S)', desc: 'Điền Đ hoặc S vào ô tròn trước mỗi phát biểu khoa học' },
  { id: 'match', label: 'Bài tập Nối cột (Ghép đôi)', desc: 'Nối khái niệm, hiện tượng với giải thích tương ứng' },
  { id: 'statstable', label: 'Bảng số liệu & Nhận xét', desc: 'Đọc bảng số liệu quan sát thí nghiệm, khí hậu và trả lời câu hỏi' },
  { id: 'barchart', label: 'Biểu đồ cột Khoa học', desc: 'Biểu diễn lượng mưa, nhiệt độ, chiều cao cây theo ngày' },
]

export default function ElementsTab({ onAdd, onAddCanvas }) {
  const [subTab, setSubTab] = useState('sci4')
  const [query, setQuery] = useState('')
  const [stickerCat, setStickerCat] = useState('all')

  const q = normalizeVi(query)

  const filteredSci = useMemo(
    () => SCIENCE_12.filter((x) => !q || normalizeVi(`${x.label} ${x.desc}`).includes(q)),
    [q],
  )
  const filteredBasic = useMemo(
    () => BASIC_SCI_BLOCKS.filter((x) => !q || normalizeVi(`${x.label} ${x.desc}`).includes(q)),
    [q],
  )
  const filteredFrames = useMemo(
    () => G4_FRAME_PRESETS.filter((x) => !q || x.searchKey.includes(q)),
    [q],
  )
  const filteredStickers = useMemo(
    () => G4_STICKERS.filter((s) => (stickerCat === 'all' || s.cat === stickerCat) && (!q || s.searchKey.includes(q))),
    [stickerCat, q],
  )

  return (
    <div className="flex flex-col gap-3">
      {/* Thanh tìm kiếm tiếng Việt không dấu */}
      <div className="relative">
        <Search size={14} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm thành phần (vd: thi nghiem, nuoc, khong khi, nam, chuoi)…"
          aria-label="Tìm thành phần Khoa học 4"
          className="h-9 w-full rounded-xl border border-slate-200 bg-white pl-8 pr-8 text-xs font-medium text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors placeholder:text-slate-400 hover:border-slate-300 focus:border-emerald-500"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Xóa từ khóa"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-700"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* 4 Sub-tabs lọc nhanh chuẩn Studio */}
      <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-slate-200/80 bg-slate-100/70 p-1">
        {SUB_TABS.map(({ id, label, icon: I }) => {
          const on = subTab === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => setSubTab(id)}
              className={`flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 text-[11px] font-bold transition-all ${
                on
                  ? 'bg-white text-emerald-700 shadow-xs ring-1 ring-slate-200/80'
                  : 'text-slate-600 hover:bg-white/60 hover:text-slate-900'
              }`}
            >
              <I size={13} />
              <span>{label}</span>
            </button>
          )
        })}
      </div>

      {/* TAB 1: 12 KHỐI SƯ PHẠM SVG KHOA HỌC 4 – KNTT + ĐÁNH GIÁ */}
      {subTab === 'sci4' && (
        <div className="flex flex-col gap-3">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-xs font-extrabold tracking-tight text-slate-900">12 Khối sư phạm Khoa học 4</span>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">SVG · ?</span>
            </div>
            <p className="mb-2.5 text-[11px] font-medium text-slate-500">Bấm chèn lên A4 · Bấm con mắt trên nhãn để đục lỗ (?) · Đồng bộ Đáp án GV</p>
            <div className="flex flex-col gap-1.5">
              {filteredSci.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onAdd(item.id)}
                  className="group flex cursor-pointer flex-col rounded-xl border border-slate-200/80 bg-slate-50/50 px-2.5 py-2 text-left transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-white hover:shadow-sm"
                >
                  <span className="text-xs font-bold text-slate-800 group-hover:text-emerald-700">+ {item.label}</span>
                  <span className="text-[10.5px] font-medium text-slate-500">{item.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
            <div className="mb-2 text-xs font-extrabold tracking-tight text-slate-900">Đánh giá &amp; Khen thưởng Lớp 4</div>
            <div className="flex flex-col gap-1.5">
              <button type="button" onClick={() => onAdd('selfeval')} className="flex h-9 cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/50 px-2.5 text-xs font-semibold text-slate-800 transition-all hover:border-emerald-300 hover:bg-white hover:shadow-xs">
                <span>+ Góc tự đánh giá &amp; Chinh phục</span><span className="text-[10px] font-semibold text-slate-400">3 mức</span>
              </button>
              <button type="button" onClick={() => onAdd('praise')} className="flex h-9 cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/50 px-2.5 text-xs font-semibold text-slate-800 transition-all hover:border-emerald-300 hover:bg-white hover:shadow-xs">
                <span>+ Lời nhận xét của thầy/cô</span><span className="text-[10px] font-semibold text-slate-400">5 sao</span>
              </button>
              <button type="button" onClick={() => onAdd('footer')} className="flex h-9 cursor-pointer items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 px-2.5 text-xs font-bold text-emerald-800 transition-all hover:border-emerald-300 hover:bg-emerald-100/70">
                <span>+ Cụm chân trang đầy đủ</span><span className="text-[10px] font-bold text-emerald-600">Cả 2 khung</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DẠNG BÀI TẬP BỔ TRỢ */}
      {subTab === 'basic' && (
        <div className="flex flex-col gap-3">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-extrabold tracking-tight text-slate-900">Bài tập Trắc nghiệm &amp; Bảng biểu</span>
              <span className="rounded-full bg-cyan-50 px-2 py-0.5 text-[10px] font-bold text-cyan-700">KH4</span>
            </div>
            <div className="flex flex-col gap-1.5">
              {filteredBasic.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => onAdd(g.id)}
                  className="group flex cursor-pointer flex-col rounded-xl border border-slate-200/80 bg-slate-50/50 px-2.5 py-2 text-left transition-all hover:-translate-y-0.5 hover:border-cyan-300 hover:bg-white hover:shadow-sm"
                >
                  <span className="text-xs font-bold text-slate-800 group-hover:text-cyan-700">+ {g.label}</span>
                  <span className="text-[10.5px] font-medium text-slate-500">{g.desc}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: KHUNG & HÌNH KHỐI TRANG TRÍ + KÍ HIỆU KHOA HỌC 4 */}
      {subTab === 'frames' && (
        <div className="flex flex-col gap-3">
          {G4_FRAME_GROUPS.map((grp) => {
            const list = filteredFrames.filter((f) => f.group === grp.id)
            if (!list.length) return null
            return (
              <div key={grp.id} className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
                <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">{grp.label}</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {list.map((fr) => (
                    <button
                      key={fr.id}
                      type="button"
                      onClick={() => onAddCanvas({ kind: 'g4frame', frameId: fr.id, w: fr.w, h: fr.h, text: fr.text })}
                      className="group flex min-h-[48px] cursor-pointer flex-col justify-center rounded-xl border border-slate-200/80 bg-slate-50/60 px-2.5 py-1.5 text-left transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-white hover:shadow-sm"
                    >
                      <span className="text-[11px] font-bold leading-tight text-slate-800 group-hover:text-emerald-700">+ {fr.label}</span>
                      <span className="mt-0.5 truncate text-[9.5px] font-medium text-slate-500">{fr.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            )
          })}

          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
            <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">Kí hiệu &amp; Đơn vị Khoa học 4 rời</div>
            <div className="flex flex-wrap gap-1.5">
              {['°C', 'O₂', 'CO₂', 'N₂', 'H₂O', '→', '↔', '✓', '✗', '?', 'ml', 'l', 'g', 'kg', '%'].map((sym) => (
                <button
                  key={sym}
                  type="button"
                  onClick={() => onAddCanvas({
                    kind: 'text',
                    text: sym,
                    w: sym.length > 2 ? 64 : 48,
                    h: 46,
                    style: { fontFamily: '"Baloo 2", sans-serif', fontSize: 20, bold: true, align: 'center', color: '#065f46' },
                  })}
                  className="flex h-8 min-w-[34px] cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50/60 px-2 font-head text-sm font-bold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-white hover:text-emerald-700 hover:shadow-xs"
                >
                  {sym}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: STICKER SVG LỚP 4 (TRONG SUỐT 100%) */}
      {subTab === 'stickers' && (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-extrabold tracking-tight text-slate-900">60 Sticker SVG Khoa học 4</span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">Trong suốt 100%</span>
          </div>
          <div className="thin-scroll mb-2.5 flex gap-1 overflow-x-auto pb-1">
            {G4_STICKER_CATS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setStickerCat(c.id)}
                className={`flex-none cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-1 text-[10.5px] font-bold transition-all ${
                  stickerCat === c.id
                    ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-300 hover:bg-white hover:text-slate-900'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {filteredStickers.map((st) => (
              <button
                key={st.id}
                type="button"
                title={st.label}
                onClick={() => onAddCanvas({ kind: 'g4sticker', stickerId: st.id, w: 80, h: 80 })}
                className="group flex h-[68px] cursor-pointer flex-col items-center justify-center rounded-xl border border-slate-200/70 bg-slate-50/40 p-1.5 transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-white hover:shadow-sm"
              >
                <G4StickerSvg id={st.id} size="36px" />
                <span className="mt-1 max-w-full truncate text-[9.5px] font-semibold text-slate-600 group-hover:text-emerald-700">{st.label}</span>
              </button>
            ))}
          </div>
          {filteredStickers.length === 0 && (
            <p className="py-4 text-center text-xs font-medium text-slate-400">Không tìm thấy sticker phù hợp.</p>
          )}
        </div>
      )}
    </div>
  )
}
