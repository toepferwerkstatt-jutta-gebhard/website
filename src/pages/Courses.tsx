import type { ReactNode } from 'react'

const courses = [
  ['Kegeltiere / Prinzessin', '26.08.26', '14:00 - 16:00 Uhr'],
  ['Tiere', '27.08.26', '10:00 - 12:00 Uhr'],
  ['Töpfern Erwachsene / Kind', '27.08.26', '14:00 - 16:00 Uhr'],
  ['Wichtel / Leuchthaus', '01.09.26', '10:00 - 12:00 Uhr'],
  ['Töpfern für Jugendliche ab 11 Jahren', '03.09.26', '18:00 - 20:00 Uhr'],
  ['Gartenwichtel', '04.09.26', '10:00 - 12:00 Uhr'],
  ['Töpfern in den Sommerferien', '14.09.26', '16:00 - 18:00 Uhr'],
]

export default function Courses(): ReactNode {
  return (
    <main className="container mt-5" role="main">
      <div id="kurs-container" />
      <h1>Termine</h1>
      <h2>Töpferkurse</h2>
      <table className="table table-bordered"><thead><tr><th>Kurs</th><th>Datum</th><th>Uhrzeit</th></tr></thead><tbody>
        {courses.map(([course, date, time]) => <tr key={`${course}-${date}`}><td>{course}</td><td>{date}</td><td>{time}</td></tr>)}
      </tbody></table>
      <h2>Töpferstudio für Erwachsene</h2>
      <p>Jeden Mittwoch, 19:30 - 21:30 Uhr</p>
      <p>Bitte um Anmeldung. Mindestanzahl Teilnehmer: 4 Personen.</p>
      <h2>Die besondere Idee: Töpfern am Kindergeburtstag</h2>
      <ul>
        <li>1 - 6 Kinder, 2 Stunden inkl. Material: 115,00 €</li>
        <li>Jedes weitere Kind inkl. Material: 19,00 €</li>
        <li>Auch Eltern können mittöpfern, pro Person: 19,00 €</li>
      </ul>
      <h2>Töpfern am Erwachsenengeburtstag oder Junggesellenabschied</h2>
      <ul>
        <li>1 - 6 Erwachsene, 2 Stunden inkl. Material: 210,00 €</li>
        <li>Jeder weitere Erwachsene: 35,00 €</li>
      </ul>
      <p>Termine können individuell vereinbart werden.</p>
    </main>
  )
}
