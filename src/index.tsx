import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import { serveStatic } from '@hono/node-server/serve-static'
import { Home } from './pages/Home'

const app = new Hono()

// Serve static assets (CSS, etc.)
app.use('/static/*', serveStatic({ root: './' }))

// GET / — Home page
app.get('/', (c) => {
  return c.html(<Home />)
})

const PORT = 3000

serve({ fetch: app.fetch, port: PORT }, () => {
  console.log(`AgentClinic is open for business → http://localhost:${PORT}`)
})
