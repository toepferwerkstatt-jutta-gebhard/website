import type { ReactNode } from 'react'

export default function Prices(): ReactNode {
  return (
    <main className="page-wrapper" role="main">
      <h1>Preise</h1>
      <h2>Kosten für Töpferkurse</h2>
      <table className="table table-striped"><tbody>
        <tr><td>Kurs (2 Stunden)</td><td>Kinder / Jugendliche</td><td>13,00 €</td></tr>
        <tr><td /><td>Erwachsene</td><td>15,00 €</td></tr>
        <tr><td>Material</td><td>Ton und Schrühbrand (1 kg)</td><td>7,00 €</td></tr>
        <tr><td /><td>Glasur und Glasurbrand (1 kg)</td><td>9,00 €</td></tr>
        <tr><td /><td>Ton / Glasur und 2-mal Brennen (1 kg)</td><td>16,00 €</td></tr>
      </tbody></table>
      <h2>Kindergeburtstage</h2>
      <p>1–6 Kinder, 2 Stunden inklusive Material: 115,00 €</p>
      <p>Jedes weitere Kind inklusive Material: 19,00 €</p>
      <p>Eltern können gerne mittöpfern – pro Person: 19,00 €</p>
      <h2>Erwachsenengeburtstage oder Junggesellenabschied</h2>
      <p>1–6 Erwachsene, 2 Stunden inklusive Material: 210,00 €</p>
      <p>Jeder weitere Erwachsene: 35,00 €</p>
    </main>
  )
}
