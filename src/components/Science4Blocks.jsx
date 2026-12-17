import React from 'react'
import { Eye, EyeOff, Minus, Plus } from 'lucide-react'
import Editable from './Editable'

/* ---------- Helper chung: Nhãn sơ đồ hỗ trợ Ẩn/Hiện (?) đồng bộ Đáp án GV ---------- */
function DiagramLabelPill({
  text,
  hidden,
  show,
  lineArt,
  onToggle,
  onCommit,
  accent = '#059669',
  bg = '#ecfdf5',
  className = '',
}) {
  const isBlank = !!hidden
  return (
    <span
      className={`group/lbl relative inline-flex items-center gap-1 rounded-lg border-[1.5px] px-2 py-0.5 text-[0.82em] font-bold transition-colors ${className}`}
      style={{
        borderStyle: isBlank ? 'dashed' : 'solid',
        borderColor: lineArt ? '#000' : isBlank ? '#0891b2' : accent,
        backgroundColor: lineArt ? '#fff' : isBlank ? '#ffffff' : bg,
        color: lineArt ? '#000' : '#0f172a',
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
      }}
    >
      {isBlank ? (
        show ? (
          <Editable value={text} onCommit={onCommit} className="ans font-extrabold" />
        ) : (
          <span className="min-w-[3.4em] text-center font-extrabold text-cyan-700" style={{ color: lineArt ? '#000' : undefined }}>
            ?
          </span>
        )
      ) : (
        <Editable value={text} onCommit={onCommit} />
      )}
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onToggle?.() }}
        title={isBlank ? 'Hiện nhãn chữ cho HS' : 'Ẩn nhãn thành ô trống ? cho HS điền'}
        className="no-print print:hidden ml-0.5 inline-flex h-4 w-4 flex-none cursor-pointer items-center justify-center rounded bg-white/90 text-slate-500 opacity-75 shadow-xs hover:bg-emerald-100 hover:text-emerald-700 group-hover/lbl:opacity-100"
      >
        {isBlank ? <Eye size={10} /> : <EyeOff size={10} />}
      </button>
    </span>
  )
}

/* ============================================================================
   1. KHUNG NHẬT KÍ THÍ NGHIỆM (LAB SHEET)
   ============================================================================ */
