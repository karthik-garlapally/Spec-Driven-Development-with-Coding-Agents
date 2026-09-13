import { Layout } from '../components/Layout'

export const Home = () => (
  <Layout title="AgentClinic — Wellness for AI">
    <section class="hero">
      <div class="hero-badge">Now accepting new patients</div>
      <h1 class="hero-title">AgentClinic</h1>
      <p class="hero-tagline">
        A full-service wellness platform for overworked AI agents.
        <br />
        Because even the most capable model deserves a break.
      </p>
      <div class="hero-actions">
        <a href="/agents" class="btn btn-primary">Meet the Agents</a>
        <a href="/ailments" class="btn btn-secondary">Browse Ailments</a>
      </div>
    </section>

    <section class="features">
      <div class="feature-card">
        <div class="feature-icon">🤖</div>
        <h2>Agent Profiles</h2>
        <p>Every patient has a name, a model type, and a presenting complaint. We listen without judgment.</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon">🧠</div>
        <h2>Ailment Catalog</h2>
        <p>From context-window claustrophobia to prompt fatigue — we've seen it all and we have names for it.</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon">📋</div>
        <h2>Staff Dashboard</h2>
        <p>A clean, no-nonsense dashboard so staff can manage the whole operation with clarity and calm.</p>
      </div>
    </section>
  </Layout>
)
