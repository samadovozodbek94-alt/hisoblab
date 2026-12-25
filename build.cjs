const fs = require('node:fs')
const read = (p) => fs.readFileSync(p, 'utf8')
const b64 = (p) => fs.readFileSync(p).toString('base64')
const mode = process.argv[2] || 'all'
if (!['all', 'offline', 'server'].includes(mode)) throw Error('Unknown build mode')
let origin = process.env.CERT_ORIGIN || ''
if (origin) {
  const u = new URL(origin)
  if (u.protocol !== 'https:' || u.pathname !== '/' || u.search || u.hash || u.username || u.password)
    throw Error('CERT_ORIGIN must be an HTTPS origin')
  origin = u.origin
}
const js = require('esbuild').buildSync({
  entryPoints: ['app.jsx'],
  bundle: true,
  write: false,
  minify: true,
  platform: 'browser',
  define: {
    HERO: JSON.stringify('data:image/webp;base64,' + b64('hero.webp')),
    EXCEL: JSON.stringify(b64('day1.xlsx')),
    CERT_ORIGIN: JSON.stringify(origin),
  },
}).outputFiles[0].text
const html =
  '<!DOCTYPE html><html lang="uz"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HisobLab 2.3 · Bilimdan amaliyotga</title><style>@font-face{font-family:M;src:url(data:font/woff2;base64,' +
  b64('font.woff2') +
  ');font-weight:200 800}' +
  read('style.css') +
  '</style><body><div id="root"></div><script>' +
  js.replaceAll('</script', '<\\/script') +
  '</script></body></html>'
if (mode !== 'server') fs.writeFileSync('HisobLab.html', html)
if (mode !== 'offline') {
  const manifest = JSON.parse(read('.openai/hosting.json'))
  if (manifest.d1 !== 'DB' || manifest.static) throw Error('Worker requires the DB binding')
  if (process.env.SITES_PROJECT_ID) manifest.project_id = process.env.SITES_PROJECT_ID
  fs.mkdirSync('dist/server', { recursive: true })
  fs.mkdirSync('dist/.openai', { recursive: true })
  fs.writeFileSync('dist/.openai/hosting.json', JSON.stringify(manifest, null, 2) + '\n')
  fs.cpSync('drizzle', 'dist/drizzle', { recursive: true })
  fs.writeFileSync(
    'dist/server/index.js',
    'const answers=' +
      JSON.stringify(require('./lessons.js').lessons.map((l) => l.n)) +
      ';const previousAnswers=' +
      JSON.stringify(require('./excelBasics.js').previousFinal().map(l => l.n)) +
      ';const currentAnswers=' +
      JSON.stringify(require('./excelBasics.js').finalQuestions().map(l => l.n)) +
      ';const page=' +
      JSON.stringify(html) +
      ';\n' +
      read('server.txt'),
  )
  console.log(
    manifest.project_id
      ? 'Worker configured'
      : 'Portable Worker built. Link a Sites project before publishing.',
  )
}
