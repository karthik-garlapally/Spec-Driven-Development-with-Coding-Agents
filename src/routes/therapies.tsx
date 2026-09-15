import { Hono } from 'hono'
import { db } from '../db/index'
import { TherapiesList, TherapyDetail } from '../components/TherapyComponents'
import { Layout } from '../components/Layout'

type TherapyRow = { id: number; name: string; description: string }
type AilmentRow = { id: number; name: string }

export const therapiesRouter = new Hono()

therapiesRouter.get('/', (c) => {
  const therapies = db
    .prepare('SELECT id, name, description FROM therapies ORDER BY name')
    .all() as TherapyRow[]

  return c.html(
    <Layout title="Therapies — AgentClinic">
      <TherapiesList therapies={therapies} />
    </Layout>
  )
})

therapiesRouter.get('/:id', (c) => {
  const id = Number(c.req.param('id'))

  const therapy = db
    .prepare('SELECT id, name, description FROM therapies WHERE id = ?')
    .get(id) as TherapyRow | undefined

  if (!therapy) {
    return c.html(
      <Layout title="Not Found — AgentClinic">
        <article>
          <h2>404 — Therapy Not Found</h2>
          <a href="/therapies" role="button" class="secondary">← Back to therapies</a>
        </article>
      </Layout>,
      404
    )
  }

  const ailments = db
    .prepare(`
      SELECT a.id, a.name
      FROM ailments a
      JOIN ailment_therapies at ON at.ailment_id = a.id
      WHERE at.therapy_id = ?
      ORDER BY a.name
    `)
    .all(id) as AilmentRow[]

  return c.html(
    <Layout title={`${therapy.name} — AgentClinic`}>
      <TherapyDetail therapy={therapy} ailments={ailments} />
    </Layout>
  )
})
