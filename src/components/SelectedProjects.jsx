import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects } from '../data.js'
import ProjectCard from './ProjectCard.jsx'
import SlideshowProjectCard from './SlideshowProjectCard.jsx'

export default function SelectedProjects() {
  return (
    <section id="work" className="section-shell border-t border-line">
      <div className="mb-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="section-label">Featured Work</div>
          <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Selected Projects</h2>
        </div>
        <Link to="/work" className="btn-secondary w-fit">
  Explore All Projects <ArrowUpRight size={18} />
</Link>
      </div>

      <div className="projects-marquee">
        <div className="projects-grid">
          {projects.map((project, index) => (
            project.slideshow ? (
              <SlideshowProjectCard key={project.title} project={project} index={index} images={project.slideshow} />
            ) : (
              <ProjectCard key={project.title} project={project} index={index} />
            )
          ))}
        </div>
      </div>
    </section>
  )
}
