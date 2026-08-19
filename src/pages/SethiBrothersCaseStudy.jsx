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

export default function SethiBrothersCaseStudy() {
  return (
    <main className="min-h-screen overflow-hidden bg-night text-white">
      <div className="site-glow" />
      <Navbar />

      {/* HERO */}
      <header className="mx-auto max-w-[1200px] px-5 pt-28 pb-12 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] items-start">
          <div>
            <div className="section-label">CASE STUDY / 03</div>
            <h1 className="mt-4 text-5xl font-black leading-[0.95] sm:text-6xl lg:text-7xl">SETHI BROTHERS</h1>
            <h2 className="mt-2 text-xl font-semibold text-muted">BRAND IDENTITY & BUSINESS COMMUNICATION</h2>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-muted">A comprehensive branding project focused on creating a professional visual identity and consistent business communication system for Sethi Brothers.</p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Role</div>
                <div className="mt-1 font-black">Graphic Designer</div>
              </div>
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Category</div>
                <div className="mt-1 font-black">Brand Identity</div>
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

            <div className="mt-6 flex gap-3 flex-wrap">
              <a className="btn-secondary">View Brand Identity</a>
              <a className="btn-secondary">View Case Study</a>
            </div>
          </div>

          <div>
            <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
              <Placeholder label="[ SETHI BROTHERS HERO IMAGE ]" style={{ minHeight: 420 }} />
            </div>
          </div>
        </div>
      </header>

      {/* PROJECT OVERVIEW */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.6fr]">
          <div>
            <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h2 className="text-2xl font-black">Project Overview</h2>
              <p className="mt-4 text-sm leading-7 text-muted">
                Sethi Brothers required a professional visual identity that reflects their business communication standards and maintains consistency across print and digital channels.
              </p>

              <h3 className="mt-7 text-xl font-black">The Challenge</h3>
              <p className="mt-3 text-sm text-muted">Creating a cohesive brand presence that communicates professionalism and reliability across business touchpoints.</p>

              <h3 className="mt-7 text-xl font-black">Project Goals</h3>
              <ul className="mt-3 list-inside list-disc text-sm text-muted">
                <li>Develop a professional visual identity.</li>
                <li>Create consistent business collateral.</li>
                <li>Establish brand guidelines.</li>
                <li>Design digital communication materials.</li>
              </ul>

              <h3 className="mt-7 text-xl font-black">Design Process Timeline</h3>
              <ol className="mt-3 list-inside list-decimal text-sm text-muted">
                <li>Discovery & business analysis.</li>
                <li>Logo and identity concepts.</li>
                <li>Color and typography systems.</li>
                <li>Collateral design & brand guidelines.</li>
                <li>Digital implementation & communication assets.</li>
              </ol>
            </div>

            <div className="mt-8 grid gap-6">
              <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
                <Placeholder label="[ SETHI BROTHERS PRIMARY VISUAL ]" style={{ minHeight: 300 }} />
              </div>
              <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
                <Placeholder label="[ BRAND IDENTITY APPLICATION ]" style={{ minHeight: 300 }} />
              </div>
            </div>

            <div className="mt-8 rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h3 className="text-xl font-black">Final Outcome</h3>
              <p className="mt-4 text-sm leading-7 text-muted">
                A professional identity system, comprehensive business collateral, and brand guidelines that ensure consistency across all business communication channels.
              </p>
            </div>
          </div>

          <aside>
            <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/70">Project Details</h4>
              <div className="mt-4 text-sm text-muted">
                <p><strong className="text-accent">Role:</strong> Brand Designer</p>
                <p className="mt-2"><strong className="text-accent">Duration:</strong> 3 weeks</p>
                <p className="mt-2"><strong className="text-accent">Tools:</strong> Illustrator, Figma, Photoshop</p>
              </div>
            </div>

            <div className="mt-6 rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/70">Next Project</h4>
              <div className="mt-4">
                <Link to="/work/brand-identity" className="btn-secondary w-full">Back To Branding</Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* BRAND GALLERY */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h2 className="text-2xl font-black mb-6">Brand Application Gallery</h2>
        <div className="grid gap-6">
          <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
            <Placeholder label="[ PRIMARY LOGO & IDENTITY ]" style={{ minHeight: 300 }} />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
              <Placeholder label="[ BUSINESS CARD & STATIONERY ]" />
            </div>
            <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
              <Placeholder label="[ LETTERHEAD & DOCUMENTS ]" />
            </div>
          </div>

          <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
            <Placeholder label="[ BRAND COLLATERAL & SIGNAGE ]" style={{ minHeight: 280 }} />
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
              <Placeholder label="[ DIGITAL ASSETS ]" />
            </div>
            <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
              <Placeholder label="[ COMMUNICATION DESIGN ]" />
            </div>
            <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
              <Placeholder label="[ BRAND GUIDELINES ]" />
            </div>
          </div>
        </div>
      </section>

      {/* BRAND SYSTEM */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          <h2 className="text-2xl font-black mb-8">The Brand System</h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="text-accent font-black text-sm mb-3">LOGO SYSTEM</div>
              <p className="text-sm text-muted">Primary mark and variations</p>
            </div>
            <div>
              <div className="text-accent font-black text-sm mb-3">COLOR PALETTE</div>
              <p className="text-sm text-muted">Professional color standards</p>
            </div>
            <div>
              <div className="text-accent font-black text-sm mb-3">TYPOGRAPHY</div>
              <p className="text-sm text-muted">Typeface and hierarchy rules</p>
            </div>
            <div>
              <div className="text-accent font-black text-sm mb-3">APPLICATIONS</div>
              <p className="text-sm text-muted">Print and digital usage</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
