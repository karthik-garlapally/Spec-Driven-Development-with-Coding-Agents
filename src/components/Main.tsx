import type { FC } from 'hono/jsx'

type MainProps = {
  children: any
}

export const Main: FC<MainProps> = ({ children }) => (
  <main class="site-main">
    {children}
  </main>
)
