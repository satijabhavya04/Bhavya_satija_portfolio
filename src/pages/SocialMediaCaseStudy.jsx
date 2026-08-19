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

export default function SocialMediaCaseStudy() {
  return (
    <main className="min-h-screen overflow-hidden bg-night text-white">
      <div className="site-glow" />
      <Navbar />

      {/* HERO */}
      <header className="mx-auto max-w-[1200px] px-5 pt-28 pb-12 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] items-start">
          <div>
            <div className="section-label">CASE STUDY / 03</div>
            <h1 className="mt-4 text-5xl font-black leading-[0.95] sm:text-6xl lg:text-7xl">SOCIAL MEDIA</h1>
            <h2 className="mt-2 text-xl font-semibold text-muted">POSTER & CAMPAIGN DESIGN</h2>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-muted">A comprehensive social media and poster campaign designed to engage audiences across platforms — combining editorial direction with strategic design that communicates brand values through visual storytelling.</p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Role</div>
                <div className="mt-1 font-black">Design Director</div>
              </div>
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Category</div>
                <div className="mt-1 font-black">Social Media</div>
              </div>
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Duration</div>
                <div className="mt-1 font-black">3 Weeks</div>
              </div>
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Year</div>
                <div className="mt-1 font-black">2026</div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <a className="btn-secondary">View Campaign</a>
              <a className="btn-secondary">Design Files</a>
            </div>
          </div>

          <div>
            <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
              <Placeholder label="[ SOCIAL MEDIA / POSTER HERO ]" style={{ minHeight: 420 }} />
            </div>
          </div>
        </div>
      </header>

      {/* THE PROJECT */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="text-2xl font-black">THE PROJECT</h2>
          <p className="mt-4 text-sm text-muted">A multi-platform social media campaign with poster designs for offline visibility. The objective was to create a cohesive visual language that works across Instagram, TikTok, and physical advertising while maintaining strong brand presence and engagement.</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-[0.8rem] border border-white/10 p-4">Campaign Direction</div>
            <div className="rounded-[0.8rem] border border-white/10 p-4">Social Media Design</div>
            <div className="rounded-[0.8rem] border border-white/10 p-4">Poster Design</div>
            <div className="rounded-[0.8rem] border border-white/10 p-4">Digital Advertising</div>
          </div>
        </div>
      </section>

      {/* CREATIVE DIRECTION */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-black">Stop the Scroll. Capture Attention.</h3>
            <p className="mt-4 text-sm text-muted">The visual direction leverages bold typography, high contrast imagery, and strategic negative space. Every post is designed to stand out in a crowded feed while remaining on-brand and purposeful.</p>
          </div>
          <div>
            <Placeholder label="[ VISUAL DIRECTION / MOOD ]" style={{ minHeight: 340 }} />
          </div>
        </div>
      </section>

      {/* CAMPAIGN SYSTEM */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">CAMPAIGN SYSTEM</h3>
        <p className="mt-3 text-sm text-muted">A flexible system covering typography, color language and compositional guidelines for consistent cross-platform design.</p>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <Placeholder label="[ CAMPAIGN DIRECTION ]" style={{ minHeight: 280 }} />
          <Placeholder label="[ TYPOGRAPHY ]" style={{ minHeight: 280 }} />
          <Placeholder label="[ COLOR LANGUAGE ]" style={{ minHeight: 280 }} />
        </div>
      </section>

      {/* POSTER DESIGN */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">POSTER DESIGN</h3>
        <p className="mt-3 text-sm text-muted">High-impact poster designs created for offline advertising and print visibility across venues and locations.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Placeholder label="[ POSTER 01 ]" />
          <Placeholder label="[ POSTER 02 ]" />
          <Placeholder label="[ POSTER 03 ]" />
          <Placeholder label="[ POSTER 04 ]" />
        </div>
      </section>

      {/* SOCIAL MEDIA SYSTEM */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">SOCIAL MEDIA SYSTEM</h3>
        <p className="mt-3 text-sm text-muted">A comprehensive collection of social media assets optimized for multiple platforms including feed posts, stories and carousel content.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Placeholder label="[ INSTAGRAM POST 01 ]" />
          <Placeholder label="[ INSTAGRAM POST 02 ]" />
          <Placeholder label="[ INSTAGRAM POST 03 ]" />
          <Placeholder label="[ INSTAGRAM POST 04 ]" />
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Placeholder label="[ STORY 01 ]" />
          <Placeholder label="[ STORY 02 ]" />
          <Placeholder label="[ CAROUSEL ]" />
        </div>
      </section>

      {/* CAMPAIGN APPLICATIONS */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">CAMPAIGN APPLICATIONS</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Placeholder label="[ PROMOTIONAL CREATIVE ]" />
          <Placeholder label="[ DIGITAL AD ]" />
          <Placeholder label="[ CAMPAIGN BANNER ]" />
          <Placeholder label="[ EMAIL CREATIVE ]" />
          <Placeholder label="[ WEBSITE BANNER ]" />
          <Placeholder label="[ VIDEO THUMBNAIL ]" />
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
                <div className="text-sm text-muted">Campaign idea.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">2</div>
              <div>
                <div className="font-black">DIRECTION</div>
                <div className="text-sm text-muted">Visual strategy.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">3</div>
              <div>
                <div className="font-black">DESIGN</div>
                <div className="text-sm text-muted">Asset creation.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">4</div>
              <div>
                <div className="font-black">ADAPTATION</div>
                <div className="text-sm text-muted">Platform optimization.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">5</div>
              <div>
                <div className="font-black">FINAL</div>
                <div className="text-sm text-muted">Ready to publish.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CAMPAIGN SHOWCASE */}
      <section className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">FINAL CAMPAIGN SHOWCASE</h3>
        <div className="mt-6">
          <Placeholder label="[ FINAL CAMPAIGN SHOWCASE ]" style={{ minHeight: 520 }} />
        </div>
      </section>

      {/* KEY LEARNINGS */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">KEY LEARNINGS</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-[0.8rem] border border-white/10 p-4">Platform-specific design increases engagement and performance.</div>
          <div className="rounded-[0.8rem] border border-white/10 p-4">Visual consistency across channels builds brand recognition faster.</div>
          <div className="rounded-[0.8rem] border border-white/10 p-4">Bold design choices resonate better than playing it safe.</div>
        </div>
      </section>

      {/* NEXT PROJECT */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/70">NEXT PROJECT</h4>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 items-center">
          <div>
            <div className="text-2xl font-black">Motion Design / Video Editing</div>
            <div className="mt-2 text-sm text-muted">Cinematic motion design and video editing work.</div>
          </div>
          <div className="text-right">
            <Link to="/work/motion" className="btn-secondary">View Next Project →</Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
