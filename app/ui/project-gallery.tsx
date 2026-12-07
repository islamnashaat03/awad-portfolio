"use client";

import { useRef, useState } from "react";
import { imageSource, type GalleryImage } from "../../lib/content";

export function ProjectGallery({ images }: { images: GalleryImage[] }) {
  const slides = images.map(image => ({ ...image, src: imageSource(image.url) }))
    .filter(image => image.src);
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = slides[index];

  function move(step: number) {
    setIndex(previous => (previous + step + slides.length) % slides.length);
  }

  if (!slides.length) return null;

  return <section className="ed-gallery">
    <h2 className="ed-label">04 — Gallery</h2>
    <div className="ed-gallery-grid">
      {slides.map((image, position) => <button type="button" key={position}
        aria-label={image.alt ? `Open image ${position + 1}: ${image.alt}` : `Open image ${position + 1}`}
        onClick={() => {
          setIndex(position);
          dialog.current?.showModal();
        }}>
        <img src={image.src} alt={image.alt} loading="lazy" />
      </button>)}
    </div>
    <dialog ref={dialog} className="ed-lightbox" aria-label="Project gallery"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      onKeyDown={event => {
        if (slides.length < 2) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
      <button type="button" className="ed-lightbox-close" aria-label="Close gallery" autoFocus
        onClick={() => dialog.current?.close()}>×</button>
      <figure>
        <img src={current.src} alt={current.alt} loading="lazy" />
        <figcaption aria-live="polite">{index + 1} / {slides.length}</figcaption>
      </figure>
      {slides.length > 1 && <>
        <button type="button" className="ed-lightbox-prev" aria-label="Previous image" onClick={() => move(-1)}>←</button>
        <button type="button" className="ed-lightbox-next" aria-label="Next image" onClick={() => move(1)}>→</button>
      </>}
    </dialog>
  </section>;
}
