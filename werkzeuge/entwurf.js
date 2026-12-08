// Baut die ganze Webseite als EINE Datei: entwurf.html
// Aufruf im Terminal:  npm run entwurf
//
// In der Datei steckt alles drin (Texte, Farben, Bilder). Du kannst sie
// z. B. per Telegram oder E-Mail verschicken; ein Doppelklick öffnet sie
// im Browser. Hier musst du normalerweise nichts ändern.
import { existsSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { extname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'

const projekt = fileURLToPath(new URL('..', import.meta.url))
const zwischenablage = join(projekt, 'node_modules', '.entwurf')
const ziel = join(projekt, 'entwurf.html')

const dateitypen = {
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
}

// 1. Seite bauen. Der Modus „entwurf“ sorgt in src/router.js dafür, dass
//    die Seitenwechsel auch ohne Webserver funktionieren.
await build({
  root: projekt,
  mode: 'entwurf',
  logLevel: 'warn',
  publicDir: false,
  build: {
    outDir: zwischenablage,
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: Number.MAX_SAFE_INTEGER,
  },
})

// 2. Skripte und Styles direkt in die HTML-Datei schreiben.
const lies = (adresse) => readFileSync(join(zwischenablage, adresse.replace(/^\.?\//, '')), 'utf8')

let html = readFileSync(join(zwischenablage, 'index.html'), 'utf8')
html = html.replace(/<link\b[^>]*rel="stylesheet"[^>]*>/g, (tag) => {
  const adresse = tag.match(/href="([^"]+)"/)[1]
  return `<style>${lies(adresse)}</style>`
})
html = html.replace(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g, (tag, adresse) => {
  return `<script type="module">${lies(adresse).replaceAll('</script', '<\\/script')}</script>`
})
html = html.replace(/<link\b[^>]*rel="modulepreload"[^>]*>/g, '')

// 3. Bilder und Schriften aus public/ einbetten (z. B. /bilder/portrait.jpg).
function alleDateien(ordner) {
  if (!existsSync(ordner)) return []
  return readdirSync(ordner).flatMap((name) => {
    const pfad = join(ordner, name)
    return statSync(pfad).isDirectory() ? alleDateien(pfad) : [pfad]
  })
}

const oeffentlich = join(projekt, 'public')
for (const pfad of alleDateien(oeffentlich)) {
  const typ = dateitypen[extname(pfad).toLowerCase()]
  if (!typ) continue
  const adresse = '/' + relative(oeffentlich, pfad).split('\\').join('/')
  const eingebettet = `data:${typ};base64,${readFileSync(pfad).toString('base64')}`
  // Nur ersetzen, wo die Adresse als Ganzes steht: in Anführungszeichen oder url(…).
  for (const [auf, zu] of ['""', "''", '``', '()']) {
    html = html.replaceAll(auf + adresse + zu, auf + eingebettet + zu)
    html = html.replaceAll(auf + encodeURI(adresse) + zu, auf + eingebettet + zu)
  }
}

writeFileSync(ziel, html)
rmSync(zwischenablage, { recursive: true, force: true })

const groesse = statSync(ziel).size
const lesbar = groesse > 1024 * 1024 ? `${(groesse / 1024 / 1024).toFixed(1)} MB` : `${Math.ceil(groesse / 1024)} KB`
console.log(`\nFertig: entwurf.html (${lesbar})`)
console.log('Die Datei liegt im Projektordner. Doppelklick öffnet sie im Browser.')
console.log('Zum Verschicken: in Telegram als Datei anhängen (Büroklammer > Datei).\n')
