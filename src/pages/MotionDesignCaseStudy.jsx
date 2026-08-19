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

export default function MotionDesignCaseStudy() {
  return (
    <main className="min-h-screen overflow-hidden bg-night text-white">
      <div className="site-glow" />
      <Navbar />

      {/* HERO */}
      <header className="mx-auto max-w-[1200px] px-5 pt-28 pb-12 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] items-start">
          <div>
            <div className="section-label">CASE STUDY / 04</div>
            <h1 className="mt-4 text-5xl font-black leading-[0.95] sm:text-6xl lg:text-7xl">MOTION DESIGN</h1>
            <h2 className="mt-2 text-xl font-semibold text-muted">VIDEO EDITING</h2>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-muted">A dynamic motion design and video editing project showcasing cinematic storytelling, creative transitions, and professional post-production work across multiple media formats.</p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Role</div>
                <div className="mt-1 font-black">Motion Designer</div>
              </div>
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Category</div>
                <div className="mt-1 font-black">Motion / Video</div>
              </div>
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Duration</div>
                <div className="mt-1 font-black">6 Weeks</div>
              </div>
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Year</div>
                <div className="mt-1 font-black">2026</div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <a className="btn-secondary">View Reel</a>
              <a className="btn-secondary">Full Video</a>
            </div>
          </div>

          <div>
            <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
              <Placeholder label="[ MOTION HERO ]" style={{ minHeight: 420 }} />
            </div>
          </div>
        </div>
      </header>

      {/* THE PROJECT */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="text-2xl font-black">THE PROJECT</h2>
          <p className="mt-4 text-sm text-muted">A cinematic video project combining motion design, editing, color grading and sound design. The goal was to create compelling visual storytelling through movement and transitions while maintaining strong narrative coherence.</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-[0.8rem] border border-white/10 p-4">Concept Development</div>
            <div className="rounded-[0.8rem] border border-white/10 p-4">Motion Design</div>
            <div className="rounded-[0.8rem] border border-white/10 p-4">Video Editing</div>
            <div className="rounded-[0.8rem] border border-white/10 p-4">Post Production</div>
          </div>
        </div>
      </section>

      {/* CREATIVE DIRECTION */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-black">Movement Tells the Story.</h3>
            <p className="mt-4 text-sm text-muted">The visual direction emphasizes smooth transitions, deliberate pacing and cinematic composition. Every motion decision serves the narrative, creating an engaging visual experience that maintains viewer interest.</p>
          </div>
          <div>
            <Placeholder label="[ VISUAL DIRECTION / STORYBOARD ]" style={{ minHeight: 340 }} />
          </div>
        </div>
      </section>

      {/* STORY / CONCEPT */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">CONCEPT</h3>
        <p className="mt-3 text-sm text-muted">The core concept and creative premise driving the video narrative and visual storytelling approach.</p>
        <div className="mt-6">
          <Placeholder label="[ STORY / CONCEPT ]" style={{ minHeight: 340 }} />
        </div>
      </section>

      {/* STORYBOARD */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">STORYBOARD</h3>
        <p className="mt-3 text-sm text-muted">Visual breakdown of key frames and transitions planned for the final edit.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Placeholder label="[ FRAME 01 ]" />
          <Placeholder label="[ FRAME 02 ]" />
          <Placeholder label="[ FRAME 03 ]" />
          <Placeholder label="[ FRAME 04 ]" />
          <Placeholder label="[ FRAME 05 ]" />
          <Placeholder label="[ FRAME 06 ]" />
        </div>
      </section>

      {/* MOTION DEVELOPMENT */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">MOTION DEVELOPMENT</h3>
        <p className="mt-3 text-sm text-muted">Key motion graphics and animated elements designed for the video.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Placeholder label="[ MOTION FRAME 01 ]" />
          <Placeholder label="[ MOTION FRAME 02 ]" />
          <Placeholder label="[ MOTION FRAME 03 ]" />
        </div>
      </section>

      {/* VIDEO PLAYER */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">FINAL VIDEO</h3>
        <div className="mt-6">
          <div className="relative rounded-[1.2rem] border border-white/10 overflow-hidden">
            <Placeholder label="[ MOTION VIDEO / SHOWREEL ]" style={{ minHeight: 480 }} />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="rounded-full bg-white/10 p-4">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3" /></svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDITING / POST PRODUCTION */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">EDITING & POST PRODUCTION</h3>
        <p className="mt-3 text-sm text-muted">Color grading, editing decisions and finishing work that shaped the final visual.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Placeholder label="[ EDITING FRAME ]" />
          <Placeholder label="[ COLOR / LOOK ]" />
          <Placeholder label="[ FINAL FRAME ]" />
        </div>
      </section>

      {/* FINAL MOTION SHOWCASE */}
      <section className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">FINAL MOTION SHOWCASE</h3>
        <div className="mt-6">
          <Placeholder label="[ FINAL VIDEO / MOTION SHOWCASE ]" style={{ minHeight: 520 }} />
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
                <div className="text-sm text-muted">Story & idea.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">2</div>
              <div>
                <div className="font-black">STORYBOARD</div>
                <div className="text-sm text-muted">Visual planning.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">3</div>
              <div>
                <div className="font-black">DESIGN</div>
                <div className="text-sm text-muted">Motion & animation.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">4</div>
              <div>
                <div className="font-black">EDIT</div>
                <div className="text-sm text-muted">Cutting & pacing.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">5</div>
              <div>
                <div className="font-black">FINAL</div>
                <div className="text-sm text-muted">Grade & export.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KEY LEARNINGS */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">KEY LEARNINGS</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-[0.8rem] border border-white/10 p-4">Pacing is as important as visual design in motion work.</div>
          <div className="rounded-[0.8rem] border border-white/10 p-4">Sound design and music elevate the emotional impact of visuals.</div>
          <div className="rounded-[0.8rem] border border-white/10 p-4">Simplicity in motion creates elegance; complexity requires careful control.</div>
        </div>
      </section>

      {/* NEXT PROJECT */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/70">NEXT PROJECT</h4>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 items-center">
          <div>
            <div className="text-2xl font-black">AI Film Visual Development</div>
            <div className="mt-2 text-sm text-muted">Cinematic AI-generated visual development for storytelling.</div>
          </div>
          <div className="text-right">
            <Link to="/work/ai-film" className="btn-secondary">View Next Project →</Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
