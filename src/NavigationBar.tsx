import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Toolbar } from 'primereact/toolbar'
import { navigationItems } from './routes'

export default function NavigationBar(): ReactNode {
  return (
    <header className="navigation-header">
      <Toolbar.Root className="navigation-toolbar">
        <Toolbar.Start>
          <Link className="navigation-brand" to="/">Töpferwerkstatt</Link>
        </Toolbar.Start>
        <Toolbar.End>
          <nav className="navigation-links" aria-label="Hauptnavigation">
            {navigationItems
              .filter(({ path }) => path !== '/')
              .map(({ label, path }) => (
                <Link key={path} className="navigation-link" to={path}>{label}</Link>
              ))}
            <Link className="navigation-link" to="/#contact">Kontakt</Link>
          </nav>
        </Toolbar.End>
      </Toolbar.Root>
    </header>
  )
}
