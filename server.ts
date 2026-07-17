import express from 'express'
import path from 'node:path'
import { createServer as createViteServer } from 'vite'

const app = express()
const port = Number(process.env.PORT) || 3000
const isProduction = process.env.NODE_ENV === 'production'
const defaultShareUrl = 'https://higgsfield.ai/s/keldUFnImRA'

function extractVideoUrl(html: string) {
  const normalized = html
    .replaceAll('\\u002F', '/')
    .replaceAll('\\/', '/')
    .replaceAll('&amp;', '&')

  const metaPatterns = [
    /<meta[^>]+property=["']og:video(?::secure_url)?["'][^>]+content=["']([^"']+)["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:video(?::secure_url)?["']/i,
  ]

  for (const pattern of metaPatterns) {
    const match = normalized.match(pattern)
    if (match?.[1]) return match[1]
  }

  return normalized.match(/https?:\/\/[^"'\\s<>]+\.mp4(?:\?[^"'\\s<>]*)?/i)?.[0]
}

app.get('/api/higgsfield-video', async (request, response) => {
  try {
    const source = String(request.query.url || defaultShareUrl)
    const sourceUrl = new URL(source)

    if (sourceUrl.protocol !== 'https:' || sourceUrl.hostname !== 'higgsfield.ai') {
      response.status(400).json({ success: false, error: 'Unsupported share URL' })
      return
    }

    const upstream = await fetch(sourceUrl, {
      headers: { 'user-agent': 'Mozilla/5.0 OYLA/1.0' },
      signal: AbortSignal.timeout(8000),
    })

    if (!upstream.ok) throw new Error(`Higgsfield returned ${upstream.status}`)

    const url = extractVideoUrl(await upstream.text())
    if (!url) throw new Error('No MP4 URL found')

    response.json({ success: true, url })
  } catch (error) {
    response.status(502).json({
      success: false,
      error: error instanceof Error ? error.message : 'Unable to resolve video',
    })
  }
})

async function startServer() {
  if (isProduction) {
    const distPath = path.resolve(process.cwd(), 'dist')
    app.use(express.static(distPath))
    app.use((_request, response) => response.sendFile(path.join(distPath, 'index.html')))
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    })
    app.use(vite.middlewares)
  }

  app.listen(port, () => {
    console.log(`OYLA is available at http://localhost:${port}`)
  })
}

startServer().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
