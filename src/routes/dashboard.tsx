import { Hono } from 'hono'
import { db } from '../db/index'
import { Dashboard } from '../components/Dashboard'
import { Layout } from '../components/Layout'

export const dashboardRouter = new Hono()

dashboardRouter.get('/', (c) => {
  const agentCount = (db.prepare('SELECT COUNT(*) as n FROM agents').get() as any).n as number

  const agentsByStatus = db
    .prepare('SELECT status, COUNT(*) as count FROM agents GROUP BY status ORDER BY status')
    .all() as { status: string; count: number }[]

  const ailmentCount = (db.prepare('SELECT COUNT(*) as n FROM ailments').get() as any).n as number
  const therapyCount = (db.prepare('SELECT COUNT(*) as n FROM therapies').get() as any).n as number
  const appointmentCount = (db.prepare('SELECT COUNT(*) as n FROM appointments').get() as any).n as number

  const appointmentsByStatus = db
    .prepare('SELECT status, COUNT(*) as count FROM appointments GROUP BY status ORDER BY status')
    .all() as { status: string; count: number }[]

  const recentAppointments = db
    .prepare(`
      SELECT
        ap.id,
        ag.name  AS agent_name,
        th.name  AS therapy_name,
        ap.scheduled_at,
        ap.status
      FROM appointments ap
      JOIN agents    ag ON ag.id = ap.agent_id
      JOIN therapies th ON th.id = ap.therapy_id
      ORDER BY ap.created_at DESC
      LIMIT 10
    `)
    .all() as any[]

  return c.html(
    <Layout title="Dashboard — AgentClinic">
      <Dashboard
        data={{
          agentCount,
          agentsByStatus,
          ailmentCount,
          therapyCount,
          appointmentCount,
          appointmentsByStatus,
          recentAppointments,
        }}
      />
    </Layout>
  )
})
