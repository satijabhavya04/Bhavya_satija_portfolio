import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { Link } from 'react-router-dom'

function Placeholder({ label, className = '', style = {} }) {
  return (
    <div
      className={`rounded-[1.2rem] border border-white/10 bg-black flex items-center justify-center text-center p-4 ${className}`}
      style={{ minHeight: 120, ...style }}
    >
      <div className="text-sm text-white/70">{label}</div>
    </div>
  )
}

export default function AiFilmCaseStudy() {
  return (
    <main className="min-h-screen overflow-hidden bg-night text-white">
      <div className="site-glow" />
      <Navbar />

      {/* HERO */}
      <header className="mx-auto max-w-[1200px] px-5 pt-28 pb-12 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] items-start">
          <div>
            <div className="section-label">CASE STUDY / 05</div>
            <h1 className="mt-4 text-5xl font-black leading-[0.95] sm:text-6xl lg:text-7xl">AI FILM</h1>
            <h2 className="mt-2 text-xl font-semibold text-muted">VISUAL DEVELOPMENT</h2>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-muted">A cinematic visual development project leveraging AI tools to create compelling visual narratives — focused on world-building, character development and cinematic storytelling across multiple sequences.</p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Role</div>
                <div className="mt-1 font-black">Visual Director</div>
              </div>
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Category</div>
                <div className="mt-1 font-black">AI Visual Dev</div>
              </div>
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Duration</div>
                <div className="mt-1 font-black">8 Weeks</div>
              </div>
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Year</div>
                <div className="mt-1 font-black">2026</div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <a className="btn-secondary">Full Film</a>
              <a className="btn-secondary">Lookbook</a>
            </div>
          </div>

          <div>
            <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
              <Placeholder label="[ AI FILM HERO ]" style={{ minHeight: 420 }} />
            </div>
          </div>
        </div>
      </header>

      {/* THE PROJECT */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="text-2xl font-black">THE PROJECT</h2>
          <p className="mt-4 text-sm text-muted">A comprehensive visual development project exploring cinematic narratives through AI-assisted visual generation. The objective was to create a cohesive visual world with consistent character design, environment aesthetics and dramatic pacing across multiple sequences.</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-[0.8rem] border border-white/10 p-4">Concept Development</div>
            <div className="rounded-[0.8rem] border border-white/10 p-4">World Building</div>
            <div className="rounded-[0.8rem] border border-white/10 p-4">Character Dev</div>
            <div className="rounded-[0.8rem] border border-white/10 p-4">Cinematic Sequencing</div>
          </div>
        </div>
      </section>

      {/* CONCEPT */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">CONCEPT</h3>
        <p className="mt-3 text-sm text-muted">The core narrative concept and creative vision that shaped the visual development direction.</p>
        <div className="mt-6">
          <Placeholder label="[ STORY / CONCEPT ]" style={{ minHeight: 340 }} />
        </div>
      </section>

      {/* VISUAL DIRECTION */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-black">Visual Language.</h3>
            <p className="mt-4 text-sm text-muted">The visual direction establishes a cinematic aesthetic with consistent color grading, lighting design and compositional principles. Each frame maintains narrative coherence while exploring visual diversity.</p>
          </div>
          <div>
            <Placeholder label="[ VISUAL DIRECTION ]" style={{ minHeight: 340 }} />
          </div>
        </div>
      </section>

      {/* WORLD BUILDING */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">WORLD BUILDING</h3>
        <p className="mt-3 text-sm text-muted">Environmental design and location development establishing the narrative setting and visual scope.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Placeholder label="[ ENVIRONMENT 01 ]" />
          <Placeholder label="[ ENVIRONMENT 02 ]" />
          <Placeholder label="[ ENVIRONMENT 03 ]" />
        </div>
      </section>

      {/* CHARACTER / SUBJECT DEVELOPMENT */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">CHARACTER / SUBJECT DEVELOPMENT</h3>
        <p className="mt-3 text-sm text-muted">Character design exploration and subject development maintaining visual consistency across scenes.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Placeholder label="[ CHARACTER / SUBJECT 01 ]" />
          <Placeholder label="[ CHARACTER / SUBJECT 02 ]" />
          <Placeholder label="[ CHARACTER / SUBJECT 03 ]" />
        </div>
      </section>

      {/* CINEMATIC FRAMES */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">CINEMATIC FRAMES</h3>
        <p className="mt-3 text-sm text-muted">Key cinematic moments and visual highlights from the visual development.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
          <Placeholder label="[ CINEMATIC FRAME 01 ]" style={{ minHeight: 280 }} />
          <Placeholder label="[ CINEMATIC FRAME 02 ]" style={{ minHeight: 280 }} />
          <Placeholder label="[ CINEMATIC FRAME 03 ]" style={{ minHeight: 280 }} />
          <Placeholder label="[ CINEMATIC FRAME 04 ]" style={{ minHeight: 280 }} />
        </div>
      </section>

      {/* SEQUENCE / STORY */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">SEQUENCE / STORY ARC</h3>
        <p className="mt-3 text-sm text-muted">The narrative progression and emotional arc across the film.</p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 items-start">
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">1</div>
              <div>
                <div className="font-black">OPENING</div>
                <div className="text-sm text-muted">Establishing moment.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">2</div>
              <div>
                <div className="font-black">DEVELOPMENT</div>
                <div className="text-sm text-muted">Rising action.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">3</div>
              <div>
                <div className="font-black">CONFLICT</div>
                <div className="text-sm text-muted">Tension builds.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">4</div>
              <div>
                <div className="font-black">CLIMAX</div>
                <div className="text-sm text-muted">Peak moment.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">5</div>
              <div>
                <div className="font-black">ENDING</div>
                <div className="text-sm text-muted">Resolution.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FILM / MOTION */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">FINAL FILM</h3>
        <div className="mt-6">
          <div className="relative rounded-[1.2rem] border border-white/10 overflow-hidden">
            <Placeholder label="[ FINAL AI FILM / VIDEO ]" style={{ minHeight: 480 }} />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="rounded-full bg-white/10 p-4">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3" /></svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL VISUAL SHOWCASE */}
      <section className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">FINAL CINEMATIC SHOWCASE</h3>
        <div className="mt-6">
          <Placeholder label="[ FINAL CINEMATIC SHOWCASE ]" style={{ minHeight: 520 }} />
        </div>
      </section>

      {/* DESIGN PROCESS */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">DESIGN PROCESS</h3>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 items-start">
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">1</div>
              <div>
                <div className="font-black">CONCEPT</div>
                <div className="text-sm text-muted">Story ideation.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">2</div>
              <div>
                <div className="font-black">VISUAL DEV</div>
                <div className="text-sm text-muted">Direction setting.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">3</div>
              <div>
                <div className="font-black">GENERATION</div>
                <div className="text-sm text-muted">AI creation.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">4</div>
              <div>
                <div className="font-black">SELECTION</div>
                <div className="text-sm text-muted">Curation & refinement.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">5</div>
              <div>
                <div className="font-black">EDITING</div>
                <div className="text-sm text-muted">Final assembly.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KEY LEARNINGS */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">KEY LEARNINGS</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-[0.8rem] border border-white/10 p-4">AI tools augment creative direction but don't replace artistic vision.</div>
          <div className="rounded-[0.8rem] border border-white/10 p-4">Consistency in prompting and curation is essential for coherent visual narratives.</div>
          <div className="rounded-[0.8rem] border border-white/10 p-4">Iterative refinement and selective enhancement create professional results.</div>
        </div>
      </section>

      {/* NEXT PROJECT */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/70">NEXT PROJECT</h4>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 items-center">
          <div>
            <div className="text-2xl font-black">Brand Identity & Business Collateral</div>
            <div className="mt-2 text-sm text-muted">A comprehensive brand identity system for professional applications.</div>
          </div>
          <div className="text-right">
            <Link to="/work/brand-identity" className="btn-secondary">View Next Project →</Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
