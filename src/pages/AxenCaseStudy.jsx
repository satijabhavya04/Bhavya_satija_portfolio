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

export default function AxenCaseStudy() {
  return (
    <main className="min-h-screen overflow-hidden bg-night text-white">
      <div className="site-glow" />
      <Navbar />

      {/* HERO */}
      <header className="mx-auto max-w-[1200px] px-5 pt-28 pb-12 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] items-start">
          <div>
            <div className="section-label">CASE STUDY / 02</div>
            <h1 className="mt-4 text-5xl font-black leading-[0.95] sm:text-6xl lg:text-7xl">AXEN</h1>
            <h2 className="mt-2 text-xl font-semibold text-muted">STREETWEAR BRAND IDENTITY</h2>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-muted">A focused brand identity and visual system crafted for a contemporary streetwear label — built to scale across apparel, packaging and digital touchpoints.</p>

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
                <div className="mt-1 font-black">2 Weeks</div>
              </div>
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Year</div>
                <div className="mt-1 font-black">2026</div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <a className="btn-secondary">View Brand Identity</a>
              <a className="btn-secondary">View Website</a>
            </div>
          </div>

          <div>
            <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
              <Placeholder label="[ AXEN HERO IMAGE ]" style={{ minHeight: 420 }} />
            </div>
          </div>
        </div>
      </header>

      {/* THE PROJECT */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="text-2xl font-black">THE PROJECT</h2>
          <p className="mt-4 text-sm text-muted">AXEN is a streetwear label focused on premium editorial visuals, bold typography and a distinct utilitarian-luxe approach to branding.</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-[0.8rem] border border-white/10 p-4">Brand Identity</div>
            <div className="rounded-[0.8rem] border border-white/10 p-4">Fashion Campaign</div>
            <div className="rounded-[0.8rem] border border-white/10 p-4">Digital Design</div>
            <div className="rounded-[0.8rem] border border-white/10 p-4">Art Direction</div>
          </div>
        </div>
      </section>

      {/* CREATIVE DIRECTION */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-black">Built for a generation that defines its own edge.</h3>
            <p className="mt-4 text-sm text-muted">The visual direction balances high-contrast typography, minimal layouts and bold applications to create a brand that reads premium across physical and digital media.</p>
          </div>
          <div>
            <Placeholder label="[ CREATIVE DIRECTION / VISUAL REFERENCE ]" style={{ minHeight: 340 }} />
          </div>
        </div>
      </section>

      {/* THE AXEN IDENTITY */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">THE AXEN IDENTITY</h3>
        <p className="mt-3 text-sm text-muted">A compact identity system with flexible logo treatments designed for apparel and media-first campaigns.</p>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Placeholder label="[ FINAL LOGO ]" style={{ minHeight: 300 }} />
          <Placeholder label="[ LOGO APPLICATION ]" style={{ minHeight: 300 }} />
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-5">
          <div className="rounded-[0.6rem] border border-white/10 p-3">Primary Logo</div>
          <div className="rounded-[0.6rem] border border-white/10 p-3">Wordmark</div>
          <div className="rounded-[0.6rem] border border-white/10 p-3">Monogram</div>
          <div className="rounded-[0.6rem] border border-white/10 p-3">Dark Background</div>
          <div className="rounded-[0.6rem] border border-white/10 p-3">Light Background</div>
        </div>
      </section>

      {/* TYPE SYSTEM + COLOR LANGUAGE */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h4 className="text-xl font-black">TYPE SYSTEM</h4>
            <div className="mt-4">
              <Placeholder label="[ TYPOGRAPHY / TYPE SYSTEM IMAGE ]" style={{ minHeight: 240 }} />
            </div>
            <div className="mt-4 text-sm text-muted">
              <p><strong className="text-accent">Primary Typeface</strong> — Condensed Sans Display</p>
              <p className="mt-2"><strong className="text-accent">Secondary Typeface</strong> — Neutral Sans</p>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-black">COLOR LANGUAGE</h4>
            <div className="mt-4 grid gap-3 grid-cols-2 sm:grid-cols-5">
              <div className="rounded-[0.6rem] border border-white/10 p-6 bg-black flex items-center justify-center">#000000</div>
              <div className="rounded-[0.6rem] border border-white/10 p-6 bg-white/5 flex items-center justify-center">#FFFFFF</div>
              <div className="rounded-[0.6rem] border border-white/10 p-6" style={{background:'#b7ff2a'}}></div>
              <div className="rounded-[0.6rem] border border-white/10 p-6 bg-white/10"></div>
              <div className="rounded-[0.6rem] border border-white/10 p-6 bg-white/5"></div>
            </div>
          </div>
        </div>
      </section>

      {/* THE IDENTITY IN USE */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">THE IDENTITY IN USE</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <Placeholder label="[ T-SHIRT / HOODIE MOCKUP ]" />
          <Placeholder label="[ APPAREL DETAIL ]" />
          <Placeholder label="[ PACKAGING ]" />
          <Placeholder label="[ LABEL / TAG ]" />
          <Placeholder label="[ BRAND APPLICATION ]" />
        </div>
      </section>

      {/* CAMPAIGN / DROP 01 */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">CAMPAIGN / DROP 01</h3>
        <div className="mt-6">
          <Placeholder label="[ CAMPAIGN HERO ]" style={{ minHeight: 360 }} />
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <Placeholder label="[ CAMPAIGN IMAGE 01 ]" />
            <Placeholder label="[ CAMPAIGN IMAGE 02 ]" />
            <Placeholder label="[ CAMPAIGN IMAGE 03 ]" />
          </div>
        </div>
      </section>

      {/* DIGITAL PRESENCE */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">DIGITAL PRESENCE</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Placeholder label="[ INSTAGRAM POST ]" />
          <Placeholder label="[ INSTAGRAM POST ]" />
          <Placeholder label="[ STORY ASSET ]" />
          <Placeholder label="[ CAMPAIGN POST ]" />
          <Placeholder label="[ PROMOTIONAL CREATIVE ]" />
          <Placeholder label="[ DIGITAL AD ]" />
        </div>
      </section>

      {/* DIGITAL EXPERIENCE */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">DIGITAL EXPERIENCE</h3>
        <p className="mt-3 text-sm text-muted">Design direction and key screens imagined for the AXEN ecommerce and product showcase.</p>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <Placeholder label="[ AXEN WEBSITE HOMEPAGE ]" style={{ minHeight: 300 }} />
          <Placeholder label="[ PRODUCT PAGE ]" style={{ minHeight: 180 }} />
          <Placeholder label="[ MOBILE UI ]" style={{ minHeight: 180 }} />
        </div>
      </section>

      {/* UI/UX DESIGN PRINCIPLES */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">UI/UX DESIGN PRINCIPLES</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex gap-3 items-start">
            <div className="text-accent font-black text-lg">01</div>
            <div>
              <div className="font-black">VISUAL HIERARCHY</div>
              <div className="text-sm text-muted">Typography and scale guide attention.</div>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <div className="text-accent font-black text-lg">02</div>
            <div>
              <div className="font-black">CONSISTENCY</div>
              <div className="text-sm text-muted">Brand rules remain consistent across screens.</div>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <div className="text-accent font-black text-lg">03</div>
            <div>
              <div className="font-black">USER FLOW</div>
              <div className="text-sm text-muted">Navigation and CTA placement remain clear.</div>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <div className="text-accent font-black text-lg">04</div>
            <div>
              <div className="font-black">CLARITY</div>
              <div className="text-sm text-muted">The interface stays simple and focused.</div>
            </div>
          </div>
        </div>
      </section>

      {/* AXEN IN MOTION */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">AXEN IN MOTION</h3>
        <div className="mt-6">
          <div className="relative rounded-[1.2rem] border border-white/10 overflow-hidden">
            <Placeholder label="[ AXEN MOTION / VIDEO ]" style={{ minHeight: 360 }} />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="rounded-full bg-white/10 p-4">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3" /></svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED EXECUTIONS */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">SELECTED EXECUTIONS</h3>
        <div className="mt-6 flex gap-4 overflow-x-auto py-3">
          <div className="min-w-[220px] rounded-[0.8rem] border border-white/10 p-4">BRAND IDENTITY</div>
          <div className="min-w-[220px] rounded-[0.8rem] border border-white/10 p-4">STREETWEAR CAMPAIGN</div>
          <div className="min-w-[220px] rounded-[0.8rem] border border-white/10 p-4">APPAREL</div>
          <div className="min-w-[220px] rounded-[0.8rem] border border-white/10 p-4">DIGITAL CREATIVE</div>
          <div className="min-w-[220px] rounded-[0.8rem] border border-white/10 p-4">WEBSITE</div>
          <div className="min-w-[220px] rounded-[0.8rem] border border-white/10 p-4">MOTION</div>
        </div>
      </section>

      {/* FROM IDEA TO IDENTITY */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">FROM IDEA TO IDENTITY</h3>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 items-start">
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">1</div>
              <div>
                <div className="font-black">DIRECTION</div>
                <div className="text-sm text-muted">Briefing and visual research.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">2</div>
              <div>
                <div className="font-black">IDENTITY</div>
                <div className="text-sm text-muted">Logo explorations and systems.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">3</div>
              <div>
                <div className="font-black">APPLICATIONS</div>
                <div className="text-sm text-muted">Apparel, tags, packaging.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">4</div>
              <div>
                <div className="font-black">DIGITAL</div>
                <div className="text-sm text-muted">Website and social assets.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">5</div>
              <div>
                <div className="font-black">MOTION</div>
                <div className="text-sm text-muted">Short-form motion previews.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT OUTCOME */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-black">PROJECT OUTCOME</h3>
            <div className="mt-4 text-4xl font-black">ONE IDENTITY.
              <div className="mt-1">MULTIPLE EXPRESSIONS.</div>
            </div>

            <ul className="mt-6 list-inside list-disc text-sm text-muted">
              <li>Brand Identity</li>
              <li>Apparel / Mockups</li>
              <li>Campaign</li>
              <li>Digital Experience</li>
              <li>Motion</li>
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
          <div className="rounded-[0.8rem] border border-white/10 p-4">Brand systems should work beyond a logo.</div>
          <div className="rounded-[0.8rem] border border-white/10 p-4">Strong typography can become part of brand recognition.</div>
          <div className="rounded-[0.8rem] border border-white/10 p-4">Consistency across physical and digital touchpoints creates a stronger identity.</div>
        </div>
      </section>

      {/* FINAL BRAND SHOWCASE */}
      <section className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">FINAL BRAND SHOWCASE</h3>
        <div className="mt-6">
          <Placeholder label="[ AXEN FINAL BRAND SHOWCASE ]" style={{ minHeight: 520 }} />
        </div>
      </section>

      {/* NEXT PROJECT */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/70">NEXT PROJECT</h4>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 items-center">
          <div>
            <div className="text-2xl font-black">Social Media & Poster Design</div>
            <div className="mt-2 text-sm text-muted">A comprehensive campaign design project across multiple platforms.</div>
          </div>
          <div className="text-right">
            <Link to="/work/social-media" className="btn-secondary">View Next Project →</Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
