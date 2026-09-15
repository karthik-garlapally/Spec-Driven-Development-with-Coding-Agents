import { Hono } from 'hono'
import { db } from '../db/index'
import { AppointmentForm, AppointmentConfirmation } from '../components/AppointmentComponents'
import { Layout } from '../components/Layout'

type AgentRow = { id: number; name: string }
type TherapyRow = { id: number; name: string; description: string }
type AppointmentRow = {
  id: number
  agent_name: string
  therapy_name: string
  scheduled_at: string
  status: string
  notes: string | null
}

export const appointmentsRouter = new Hono()

// GET /appointments/new?agent_id=X — show booking form
appointmentsRouter.get('/new', (c) => {
  const agentId = Number(c.req.query('agent_id'))

  const agent = db
    .prepare('SELECT id, name FROM agents WHERE id = ?')
    .get(agentId) as AgentRow | undefined

  if (!agent) {
    return c.html(
      <Layout title="Not Found — AgentClinic">
        <article>
          <h2>404 — Agent Not Found</h2>
          <p>Cannot book an appointment for an unknown agent.</p>
          <a href="/agents" role="button" class="secondary">← Back to agents</a>
        </article>
      </Layout>,
      404
    )
  }

  const therapies = db
    .prepare('SELECT id, name FROM therapies ORDER BY name')
    .all() as TherapyRow[]

  return c.html(
    <Layout title="Book Appointment — AgentClinic">
      <AppointmentForm agent={agent} therapies={therapies} />
    </Layout>
  )
})

// POST /appointments — submit booking
appointmentsRouter.post('/', async (c) => {
  const body = await c.req.parseBody()

  const agentId = Number(body['agent_id'])
  const therapyId = Number(body['therapy_id'])
  const scheduledAt = String(body['scheduled_at'] ?? '').trim()
  const notes = String(body['notes'] ?? '').trim() || null

  // Server-side validation
  const errors: string[] = []
  if (!agentId) errors.push('Agent is required.')
  if (!therapyId) errors.push('Therapy selection is required.')
  if (!scheduledAt) errors.push('Scheduled date and time is required.')

  const agent = db
    .prepare('SELECT id, name FROM agents WHERE id = ?')
    .get(agentId) as AgentRow | undefined

  const therapy = db
    .prepare('SELECT id, name FROM therapies WHERE id = ?')
    .get(therapyId) as { id: number; name: string } | undefined

  if (!agent) errors.push('Agent not found.')
  if (!therapy) errors.push('Therapy not found.')

  if (errors.length > 0) {
    const therapies = db
      .prepare('SELECT id, name FROM therapies ORDER BY name')
      .all() as TherapyRow[]

    return c.html(
      <Layout title="Book Appointment — AgentClinic">
        <AppointmentForm
          agent={agent ?? { id: agentId, name: 'Unknown' }}
          therapies={therapies}
          error={errors.join(' ')}
          prefill={{ therapy_id: String(therapyId), scheduled_at: scheduledAt, notes: notes ?? '' }}
        />
      </Layout>,
      400
    )
  }

  const result = db
    .prepare(`
      INSERT INTO appointments (agent_id, therapy_id, scheduled_at, status, notes)
      VALUES (?, ?, ?, 'pending', ?)
    `)
    .run(agentId, therapyId, scheduledAt, notes)

  return c.redirect(`/appointments/${result.lastInsertRowid}`, 302)
})

// GET /appointments/:id — confirmation page
appointmentsRouter.get('/:id', (c) => {
  const id = Number(c.req.param('id'))

  const appt = db
    .prepare(`
      SELECT
        ap.id,
        ag.name  AS agent_name,
        th.name  AS therapy_name,
        ap.scheduled_at,
        ap.status,
        ap.notes
      FROM appointments ap
      JOIN agents   ag ON ag.id = ap.agent_id
      JOIN therapies th ON th.id = ap.therapy_id
      WHERE ap.id = ?
    `)
    .get(id) as AppointmentRow | undefined

  if (!appt) {
    return c.html(
      <Layout title="Not Found — AgentClinic">
        <article>
          <h2>404 — Appointment Not Found</h2>
          <a href="/agents" role="button" class="secondary">← Back to agents</a>
        </article>
      </Layout>,
      404
    )
  }

  return c.html(
    <Layout title="Appointment Confirmed — AgentClinic">
      <AppointmentConfirmation appt={appt} />
    </Layout>
  )
})
