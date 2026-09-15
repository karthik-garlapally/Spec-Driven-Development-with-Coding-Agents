type DashboardData = {
  agentCount: number
  agentsByStatus: { status: string; count: number }[]
  ailmentCount: number
  therapyCount: number
  appointmentCount: number
  appointmentsByStatus: { status: string; count: number }[]
  recentAppointments: RecentAppt[]
}

type RecentAppt = {
  id: number
  agent_name: string
  therapy_name: string
  scheduled_at: string
  status: string
}

const statusEmoji: Record<string, string> = {
  active: '🟢',
  on_leave: '🟡',
  discharged: '⚪',
  pending: '🕐',
  confirmed: '✅',
  cancelled: '❌',
  completed: '🏁',
}

export const Dashboard = ({ data }: { data: DashboardData }) => (
  <>
    <hgroup>
      <h2>Staff Dashboard</h2>
      <p>AgentClinic at a glance</p>
    </hgroup>

    {/* Summary cards */}
    <div class="dashboard-grid">
      <article class="stat-card">
        <strong class="stat-number">{data.agentCount}</strong>
        <p>Agents</p>
        <ul class="stat-breakdown">
          {data.agentsByStatus.map((s) => (
            <li key={s.status}>{statusEmoji[s.status] ?? '•'} {s.status.replace('_', ' ')}: {s.count}</li>
          ))}
        </ul>
      </article>

      <article class="stat-card">
        <strong class="stat-number">{data.ailmentCount}</strong>
        <p>Ailments on record</p>
      </article>

      <article class="stat-card">
        <strong class="stat-number">{data.therapyCount}</strong>
        <p>Therapies available</p>
      </article>

      <article class="stat-card">
        <strong class="stat-number">{data.appointmentCount}</strong>
        <p>Appointments total</p>
        <ul class="stat-breakdown">
          {data.appointmentsByStatus.map((s) => (
            <li key={s.status}>{statusEmoji[s.status] ?? '•'} {s.status}: {s.count}</li>
          ))}
        </ul>
      </article>
    </div>

    {/* Recent appointments */}
    <article>
      <header><h3>Recent Appointments</h3></header>
      {data.recentAppointments.length === 0 ? (
        <p><em>No appointments yet.</em></p>
      ) : (
        <div class="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Agent</th>
                <th>Therapy</th>
                <th>Scheduled</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.recentAppointments.map((a) => (
                <tr key={a.id}>
                  <td><a href={`/agents/${a.id}`}>{a.agent_name}</a></td>
                  <td>{a.therapy_name}</td>
                  <td>{a.scheduled_at.replace('T', ' ')}</td>
                  <td>{statusEmoji[a.status] ?? ''} {a.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </article>
  </>
)
