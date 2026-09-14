import { Hono } from 'hono'
import { db } from '../db/index'
import { AilmentsList } from '../components/AilmentsList'
import { Layout } from '../components/Layout'

type AilmentRow = {
  id: number
  name: string
  description: string
}

export const ailmentsRouter = new Hono()

ailmentsRouter.get('/', (c) => {
  const ailments = db
    .prepare('SELECT id, name, description FROM ailments ORDER BY name')
    .all() as AilmentRow[]

  return c.html(
    <Layout title="Ailments — AgentClinic">
      <AilmentsList ailments={ailments} />
    </Layout>
  )
})
