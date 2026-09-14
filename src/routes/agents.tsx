import { Hono } from 'hono'
import { db } from '../db/index'
import { AgentsList } from '../components/AgentsList'
import { AgentDetail } from '../components/AgentDetail'
import { Layout } from '../components/Layout'

type AgentRow = {
  id: number
  name: string
  model_type: string
  status: string
}

type AilmentRow = {
  id: number
  name: string
  description: string
}

export const agentsRouter = new Hono()

agentsRouter.get('/', (c) => {
  const agents = db
    .prepare('SELECT id, name, model_type, status FROM agents ORDER BY name')
    .all() as AgentRow[]

  return c.html(
    <Layout title="Agents — AgentClinic">
      <AgentsList agents={agents} />
    </Layout>
  )
})

agentsRouter.get('/:id', (c) => {
  const id = Number(c.req.param('id'))

  const agent = db
    .prepare('SELECT id, name, model_type, status FROM agents WHERE id = ?')
    .get(id) as AgentRow | undefined

  if (!agent) {
    return c.html(
      <Layout title="Not Found — AgentClinic">
        <article>
          <h2>404 — Agent Not Found</h2>
          <p>No agent with that ID exists in our records.</p>
          <a href="/agents" role="button" class="secondary">← Back to all agents</a>
        </article>
      </Layout>,
      404
    )
  }

  const ailments = db
    .prepare(`
      SELECT a.id, a.name, a.description
      FROM ailments a
      JOIN agent_ailments aa ON aa.ailment_id = a.id
      WHERE aa.agent_id = ?
      ORDER BY a.name
    `)
    .all(id) as AilmentRow[]

  return c.html(
    <Layout title={`${agent.name} — AgentClinic`}>
      <AgentDetail agent={{ ...agent, ailments }} />
    </Layout>
  )
})
