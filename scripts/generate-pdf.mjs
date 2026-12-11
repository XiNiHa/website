import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, resolve } from 'node:path'
import { chromium } from 'playwright-core'

const distDir = resolve('dist')

const targets = [
  { route: '/', output: '신의하_이력서.pdf' },
  { route: '/en', output: 'Iha_Shin_Resume.pdf' },
]

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
}

async function resolveAssetPath(urlPathname) {
  const cleanPath = decodeURIComponent(urlPathname.split('?')[0])
  const candidate = resolve(distDir, '.' + cleanPath)
  if (!candidate.startsWith(distDir)) return null

  for (const path of [candidate, join(candidate, 'index.html'), `${candidate}.html`]) {
    try {
      const info = await stat(path)
      if (info.isFile()) return path
    } catch {}
  }
  return null
}

function startStaticServer() {
  const server = createServer(async (req, res) => {
    const filePath = await resolveAssetPath(req.url ?? '/')
    if (!filePath) {
      res.writeHead(404)
      res.end('Not Found')
      return
    }
    const content = await readFile(filePath)
    const contentType = mimeTypes[extname(filePath)] ?? 'application/octet-stream'
    res.writeHead(200, { 'Content-Type': contentType })
    res.end(content)
  })

  return new Promise((resolvePromise, reject) => {
    server.once('error', reject)
    server.listen(0, '127.0.0.1', () => {
      const address = server.address()
      resolvePromise({ server, baseUrl: `http://127.0.0.1:${address.port}` })
    })
  })
}

async function launchBrowser() {
  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH) {
    return chromium.launch({
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
    })
  }
  try {
    return await chromium.launch()
  } catch (err) {
    if (process.env.CI) throw err
    return chromium.launch({ channel: 'chrome' })
  }
}

const { server, baseUrl } = await startStaticServer()
const browser = await launchBrowser()

try {
  const context = await browser.newContext()
  await context.route('**/*', route => {
    const url = route.request().url()
    if (url.startsWith(baseUrl) || url.startsWith('data:')) {
      return route.continue()
    }
    return route.abort()
  })

  for (const { route, output } of targets) {
    const page = await context.newPage()
    await page.emulateMedia({ media: 'print' })
    await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)

    const outputPath = join(distDir, output)
    await page.pdf({
      path: outputPath,
      format: 'A4',
      scale: 0.94,
      printBackground: true,
      preferCSSPageSize: true,
      margin: {
        top: '8mm',
        right: '8mm',
        bottom: '8mm',
        left: '8mm',
      },
    })
    await page.close()
    console.log(`Generated ${outputPath}`)
  }
} finally {
  await browser.close()
  await new Promise(resolveClose => server.close(resolveClose))
}
