import { describe, it, expect } from 'vitest'
import { Hono } from 'hono'
import { serveStatic } from '@hono/node-server/serve-static'
import { Home } from './pages/Home'

// Re-create a minimal app for testing (without starting the server)
function createApp() {
  const app = new Hono()
  app.use('/static/*', serveStatic({ root: './' }))
  app.get('/', (c) => c.html(<Home />))
  return app
}

describe('GET /', () => {
  it('returns HTTP 200', async () => {
    const app = createApp()
    const res = await app.request('/')
    expect(res.status).toBe(200)
  })

  it('returns HTML content-type', async () => {
    const app = createApp()
    const res = await app.request('/')
    expect(res.headers.get('content-type')).toMatch(/text\/html/)
  })

  it('contains an <h1> element', async () => {
    const app = createApp()
    const res = await app.request('/')
    const body = await res.text()
    expect(body).toContain('<h1')
  })

  it('contains the text "AgentClinic"', async () => {
    const app = createApp()
    const res = await app.request('/')
    const body = await res.text()
    expect(body).toContain('AgentClinic')
  })

  it('contains a tagline describing the service', async () => {
    const app = createApp()
    const res = await app.request('/')
    const body = await res.text()
    // Tagline describes the mission — exact wording is implementation choice
    const hasTagline =
      body.toLowerCase().includes('wellness') ||
      body.toLowerCase().includes('agents') ||
      body.toLowerCase().includes('platform')
    expect(hasTagline).toBe(true)
  })

  it('contains the layout landmark elements', async () => {
    const app = createApp()
    const res = await app.request('/')
    const body = await res.text()
    expect(body).toContain('<header')
    expect(body).toContain('<main')
    expect(body).toContain('<footer')
    expect(body).toContain('<nav')
  })

  it('links to the stylesheet', async () => {
    const app = createApp()
    const res = await app.request('/')
    const body = await res.text()
    expect(body).toContain('/static/style.css')
  })
})
