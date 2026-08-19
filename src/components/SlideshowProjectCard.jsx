import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

export default function SlideshowProjectCard({ project, index, images }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    if (!images || images.length === 0) return

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [images])

  const card = (
    <article className="project-card group" style={{ animationDelay: `${index * 90}ms` }}>
      <div className="project-image relative overflow-hidden">
        {images && images.length > 0 ? (
          <div className="relative w-full h-full">
            {images.map((img, idx) => (
              <img
                key={idx}
                className="project-img absolute inset-0"
                src={img}
                alt=""
                loading="lazy"
                style={{
                  opacity: idx === currentImageIndex ? 1 : 0,
                  transition: 'opacity 800ms ease-in-out',
                }}
                onError={(event) => {
                  event.currentTarget.style.display = 'none'
                }}
              />
            ))}
          </div>
        ) : (
          <img
            className="project-img"
            src={project.image}
            alt=""
            loading="lazy"
            onError={(event) => {
              event.currentTarget.hidden = true
            }}
          />
        )}
        <span className="project-arrow">
          <ArrowUpRight size={17} />
        </span>
      </div>
      <h3 className="mt-4 min-h-[3.25rem] text-[1.05rem] font-extrabold leading-tight">{project.title}</h3>
      <p className="mt-3 text-[0.72rem] text-muted">
        <span className="text-accent">{project.category}</span>
        {project.tags.map((tag) => (
          <span key={tag}>
            {' '}
            <span className="text-white/30">•</span> {tag}
          </span>
        ))}
      </p>
    </article>
  )

  if (project.slug) {
    return (
      <Link to={project.slug} className="block">
        {card}
      </Link>
    )
  }

  return card
}
