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

export default function BrandIdentityCaseStudy() {
  return (
    <main className="min-h-screen overflow-hidden bg-night text-white">
      <div className="site-glow" />
      <Navbar />

      {/* HERO */}
      <header className="mx-auto max-w-[1200px] px-5 pt-28 pb-12 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] items-start">
          <div>
            <div className="section-label">CASE STUDY / 01</div>
            <h1 className="mt-4 text-5xl font-black leading-[0.95] sm:text-6xl lg:text-7xl">BRAND IDENTITY</h1>
            <h2 className="mt-2 text-xl font-semibold text-muted">BUSINESS COLLATERAL</h2>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-muted">A comprehensive brand identity and professional business collateral system designed for a premium brand — creating a consistent visual language across print, digital and physical touchpoints.</p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Role</div>
                <div className="mt-1 font-black">Brand Designer</div>
              </div>
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Category</div>
                <div className="mt-1 font-black">Branding</div>
              </div>
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Duration</div>
                <div className="mt-1 font-black">4 Weeks</div>
              </div>
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Year</div>
                <div className="mt-1 font-black">2026</div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <a className="btn-secondary">Brand Guidelines</a>
              <a className="btn-secondary">Asset Pack</a>
            </div>
          </div>

          <div>
            <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
              <Placeholder label="[ BRAND IDENTITY HERO ]" style={{ minHeight: 420 }} />
            </div>
          </div>
        </div>
      </header>

      {/* THE PROJECT */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="text-2xl font-black">THE PROJECT</h2>
          <p className="mt-4 text-sm text-muted">A complete brand identity system built for a professional organization. The challenge was to create a visual language that communicates premium quality, reliability and innovation while remaining adaptable across multiple applications.</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-[0.8rem] border border-white/10 p-4">Brand Strategy</div>
            <div className="rounded-[0.8rem] border border-white/10 p-4">Logo System</div>
            <div className="rounded-[0.8rem] border border-white/10 p-4">Visual Language</div>
            <div className="rounded-[0.8rem] border border-white/10 p-4">Collateral Design</div>
          </div>
        </div>
      </section>

      {/* CREATIVE DIRECTION */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-black">A System Built for Scale.</h3>
            <p className="mt-4 text-sm text-muted">The visual direction emphasizes clean geometry, premium typography and thoughtful spacing. Every element serves a purpose, creating a system that feels professional and editorial without being corporate or generic.</p>
          </div>
          <div>
            <Placeholder label="[ BRAND DIRECTION / VISUAL REFERENCE ]" style={{ minHeight: 340 }} />
          </div>
        </div>
      </section>

      {/* LOGO SYSTEM */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">LOGO SYSTEM</h3>
        <p className="mt-3 text-sm text-muted">A flexible logo with primary, secondary and icon variations designed to work across applications from business cards to building signage.</p>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Placeholder label="[ PRIMARY LOGO ]" style={{ minHeight: 300 }} />
          <Placeholder label="[ SECONDARY LOGO ]" style={{ minHeight: 300 }} />
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-5">
          <div className="rounded-[0.6rem] border border-white/10 p-3">Primary Logo</div>
          <div className="rounded-[0.6rem] border border-white/10 p-3">Secondary Logo</div>
          <div className="rounded-[0.6rem] border border-white/10 p-3">Icon Mark</div>
          <div className="rounded-[0.6rem] border border-white/10 p-3">Logo Application</div>
          <div className="rounded-[0.6rem] border border-white/10 p-3">Clearance Rules</div>
        </div>
      </section>

      {/* TYPE SYSTEM + COLOR SYSTEM */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h4 className="text-xl font-black">TYPE SYSTEM</h4>
            <div className="mt-4">
              <Placeholder label="[ TYPOGRAPHY / TYPE SYSTEM ]" style={{ minHeight: 240 }} />
            </div>
            <div className="mt-4 text-sm text-muted">
              <p><strong className="text-accent">Heading Typeface</strong> — Premium Sans Display</p>
              <p className="mt-2"><strong className="text-accent">Body Typeface</strong> — Neutral Readable Sans</p>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-black">COLOR LANGUAGE</h4>
            <div className="mt-4 grid gap-3 grid-cols-2 sm:grid-cols-5">
              <div className="rounded-[0.6rem] border border-white/10 p-6 bg-black flex items-center justify-center text-xs">#000000</div>
              <div className="rounded-[0.6rem] border border-white/10 p-6 bg-white/5 flex items-center justify-center text-xs">#FFFFFF</div>
              <div className="rounded-[0.6rem] border border-white/10 p-6" style={{background:'#b7ff2a'}}></div>
              <div className="rounded-[0.6rem] border border-white/10 p-6 bg-white/10"></div>
              <div className="rounded-[0.6rem] border border-white/10 p-6 bg-white/5"></div>
            </div>
          </div>
        </div>
      </section>

      {/* BUSINESS COLLATERAL */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">BUSINESS COLLATERAL</h3>
        <p className="mt-3 text-sm text-muted">A comprehensive collection of print materials establishing the brand across professional touchpoints.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Placeholder label="[ BUSINESS CARD ]" />
          <Placeholder label="[ LETTERHEAD ]" />
          <Placeholder label="[ ENVELOPE ]" />
          <Placeholder label="[ FOLDER ]" />
        </div>
      </section>

      {/* BRAND APPLICATIONS */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">BRAND APPLICATIONS</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Placeholder label="[ APPLICATION 01 ]" />
          <Placeholder label="[ APPLICATION 02 ]" />
          <Placeholder label="[ APPLICATION 03 ]" />
          <Placeholder label="[ APPLICATION 04 ]" />
        </div>
      </section>

      {/* DIGITAL PRESENCE */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">DIGITAL PRESENCE</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Placeholder label="[ SOCIAL CREATIVE ]" />
          <Placeholder label="[ DIGITAL BANNER ]" />
          <Placeholder label="[ EMAIL TEMPLATE ]" />
          <Placeholder label="[ PROMOTIONAL DESIGN ]" />
          <Placeholder label="[ WEBSITE ASSET ]" />
          <Placeholder label="[ SOCIAL POST ]" />
        </div>
      </section>

      {/* PROCESS */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">DESIGN PROCESS</h3>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 items-start">
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">1</div>
              <div>
                <div className="font-black">STRATEGY</div>
                <div className="text-sm text-muted">Research & briefing.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">2</div>
              <div>
                <div className="font-black">IDENTITY</div>
                <div className="text-sm text-muted">Logo system.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">3</div>
              <div>
                <div className="font-black">SYSTEMS</div>
                <div className="text-sm text-muted">Type, color, elements.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">4</div>
              <div>
                <div className="font-black">APPLICATIONS</div>
                <div className="text-sm text-muted">Print & digital use.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">5</div>
              <div>
                <div className="font-black">DELIVERY</div>
                <div className="text-sm text-muted">Guidelines & assets.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL BRAND SHOWCASE */}
      <section className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">FINAL BRAND SHOWCASE</h3>
        <div className="mt-6">
          <Placeholder label="[ FINAL BRAND IDENTITY SHOWCASE ]" style={{ minHeight: 520 }} />
        </div>
      </section>

      {/* PROJECT OUTCOME */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-black">PROJECT OUTCOME</h3>
            <div className="mt-4 text-4xl font-black">COMPLETE IDENTITY
              <div className="mt-1">SYSTEM.</div>
            </div>

            <ul className="mt-6 list-inside list-disc text-sm text-muted">
              <li>Logo & Mark System</li>
              <li>Brand Guidelines</li>
              <li>Business Collateral</li>
              <li>Digital Assets</li>
              <li>Implementation Support</li>
            </ul>
          </div>
          <div>
            <Placeholder label="[ FINAL OUTCOME VISUAL ]" style={{ minHeight: 320 }} />
          </div>
        </div>
      </section>

      {/* KEY LEARNINGS */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">KEY LEARNINGS</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-[0.8rem] border border-white/10 p-4">A strong logo is only the beginning — systems enable scale.</div>
          <div className="rounded-[0.8rem] border border-white/10 p-4">Constraint creates consistency. Fewer typefaces communicate more clearly.</div>
          <div className="rounded-[0.8rem] border border-white/10 p-4">Guidelines must be simple enough to follow but flexible enough to adapt.</div>
        </div>
      </section>

      {/* NEXT PROJECT */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/70">NEXT PROJECT</h4>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 items-center">
          <div>
            <div className="text-2xl font-black">Streetwear Brand Identity</div>
            <div className="mt-2 text-sm text-muted">A focused brand identity for a contemporary streetwear label.</div>
          </div>
          <div className="text-right">
            <Link to="/work/axen" className="btn-secondary">View Next Project →</Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
