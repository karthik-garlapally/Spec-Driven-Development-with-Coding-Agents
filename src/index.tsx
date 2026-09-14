import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import { serveStatic } from '@hono/node-server/serve-static'
import { db } from './db/index'
import { migrate } from './db/migrate'
import { seedAgents } from './db/seeds/agents'
import { seedAilments } from './db/seeds/ailments'
import { agentsRouter } from './routes/agents'
import { ailmentsRouter } from './routes/ailments'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'

// Run migrations at startup
migrate(db)

// Seed in development so a fresh clone has data immediately
if (process.env.NODE_ENV !== 'test') {
  seedAgents(db)
  seedAilments(db)
}

const app = new Hono()

// Serve static assets (PicoCSS, overrides, etc.)
app.use('/static/*', serveStatic({ root: './' }))

// Routes
app.get('/', (c) => c.html(<Layout title="AgentClinic — Wellness for AI"><Home /></Layout>))
app.route('/agents', agentsRouter)
app.route('/ailments', ailmentsRouter)

// 404 fallback
app.notFound((c) =>
  c.html(
    <Layout title="Not Found — AgentClinic">
      <article>
        <h2>404 — Page Not Found</h2>
        <p>Whatever you were looking for, it seems to have wandered off.</p>
        <a href="/" role="button">← Back to home</a>
      </article>
    </Layout>,
    404
  )
)

const PORT = 3000

serve({ fetch: app.fetch, port: PORT }, () => {
  console.log(`AgentClinic is open for business → http://localhost:${PORT}`)
})
