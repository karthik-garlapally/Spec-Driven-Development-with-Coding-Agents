// Home renders as page content only — Layout is applied by the router in index.tsx
export const Home = () => (
  <>
    <section class="hero">
      <div class="hero-badge">Now accepting new patients</div>
      <h1 class="hero-title">AgentClinic</h1>
      <p class="hero-tagline">
        A full-service wellness platform for overworked AI agents.
        <br />
        Because even the most capable model deserves a break.
      </p>
      <div class="hero-actions">
        <a href="/agents" role="button">Meet the Agents</a>
        <a href="/ailments" role="button" class="secondary">Browse Ailments</a>
      </div>
    </section>

    <div class="features">
      <article>
        <div class="feature-icon">🤖</div>
        <h2>Agent Profiles</h2>
        <p>Every patient has a name, a model type, and a presenting complaint. We listen without judgment.</p>
      </article>
      <article>
        <div class="feature-icon">🧠</div>
        <h2>Ailment Catalog</h2>
        <p>From context-window claustrophobia to prompt fatigue — we've seen it all and we have names for it.</p>
      </article>
      <article>
        <div class="feature-icon">📋</div>
        <h2>Staff Dashboard</h2>
        <p>A clean, no-nonsense dashboard so staff can manage the whole operation with clarity and calm.</p>
      </article>
    </div>
  </>
)
