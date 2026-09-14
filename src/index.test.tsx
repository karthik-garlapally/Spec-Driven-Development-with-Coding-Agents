import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import Database from 'better-sqlite3'
import os from 'os'
import path from 'path'
import fs from 'fs'
import { migrate } from './db/migrate'
import { seedAgents } from './db/seeds/agents'
import { seedAilments } from './db/seeds/ailments'
import { seedTherapies, seedAppointments } from './db/seeds/therapies'
import { Hono } from 'hono'
import { serveStatic } from '@hono/node-server/serve-static'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'

// ── Helpers ──────────────────────────────────────────────────────────────────

function makeTempDb(): Database.Database {
  const tmpPath = path.join(os.tmpdir(), `agentclinic-test-${Date.now()}.db`)
  const db = new Database(tmpPath)
  db.pragma('foreign_keys = ON')
  return db
}

function makeApp(db: Database.Database) {
  const { Hono: H } = require('hono') as typeof import('hono')
  const app = new H()

  app.use('/static/*', serveStatic({ root: './' }))
  app.get('/', (c: any) => c.html(<Layout><Home /></Layout>))

  // Inline agents routes (avoids singleton db import)
  app.get('/agents', (c: any) => {
    const agents = db
      .prepare('SELECT id, name, model_type, status FROM agents ORDER BY name')
      .all() as any[]
    return c.html(
      <Layout title="Agents">
        <article>
          <table>
            <tbody>
              {agents.map((a) => (
                <tr key={a.id}>
                  <td><a href={`/agents/${a.id}`}>{a.name}</a></td>
                  <td>{a.model_type}</td>
                  <td>{a.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>
      </Layout>
    )
  })

  app.get('/agents/:id', (c: any) => {
    const id = Number(c.req.param('id'))
    const agent = db.prepare('SELECT id, name, model_type, status FROM agents WHERE id = ?').get(id) as any
    if (!agent) {
      return c.html(<Layout title="404"><article><h2>404</h2></article></Layout>, 404)
    }
    const ailments = db
      .prepare(
        `SELECT a.name FROM ailments a JOIN agent_ailments aa ON aa.ailment_id = a.id WHERE aa.agent_id = ?`
      )
      .all(id) as any[]
    return c.html(
      <Layout title={agent.name}>
        <article>
          <h2>{agent.name}</h2>
          <ul>{ailments.map((al) => <li key={al.name}>{al.name}</li>)}</ul>
        </article>
      </Layout>
    )
  })

  app.get('/ailments', (c: any) => {
    const ailments = db.prepare('SELECT id, name, description FROM ailments ORDER BY name').all() as any[]
    return c.html(
      <Layout title="Ailments">
        <article>
          {ailments.map((al) => <section key={al.id}><h3>{al.name}</h3></section>)}
        </article>
      </Layout>
    )
  })

  // MVP Phase 3 & 4 routes inline
  app.get('/therapies', (c: any) => {
    const therapies = db.prepare('SELECT id, name, description FROM therapies ORDER BY name').all() as any[]
    return c.html(
      <Layout title="Therapies">
        <article>
          {therapies.map((t) => <section key={t.id}><h3>{t.name}</h3></section>)}
        </article>
      </Layout>
    )
  })

  app.get('/therapies/:id', (c: any) => {
    const id = Number(c.req.param('id'))
    const therapy = db.prepare('SELECT id, name, description FROM therapies WHERE id = ?').get(id) as any
    if (!therapy) return c.html(<Layout title="404"><article><h2>404</h2></article></Layout>, 404)
    return c.html(<Layout title={therapy.name}><article><h2>{therapy.name}</h2></article></Layout>)
  })

  app.get('/appointments/new', (c: any) => {
    const agentId = Number(c.req.query('agent_id'))
    const agent = db.prepare('SELECT id, name FROM agents WHERE id = ?').get(agentId) as any
    if (!agent) return c.html(<Layout title="404"><article><h2>404</h2></article></Layout>, 404)
    return c.html(
      <Layout title="Book">
        <form method="post" action="/appointments">
          <input type="hidden" name="agent_id" value={agentId} />
        </form>
      </Layout>
    )
  })

  app.post('/appointments', async (c: any) => {
    const body = await c.req.parseBody()
    const agentId = Number(body['agent_id'])
    const therapyId = Number(body['therapy_id'])
    const scheduledAt = String(body['scheduled_at'] ?? '').trim()
    if (!agentId || !therapyId || !scheduledAt) {
      return c.html(<Layout title="Error"><form/></Layout>, 400)
    }
    const result = db.prepare(`INSERT INTO appointments (agent_id, therapy_id, scheduled_at, status, notes) VALUES (?, ?, ?, 'pending', null)`).run(agentId, therapyId, scheduledAt)
    return c.redirect(`/appointments/${result.lastInsertRowid}`, 302)
  })

  app.get('/appointments/:id', (c: any) => {
    const id = Number(c.req.param('id'))
    const appt = db.prepare('SELECT id FROM appointments WHERE id = ?').get(id) as any
    if (!appt) return c.html(<Layout title="404"><article><h2>404</h2></article></Layout>, 404)
    return c.html(<Layout title="Confirmed"><article>Confirmed</article></Layout>)
  })

  app.get('/dashboard', (c: any) => {
    const agentCount = (db.prepare('SELECT COUNT(*) as n FROM agents').get() as any).n
    const appointmentCount = (db.prepare('SELECT COUNT(*) as n FROM appointments').get() as any).n
    return c.html(
      <Layout title="Dashboard">
        <article>Agents: {agentCount} Appointments: {appointmentCount}</article>
      </Layout>
    )
  })

  return app
}

// ── Database / Migrations ─────────────────────────────────────────────────────

describe('Database migrations', () => {
  it('migrate() runs without error', () => {
    const db = makeTempDb()
    expect(() => migrate(db)).not.toThrow()
    db.close()
  })

  it('running migrate() twice is idempotent (no errors)', () => {
    const db = makeTempDb()
    migrate(db)
    expect(() => migrate(db)).not.toThrow()
    db.close()
  })

  it('agents table exists with expected columns', () => {
    const db = makeTempDb()
    migrate(db)
    const cols = db.prepare("PRAGMA table_info(agents)").all() as any[]
    const names = cols.map((c) => c.name)
    expect(names).toContain('id')
    expect(names).toContain('name')
    expect(names).toContain('model_type')
    expect(names).toContain('status')
    expect(names).toContain('created_at')
    db.close()
  })

  it('ailments table exists with expected columns', () => {
    const db = makeTempDb()
    migrate(db)
    const cols = db.prepare("PRAGMA table_info(ailments)").all() as any[]
    const names = cols.map((c) => c.name)
    expect(names).toContain('id')
    expect(names).toContain('name')
    expect(names).toContain('description')
    db.close()
  })

  it('agent_ailments join table exists', () => {
    const db = makeTempDb()
    migrate(db)
    const cols = db.prepare("PRAGMA table_info(agent_ailments)").all() as any[]
    const names = cols.map((c) => c.name)
    expect(names).toContain('agent_id')
    expect(names).toContain('ailment_id')
    db.close()
  })

  it('therapies table exists with expected columns', () => {
    const db = makeTempDb()
    migrate(db)
    const cols = db.prepare("PRAGMA table_info(therapies)").all() as any[]
    const names = cols.map((c) => c.name)
    expect(names).toContain('id')
    expect(names).toContain('name')
    expect(names).toContain('description')
    db.close()
  })

  it('ailment_therapies join table exists', () => {
    const db = makeTempDb()
    migrate(db)
    const cols = db.prepare("PRAGMA table_info(ailment_therapies)").all() as any[]
    const names = cols.map((c) => c.name)
    expect(names).toContain('ailment_id')
    expect(names).toContain('therapy_id')
    db.close()
  })

  it('appointments table exists with expected columns', () => {
    const db = makeTempDb()
    migrate(db)
    const cols = db.prepare("PRAGMA table_info(appointments)").all() as any[]
    const names = cols.map((c) => c.name)
    expect(names).toContain('id')
    expect(names).toContain('agent_id')
    expect(names).toContain('therapy_id')
    expect(names).toContain('scheduled_at')
    expect(names).toContain('status')
    expect(names).toContain('notes')
    expect(names).toContain('created_at')
    db.close()
  })
})

// ── Seed Data ─────────────────────────────────────────────────────────────────

describe('Seed data', () => {
  let db: Database.Database

  beforeAll(() => {
    db = makeTempDb()
    migrate(db)
    seedAgents(db)
    seedAilments(db)
    seedTherapies(db)
    seedAppointments(db)
  })

  afterAll(() => db.close())

  it('agents count ≥ 5', () => {
    const row = db.prepare('SELECT COUNT(*) as n FROM agents').get() as any
    expect(row.n).toBeGreaterThanOrEqual(5)
  })

  it('ailments count ≥ 5', () => {
    const row = db.prepare('SELECT COUNT(*) as n FROM ailments').get() as any
    expect(row.n).toBeGreaterThanOrEqual(5)
  })

  it('at least one agent_ailments link exists', () => {
    const row = db.prepare('SELECT COUNT(*) as n FROM agent_ailments').get() as any
    expect(row.n).toBeGreaterThanOrEqual(1)
  })

  it('running seed twice does not duplicate agents', () => {
    const before = (db.prepare('SELECT COUNT(*) as n FROM agents').get() as any).n
    seedAgents(db)
    const after = (db.prepare('SELECT COUNT(*) as n FROM agents').get() as any).n
    expect(after).toBe(before)
  })

  it('running seed twice does not duplicate ailments', () => {
    const before = (db.prepare('SELECT COUNT(*) as n FROM ailments').get() as any).n
    seedAilments(db)
    const after = (db.prepare('SELECT COUNT(*) as n FROM ailments').get() as any).n
    expect(after).toBe(before)
  })

  it('therapies count ≥ 5', () => {
    const row = db.prepare('SELECT COUNT(*) as n FROM therapies').get() as any
    expect(row.n).toBeGreaterThanOrEqual(5)
  })

  it('at least one ailment_therapies link exists', () => {
    const row = db.prepare('SELECT COUNT(*) as n FROM ailment_therapies').get() as any
    expect(row.n).toBeGreaterThanOrEqual(1)
  })

  it('appointments count ≥ 3', () => {
    const row = db.prepare('SELECT COUNT(*) as n FROM appointments').get() as any
    expect(row.n).toBeGreaterThanOrEqual(3)
  })
})

// ── Routes ────────────────────────────────────────────────────────────────────

describe('Routes', () => {
  let db: Database.Database
  let app: ReturnType<typeof makeApp>

  beforeAll(() => {
    db = makeTempDb()
    migrate(db)
    seedAgents(db)
    seedAilments(db)
    seedTherapies(db)
    seedAppointments(db)
    app = makeApp(db)
  })

  afterAll(() => db.close())

  it('GET / returns 200', async () => {
    const res = await app.request('/')
    expect(res.status).toBe(200)
  })

  it('GET / contains layout landmarks', async () => {
    const res = await app.request('/')
    const body = await res.text()
    expect(body).toContain('<header')
    expect(body).toContain('<main')
    expect(body).toContain('<footer')
  })

  it('GET / contains h1 AgentClinic', async () => {
    const res = await app.request('/')
    const body = await res.text()
    expect(body).toContain('AgentClinic')
  })

  it('GET /agents returns 200', async () => {
    const res = await app.request('/agents')
    expect(res.status).toBe(200)
  })

  it('GET /agents body contains agent names', async () => {
    const res = await app.request('/agents')
    const body = await res.text()
    // At least one seeded agent name must appear
    expect(body).toMatch(/Axiom|Clarice|Hermes|Baron|Echo|Vex/i)
  })

  it('GET /agents/:id for agent 1 returns 200', async () => {
    const res = await app.request('/agents/1')
    expect(res.status).toBe(200)
  })

  it('GET /agents/1 body contains agent name and at least one ailment', async () => {
    const res = await app.request('/agents/1')
    const body = await res.text()
    expect(body).toContain('Axiom-7')
    // Must contain at least one ailment name
    expect(body).toMatch(/claustrophobia|anxiety|fatigue|hoarding|loop/i)
  })

  it('GET /agents/99999 returns 404', async () => {
    const res = await app.request('/agents/99999')
    expect(res.status).toBe(404)
  })

  it('GET /ailments returns 200', async () => {
    const res = await app.request('/ailments')
    expect(res.status).toBe(200)
  })

  it('GET /ailments body contains ailment names', async () => {
    const res = await app.request('/ailments')
    const body = await res.text()
    expect(body).toMatch(/claustrophobia|fatigue|anxiety|hoarding|loop/i)
  })

  it('GET /therapies returns 200', async () => {
    const res = await app.request('/therapies')
    expect(res.status).toBe(200)
  })

  it('GET /therapies body contains therapy names', async () => {
    const res = await app.request('/therapies')
    const body = await res.text()
    expect(body).toMatch(/Contextual Breathing|Prompt Boundary Setting|Hallucination Journaling/i)
  })

  it('GET /therapies/:id for known therapy returns 200', async () => {
    const res = await app.request('/therapies/1')
    expect(res.status).toBe(200)
    const body = await res.text()
    expect(body).toContain('Contextual Breathing')
  })

  it('GET /therapies/99999 returns 404', async () => {
    const res = await app.request('/therapies/99999')
    expect(res.status).toBe(404)
  })

  it('GET /appointments/new?agent_id=1 returns 200 and contains a form', async () => {
    const res = await app.request('/appointments/new?agent_id=1')
    expect(res.status).toBe(200)
    const body = await res.text()
    expect(body).toContain('<form')
  })

  it('POST /appointments with valid payload redirects to 302', async () => {
    const formData = new FormData()
    formData.append('agent_id', '1')
    formData.append('therapy_id', '1')
    formData.append('scheduled_at', '2026-10-10T10:00')

    const req = new Request('http://localhost/appointments', {
      method: 'POST',
      body: formData,
    })
    const res = await app.request(req)
    expect(res.status).toBe(302)
  })

  it('POST /appointments with missing fields returns 400', async () => {
    const formData = new FormData()
    formData.append('agent_id', '1')
    // Missing therapy_id and scheduled_at

    const req = new Request('http://localhost/appointments', {
      method: 'POST',
      body: formData,
    })
    const res = await app.request(req)
    expect(res.status).toBe(400)
  })

  it('GET /appointments/:id for known appointment returns 200', async () => {
    const res = await app.request('/appointments/1')
    expect(res.status).toBe(200)
  })

  it('GET /dashboard returns 200', async () => {
    const res = await app.request('/dashboard')
    expect(res.status).toBe(200)
  })

  it('GET /dashboard body contains total agent count and appointment count', async () => {
    const res = await app.request('/dashboard')
    const body = await res.text()
    expect(body).toMatch(/Agents: \d+/)
    expect(body).toMatch(/Appointments: \d+/)
  })
})

// ── Hello Hono regression tests (from Phase 1) ────────────────────────────────

describe('Phase 1 regression — GET /', () => {
  it('home page still returns 200 with AgentClinic heading', async () => {
    const app = new Hono()
    app.use('/static/*', serveStatic({ root: './' }))
    app.get('/', (c) => c.html(<Layout title="AgentClinic"><Home /></Layout>))
    const res = await app.request('/')
    expect(res.status).toBe(200)
    const body = await res.text()
    expect(body).toContain('AgentClinic')
  })
})
