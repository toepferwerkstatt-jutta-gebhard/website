import type { ComponentType } from 'react'
import Home from './pages/Home'
import Courses from './pages/Courses'
import Gallery from './pages/Gallery'
import Birthdays from './pages/Birthdays'
import Prices from './pages/Prices'
import Imprint from './pages/Imprint'
import Privacy from './pages/Privacy'

export interface NavigationItem {
  label: string
  path: string
  component: ComponentType
}

export const navigationItems: readonly NavigationItem[] = [
  { label: 'Startseite', path: '/', component: Home },
  { label: 'Kurse', path: '/courses', component: Courses },
  { label: 'Galerie', path: '/gallery', component: Gallery },
  { label: 'Geburtstage', path: '/birthdays', component: Birthdays },
  { label: 'Preise', path: '/prices', component: Prices },
  { label: 'Impressum', path: '/imprint', component: Imprint },
  { label: 'Datenschutz', path: '/privacy', component: Privacy },
]
