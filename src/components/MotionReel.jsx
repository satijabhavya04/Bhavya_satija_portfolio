import { CirclePlay } from 'lucide-react'
import { motionTiles } from '../data.js'

export default function MotionReel() {
  return (
    <section id="motion" className="section-shell grid gap-8 border-t border-line lg:grid-cols-[0.32fr_1fr]">
      <div>
        <div className="section-label">Motion Reel</div>
        <h2 className="mt-3 text-4xl font-black leading-none tracking-tight sm:text-5xl">
          Bringing Ideas
          <br />
          To Life.
        </h2>
        <p className="mt-5 max-w-xs text-sm leading-6 text-muted">
          A short preview of my motion and video editing work. More on the Motion page.
        </p>
        <button className="btn-primary mt-7 px-5 py-3">
          Watch Showreel <CirclePlay size={16} />
        </button>
      </div>

      <div className="reel-collage">
        {motionTiles.map((tile, index) => (
          <div
            key={tile.title}
            className={`reel-tile reel-tile-${index + 1}`}
          >
            <img className="reel-img" src={tile.image} alt="" loading="lazy" onError={(event) => { event.currentTarget.hidden = true }} />
            <span>{tile.title}</span>
          </div>
        ))}
        <button className="play-button" aria-label="Play showreel">
          <CirclePlay size={62} />
        </button>
      </div>
    </section>
  )
}
