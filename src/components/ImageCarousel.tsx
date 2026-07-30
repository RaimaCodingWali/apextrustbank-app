import { useEffect, useState, type ReactNode } from 'react'
import image28 from '../assets/image_28.png'
import image29 from '../assets/image_29.png'
import image30 from '../assets/image_30.png'

const SLIDE_INTERVAL_MS = 15 * 1000

const slides = [
  {
    id: 'image-28',
    src: image28,
    alt: 'Financial planning session with laptop at a modern workspace',
  },
  {
    id: 'image-29',
    src: image29,
    alt: 'Smiling businessman in a blue suit working at his desk',
  },
  {
    id: 'image-30',
    src: image30,
    alt: 'Businesswoman on the phone reviewing documents at her desk',
  },
]

type ImageCarouselProps = {
  children?: ReactNode
}

export function ImageCarousel({ children }: ImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length)
    }, SLIDE_INTERVAL_MS)

    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-navy/10 shadow-md ring-1 ring-navy/10">
        {slides.map((slide, index) => (
          <img
            key={slide.id}
            src={slide.src}
            alt={slide.alt}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
              index === activeIndex ? 'opacity-100' : 'opacity-0'
            }`}
            aria-hidden={index !== activeIndex}
          />
        ))}
      </div>

      {children}

      <div
        className="mt-5 flex items-center justify-center gap-2"
        role="tablist"
        aria-label="Featured stories"
      >
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-label={`Slide ${index + 1}`}
            className={`h-2 w-2 rounded-full transition-colors ${
              index === activeIndex ? 'bg-navy' : 'bg-navy/25'
            }`}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </>
  )
}
