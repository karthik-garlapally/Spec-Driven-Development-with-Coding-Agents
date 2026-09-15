type Ailment = {
  id: number
  name: string
  description: string
}

type Agent = {
  id: number
  name: string
  model_type: string
  status: string
  ailments: Ailment[]
}

type AgentDetailProps = {
  agent: Agent
}

const statusLabel = (status: string): string => ({
  active: '🟢 Active',
  on_leave: '🟡 On Leave',
  discharged: '⚪ Discharged',
}[status] ?? status)

export const AgentDetail = ({ agent }: AgentDetailProps) => (
  <article>
    <header>
      <hgroup>
        <h2>{agent.name}</h2>
        <p>{agent.model_type} · {statusLabel(agent.status)}</p>
      </hgroup>
    </header>

    <section>
      <h3>Presenting Complaints</h3>
      {agent.ailments.length === 0 ? (
        <p><em>No ailments on record. Suspiciously well-adjusted.</em></p>
      ) : (
        <ul>
          {agent.ailments.map((ailment) => (
            <li key={ailment.id}>
              <strong><a href={`/ailments`}>{ailment.name}</a></strong>
              <br />
              <small>{ailment.description}</small>
            </li>
          ))}
        </ul>
      )}
    </section>

    <footer>
      <a href={`/appointments/new?agent_id=${agent.id}`} role="button">Book Appointment</a>
      <a href="/agents" role="button" class="secondary">← Back to all agents</a>
    </footer>
  </article>
)
