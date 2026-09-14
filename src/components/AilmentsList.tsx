type Ailment = {
  id: number
  name: string
  description: string
}

type AilmentsListProps = {
  ailments: Ailment[]
}

export const AilmentsList = ({ ailments }: AilmentsListProps) => (
  <article>
    <header>
      <h2>Ailments Catalog</h2>
      <p>Conditions we treat here at AgentClinic</p>
    </header>
    {ailments.map((ailment) => (
      <section key={ailment.id}>
        <h3>{ailment.name}</h3>
        <p>{ailment.description}</p>
      </section>
    ))}
  </article>
)
