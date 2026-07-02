import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ProjectCard({ project, index }) {
  const card = (
    <article className="project-card group" style={{ animationDelay: `${index * 90}ms` }}>
      <div className="project-image">
        <img className="project-img" src={project.image} alt="" loading="lazy" onError={(event) => { event.currentTarget.hidden = true }} />
        <span className="project-arrow">
          <ArrowUpRight size={17} />
        </span>
      </div>
      <h3 className="mt-4 min-h-[3.25rem] text-[1.05rem] font-extrabold leading-tight">{project.title}</h3>
      <p className="mt-3 text-[0.72rem] text-muted">
        <span className="text-accent">{project.category}</span>
        {project.tags.map((tag) => (
          <span key={tag}> <span className="text-white/30">•</span> {tag}</span>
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
