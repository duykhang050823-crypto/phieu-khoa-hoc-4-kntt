import { createPage, uid } from './generate'
import { generateScience4Blocks, newScienceBlockOfType } from './science4Data'
import { makeRng } from './rng'

// Trộn thứ tự câu hỏi / đáp án cho các khối Khoa học 4
export function createVariantBlock(block, _kind, seed) {
  const rng = makeRng(seed)
  const b = JSON.parse(JSON.stringify(block))
  b.id = uid()

  if (b.type === 'truefalse' && Array.isArray(b.items)) {
    b.items = rng.shuffle(b.items)
  } else if (b.type === 'mcq' && Array.isArray(b.options)) {
    const keys = ['A', 'B', 'C', 'D']
    const indexed = b.options.map((opt, idx) => ({ ...opt, isCorrect: idx === b.correct }))
    const shuffled = rng.shuffle(indexed)
    b.options = shuffled.map((o, i) => ({ key: keys[i] || o.key, text: o.text }))
    b.correct = Math.max(0, shuffled.findIndex((o) => o.isCorrect))
  } else if (b.type === 'sci_classify' && Array.isArray(b.bank)) {
    b.bank = rng.shuffle(b.bank)
  } else if (b.type === 'sci_should_do' && Array.isArray(b.items)) {
    b.items = rng.shuffle(b.items)
  }
  return b
}

// 1. Tạo Phiếu Mã đề A & Mã đề B (2 trang liên tiếp chống chép bài, tự giữ chuẩn đáp án GV)
export function buildABVariants(sheet, activePage) {
  const srcBlocks = activePage?.blocks || sheet.pages[0]?.blocks || []
  const pageA = createPage('Trang 1 – Mã đề A', JSON.parse(JSON.stringify(srcBlocks)).map((b) => ({ ...b, id: uid() })), {
    showHeader: true,
    canvasItems: JSON.parse(JSON.stringify(activePage?.canvasItems || [])).map((c) => ({ ...c, id: uid() })),
  })
  const seed = (Date.now() % 9973) || 41
  const freshBlocks = generateScience4Blocks(sheet.meta.lessonNo, sheet.meta.goal, seed)
  const evals = srcBlocks.filter((b) => ['selfeval', 'praise', 'footer'].includes(b.type)).map((e) => ({ ...JSON.parse(JSON.stringify(e)), id: uid() }))
  const blocksB = [...freshBlocks.map((b, i) => createVariantBlock(b, sheet.meta.kind, seed + i * 37)), ...evals]
  const pageB = createPage('Trang 2 – Mã đề B (Trộn câu hỏi chống chép bài)', blocksB, {
    showHeader: true,
    canvasItems: JSON.parse(JSON.stringify(activePage?.canvasItems || [])).map((c) => ({ ...c, id: uid() })),
  })
  return [pageA, pageB]
}

// 2. Xuất bộ 3 mức độ phân hóa 1-Click (Cơ bản / Chuẩn SGK / Nâng cao)
export function buildThreeLevelDifferentiation(sheet, activePage) {
  const srcBlocks = activePage?.blocks || sheet.pages[0]?.blocks || []
  const evals = srcBlocks.filter((b) => ['selfeval', 'praise', 'footer'].includes(b.type))
  const exercises = srcBlocks.filter((b) => !['selfeval', 'praise', 'footer'].includes(b.type))

  // Mức 1: Hỗ trợ (Cơ bản) — giữ các câu nhận biết & giảm bớt nhãn đục lỗ
  const basicBlocks = [
    ...exercises.slice(0, Math.max(2, exercises.length - 1)).map((b) => {
      const c = JSON.parse(JSON.stringify(b))
      c.id = uid()
      return c
    }),
    ...evals.map((e) => ({ ...JSON.parse(JSON.stringify(e)), id: uid() })),
  ]

  // Mức 2: Chuẩn SGK
  const stdBlocks = srcBlocks.map((b) => ({ ...JSON.parse(JSON.stringify(b)), id: uid() }))

  // Mức 3: Nâng cao — thêm câu vận dụng xử lí tình huống thực tế
  const challenge = newScienceBlockOfType('sci_situation')
  if (challenge) {
    challenge.prompt = 'Thử thách Vận dụng nâng cao (Giải thích hiện tượng & Đề xuất giải pháp):'
  }

  const advBlocks = [
    ...exercises.map((b, i) => createVariantBlock(b, sheet.meta.kind, 411 + i * 29)),
    ...(challenge ? [challenge] : []),
    ...evals.map((e) => ({ ...JSON.parse(JSON.stringify(e)), id: uid() })),
  ]

  return [
    createPage('Trang 1 – Mức 1: Hỗ trợ (Cơ bản)', basicBlocks, { showHeader: true }),
    createPage('Trang 2 – Mức 2: Chuẩn SGK', stdBlocks, { showHeader: true }),
    createPage('Trang 3 – Mức 3: Nâng cao (Vận dụng thực tế)', advBlocks, { showHeader: true }),
  ]
}
