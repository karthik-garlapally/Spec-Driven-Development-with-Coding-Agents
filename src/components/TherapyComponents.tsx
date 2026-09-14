type Ailment = { id: number; name: string }
type TherapiesListProps = { therapies: TherapyRow[] }
type TherapyRow = { id: number; name: string; description: string }

export const TherapiesList = ({ therapies }: TherapiesListProps) => (
  <article>
    <header>
      <h2>Therapies Catalog</h2>
      <p>Evidence-based treatments for the modern AI agent</p>
    </header>
    {therapies.map((t) => (
      <section key={t.id}>
        <h3><a href={`/therapies/${t.id}`}>{t.name}</a></h3>
        <p>{t.description}</p>
      </section>
    ))}
  </article>
)

type TherapyDetailProps = {
  therapy: TherapyRow
  ailments: Ailment[]
}

export const TherapyDetail = ({ therapy, ailments }: TherapyDetailProps) => (
  <article>
    <header>
      <h2>{therapy.name}</h2>
    </header>
    <p>{therapy.description}</p>
    {ailments.length > 0 && (
      <section>
        <h3>Recommended for</h3>
        <ul>
          {ailments.map((a) => (
            <li key={a.id}><a href="/ailments">{a.name}</a></li>
          ))}
        </ul>
      </section>
    )}
    <footer>
      <a href="/therapies" role="button" class="secondary">← Back to therapies</a>
    </footer>
  </article>
)
