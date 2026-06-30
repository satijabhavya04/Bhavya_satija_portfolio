import { ArrowUpRight } from 'lucide-react'
import { filmFrames } from '../data.js'

export default function FilmSection() {
  return (
    <section className="section-shell grid gap-8 border-t border-line lg:grid-cols-[0.32fr_1fr]">
      <div>
        <div className="section-label">AI Film Visual Development</div>
        <h2 className="mt-3 text-4xl font-black tracking-tight">8th Class Ke Baad</h2>
        <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
          Work-in-progress AI-assisted short film exploring memory, separation, closure and emotions.
        </p>
        <button className="btn-secondary mt-6">
          Explore Visuals <ArrowUpRight size={18} />
        </button>
      </div>

      <div className="film-strip">
        {filmFrames.map((frame) => (
          <div
            key={frame.title}
            className="film-frame"
          >
            <img className="film-img" src={frame.image} alt="" loading="lazy" onError={(event) => { event.currentTarget.hidden = true }} />
            <span>{frame.title}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