export function SciLabSheetBlock({ b, upd, show, lineArt, lineStyle }) {
  const border = lineArt ? '#000' : '#10b981'
  const softBg = lineArt ? '#fff' : '#ecfdf5'
  const lineCls = lineStyle === 'oly4' ? 'oly4-line' : 'dline'
  const sections = [
    { key: 'prep', label: '1. Chuẩn bị', val: b.prep || '', ans: b.prepAns || '', lines: 1, readGiven: true },
    { key: 'predict', label: '2. Dự đoán', val: b.predict || '', ans: b.predictAns || '', lines: 2, readGiven: false },
    { key: 'observe', label: '3. Quan sát hiện tượng', val: b.observe || '', ans: b.observeAns || '', lines: 2, readGiven: false },
    { key: 'conclude', label: '4. Kết luận', val: b.conclude || '', ans: b.concludeAns || '', lines: 2, readGiven: false },
  ]

  return (
    <div
      className="rounded-xl border-2 p-[0.65em]"
      style={{
        borderColor: border,
        backgroundColor: lineArt ? '#fff' : '#f8fafc',
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
      }}
    >
      <div
        className="mb-[0.55em] flex flex-wrap items-center justify-between gap-2 rounded-lg border px-[0.6em] py-[0.3em]"
        style={{ borderColor: border, backgroundColor: softBg }}
      >
        <div className="flex items-center gap-1.5 text-[0.9em] font-extrabold" style={{ color: lineArt ? '#000' : '#065f46' }}>
          <span>🧪 THÍ NGHIỆM:</span>
          <Editable value={b.expName || 'Tìm hiểu tính chất của nước'} onCommit={(t) => upd((x) => ({ ...x, expName: t }))} />
        </div>
        <span className="text-[0.76em] font-bold text-slate-500">Nhật kí thực hành</span>
      </div>

      <div className="grid grid-cols-1 gap-[0.5em] sm:grid-cols-2">
        {sections.map((sec) => (
          <div
            key={sec.key}
            className="rounded-lg border bg-white p-[0.45em]"
            style={{ borderColor: lineArt ? '#000' : '#cbd5e1' }}
          >
            <div className="mb-[0.25em] text-[0.82em] font-extrabold" style={{ color: lineArt ? '#000' : '#047857' }}>
              {sec.label}
            </div>
            {sec.readGiven ? (
              <div className="text-[0.86em] font-semibold text-slate-800">
                <Editable value={sec.val} onCommit={(t) => upd((x) => ({ ...x, [sec.key]: t }))} placeholder="Nhập dụng cụ, vật liệu..." />
              </div>
            ) : (
              <div>
                {sec.val && (
                  <div className="mb-1 text-[0.8em] italic text-slate-600">
                    <Editable value={sec.val} onCommit={(t) => upd((x) => ({ ...x, [sec.key]: t }))} />
                  </div>
                )}
                {show && sec.ans ? (
                  <div className="ans text-[0.85em] font-bold">
                    <Editable value={sec.ans} onCommit={(t) => upd((x) => ({ ...x, [`${sec.key}Ans`]: t }))} />
                  </div>
                ) : (
                  Array.from({ length: sec.lines }).map((_, i) => <div key={i} className={`${lineCls} h-[1.45em]`} />)
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-[0.5em] flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-dashed border-slate-300 pt-[0.4em] text-[0.82em] font-bold text-slate-700">
        <span>Kiểm chứng dự đoán:</span>
        <label className="inline-flex items-center gap-1.5">
          <span className="inline-flex h-[1.1em] w-[1.1em] items-center justify-center rounded border-[1.5px] border-slate-700 bg-white text-[0.85em]">
            {show && b.verified !== 'diff' ? <span className="ans">✓</span> : ''}
          </span>
          Đúng như dự đoán
        </label>
        <label className="inline-flex items-center gap-1.5">
          <span className="inline-flex h-[1.1em] w-[1.1em] items-center justify-center rounded border-[1.5px] border-slate-700 bg-white text-[0.85em]">
            {show && b.verified === 'diff' ? <span className="ans">✓</span> : ''}
          </span>
          Khác với dự đoán (đã rút kinh nghiệm)
        </label>
      </div>
    </div>
  )
}

/* ============================================================================
   2. SƠ ĐỒ SỰ CHUYỂN THỂ CỦA NƯỚC (RẮN ↔ LỎNG ↔ KHÍ)
   ============================================================================ */
export function SciWaterStateBlock({ b, upd, show, lineArt }) {
  const states = b.states || [
    { id: 'solid', label: 'Thể rắn (Nước đá)', hidden: false },
    { id: 'liquid', label: 'Thể lỏng (Nước)', hidden: false },
    { id: 'gas', label: 'Thể khí (Hơi nước)', hidden: false },
  ]
  const arrows = b.arrows || [
    { id: 'melt', label: 'Nóng chảy', hidden: true },
    { id: 'freeze', label: 'Đông đặc', hidden: true },
    { id: 'evap', label: 'Bay hơi', hidden: true },
    { id: 'cond', label: 'Ngưng tụ', hidden: true },
  ]

  const toggleState = (i) => upd((x) => ({
    ...x,
    states: (x.states || states).map((s, j) => (j === i ? { ...s, hidden: !s.hidden } : s)),
  }))
  const editState = (i, label) => upd((x) => ({
    ...x,
    states: (x.states || states).map((s, j) => (j === i ? { ...s, label } : s)),
  }))
  const toggleArrow = (i) => upd((x) => ({
    ...x,
    arrows: (x.arrows || arrows).map((a, j) => (j === i ? { ...a, hidden: !a.hidden } : a)),
  }))
  const editArrow = (i, label) => upd((x) => ({
    ...x,
    arrows: (x.arrows || arrows).map((a, j) => (j === i ? { ...a, label } : a)),
  }))

  const strokeTop = lineArt ? '#000' : '#ef4444'
  const strokeBot = lineArt ? '#000' : '#0284c7'

  return (
    <div className="flex flex-col items-center">
      <div className="no-print mb-1 text-[0.75em] font-semibold text-slate-400">
        Mẹo: Bấm biểu tượng con mắt trên từng nhãn để ẩn thành ? hoặc hiện chữ
      </div>
      <div className="grid w-full grid-cols-[1fr_0.9fr_1fr_0.9fr_1fr] items-center gap-1 py-1">
        {/* RẮN */}
        <div
          className="flex flex-col items-center rounded-xl border-2 p-2 text-center"
          style={{ borderColor: lineArt ? '#000' : '#0284c7', backgroundColor: lineArt ? '#fff' : '#e0f2fe' }}
        >
          <svg viewBox="0 0 64 46" className="mb-1 h-[2.4em] w-[3.2em]" aria-hidden="true">
            <rect x="14" y="10" width="24" height="24" rx="4" fill={lineArt ? '#fff' : '#bae6fd'} stroke={lineArt ? '#000' : '#0369a1'} strokeWidth="2" />
            <rect x="28" y="16" width="22" height="22" rx="4" fill={lineArt ? '#fff' : '#7dd3fc'} stroke={lineArt ? '#000' : '#0369a1'} strokeWidth="2" />
            <path d="M19 16l6 0M34 22l5 0" stroke={lineArt ? '#000' : '#fff'} strokeWidth="2" strokeLinecap="round" />
          </svg>
          <DiagramLabelPill text={states[0].label} hidden={states[0].hidden} show={show} lineArt={lineArt} accent="#0284c7" bg="#fff" onToggle={() => toggleState(0)} onCommit={(t) => editState(0, t)} />
        </div>

        {/* MŨI TÊN RẮN <-> LỎNG */}
        <div className="flex flex-col items-center gap-1">
          <DiagramLabelPill text={arrows[0].label} hidden={arrows[0].hidden} show={show} lineArt={lineArt} accent="#ef4444" bg="#fef2f2" onToggle={() => toggleArrow(0)} onCommit={(t) => editArrow(0, t)} />
          <svg viewBox="0 0 110 38" className="h-[2em] w-full" aria-hidden="true">
            <defs>
              <marker id="arrRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0 1 L10 5 L0 9 z" fill={strokeTop} />
              </marker>
              <marker id="arrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0 1 L10 5 L0 9 z" fill={strokeBot} />
              </marker>
            </defs>
            <path d="M8 12 Q55 2 100 12" fill="none" stroke={strokeTop} strokeWidth="2.5" markerEnd="url(#arrRed)" />
            <path d="M102 26 Q55 36 10 26" fill="none" stroke={strokeBot} strokeWidth="2.5" markerEnd="url(#arrBlue)" />
          </svg>
          <DiagramLabelPill text={arrows[1].label} hidden={arrows[1].hidden} show={show} lineArt={lineArt} accent="#0284c7" bg="#eff6ff" onToggle={() => toggleArrow(1)} onCommit={(t) => editArrow(1, t)} />
        </div>

        {/* LỎNG */}
        <div
          className="flex flex-col items-center rounded-xl border-2 p-2 text-center"
          style={{ borderColor: lineArt ? '#000' : '#0891b2', backgroundColor: lineArt ? '#fff' : '#cffafe' }}
        >
          <svg viewBox="0 0 64 46" className="mb-1 h-[2.4em] w-[3.2em]" aria-hidden="true">
            <path d="M32 6 C32 6 16 24 16 32 a16 16 0 0 0 32 0 C48 24 32 6 32 6z" fill={lineArt ? '#fff' : '#38bdf8'} stroke={lineArt ? '#000' : '#0e7490'} strokeWidth="2" />
            <path d="M25 32 a6 6 0 0 0 6 6" fill="none" stroke={lineArt ? '#000' : '#fff'} strokeWidth="2" strokeLinecap="round" />
          </svg>
          <DiagramLabelPill text={states[1].label} hidden={states[1].hidden} show={show} lineArt={lineArt} accent="#0891b2" bg="#fff" onToggle={() => toggleState(1)} onCommit={(t) => editState(1, t)} />
        </div>

        {/* MŨI TÊN LỎNG <-> KHÍ */}
        <div className="flex flex-col items-center gap-1">
          <DiagramLabelPill text={arrows[2].label} hidden={arrows[2].hidden} show={show} lineArt={lineArt} accent="#ef4444" bg="#fef2f2" onToggle={() => toggleArrow(2)} onCommit={(t) => editArrow(2, t)} />
          <svg viewBox="0 0 110 38" className="h-[2em] w-full" aria-hidden="true">
            <path d="M8 12 Q55 2 100 12" fill="none" stroke={strokeTop} strokeWidth="2.5" markerEnd="url(#arrRed)" />
            <path d="M102 26 Q55 36 10 26" fill="none" stroke={strokeBot} strokeWidth="2.5" markerEnd="url(#arrBlue)" />
          </svg>
          <DiagramLabelPill text={arrows[3].label} hidden={arrows[3].hidden} show={show} lineArt={lineArt} accent="#0284c7" bg="#eff6ff" onToggle={() => toggleArrow(3)} onCommit={(t) => editArrow(3, t)} />
        </div>

        {/* KHÍ */}
        <div
          className="flex flex-col items-center rounded-xl border-2 p-2 text-center"
          style={{ borderColor: lineArt ? '#000' : '#059669', backgroundColor: lineArt ? '#fff' : '#d1fae5' }}
        >
          <svg viewBox="0 0 64 46" className="mb-1 h-[2.4em] w-[3.2em]" aria-hidden="true">
            <path d="M18 34c-5 0-8-3-8-7s3-7 8-7c1-6 6-10 13-10 6 0 11 4 12 9 5 0 9 3 9 8s-4 7-9 7H18z" fill={lineArt ? '#fff' : '#a7f3d0'} stroke={lineArt ? '#000' : '#047857'} strokeWidth="2" />
            <path d="M22 40c1-2 1-4 0-6M32 40c1-2 1-4 0-6M42 40c1-2 1-4 0-6" stroke={lineArt ? '#000' : '#047857'} strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <DiagramLabelPill text={states[2].label} hidden={states[2].hidden} show={show} lineArt={lineArt} accent="#059669" bg="#fff" onToggle={() => toggleState(2)} onCommit={(t) => editState(2, t)} />
        </div>
      </div>
      <div className="mt-1 flex items-center gap-4 text-[0.76em] font-bold text-slate-600">
        <span><span style={{ color: strokeTop }}>→</span> Nhận nhiệt (nóng lên)</span>
        <span><span style={{ color: strokeBot }}>←</span> Tỏa nhiệt (lạnh đi)</span>
      </div>
    </div>
  )
}

/* ============================================================================
   3. SƠ ĐỒ VÒNG TUẦN HOÀN CỦA NƯỚC TRONG TỰ NHIÊN
   ============================================================================ */
export function SciWaterCycleBlock({ b, upd, show, lineArt }) {
  const steps = b.steps || [
    { id: 'water', label: 'Nước ở sông, hồ, biển', hidden: false },
    { id: 'evap', label: 'Bay hơi', hidden: true },
    { id: 'cloud1', label: 'Mây trắng', hidden: true },
    { id: 'cloud2', label: 'Mây đen', hidden: true },
    { id: 'rain', label: 'Mưa rơi trở về', hidden: true },
  ]
  const toggle = (i) => upd((x) => ({
    ...x,
    steps: (x.steps || steps).map((s, j) => (j === i ? { ...s, hidden: !s.hidden } : s)),
  }))
  const edit = (i, label) => upd((x) => ({
    ...x,
    steps: (x.steps || steps).map((s, j) => (j === i ? { ...s, label } : s)),
  }))

  const stroke = lineArt ? '#000' : '#0284c7'

  return (
    <div className="relative mx-auto w-full max-w-[38em] rounded-xl border p-2" style={{ borderColor: lineArt ? '#000' : '#bae6fd', backgroundColor: lineArt ? '#fff' : '#f0f9ff' }}>
      <svg viewBox="0 0 560 220" className="h-auto w-full" aria-hidden="true">
        <defs>
          <marker id="wcArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 1 L10 5 L0 9 z" fill={stroke} />
          </marker>
        </defs>
        {/* Mặt trời */}
        <circle cx="62" cy="44" r="20" fill={lineArt ? '#fff' : '#fde047'} stroke={lineArt ? '#000' : '#ca8a04'} strokeWidth="2" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
          const rad = (a * Math.PI) / 180
          return <line key={a} x1={62 + Math.cos(rad) * 24} y1={44 + Math.sin(rad) * 24} x2={62 + Math.cos(rad) * 31} y2={44 + Math.sin(rad) * 31} stroke={lineArt ? '#000' : '#ca8a04'} strokeWidth="2" strokeLinecap="round" />
        })}
        {/* Mây trắng */}
        <path d="M210 58c-9 0-16-6-16-14s7-14 16-14c3-10 12-16 23-16 12 0 21 7 23 17 8 1 14 6 14 14 0 8-7 13-16 13H210z" fill="#fff" stroke={lineArt ? '#000' : '#64748b'} strokeWidth="2" />
        {/* Mây đen */}
        <path d="M395 62c-10 0-17-6-17-14s7-14 17-14c3-10 13-17 24-17 13 0 22 8 24 18 9 1 15 6 15 14 0 8-7 13-16 13H395z" fill={lineArt ? '#fff' : '#94a3b8'} stroke={lineArt ? '#000' : '#334155'} strokeWidth="2" />
        {/* Hạt mưa */}
        {[395, 412, 429, 446].map((x, idx) => (
          <path key={x} d={`M${x} ${76 + (idx % 2) * 8} l-4 14 M${x - 6} ${102 + (idx % 2) * 8} l-4 14`} stroke={lineArt ? '#000' : '#0284c7'} strokeWidth="2.2" strokeLinecap="round" />
        ))}
        {/* Núi & Mặt đất & Sông biển */}
        <path d="M360 190 L430 132 L505 190 Z" fill={lineArt ? '#fff' : '#86efac'} stroke={lineArt ? '#000' : '#15803d'} strokeWidth="2" />
        <path d="M18 190 Q120 175 230 190 T390 190 L542 190 L542 212 L18 212 Z" fill={lineArt ? '#fff' : '#7dd3fc'} stroke={lineArt ? '#000' : '#0369a1'} strokeWidth="2" />

        {/* Mũi tên vòng tuần hoàn */}
        <path d="M118 168 Q112 108 182 54" fill="none" stroke={stroke} strokeWidth="2.6" strokeDasharray="6 4" markerEnd="url(#wcArr)" />
        <path d="M276 44 L368 44" fill="none" stroke={stroke} strokeWidth="2.6" markerEnd="url(#wcArr)" />
        <path d="M475 74 Q492 128 454 166" fill="none" stroke={stroke} strokeWidth="2.6" markerEnd="url(#wcArr)" />
        <path d="M375 198 L215 198" fill="none" stroke={stroke} strokeWidth="2.6" markerEnd="url(#wcArr)" />
      </svg>

      {/* 5 nhãn tương tác xếp gọn phía dưới / đè gọn theo số thứ tự */}
      <div className="mt-1.5 flex flex-wrap items-center justify-center gap-1.5">
        {steps.map((s, i) => (
          <div key={s.id || i} className="inline-flex items-center gap-1">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[0.72em] font-extrabold text-white" style={{ backgroundColor: lineArt ? '#000' : '#0284c7' }}>
              {i + 1}
            </span>
            <DiagramLabelPill text={s.label} hidden={s.hidden} show={show} lineArt={lineArt} accent="#0284c7" bg="#fff" onToggle={() => toggle(i)} onCommit={(t) => edit(i, t)} />
            {i < steps.length - 1 && <span className="font-bold text-slate-400">→</span>}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================================
   4. BIỂU ĐỒ THÀNH PHẦN KHÔNG KHÍ
   ============================================================================ */
export function SciAirPieBlock({ b, upd, show, lineArt }) {
  const parts = b.parts || [
    { id: 'n2', label: 'Khí ni-tơ (~78%)', pct: 78, color: '#38bdf8', hidden: true },
    { id: 'o2', label: 'Khí ô-xi (~21%)', pct: 21, color: '#10b981', hidden: true },
    { id: 'co2', label: 'Khí các-bô-níc và khí khác (~1%)', pct: 1, color: '#f59e0b', hidden: true },
  ]
  const toggle = (i) => upd((x) => ({
    ...x,
    parts: (x.parts || parts).map((p, j) => (j === i ? { ...p, hidden: !p.hidden } : p)),
  }))
  const edit = (i, label) => upd((x) => ({
    ...x,
    parts: (x.parts || parts).map((p, j) => (j === i ? { ...p, label } : p)),
  }))

  // Tính cung tròn SVG (r = 62, cx = 80, cy = 80)
  const cx = 80, cy = 80, r = 62
  const arc = (startDeg, endDeg) => {
    const s = ((startDeg - 90) * Math.PI) / 180
    const e = ((endDeg - 90) * Math.PI) / 180
    const x1 = cx + r * Math.cos(s), y1 = cy + r * Math.sin(s)
    const x2 = cx + r * Math.cos(e), y2 = cy + r * Math.sin(e)
    const large = endDeg - startDeg > 180 ? 1 : 0
    return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-5 py-1">
      <svg viewBox="0 0 160 160" className="h-[9.5em] w-[9.5em] flex-none" aria-label="Biểu đồ thành phần không khí">
        <defs>
          <pattern id="airHatch1" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="6" stroke="#000" strokeWidth="1.2" />
          </pattern>
          <pattern id="airHatch2" width="6" height="6" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.2" fill="#000" />
          </pattern>
        </defs>
        {/* 78% = 280.8 deg */}
        <path d={arc(0, 280.8)} fill={lineArt ? 'url(#airHatch1)' : parts[0].color} stroke={lineArt ? '#000' : '#fff'} strokeWidth="2" />
        {/* 21% = 75.6 deg -> 280.8 to 356.4 */}
        <path d={arc(280.8, 356.4)} fill={lineArt ? 'url(#airHatch2)' : parts[1].color} stroke={lineArt ? '#000' : '#fff'} strokeWidth="2" />
        {/* 1% = 3.6 deg -> 356.4 to 360 */}
        <path d={arc(356.4, 360)} fill={lineArt ? '#000' : parts[2].color} stroke={lineArt ? '#000' : '#fff'} strokeWidth="1.5" />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={lineArt ? '#000' : '#0f172a'} strokeWidth="1.8" />
        <text x="58" y="102" fontSize="14" fontWeight="800" fill={lineArt ? '#000' : '#0c4a6e'}>78%</text>
        <text x="86" y="48" fontSize="12" fontWeight="800" fill={lineArt ? '#000' : '#064e3b'}>21%</text>
      </svg>

      <div className="flex flex-1 flex-col gap-2 min-w-[14em]">
        <div className="text-[0.82em] font-extrabold text-slate-700">Chú thích các thành phần chính của không khí:</div>
        {parts.map((p, i) => (
          <div key={p.id || i} className="flex items-center gap-2">
            <span
              className="h-4 w-4 flex-none rounded border"
              style={{
                backgroundColor: lineArt ? (i === 2 ? '#000' : '#fff') : p.color,
                borderColor: lineArt ? '#000' : 'rgba(0,0,0,0.2)',
                WebkitPrintColorAdjust: 'exact',
                printColorAdjust: 'exact',
              }}
            />
            <span className="text-[0.82em] font-bold text-slate-600">{p.pct}%:</span>
            <DiagramLabelPill text={p.label} hidden={p.hidden} show={show} lineArt={lineArt} accent={p.color} bg="#f8fafc" onToggle={() => toggle(i)} onCommit={(t) => edit(i, t)} />
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================================
   5. SƠ ĐỒ QUANG HỢP & TRAO ĐỔI CHẤT (THỰC VẬT / ĐỘNG VẬT)
   ============================================================================ */
export function SciExchangeBlock({ b, upd, show, lineArt }) {
  const mode = b.mode || 'plant' // 'plant' | 'animal'
  const ins = b.ins || (mode === 'plant'
    ? [{ label: 'Ánh sáng mặt trời', hidden: false }, { label: 'Khí các-bô-níc', hidden: true }, { label: 'Nước và chất khoáng', hidden: true }]
    : [{ label: 'Khí ô-xi', hidden: true }, { label: 'Nước', hidden: false }, { label: 'Thức ăn', hidden: true }])
  const outs = b.outs || (mode === 'plant'
    ? [{ label: 'Khí ô-xi', hidden: true }, { label: 'Hơi nước', hidden: true }]
    : [{ label: 'Khí các-bô-níc', hidden: true }, { label: 'Chất thải, nước tiểu', hidden: true }])

  const switchMode = (nextMode) => {
    const nextIns = nextMode === 'plant'
      ? [{ label: 'Ánh sáng mặt trời', hidden: false }, { label: 'Khí các-bô-níc', hidden: true }, { label: 'Nước và chất khoáng', hidden: true }]
      : [{ label: 'Khí ô-xi', hidden: true }, { label: 'Nước', hidden: false }, { label: 'Thức ăn', hidden: true }]
    const nextOuts = nextMode === 'plant'
      ? [{ label: 'Khí ô-xi', hidden: true }, { label: 'Hơi nước', hidden: true }]
      : [{ label: 'Khí các-bô-níc', hidden: true }, { label: 'Chất thải, nước tiểu', hidden: true }]
    upd((x) => ({ ...x, mode: nextMode, ins: nextIns, outs: nextOuts }))
  }

  const toggleArr = (key, arr, i) => upd((x) => ({ ...x, [key]: (x[key] || arr).map((it, j) => (j === i ? { ...it, hidden: !it.hidden } : it)) }))
  const editArr = (key, arr, i, label) => upd((x) => ({ ...x, [key]: (x[key] || arr).map((it, j) => (j === i ? { ...it, label } : it)) }))

  return (
    <div>
      <div className="no-print mb-2 flex items-center gap-1.5 text-[0.76em]">
        <span className="font-bold text-slate-500">Chế độ sơ đồ:</span>
        {[['plant', '🌱 Thực vật (Quang hợp & TĐC)'], ['animal', '🐾 Động vật (Trao đổi chất)']].map(([m, lb]) => (
          <button key={m} type="button" onClick={() => switchMode(m)}
            className={`cursor-pointer rounded-lg border px-2 py-0.5 font-bold ${mode === m ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-200 bg-white text-slate-600'}`}>
            {lb}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-xl border p-2.5" style={{ borderColor: lineArt ? '#000' : '#a7f3d0', backgroundColor: lineArt ? '#fff' : '#f0fdf4' }}>
        {/* LẤY VÀO */}
        <div className="flex flex-col gap-1.5">
          <div className="text-center text-[0.8em] font-extrabold uppercase tracking-wide" style={{ color: lineArt ? '#000' : '#047857' }}>
            Lấy vào →
          </div>
          {ins.map((it, i) => (
            <div key={i} className="flex items-center justify-end gap-1">
              <DiagramLabelPill text={it.label} hidden={it.hidden} show={show} lineArt={lineArt} accent="#10b981" bg="#fff" onToggle={() => toggleArr('ins', ins, i)} onCommit={(t) => editArr('ins', ins, i, t)} />
              <span className="font-extrabold" style={{ color: lineArt ? '#000' : '#059669' }}>→</span>
            </div>
          ))}
        </div>

        {/* ĐỐI TƯỢNG TRUNG TÂM */}
        <div
          className="flex flex-col items-center justify-center rounded-2xl border-2 px-3 py-2 text-center"
          style={{ borderColor: lineArt ? '#000' : '#059669', backgroundColor: '#fff' }}
        >
          {mode === 'plant' ? (
            <svg viewBox="0 0 70 72" className="h-[3.8em] w-[3.8em]" aria-hidden="true">
              <path d="M35 62 L35 28" stroke={lineArt ? '#000' : '#15803d'} strokeWidth="3.5" strokeLinecap="round" />
              <path d="M35 42 C18 42 14 26 24 22 C32 20 35 30 35 42z" fill={lineArt ? '#fff' : '#4ade80'} stroke={lineArt ? '#000' : '#15803d'} strokeWidth="2" />
              <path d="M35 36 C52 36 56 20 46 16 C38 14 35 24 35 36z" fill={lineArt ? '#fff' : '#22c55e'} stroke={lineArt ? '#000' : '#15803d'} strokeWidth="2" />
              <path d="M22 62 Q35 56 48 62 M28 62 L24 68 M35 62 L35 69 M42 62 L46 68" fill="none" stroke={lineArt ? '#000' : '#92400e'} strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 76 64" className="h-[3.5em] w-[4em]" aria-hidden="true">
              <ellipse cx="40" cy="36" rx="22" ry="15" fill={lineArt ? '#fff' : '#fed7aa'} stroke={lineArt ? '#000' : '#c2410c'} strokeWidth="2" />
              <circle cx="20" cy="24" r="10" fill={lineArt ? '#fff' : '#fed7aa'} stroke={lineArt ? '#000' : '#c2410c'} strokeWidth="2" />
              <ellipse cx="17" cy="12" rx="3" ry="8" fill={lineArt ? '#fff' : '#fdba74'} stroke={lineArt ? '#000' : '#c2410c'} strokeWidth="1.8" />
              <ellipse cx="24" cy="12" rx="3" ry="8" fill={lineArt ? '#fff' : '#fdba74'} stroke={lineArt ? '#000' : '#c2410c'} strokeWidth="1.8" />
              <circle cx="17" cy="23" r="1.6" fill="#000" />
              <circle cx="62" cy="35" r="4" fill={lineArt ? '#fff' : '#fff7ed'} stroke={lineArt ? '#000' : '#c2410c'} strokeWidth="1.8" />
            </svg>
          )}
          <span className="mt-1 text-[0.82em] font-extrabold text-slate-800">
            {mode === 'plant' ? 'THỰC VẬT' : 'ĐỘNG VẬT'}
          </span>
        </div>

        {/* THẢI RA */}
        <div className="flex flex-col gap-1.5">
          <div className="text-center text-[0.8em] font-extrabold uppercase tracking-wide" style={{ color: lineArt ? '#000' : '#b45309' }}>
            → Thải ra
          </div>
          {outs.map((it, i) => (
            <div key={i} className="flex items-center justify-start gap-1">
              <span className="font-extrabold" style={{ color: lineArt ? '#000' : '#d97706' }}>→</span>
              <DiagramLabelPill text={it.label} hidden={it.hidden} show={show} lineArt={lineArt} accent="#f59e0b" bg="#fff" onToggle={() => toggleArr('outs', outs, i)} onCommit={(t) => editArr('outs', outs, i, t)} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   6. SƠ ĐỒ CẤU TẠO NẤM MŨ
   ============================================================================ */
export function SciMushroomBlock({ b, upd, show, lineArt }) {
  const parts = b.parts || [
    { id: 'cap', label: 'Mũ nấm', hidden: true },
    { id: 'stem', label: 'Thân nấm', hidden: true },
    { id: 'base', label: 'Chân nấm', hidden: true },
  ]
  const toggle = (i) => upd((x) => ({
    ...x,
    parts: (x.parts || parts).map((p, j) => (j === i ? { ...p, hidden: !p.hidden } : p)),
  }))
  const edit = (i, label) => upd((x) => ({
    ...x,
    parts: (x.parts || parts).map((p, j) => (j === i ? { ...p, label } : p)),
  }))

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 rounded-xl border p-2.5" style={{ borderColor: lineArt ? '#000' : '#d8b4fe', backgroundColor: lineArt ? '#fff' : '#faf5ff' }}>
      <svg viewBox="0 0 210 175" className="h-[10em] w-[12em] flex-none" aria-label="Sơ đồ cấu tạo nấm mũ">
        {/* Mặt đất */}
        <path d="M22 152 Q85 144 150 152" fill="none" stroke={lineArt ? '#000' : '#78350f'} strokeWidth="2.5" strokeLinecap="round" />
        {/* Chân nấm (sợi nấm) */}
        <path d="M74 148 L66 164 M84 148 L84 166 M94 148 L104 164" stroke={lineArt ? '#000' : '#a16207'} strokeWidth="2" strokeLinecap="round" />
        {/* Thân nấm */}
        <path d="M72 78 C72 105 69 130 68 148 L100 148 C99 130 96 105 96 78 Z" fill={lineArt ? '#fff' : '#fef3c7'} stroke={lineArt ? '#000' : '#92400e'} strokeWidth="2.2" />
        {/* Dưới mũ (phiến nấm) */}
        <ellipse cx="84" cy="76" rx="52" ry="11" fill={lineArt ? '#fff' : '#fde68a'} stroke={lineArt ? '#000' : '#92400e'} strokeWidth="2" />
        {/* Mũ nấm */}
        <path d="M30 76 C30 34 55 18 84 18 C113 18 138 34 138 76 Q84 62 30 76 Z" fill={lineArt ? '#fff' : '#c084fc'} stroke={lineArt ? '#000' : '#6b21a8'} strokeWidth="2.2" />
        {/* Đốm trên mũ nấm */}
        <circle cx="62" cy="42" r="6" fill="#fff" stroke={lineArt ? '#000' : 'none'} strokeWidth="1.2" />
        <circle cx="98" cy="36" r="5" fill="#fff" stroke={lineArt ? '#000' : 'none'} strokeWidth="1.2" />
        <circle cx="114" cy="54" r="4.5" fill="#fff" stroke={lineArt ? '#000' : 'none'} strokeWidth="1.2" />

        {/* 3 đường chỉ số */}
        <line x1="122" y1="42" x2="188" y2="42" stroke={lineArt ? '#000' : '#6b21a8'} strokeWidth="1.8" strokeDasharray="4 2" />
        <circle cx="122" cy="42" r="3" fill={lineArt ? '#000' : '#6b21a8'} />
        <text x="192" y="46" fontSize="13" fontWeight="800" fill={lineArt ? '#000' : '#6b21a8'}>1</text>

        <line x1="97" y1="108" x2="188" y2="108" stroke={lineArt ? '#000' : '#6b21a8'} strokeWidth="1.8" strokeDasharray="4 2" />
        <circle cx="97" cy="108" r="3" fill={lineArt ? '#000' : '#6b21a8'} />
        <text x="192" y="112" fontSize="13" fontWeight="800" fill={lineArt ? '#000' : '#6b21a8'}>2</text>

        <line x1="98" y1="154" x2="188" y2="154" stroke={lineArt ? '#000' : '#6b21a8'} strokeWidth="1.8" strokeDasharray="4 2" />
        <circle cx="98" cy="154" r="3" fill={lineArt ? '#000' : '#6b21a8'} />
        <text x="192" y="158" fontSize="13" fontWeight="800" fill={lineArt ? '#000' : '#6b21a8'}>3</text>
      </svg>

      <div className="flex flex-col gap-2.5">
        <div className="text-[0.82em] font-extrabold text-slate-700">Ghi tên các bộ phận của nấm mũ:</div>
        {parts.map((p, i) => (
          <div key={p.id || i} className="flex items-center gap-2">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[0.75em] font-extrabold text-white" style={{ backgroundColor: lineArt ? '#000' : '#9333ea' }}>
              {i + 1}
            </span>
            <DiagramLabelPill text={p.label} hidden={p.hidden} show={show} lineArt={lineArt} accent="#9333ea" bg="#fff" onToggle={() => toggle(i)} onCommit={(t) => edit(i, t)} />
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================================
   7. SƠ ĐỒ THÁP DINH DƯỠNG (TRẺ 6–11 TUỔI)
   ============================================================================ */
export function SciPyramidBlock({ b, upd, show, lineArt }) {
  const tiers = b.tiers || [
    { label: 'Muối, đường (Ăn hạn chế)', color: '#fecdd3', border: '#e11d48', hidden: true },
    { label: 'Dầu, mỡ (Ăn có mức độ)', color: '#fde68a', border: '#d97706', hidden: true },
    { label: 'Thịt, cá, trứng, đậu & Sữa (Ăn vừa phải)', color: '#fed7aa', border: '#ea580c', hidden: true },
    { label: 'Rau xanh, củ, quả chín (Ăn nhiều)', color: '#bbf7d0', border: '#16a34a', hidden: false },
    { label: 'Ngũ cốc (cơm, bún, khoai) + Nước & Vận động (Ăn đủ)', color: '#bae6fd', border: '#0284c7', hidden: false },
  ]
  const toggle = (i) => upd((x) => ({
    ...x,
    tiers: (x.tiers || tiers).map((t, j) => (j === i ? { ...t, hidden: !t.hidden } : t)),
  }))
  const edit = (i, label) => upd((x) => ({
    ...x,
    tiers: (x.tiers || tiers).map((t, j) => (j === i ? { ...t, label } : t)),
  }))

  const widths = ['40%', '54%', '68%', '82%', '96%']

  return (
    <div className="flex flex-col items-center gap-1 py-1">
      {tiers.map((t, i) => (
        <div
          key={i}
          className="flex min-h-[2.1em] items-center justify-center rounded-lg border-2 px-2 py-1 text-center"
          style={{
            width: widths[i] || '96%',
            backgroundColor: lineArt ? '#fff' : t.color,
            borderColor: lineArt ? '#000' : t.border,
            WebkitPrintColorAdjust: 'exact',
            printColorAdjust: 'exact',
          }}
        >
          <span className="mr-1.5 text-[0.75em] font-extrabold text-slate-600">Tầng {i + 1}:</span>
          <DiagramLabelPill text={t.label} hidden={t.hidden} show={show} lineArt={lineArt} accent={t.border} bg="#ffffffcc" onToggle={() => toggle(i)} onCommit={(val) => edit(i, val)} />
        </div>
      ))}
    </div>
  )
}

/* ============================================================================
   8. SƠ ĐỒ CHUỖI THỨC ĂN TRONG TỰ NHIÊN
   ============================================================================ */
export function SciFoodChainBlock({ b, upd, show, lineArt }) {
  const links = b.links || [
    { name: 'Cỏ', hidden: false },
    { name: 'Châu chấu', hidden: true },
    { name: 'Ếch', hidden: false },
    { name: 'Rắn', hidden: true },
    { name: 'Đại bàng', hidden: false },
  ]
  const toggle = (i) => upd((x) => ({
    ...x,
    links: (x.links || links).map((l, j) => (j === i ? { ...l, hidden: !l.hidden } : l)),
  }))
  const edit = (i, name) => upd((x) => ({
    ...x,
    links: (x.links || links).map((l, j) => (j === i ? { ...l, name } : l)),
  }))
  const addLink = () => {
    if (links.length >= 6) return
    upd((x) => ({ ...x, links: [...(x.links || links), { name: 'Sinh vật mới', hidden: false }] }))
  }
  const removeLink = () => {
    if (links.length <= 3) return
    upd((x) => ({ ...x, links: (x.links || links).slice(0, -1) }))
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="no-print flex items-center gap-1.5 text-[0.75em] font-bold text-slate-500">
        <span>Số mắt xích ({links.length}):</span>
        <button type="button" onClick={removeLink} disabled={links.length <= 3} className="tbtn !h-5 !w-5"><Minus size={11} /></button>
        <button type="button" onClick={addLink} disabled={links.length >= 6} className="tbtn !h-5 !w-5"><Plus size={11} /></button>
        <span className="ml-2 font-normal text-slate-400">Bấm con mắt trên ô để đục lỗ ? cho HS điền</span>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-xl border p-2.5" style={{ borderColor: lineArt ? '#000' : '#86efac', backgroundColor: lineArt ? '#fff' : '#f0fdf4' }}>
        {links.map((lk, i) => (
          <React.Fragment key={i}>
            <div
              className="flex min-w-[5.2em] flex-col items-center rounded-xl border-2 px-2 py-1.5"
              style={{
                borderColor: lineArt ? '#000' : i === 0 ? '#16a34a' : '#0891b2',
                backgroundColor: lineArt ? '#fff' : i === 0 ? '#dcfce7' : '#ffffff',
                WebkitPrintColorAdjust: 'exact',
                printColorAdjust: 'exact',
              }}
            >
              <span className="mb-0.5 text-[0.68em] font-extrabold uppercase text-slate-500">
                {i === 0 ? '🌱 Thực vật' : `Mắt xích ${i + 1}`}
              </span>
              <DiagramLabelPill text={lk.name} hidden={lk.hidden} show={show} lineArt={lineArt} accent={i === 0 ? '#16a34a' : '#0891b2'} bg="#fff" onToggle={() => toggle(i)} onCommit={(t) => edit(i, t)} />
            </div>
            {i < links.length - 1 && (
              <svg viewBox="0 0 36 20" className="h-[1.2em] w-[2em] flex-none" aria-hidden="true">
                <line x1="2" y1="10" x2="26" y2="10" stroke={lineArt ? '#000' : '#15803d'} strokeWidth="2.6" />
                <polygon points="24,4 35,10 24,16" fill={lineArt ? '#000' : '#15803d'} />
              </svg>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

/* ============================================================================
   9. THẺ NHIỆT KẾ & THANG CẤP GIÓ
   ============================================================================ */
export function SciThermoWindBlock({ b, upd, show, lineArt }) {
  const mode = b.mode || 'thermo' // 'thermo' | 'wind'
  const thermos = b.thermos || [
    { label: 'Nước đá đang tan', temp: 0 },
    { label: 'Nước ấm rửa tay', temp: 37 },
    { label: 'Nước đang sôi', temp: 100 },
  ]
  const windRows = b.windRows || [
    { level: 'Cấp 2 – 3', name: 'Gió nhẹ', sign: 'Lá cây rung nhẹ, cờ bay phấp phới', hidden: false },
    { level: 'Cấp 5 – 6', name: 'Gió khá mạnh', sign: 'Cây nhỏ đung đưa, đi ngược gió khó khăn', hidden: true },
    { level: 'Cấp 8 – 9', name: 'Bão', sign: 'Gãy cành cây, tốc mái nhà tạm, biển động mạnh', hidden: true },
    { level: 'Cấp 10 – 12', name: 'Bão rất mạnh', sign: 'Cây to bật gốc, rất nguy hiểm — cần trú ẩn an toàn', hidden: true },
  ]

  const setTemp = (i, val) => {
    const t = Math.max(0, Math.min(100, Number(val) || 0))
    upd((x) => ({ ...x, thermos: (x.thermos || thermos).map((it, j) => (j === i ? { ...it, temp: t } : it)) }))
  }
  const setThermoLabel = (i, label) => upd((x) => ({
    ...x,
    thermos: (x.thermos || thermos).map((it, j) => (j === i ? { ...it, label } : it)),
  }))

  const toggleWind = (i) => upd((x) => ({
    ...x,
    windRows: (x.windRows || windRows).map((r, j) => (j === i ? { ...r, hidden: !r.hidden } : r)),
  }))
  const editWind = (i, patch) => upd((x) => ({
    ...x,
    windRows: (x.windRows || windRows).map((r, j) => (j === i ? { ...r, ...patch } : r)),
  }))

  return (
    <div>
      <div className="no-print mb-2 flex items-center gap-1.5 text-[0.76em]">
        <span className="font-bold text-slate-500">Loại thẻ:</span>
        {[['thermo', '🌡️ Nhiệt kế (°C)'], ['wind', '🌪️ Thang cấp gió bão']].map(([m, lb]) => (
          <button key={m} type="button" onClick={() => upd((x) => ({ ...x, mode: m }))}
            className={`cursor-pointer rounded-lg border px-2 py-0.5 font-bold ${mode === m ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-200 bg-white text-slate-600'}`}>
            {lb}
          </button>
        ))}
      </div>

      {mode === 'thermo' ? (
        <div className="flex flex-wrap items-end justify-around gap-3 py-1">
          {thermos.map((th, i) => {
            const pct = Math.max(0, Math.min(100, Number(th.temp) || 0))
            const fillH = Math.round((pct / 100) * 86)
            const fillY = 104 - fillH
            return (
              <div key={i} className="flex flex-col items-center rounded-xl border p-2" style={{ borderColor: lineArt ? '#000' : '#cbd5e1', backgroundColor: '#fff', minWidth: '8.5em' }}>
                <svg viewBox="0 0 70 140" className="h-[7.5em] w-[3.8em]" aria-label={`Nhiệt kế ${pct} độ C`}>
                  {/* Thân nhiệt kế */}
                  <rect x="24" y="10" width="12" height="100" rx="6" fill="#fff" stroke={lineArt ? '#000' : '#334155'} strokeWidth="2" />
                  <circle cx="30" cy="118" r="13" fill={lineArt ? '#000' : '#ef4444'} stroke={lineArt ? '#000' : '#334155'} strokeWidth="2" />
                  {/* Cột thủy ngân */}
                  <rect x="27" y={fillY} width="6" height={fillH + 10} fill={lineArt ? '#000' : '#ef4444'} />
                  {/* Vạch chia 0 - 100 */}
                  {[0, 20, 40, 60, 80, 100].map((v) => {
                    const y = 104 - (v / 100) * 86
                    return (
                      <g key={v}>
                        <line x1="38" y1={y} x2="45" y2={y} stroke="#0f172a" strokeWidth="1.5" />
                        <text x="48" y={y + 3} fontSize="8.5" fontWeight="700" fill="#0f172a">{v}°</text>
                      </g>
                    )
                  })}
                </svg>
                <div className="mt-1 text-center text-[0.82em] font-bold text-slate-800">
                  <Editable value={th.label} onCommit={(t) => setThermoLabel(i, t)} />
                </div>
                <div className="mt-1 inline-flex items-center gap-1 text-[0.85em] font-bold">
                  <span>Nhiệt độ:</span>
                  <span className="box min-w-[2.6em]">{show && <span className="ans">{pct}</span>}</span>
                  <span>°C</span>
                </div>
                <div className="no-print mt-1 flex items-center gap-1">
                  <input type="range" min={0} max={100} value={pct} onChange={(e) => setTemp(i, e.target.value)} className="w-16 cursor-pointer accent-emerald-600" />
                  <span className="text-[10px] font-bold text-slate-500">{pct}°C</span>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <table className="w-full border-collapse text-[0.86em]">
          <thead>
            <tr style={{ backgroundColor: lineArt ? '#fff' : '#ecfeff' }}>
              <th className="border px-2 py-1 text-left font-extrabold" style={{ borderColor: lineArt ? '#000' : '#67e8f9', width: '18%' }}>Cấp gió</th>
              <th className="border px-2 py-1 text-left font-extrabold" style={{ borderColor: lineArt ? '#000' : '#67e8f9', width: '24%' }}>Tên gọi</th>
              <th className="border px-2 py-1 text-left font-extrabold" style={{ borderColor: lineArt ? '#000' : '#67e8f9' }}>Dấu hiệu nhận biết &amp; Mức độ ảnh hưởng</th>
            </tr>
          </thead>
          <tbody>
            {windRows.map((r, i) => (
              <tr key={i}>
                <td className="border px-2 py-1 font-extrabold" style={{ borderColor: lineArt ? '#000' : '#cbd5e1' }}>
                  <Editable value={r.level} onCommit={(t) => editWind(i, { level: t })} />
                </td>
                <td className="border px-2 py-1" style={{ borderColor: lineArt ? '#000' : '#cbd5e1' }}>
                  <DiagramLabelPill text={r.name} hidden={r.hidden} show={show} lineArt={lineArt} accent="#0891b2" bg="#f0f9ff" onToggle={() => toggleWind(i)} onCommit={(t) => editWind(i, { name: t })} />
                </td>
                <td className="border px-2 py-1 font-medium text-slate-800" style={{ borderColor: lineArt ? '#000' : '#cbd5e1' }}>
                  <Editable value={r.sign} onCommit={(t) => editWind(i, { sign: t })} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

/* ============================================================================
   10. BẢNG PHÂN LOẠI KHOA HỌC (2–4 CỘT)
   ============================================================================ */
export function SciClassifyBlock({ b, upd, show, lineArt, lineStyle }) {
  const columns = b.columns || [
    { title: 'Vật dẫn nhiệt tốt', answers: ['Thìa nhôm', 'Nồi đồng', 'Chảo inox'] },
    { title: 'Vật dẫn nhiệt kém', answers: ['Đũa gỗ', 'Bát sứ', 'Cốc nhựa'] },
  ]
  const bank = b.bank || columns.flatMap((c) => c.answers || [])
  const lineCls = lineStyle === 'oly4' ? 'oly4-line' : 'dline'

  const editColTitle = (i, title) => upd((x) => ({
    ...x,
    columns: (x.columns || columns).map((c, j) => (j === i ? { ...c, title } : c)),
  }))
  const editColAns = (i, txt) => upd((x) => ({
    ...x,
    columns: (x.columns || columns).map((c, j) => (j === i ? { ...c, answers: txt.split(',').map((s) => s.trim()).filter(Boolean) } : c)),
  }))
  const addCol = () => {
    if (columns.length >= 4) return
    upd((x) => ({ ...x, columns: [...(x.columns || columns), { title: `Nhóm ${columns.length + 1}`, answers: [] }] }))
  }
  const removeCol = () => {
    if (columns.length <= 2) return
    upd((x) => ({ ...x, columns: (x.columns || columns).slice(0, -1) }))
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="no-print flex items-center gap-1.5 text-[0.75em] font-bold text-slate-500">
        <span>Số cột phân loại ({columns.length}):</span>
        <button type="button" onClick={removeCol} disabled={columns.length <= 2} className="tbtn !h-5 !w-5"><Minus size={11} /></button>
        <button type="button" onClick={addCol} disabled={columns.length >= 4} className="tbtn !h-5 !w-5"><Plus size={11} /></button>
      </div>

      {/* Ngân hàng từ / vật mẫu */}
      <div
        className="flex flex-wrap items-center gap-1.5 rounded-xl border border-dashed px-2.5 py-1.5 text-[0.85em]"
        style={{ borderColor: lineArt ? '#000' : '#0891b2', backgroundColor: lineArt ? '#fff' : '#f0fdfa' }}
      >
        <span className="font-extrabold text-slate-700">Các đối tượng:</span>
        {bank.map((item, i) => (
          <span key={i} className="rounded-lg border px-2 py-0.5 font-semibold" style={{ borderColor: lineArt ? '#000' : '#99f6e4', backgroundColor: '#fff' }}>
            <Editable value={item} onCommit={(t) => upd((x) => ({ ...x, bank: (x.bank || bank).map((v, j) => (j === i ? t : v)) }))} />
          </span>
        ))}
      </div>

      {/* Bảng 2–4 cột */}
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}>
        {columns.map((col, i) => (
          <div key={i} className="rounded-xl border bg-white p-2" style={{ borderColor: lineArt ? '#000' : '#cbd5e1' }}>
            <div
              className="mb-1.5 rounded-lg px-2 py-1 text-center text-[0.85em] font-extrabold"
              style={{
                backgroundColor: lineArt ? '#fff' : '#ecfdf5',
                borderBottom: `1.5px solid ${lineArt ? '#000' : '#10b981'}`,
                color: lineArt ? '#000' : '#065f46',
                WebkitPrintColorAdjust: 'exact',
                printColorAdjust: 'exact',
              }}
            >
              <Editable value={col.title} onCommit={(t) => editColTitle(i, t)} />
            </div>
            {show ? (
              <div className="ans min-h-[3.6em] text-[0.86em] font-bold">
                <Editable value={(col.answers || []).join(', ')} onCommit={(t) => editColAns(i, t)} />
              </div>
            ) : (
              <div className="flex flex-col gap-0.5">
                <div className={`${lineCls} h-[1.4em]`} />
                <div className={`${lineCls} h-[1.4em]`} />
                <div className={`${lineCls} h-[1.4em]`} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================================
   11. BẢNG ĐÁNH GIÁ "NÊN LÀM / KHÔNG NÊN LÀM"
   ============================================================================ */
export function SciShouldDoBlock({ b, upd, show, lineArt, lineStyle }) {
  const items = b.items || [
    { action: 'Khóa vòi nước ngay sau khi rửa tay xong.', should: true, reason: 'Tiết kiệm nguồn nước sạch cho mọi người.' },
    { action: 'Vứt rác thải sinh hoạt xuống ao, hồ, sông suối.', should: false, reason: 'Gây ô nhiễm nguồn nước và hại sinh vật.' },
    { action: 'Đeo kính râm hoặc đội mũ khi đi dưới trời nắng gắt.', should: true, reason: 'Bảo vệ mắt khỏi ánh sáng quá mạnh.' },
  ]
  const lineCls = lineStyle === 'oly4' ? 'oly4-line' : 'dline'
  const editItem = (i, patch) => upd((x) => ({
    ...x,
    items: (x.items || items).map((it, j) => (j === i ? { ...it, ...patch } : it)),
  }))

  return (
    <table className="w-full border-collapse text-[0.86em]">
      <thead>
        <tr style={{ backgroundColor: lineArt ? '#fff' : '#ecfdf5' }}>
          <th className="border px-2 py-1.5 text-left font-extrabold" style={{ borderColor: lineArt ? '#000' : '#6ee7b7', width: '40%' }}>Việc làm / Tình huống</th>
          <th className="border px-2 py-1.5 text-center font-extrabold" style={{ borderColor: lineArt ? '#000' : '#6ee7b7', width: '20%' }}>Nên / Không nên</th>
          <th className="border px-2 py-1.5 text-left font-extrabold" style={{ borderColor: lineArt ? '#000' : '#6ee7b7', width: '40%' }}>Giải thích vì sao</th>
        </tr>
      </thead>
      <tbody>
        {items.map((it, i) => (
          <tr key={i}>
            <td className="border px-2 py-1.5 font-semibold text-slate-800" style={{ borderColor: lineArt ? '#000' : '#cbd5e1' }}>
              <Editable value={it.action} onCommit={(t) => editItem(i, { action: t })} />
            </td>
            <td className="border px-2 py-1.5 text-center" style={{ borderColor: lineArt ? '#000' : '#cbd5e1' }}>
              <div className="flex flex-col items-start gap-1 pl-1 text-[0.88em] font-bold">
                <button type="button" onClick={() => editItem(i, { should: true })} className="inline-flex cursor-pointer items-center gap-1">
                  <span className="inline-flex h-[1.1em] w-[1.1em] items-center justify-center rounded border-[1.5px] border-slate-700 bg-white">
                    {show && it.should ? <span className="ans">✓</span> : ''}
                  </span>
                  <span>Nên</span>
                </button>
                <button type="button" onClick={() => editItem(i, { should: false })} className="inline-flex cursor-pointer items-center gap-1">
                  <span className="inline-flex h-[1.1em] w-[1.1em] items-center justify-center rounded border-[1.5px] border-slate-700 bg-white">
                    {show && !it.should ? <span className="ans">✓</span> : ''}
                  </span>
                  <span>Không nên</span>
                </button>
              </div>
            </td>
            <td className="border px-2 py-1.5 align-top" style={{ borderColor: lineArt ? '#000' : '#cbd5e1' }}>
              {show ? (
                <div className="ans font-bold">
                  <Editable value={it.reason || ''} onCommit={(t) => editItem(i, { reason: t })} />
                </div>
              ) : (
                <div>
                  <div className={`${lineCls} h-[1.35em]`} />
                  <div className={`${lineCls} h-[1.35em]`} />
                </div>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/* ============================================================================
   12. KHUNG LẬP THỰC ĐƠN CÂN BẰNG / KẾ HOẠCH CHĂM SÓC CÂY TRỒNG, VẬT NUÔI
   ============================================================================ */
export function SciPlanMenuBlock({ b, upd, show, lineArt, lineStyle }) {
  const mode = b.mode || 'menu' // 'menu' | 'care'
  const rows = b.rows || (mode === 'menu'
    ? [
        { slot: 'Bữa sáng', hint: 'Bột đường + Đạm + Sữa', ans: 'Phở bò hoặc bánh mì trứng + 1 ly sữa tươi' },
        { slot: 'Bữa trưa', hint: 'Đủ 4 nhóm chất dinh dưỡng', ans: 'Cơm trắng, cá kho, canh rau cải thịt băm, tráng miệng cam' },
        { slot: 'Bữa tối', hint: 'Nhẹ nhàng, nhiều rau xanh', ans: 'Cơm, đậu phụ sốt cà chua, rau muống luộc, chuối chín' },
      ]
    : [
        { slot: 'Nước & Ánh sáng', hint: 'Tưới nước / Đặt nơi đủ sáng', ans: 'Tưới nước vừa đủ vào sáng sớm, đặt cây nơi có ánh sáng' },
        { slot: 'Dinh dưỡng / Thức ăn', hint: 'Bón phân / Cho ăn đủ chất', ans: 'Bón phân hữu cơ định kì / Cho vật nuôi ăn sạch, đúng giờ' },
        { slot: 'Vệ sinh & Bảo vệ', hint: 'Bắt sâu / Giữ chuồng sạch', ans: 'Nhổ cỏ, bắt sâu / Vệ sinh chuồng trại thoáng mát, tiêm phòng' },
      ])
  const lineCls = lineStyle === 'oly4' ? 'oly4-line' : 'dline'

  const switchMode = (m) => {
    const nextRows = m === 'menu'
      ? [
          { slot: 'Bữa sáng', hint: 'Bột đường + Đạm + Sữa', ans: 'Phở bò hoặc bánh mì trứng + 1 ly sữa tươi' },
          { slot: 'Bữa trưa', hint: 'Đủ 4 nhóm chất dinh dưỡng', ans: 'Cơm trắng, cá kho, canh rau cải thịt băm, tráng miệng cam' },
          { slot: 'Bữa tối', hint: 'Nhẹ nhàng, nhiều rau xanh', ans: 'Cơm, đậu phụ sốt cà chua, rau muống luộc, chuối chín' },
        ]
      : [
          { slot: 'Nước & Ánh sáng', hint: 'Tưới nước / Đặt nơi đủ sáng', ans: 'Tưới nước vừa đủ vào sáng sớm, đặt cây nơi có ánh sáng' },
          { slot: 'Dinh dưỡng / Thức ăn', hint: 'Bón phân / Cho ăn đủ chất', ans: 'Bón phân hữu cơ định kì / Cho vật nuôi ăn sạch, đúng giờ' },
          { slot: 'Vệ sinh & Bảo vệ', hint: 'Bắt sâu / Giữ chuồng sạch', ans: 'Nhổ cỏ, bắt sâu / Vệ sinh chuồng trại thoáng mát, tiêm phòng' },
        ]
    upd((x) => ({ ...x, mode: m, rows: nextRows }))
  }

  const editRow = (i, patch) => upd((x) => ({
    ...x,
    rows: (x.rows || rows).map((r, j) => (j === i ? { ...r, ...patch } : r)),
  }))

  return (
    <div>
      <div className="no-print mb-2 flex items-center gap-1.5 text-[0.76em]">
        <span className="font-bold text-slate-500">Mẫu khung vận dụng:</span>
        {[['menu', '🥗 Thực đơn cân bằng 1 ngày'], ['care', '🌿 Kế hoạch chăm sóc cây/vật nuôi']].map(([m, lb]) => (
          <button key={m} type="button" onClick={() => switchMode(m)}
            className={`cursor-pointer rounded-lg border px-2 py-0.5 font-bold ${mode === m ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-200 bg-white text-slate-600'}`}>
            {lb}
          </button>
        ))}
      </div>

      <table className="w-full border-collapse text-[0.86em]">
        <thead>
          <tr style={{ backgroundColor: lineArt ? '#fff' : '#f0fdf4' }}>
            <th className="border px-2 py-1.5 text-left font-extrabold" style={{ borderColor: lineArt ? '#000' : '#86efac', width: '24%' }}>
              {mode === 'menu' ? 'Bữa ăn' : 'Hạng mục chăm sóc'}
            </th>
            <th className="border px-2 py-1.5 text-left font-extrabold" style={{ borderColor: lineArt ? '#000' : '#86efac', width: '28%' }}>
              {mode === 'menu' ? 'Nhóm chất cần có' : 'Yêu cầu khoa học'}
            </th>
            <th className="border px-2 py-1.5 text-left font-extrabold" style={{ borderColor: lineArt ? '#000' : '#86efac' }}>
              {mode === 'menu' ? 'Món ăn em lựa chọn' : 'Việc làm cụ thể của em'}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td className="border px-2 py-1.5 font-extrabold text-slate-800" style={{ borderColor: lineArt ? '#000' : '#cbd5e1' }}>
                <Editable value={r.slot} onCommit={(t) => editRow(i, { slot: t })} />
              </td>
              <td className="border px-2 py-1.5 text-[0.92em] italic text-slate-600" style={{ borderColor: lineArt ? '#000' : '#cbd5e1' }}>
                <Editable value={r.hint} onCommit={(t) => editRow(i, { hint: t })} />
              </td>
              <td className="border px-2 py-1.5" style={{ borderColor: lineArt ? '#000' : '#cbd5e1' }}>
                {show ? (
                  <div className="ans font-bold">
                    <Editable value={r.ans || ''} onCommit={(t) => editRow(i, { ans: t })} />
                  </div>
                ) : (
                  <div>
                    <div className={`${lineCls} h-[1.35em]`} />
                    <div className={`${lineCls} h-[1.35em]`} />
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ============================================================================
   PHỤ TRỢ 13: KHUNG XỬ LÍ TÌNH HUỐNG & GIẢI THÍCH HIỆN TƯỢNG THỰC TẾ
   ============================================================================ */
export function SciSituationBlock({ b, upd, show, lineArt, lineStyle }) {
  const lineCls = lineStyle === 'oly4' ? 'oly4-line' : 'dline'
  const lines = b.lines || 3
  return (
    <div className="rounded-xl border-2 p-[0.6em]" style={{ borderColor: lineArt ? '#000' : '#06b6d4', backgroundColor: lineArt ? '#fff' : '#ecfeff' }}>
      <div className="mb-1.5 text-[0.92em] font-semibold text-slate-900">
        <span className="mr-1.5 font-extrabold" style={{ color: lineArt ? '#000' : '#0e7490' }}>💡 Tình huống:</span>
        <Editable value={b.scenario || 'Vào ngày trời nồm ẩm, mặt sàn nhà và gương thường đọng nhiều giọt nước nhỏ. Em hãy giải thích hiện tượng đó và nêu cách khắc phục.'} onCommit={(t) => upd((x) => ({ ...x, scenario: t }))} />
      </div>
      <div className="rounded-lg bg-white p-2 border" style={{ borderColor: lineArt ? '#000' : '#cffafe' }}>
        {show ? (
          <div className="ans text-[0.88em] font-bold">
            <Editable value={b.answer || 'Hơi nước trong không khí gặp bề mặt lạnh hơn đã ngưng tụ thành các giọt nước. Cách khắc phục: đóng kín cửa, lau nhà bằng khăn khô hoặc bật máy hút ẩm.'} onCommit={(t) => upd((x) => ({ ...x, answer: t }))} />
          </div>
        ) : (
          Array.from({ length: lines }).map((_, i) => <div key={i} className={`${lineCls} h-[1.5em]`} />)
        )}
      </div>
    </div>
  )
}

/* ============================================================================
   PHỤ TRỢ 14: SƠ ĐỒ TƯ DUY ÔN TẬP CHỦ ĐỀ
   ============================================================================ */
export function SciMindMapBlock({ b, upd, show, lineArt }) {
  const center = b.center || 'CHỦ ĐỀ KHOA HỌC 4'
  const branches = b.branches || [
    { title: 'Nhánh 1', items: [{ label: 'Kiến thức trọng tâm 1', hidden: true }], color: '#0891b2' },
    { title: 'Nhánh 2', items: [{ label: 'Kiến thức trọng tâm 2', hidden: true }], color: '#059669' },
    { title: 'Nhánh 3', items: [{ label: 'Kiến thức trọng tâm 3', hidden: true }], color: '#d97706' },
    { title: 'Nhánh 4', items: [{ label: 'Kiến thức trọng tâm 4', hidden: true }], color: '#e11d48' },
  ]

  const toggleNode = (bi, ni) => upd((x) => ({
    ...x,
    branches: (x.branches || branches).map((br, j) => (j !== bi ? br : {
      ...br,
      items: br.items.map((it, k) => (k === ni ? { ...it, hidden: !it.hidden } : it)),
    })),
  }))
  const editNode = (bi, ni, label) => upd((x) => ({
    ...x,
    branches: (x.branches || branches).map((br, j) => (j !== bi ? br : {
      ...br,
      items: br.items.map((it, k) => (k === ni ? { ...it, label } : it)),
    })),
  }))
  const editBranchTitle = (bi, title) => upd((x) => ({
    ...x,
    branches: (x.branches || branches).map((br, j) => (j === bi ? { ...br, title } : br)),
  }))

  return (
    <div className="rounded-xl border p-2.5" style={{ borderColor: lineArt ? '#000' : '#a7f3d0', backgroundColor: lineArt ? '#fff' : '#f8fafc' }}>
      <div className="mb-2.5 flex justify-center">
        <div
          className="rounded-full border-2 px-4 py-1.5 text-center font-head text-[0.95em] font-extrabold"
          style={{
            borderColor: lineArt ? '#000' : '#059669',
            backgroundColor: lineArt ? '#fff' : '#d1fae5',
            color: lineArt ? '#000' : '#064e3b',
            WebkitPrintColorAdjust: 'exact',
            printColorAdjust: 'exact',
          }}
        >
          <Editable value={center} onCommit={(t) => upd((x) => ({ ...x, center: t }))} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {branches.map((br, bi) => (
          <div key={bi} className="rounded-xl border-2 bg-white p-2" style={{ borderColor: lineArt ? '#000' : br.color }}>
            <div className="mb-1.5 text-[0.84em] font-extrabold" style={{ color: lineArt ? '#000' : br.color }}>
              ◆ <Editable value={br.title} onCommit={(t) => editBranchTitle(bi, t)} />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(br.items || []).map((it, ni) => (
                <DiagramLabelPill
                  key={ni}
                  text={it.label}
                  hidden={it.hidden}
                  show={show}
                  lineArt={lineArt}
                  accent={br.color}
                  bg="#f8fafc"
                  onToggle={() => toggleNode(bi, ni)}
                  onCommit={(t) => editNode(bi, ni, t)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
