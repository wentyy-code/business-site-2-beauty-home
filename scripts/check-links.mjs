import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const root = process.cwd()
const files = []
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) {
      if (name === 'node_modules' || name === 'dist' || name.startsWith('.')) continue
      walk(path)
    } else if (/\.(tsx?|html|md)$/.test(name)) files.push(path)
  }
}
walk(root)

const local = []
const external = new Set()
for (const file of files) {
  const text = readFileSync(file, 'utf8')
  for (const match of text.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = match[1]
    if (/^(https?:|tel:|mailto:|#)/.test(url)) {
      if (url.startsWith('http')) external.add(url)
      continue
    }
    local.push({ file: relative(root, file), url })
  }
}

let failed = 0
for (const { file, url } of local) {
  const clean = url.replace(/^\.\//, '').replace(/^\//, '').split('?')[0].split('#')[0]
  if (!clean) continue
  const candidates = [join(root, 'public', clean), join(root, clean)]
  if (!candidates.some(existsSync)) {
    console.error(`MISSING: ${url} (${file})`)
    failed++
  }
}
console.log(`Checked ${local.length} local references. Missing: ${failed}`)
console.log(`External URLs to verify manually (${external.size}):`)
for (const url of external) console.log(` - ${url}`)
if (failed > 0) process.exit(1)
