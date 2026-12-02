import type { ReactNode } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import NavigationBar from './NavigationBar'
import Home from './pages/Home'
import { navigationItems } from './routes'

function Footer(): ReactNode {
  return <footer className="container mt-5"><p>&copy; 2025 Töpferwerkstatt Jutta Gebhard</p></footer>
}

export default function App(): ReactNode {
  return (
    <BrowserRouter>
      <NavigationBar />
      <Routes>
        {navigationItems.map(({ path, component: PageComponent }) => (
          <Route key={path} path={path} element={<><PageComponent /><Footer /></>} />
        ))}
        <Route path="*" element={<><Home /><Footer /></>} />
      </Routes>
    </BrowserRouter>
  )
}
