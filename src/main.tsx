import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { PrimeReactProvider } from 'primereact/config'
import Aura from '@primeuix/themes/aura'
import 'primeicons/primeicons.css'
import App from './App'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Das Root-Element wurde nicht gefunden.')
}

createRoot(rootElement).render(
  <StrictMode>
    <PrimeReactProvider
      license={import.meta.env.PRIMEREACT_LICENSE}
      theme={{ preset: Aura }}
    >
      <App />
    </PrimeReactProvider>
  </StrictMode>,
)
