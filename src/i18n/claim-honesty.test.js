import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * Standing rule (Lenny ruling t_e2d75a23, 2026-10-31):
 * Satohash never claims notarial equivalence, ESIGN/UETA/eIDAS "satisfaction",
 * guaranteed authenticity, or court use. Marketing surfaces may only say that a
 * proof is independently verifiable evidence of existence-at-a-time and that
 * admissibility and weight are decided in context.
 */
const BANNED = [
  /notary[-\s]equivalent/i,
  /notarized on bitcoin/i,
  /court[-\s]admissible/i,
  /court[-\s]ready/i,
  /legally[-\s]binding/i,
  /guaranteed authenticity/i,
  /bitcoin itself is the notary/i,
  /bitcoin selbst ist der notar/i,
  /bitcoin mismo es el notario/i,
  /bitcoin lui-même est le notaire/i,
  /o próprio bitcoin é o notário/i,
  /bitcoin yenyewe ndiyo notari/i,
  /bitcoin 本身就是公证人/i,
  /he[-\s]said[-\s]she[-\s]said/i,
  /civic notary/i,
  /sovereign notary/i,
  /notarize your first/i,
  /\b18[,. ]000\b/,
  /satisf(y|ies|ont)\b.{0,40}\b(esign|ueta|eidas)\b/i,
  /\b(esign|ueta|eidas)\b.{0,40}satisf(y|ies|ont)\b/i,
  /cumpre os requisitos/i,
  /cumpre os padrões/i,
  /unakidhi mahitaji/i,
  /erfüllt? die anforderungen/i,
  /满足.{0,12}要求/,
  /mathematically (irrefutable|incontestable)/i,
  /matemáticamente irrefutable/i,
  /matematicamente irrefutável/i,
  /mathematisch unbestreitbar/i,
  /不可抵赖/
]

const flatten = (value, out = []) => {
  if (typeof value === 'string') out.push(value)
  else if (Array.isArray(value)) value.forEach((v) => flatten(v, out))
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => flatten(v, out))
  return out
}

const marketingDir = join(process.cwd(), 'src/i18n/marketing')
const translationDir = join(process.cwd(), 'src/i18n/translations')

const surfaces = () => {
  const rows = []
  for (const dir of [marketingDir, translationDir]) {
    for (const file of readdirSync(dir).filter((f) => f.endsWith('.json'))) {
      const data = JSON.parse(readFileSync(join(dir, file), 'utf8'))
      rows.push([`${dir.split('/').slice(-1)[0]}/${file}`, flatten(data).join('\n')])
    }
  }
  rows.push(['public/llms.txt', readFileSync(join(process.cwd(), 'public/llms.txt'), 'utf8')])
  rows.push(['src/seo/pageMeta.js', readFileSync(join(process.cwd(), 'src/seo/pageMeta.js'), 'utf8')])
  return rows
}

describe('claim honesty (Lenny ruling t_e2d75a23)', () => {
  it('no banned notary/evidence claim survives in any locale, llms.txt, or page meta', () => {
    const problems = []
    for (const [surface, text] of surfaces()) {
      for (const rule of BANNED) {
        const hit = text.match(rule)
        if (hit) problems.push(`${surface}: ${hit[0]}`)
      }
    }
    expect(problems).toEqual([])
  })

  it('keeps the honest existence-at-a-time scope where the claim is made', () => {
    const landing = JSON.parse(readFileSync(join(marketingDir, 'landing.en.json'), 'utf8'))
    expect(landing.features.cards.court.body).toMatch(/existence-at-a-time/i)
    expect(landing.features.cards.court.body).toMatch(/decided in context/i)
    expect(landing.features.cards.noMiddleman.body).toMatch(/thousands of independent Bitcoin nodes/i)
    expect(landing.useCases.cards.legal.body).toMatch(/independently verifiable record/i)
  })
})
