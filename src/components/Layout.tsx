type LayoutProps = {
  title?: string
  children: any
}

export const Layout = ({ title = 'AgentClinic', children }: LayoutProps) => (
  <html lang="en" data-theme="dark">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="description" content="AgentClinic — a full-service wellness platform for AI agents." />
      <title>{title}</title>
      {/* PicoCSS classless dark theme */}
      <link
        rel="stylesheet"
        href="/static/pico.min.css"
      />
      {/* Project-specific overrides */}
      <link rel="stylesheet" href="/static/styles.css" />
    </head>
    <body>
      <header>
        <nav class="container">
          <ul>
            <li><strong><a href="/">🏥 AgentClinic</a></strong></li>
          </ul>
          <ul>
            <li><a href="/agents">Agents</a></li>
            <li><a href="/ailments">Ailments</a></li>
            <li><a href="/therapies">Therapies</a></li>
            <li><a href="/dashboard">Dashboard</a></li>
          </ul>
        </nav>
      </header>

      <main class="container">
        {children}
      </main>

      <footer class="container">
        <small>© 2026 AgentClinic · Wellness for the overworked AI</small>
      </footer>
    </body>
  </html>
)
