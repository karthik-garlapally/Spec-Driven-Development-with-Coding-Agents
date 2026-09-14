type Agent = {
  id: number
  name: string
  model_type: string
  status: string
}

type AgentsListProps = {
  agents: Agent[]
}

const statusLabel = (status: string): string => ({
  active: '🟢 Active',
  on_leave: '🟡 On Leave',
  discharged: '⚪ Discharged',
}[status] ?? status)

export const AgentsList = ({ agents }: AgentsListProps) => (
  <article>
    <header>
      <h2>Registered Agents</h2>
      <p>{agents.length} agent{agents.length !== 1 ? 's' : ''} on file</p>
    </header>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Model</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {agents.map((a) => (
          <tr key={a.id}>
            <td><a href={`/agents/${a.id}`}>{a.name}</a></td>
            <td>{a.model_type}</td>
            <td>{statusLabel(a.status)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </article>
)
