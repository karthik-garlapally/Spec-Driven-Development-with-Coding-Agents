type TherapyOption = { id: number; name: string }
type AgentInfo = { id: number; name: string }

type AppointmentFormProps = {
  agent: AgentInfo
  therapies: TherapyOption[]
  error?: string
  prefill?: { therapy_id?: string; scheduled_at?: string; notes?: string }
}

export const AppointmentForm = ({ agent, therapies, error, prefill }: AppointmentFormProps) => (
  <article>
    <header>
      <h2>Book an Appointment</h2>
      <p>For: <strong>{agent.name}</strong></p>
    </header>

    {error && (
      <div role="alert">
        <strong>Please fix the following:</strong> {error}
      </div>
    )}

    <form method="post" action="/appointments">
      <input type="hidden" name="agent_id" value={String(agent.id)} />

      <label>
        Therapy
        <select name="therapy_id" required>
          <option value="">Select a therapy…</option>
          {therapies.map((t) => (
            <option
              key={t.id}
              value={String(t.id)}
              selected={prefill?.therapy_id === String(t.id)}
            >
              {t.name}
            </option>
          ))}
        </select>
      </label>

      <label>
        Scheduled date & time
        <input
          type="datetime-local"
          name="scheduled_at"
          required
          value={prefill?.scheduled_at ?? ''}
        />
      </label>

      <label>
        Notes <small>(optional)</small>
        <textarea name="notes" rows={3}>{prefill?.notes ?? ''}</textarea>
      </label>

      <button type="submit">Book Appointment</button>
      <a href={`/agents/${agent.id}`} role="button" class="secondary">Cancel</a>
    </form>
  </article>
)

type AppointmentRow = {
  id: number
  agent_name: string
  therapy_name: string
  scheduled_at: string
  status: string
  notes: string | null
}

export const AppointmentConfirmation = ({ appt }: { appt: AppointmentRow }) => (
  <article>
    <header>
      <h2>✅ Appointment Booked</h2>
    </header>
    <dl>
      <dt>Agent</dt>
      <dd>{appt.agent_name}</dd>
      <dt>Therapy</dt>
      <dd>{appt.therapy_name}</dd>
      <dt>Scheduled</dt>
      <dd>{appt.scheduled_at.replace('T', ' ')}</dd>
      <dt>Status</dt>
      <dd>🕐 {appt.status}</dd>
      {appt.notes && (
        <>
          <dt>Notes</dt>
          <dd>{appt.notes}</dd>
        </>
      )}
    </dl>
    <footer>
      <a href="/agents" role="button">Back to Agents</a>
      <a href="/dashboard" role="button" class="secondary">View Dashboard</a>
    </footer>
  </article>
)
