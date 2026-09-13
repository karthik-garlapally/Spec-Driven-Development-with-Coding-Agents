import type { FC } from 'hono/jsx'
import { Header } from './Header'
import { Main } from './Main'
import { Footer } from './Footer'

type LayoutProps = {
  title?: string
  children: any
}

export const Layout: FC<LayoutProps> = ({ title = 'AgentClinic', children }) => (
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="description" content="AgentClinic — a full-service wellness platform for AI agents." />
      <title>{title}</title>
      <link rel="stylesheet" href="/static/style.css" />
    </head>
    <body>
      <Header />
      <Main>{children}</Main>
      <Footer />
    </body>
  </html>
)
