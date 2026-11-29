// Jalankan dari folder proyek (yang berisi package.json):  node optimize-images.mjs
import sharp from 'sharp'
import { readdir, readFile, writeFile, stat, unlink } from 'node:fs/promises'
import { join, basename, relative, sep } from 'node:path'

const PUBLIC = 'public'
const REF_PATHS = ['src', 'index.html']          // tempat mencari jalur gambar untuk diperbarui
const KEEP = new Set(['preview.png'])            // gambar preview link harus tetap PNG/JPG
const SMALL = ['skills', 'logo']                 // ikon kecil: dibatasi lebih kecil lagi
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

async function walk(dir) {
  const out = []
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name)
    if (e.isDirectory()) out.push(...(await walk(p)))
    else out.push(p)
  }
  return out
}

const files = (await walk(PUBLIC)).filter(
  (f) => /\.(png|jpe?g)$/i.test(f) && !KEEP.has(basename(f).toLowerCase()),
)
const map = new Map()
let before = 0
let after = 0

for (const f of files) {
  const rel = relative(PUBLIC, f).split(sep)
  const out = f.replace(/\.(png|jpe?g)$/i, '.webp')
  const srcSize = (await stat(f)).size
  await sharp(f)
    .rotate()
    .resize({ width: SMALL.includes(rel[0]) ? 256 : 1600, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(out)
  const outSize = (await stat(out)).size
  if (outSize >= srcSize) { await unlink(out); console.log('dilewati (tidak lebih kecil):', rel.join('/')); continue }
  await unlink(f)
  map.set('/' + rel.join('/'), '/' + [...rel.slice(0, -1), basename(out)].join('/'))
  before += srcSize
  after += outSize
}

const targets = []
for (const r of REF_PATHS) {
  try { const s = await stat(r); targets.push(...(s.isDirectory() ? await walk(r) : [r])) } catch { /* abaikan */ }
}
let changed = 0
for (const t of targets.filter((x) => /\.(jsx?|css|html)$/.test(x))) {
  const orig = await readFile(t, 'utf8')
  let txt = orig
  for (const [a, b] of map) txt = txt.replace(new RegExp('(?<=["\'`(])' + esc(a) + '(?=["\'`)])', 'g'), b)
  if (txt !== orig) { await writeFile(t, txt); changed++ }
}

const mb = (n) => (n / 1048576).toFixed(2)
console.log(`\n${map.size} gambar diubah ke WebP`)
console.log(`Ukuran: ${mb(before)} MB -> ${mb(after)} MB`)
console.log(`${changed} file kode diperbarui jalurnya`)
