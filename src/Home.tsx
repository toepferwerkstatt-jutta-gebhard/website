import type { ReactNode } from 'react'

const navItems: readonly [label: string, href: string][] = [
  ['Kurse', '/kurse.html'],
  ['Galerie', '/galerie.html'],
  ['Preise', '/preise.html'],
  ['Kontakt', '/#contact'],
  ['Impressum', '/impressum.html'],
  ['Datenschutz', '/datenschutz.html'],
]

function Header(): ReactNode {
  return (
    <header>
      <nav className="navbar navbar-expand-md navbar-dark fixed-top bg-dark">
        <a className="navbar-brand" href="#">Töpferwerkstatt</a>
        <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarCollapse" aria-controls="navbarCollapse" aria-expanded="false" aria-label="Navigation öffnen">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarCollapse">
          <ul className="navbar-nav mr-auto">
            {navItems.map(([label, href]) => (
              <li className="nav-item" key={label}><a className="nav-link" href={href}>{label}</a></li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}

function Carousel(): ReactNode {
  return (
    <div id="carousel" className="carousel slide" data-ride="carousel">
      <ol className="carousel-indicators">
        <li data-target="#carousel" data-slide-to="0" className="active" />
        <li data-target="#carousel" data-slide-to="1" />
        <li data-target="#carousel" data-slide-to="2" />
      </ol>
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img className="img-slide" src="/images/toepferei_wallpaper.png.png" alt="Töpferkurse" />
          <div className="container"><div className="carousel-caption text-left">
            <h1>Töpferkurse</h1>
            <p>Töpfern fördert die Kreativität und regt die Phantasie an. <br />Es regt alle Sinne an. Entwickelt die Feinmotorik und Fingerfertigkeit. <br />Töpfern ist der perfekte Ausgleich.</p>
            <p><a className="btn btn-lg btn-primary" href="/kurse.html">Zu den Kursen</a></p>
          </div></div>
        </div>
        <div className="carousel-item">
          <img className="img-slide" src="/images/auf_raedern.png" alt="Töpferkurse vor Ort" />
          <div className="container"><div className="carousel-caption">
            <h1>Töpferkurse vor Ort</h1>
            <p>Gerne besuche ich auch Schulen, Kindergärten, Vereine, Firmen, Jungscharen etc. zu Töpferkursen.</p>
          </div></div>
        </div>
        <div className="carousel-item">
          <img className="img-slide" src="/images/gallery.png" alt="Galerie" />
          <div className="container"><div className="carousel-caption text-right">
            <h1>Galerie</h1>
            <p>Ton ist ein natürliches Material, das zum Kneten und Formen anregt. <br />Lassen Sie sich durch die Kunstwerke aus der Galerie inspirieren.</p>
            <p><a className="btn btn-lg btn-primary" href="/galerie.html">Zur Galerie</a></p>
          </div></div>
        </div>
      </div>
      <a className="carousel-control-prev" href="#carousel" role="button" data-slide="prev"><span className="carousel-control-prev-icon" aria-hidden="true" /><span className="sr-only">Previous</span></a>
      <a className="carousel-control-next" href="#carousel" role="button" data-slide="next"><span className="carousel-control-next-icon" aria-hidden="true" /><span className="sr-only">Next</span></a>
    </div>
  )
}

export default function App(): ReactNode {
  return (
    <>
      <Header />
      <main role="main">
        <Carousel />
        <div className="container marketing">
          <div className="row">
            <div className="col-lg-4">
              <img className="rounded-circle" src="/images/termine.png" alt="Termine" width="140" height="140" />
              <h2>Töpferkurse</h2><p>Finden Sie hier Infos über anstehende Termine</p>
              <p><a className="btn btn-secondary" href="/kurse.html">Details »</a></p>
            </div>
            <div className="col-lg-4">
              <img className="rounded-circle" src="/images/kindergeburtstag.png" alt="Kindergeburtstag" width="140" height="140" />
              <h2>Geburtstage</h2><p>Töpfern am Kindergeburtstag macht Spaß! Finden Sie hier Vorschläge und Ideen</p>
              <p><a className="btn btn-secondary" href="/kindergeburtstag.html">Details »</a></p>
            </div>
            <div className="col-lg-4">
              <img className="rounded-circle" src="/images/verkauf.png" alt="Preise" width="140" height="140" />
              <h2>Preise</h2><p>Infos zu den aktuellen Preisen</p>
              <p><a className="btn btn-secondary" href="/preise.html">Details »</a></p>
            </div>
          </div>

          <hr className="featurette-divider" />
          <div className="row featurette">
            <div className="col-md-7"><h2 className="featurette-heading">Runterkommen und Alltagsstress abbauen. <br /><span className="text-muted">Emotionalen, körperlichen und geistigen Stress abbauen.</span></h2><p className="lead">Zeit vergessen.</p></div>
            <div className="col-md-5"><img className="featurette-image img-fluid mx-auto" src="/images/dscn7052.jpg" alt="Entspannung beim Töpfern" /></div>
          </div>

          <hr className="featurette-divider" />
          <div className="row featurette">
            <div className="col-md-7 order-md-2"><h2 className="featurette-heading">Töpfern fördert die Kreativität und regt die Phantasie an.<br /><span className="text-muted">Es regt alle Sinne an. Entwickelt die Feinmotorik und Fingerfertigkeit.</span></h2><p className="lead">Töpfern ist der perfekte Ausgleich.</p></div>
            <div className="col-md-5 order-md-1"><img className="featurette-image img-fluid mx-auto" src="/images/1644622172488.jpeg" alt="Kreative Tonarbeiten" /></div>
          </div>

          <hr className="featurette-divider" />
          <div className="row featurette" id="contact">
            <div className="col-md-7">
              <h2 className="featurette-heading">Kontakt. <span className="text-muted">Anfahrt.</span></h2>
              <p className="lead">Im Schelmengrund 1 <br />75031 Eppingen - Kleingartach</p>
              <p className="lead">Tel. 07138 / 67130 <br />E-Mail: gebhard.jutta@gmail.com</p>
              <p>Bitte direkt vor der Töpferwerkstatt oder auf den öffentlichen Parkplätzen parken und nicht in den Hofeinfahrten der Nachbarn wenden.</p>
            </div>
            <div className="col-md-5">
              <iframe title="Anfahrt zur Töpferwerkstatt" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1743.6617759530263!2d8.977929140174727!3d49.09536693888429!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479781556fbaa77f%3A0x17556bca4745e825!2sIm%20Schelmengrund%201%2C%2075031%20Eppingen!5e0!3m2!1sde!2sde!4v1744404872149!5m2!1sde!2sde" width="300" height="300" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
          <hr className="featurette-divider" />
        </div>
        <footer className="container mt-5"><p>&copy; 2025 Töpferwerkstatt Jutta Gebhard</p></footer>
      </main>
    </>
  )
}
