import { useState, type ReactNode } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Carousel } from 'primereact/carousel'
import { Button } from 'primereact/button'

interface CarouselSlide {
  title: string
  description: ReactNode
  image: string
  imageAlt: string
  actionLabel?: string
  actionPath?: string
  alignment: 'left' | 'center' | 'right'
}

function HomeCarousel(): ReactNode {
  const navigate = useNavigate()
  const [page, setPage] = useState(0)

  const slides: readonly CarouselSlide[] = [
    {
      title: 'Töpferkurse',
      description: <>Töpfern fördert die Kreativität und regt die Phantasie an. <br />Es regt alle Sinne an. Entwickelt die Feinmotorik und Fingerfertigkeit. <br />Töpfern ist der perfekte Ausgleich.</>,
      image: '/images/toepferei_wallpaper.png.png',
      imageAlt: 'Töpferkurse',
      actionLabel: 'Zu den Kursen',
      actionPath: '/courses',
      alignment: 'left',
    },
    {
      title: 'Töpferkurse vor Ort',
      description: 'Gerne besuche ich auch Schulen, Kindergärten, Vereine, Firmen, Jungscharen etc. zu Töpferkursen.',
      image: '/images/auf_raedern.png',
      imageAlt: 'Töpferkurse vor Ort',
      alignment: 'center',
    },
    {
      title: 'Galerie',
      description: <>Ton ist ein natürliches Material, das zum Kneten und Formen anregt. <br />Lassen Sie sich durch die Kunstwerke aus der Galerie inspirieren.</>,
      image: '/images/gallery.png',
      imageAlt: 'Galerie',
      actionLabel: 'Zur Galerie',
      actionPath: '/gallery',
      alignment: 'right',
    },
  ]

  const renderSlide = (slide: CarouselSlide): ReactNode => (
    <div className="home-carousel-slide">
      <img className="img-slide" src={slide.image} alt={slide.imageAlt} />
      <div className="container">
        <div className={`carousel-caption text-${slide.alignment}`}>
          <h1>{slide.title}</h1>
          <p>{slide.description}</p>
          {slide.actionLabel && slide.actionPath && (
            <p>
              <Button
                size="large"
                onClick={() => navigate(slide.actionPath as string)}
              >
                {slide.actionLabel}
              </Button>
            </p>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <Carousel.Root
      page={page}
      slide={page}
      spacing={0}
      onPageChange={(event: { value?: string | number }) =>
        setPage(typeof event.value === 'number' ? event.value : 0)
      }
      slidesPerPage={1}
      loop
      className="home-carousel"
    >
      <Carousel.Content>
        {slides.map((slide) => (
          <Carousel.Item key={slide.title}>
            {renderSlide(slide)}
          </Carousel.Item>
        ))}
      </Carousel.Content>
      <Carousel.Prev aria-label="Vorheriger Beitrag"><span aria-hidden="true">‹</span></Carousel.Prev>
      <Carousel.Next aria-label="Nächster Beitrag"><span aria-hidden="true">›</span></Carousel.Next>
      <Carousel.Indicators>
        {slides.map((slide, index) => (
          <Carousel.Indicator key={slide.title} page={index} aria-label={slide.title} />
        ))}
      </Carousel.Indicators>
    </Carousel.Root>
  )
}

export default function Home(): ReactNode {
  return (
    <main role="main">
      <HomeCarousel />
      <div className="container marketing">
        <div className="row">
          <div className="col-lg-4">
            <img className="rounded-circle" src="/images/termine.png" alt="Termine" width="140" height="140" />
            <h2>Töpferkurse</h2><p>Finden Sie hier Infos über anstehende Termine</p>
            <p><Link className="btn btn-secondary" to="/courses">Details »</Link></p>
          </div>
          <div className="col-lg-4">
            <img className="rounded-circle" src="/images/kindergeburtstag.png" alt="Kindergeburtstag" width="140" height="140" />
            <h2>Geburtstage</h2><p>Töpfern am Kindergeburtstag macht Spaß! Finden Sie hier Vorschläge und Ideen</p>
            <p><Link className="btn btn-secondary" to="/birthdays">Details »</Link></p>
          </div>
          <div className="col-lg-4">
            <img className="rounded-circle" src="/images/verkauf.png" alt="Preise" width="140" height="140" />
            <h2>Preise</h2><p>Infos zu den aktuellen Preisen</p>
            <p><Link className="btn btn-secondary" to="/prices">Details »</Link></p>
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
    </main>
  )
}
