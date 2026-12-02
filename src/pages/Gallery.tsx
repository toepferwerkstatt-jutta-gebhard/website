import { useEffect, useState, type ReactNode } from 'react'

export default function Gallery(): ReactNode {
  const [gallery, setGallery] = useState<Record<string, string[]>>({})
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  useEffect(() => {
    fetch('/gallery.json')
      .then((response) => response.json())
      .then((data: Record<string, string[]>) => setGallery(data))
      .catch((error) => console.error('Fehler beim Laden der Galerie:', error))
  }, [])

  return (
    <main className="page-wrapper" role="main">
      <div id="gallery-header" />
      <h1 className="mb-4">Willkommen in der Galerie</h1>
      {Object.entries(gallery).map(([folder, files]) => (
        <section key={folder}>
          <h2 className="gallery-header">{folder}</h2>
          <div>
            {files.map((file) => (
              <button key={file} type="button" onClick={() => setSelectedImage(`/gallery/${folder}/${file}`)}>
                <img className="img-thumbnail" src={`/gallery/${folder}/${file}`} loading="lazy" alt={file.replace(/_/g, ' ').replace(/\.\w+$/, '')} />
              </button>
            ))}
          </div>
        </section>
      ))}
      {selectedImage && (
        <dialog open className="gallery-dialog" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} className="img-fluid" alt="Vergrößerte Galerieansicht" />
        </dialog>
      )}
    </main>
  )
}
