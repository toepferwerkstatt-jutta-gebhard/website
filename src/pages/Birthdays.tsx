import type { ReactNode } from 'react'
import Gallery from './Gallery'

export default function Birthdays(): ReactNode {
  return (
    <main className="page-wrapper" role="main">
      <h1 className="mb-4">Töpfern am Kindergeburtstag</h1>
      <p>Töpfern am Kindergeburtstag ist ein besonderes Erlebnis und begeistert die Gäste jedes Mal aufs Neue.</p>
      <h2>Kosten</h2>
      <ul>
        <li>1–6 Kinder, 2 Stunden: 115,00 €</li>
        <li>Für jedes weitere Kind inklusive Material: 19,00 €</li>
        <li>Eltern können mit töpfern – pro Person: 19,00 €</li>
      </ul>
      <h2>Kreative Vorschläge und Ideen</h2>
      <p>Andere Kunstwerke aus der Galerie können ebenfalls ausgewählt werden.</p>
      <Gallery />
    </main>
  )
}
