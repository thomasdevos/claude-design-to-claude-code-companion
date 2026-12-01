import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, test } from 'vitest'

const src = join(dirname(fileURLToPath(import.meta.url)), '..')
const hex = /#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{4}|[\da-f]{3})\b/gi
const functional = /\b(?:rgba?|hsla?)\s*\(/gi
const cssRadius = /\bborder-radius\s*:\s*([^;}]+)/gi
const radiusKey = /\b(?:borderRadius|border-radius)['"]?\s*:\s*/
const radiusValue = /('[^']*'|"[^"]*"|`[^`]*`|[^,;}]+)/
const jsxRadius = new RegExp(radiusKey.source + radiusValue.source, 'g')
const token = /var\(\s*--[\w-]+\s*\)/g

test('screens use design tokens for colour and radius', () => {
  const findings: string[] = []
  for (const file of readdirSync(src, { recursive: true })) {
    if (!/\.(css|tsx)$/.test(file)) continue
    if (/\.(test|spec)\./.test(file)) continue
    if (file === join('design-system', 'tokens.css')) continue

    const source = readFileSync(join(src, file), 'utf8')
    function report(match: RegExpMatchArray) {
      const line = source.slice(0, match.index).split('\n').length
      findings.push(`${file}:${line} ${match[0].trim()}`)
    }
    for (const pattern of [hex, functional]) {
      for (const match of source.matchAll(pattern)) report(match)
    }
    const radius = file.endsWith('.css') ? cssRadius : jsxRadius
    for (const match of source.matchAll(radius)) {
      const rest = match[1].replace(token, '').replace(/['"`\s/]/g, '')
      if (rest || !match[1].includes('var(')) report(match)
    }
  }
  expect(findings).toEqual([])
})
