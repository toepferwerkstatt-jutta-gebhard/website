import type { ReactNode } from 'react'

export default function Privacy(): ReactNode {
  return (
    <main className="page-wrapper" role="main">
      <h1>Datenschutzerklärung</h1>
      <h2>1. Datenschutz auf einen Blick</h2>
      <p>Diese Website verarbeitet nur die Daten, die technisch erforderlich sind, um sie bereitzustellen und die eingebundenen externen Dienste anzuzeigen.</p>
      <h2>2. Hosting</h2>
      <p>Diese Website wird über GitHub Pages gehostet. Beim Besuch können durch den Hosting-Anbieter technisch erforderliche Daten wie IP-Adresse, Datum und Uhrzeit des Zugriffs sowie Browserdaten verarbeitet werden.</p>
      <h2>3. Verantwortliche Stelle</h2>
      <p>Töpferwerkstatt Jutta Gebhard<br />Im Schelmengrund 1<br />75031 Eppingen<br />Telefon: 07138 / 67130<br />E-Mail: gebhard.jutta@gmail.com</p>
      <h2>4. Google Maps</h2>
      <p>Die Startseite bindet Google Maps ein. Dabei können Daten an Google Ireland Limited und gegebenenfalls Google LLC in den USA übermittelt werden.</p>
      <h2>5. Ihre Rechte</h2>
      <p>Sie haben nach der DSGVO Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Außerdem können Sie sich bei einer Datenschutzaufsichtsbehörde beschweren.</p>
    </main>
  )
}
