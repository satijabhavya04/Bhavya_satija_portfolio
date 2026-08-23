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

            
          </div>

          <div>
  <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
    <img
      src="/public/assets/streetwear brand identity/axen hero image.png"
      alt="AXEN Streetwear Brand Identity"
      className="w-full h-auto block"
    />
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
  <div>
  <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
    <img
      src="/assets/streetwear brand identity/creative direction.png"
      alt="AXEN creative direction visual reference"
      className="w-full h-auto block"
    />
  </div>
</div>
</div>
</div>
      </section>

      {/* THE AXEN IDENTITY */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">THE AXEN IDENTITY</h3>
        <p className="mt-3 text-sm text-muted">A compact identity system with flexible logo treatments designed for apparel and media-first campaigns.</p>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
  <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
    <img
      src="/assets/streetwear brand identity/final logo.png"
      alt="AXEN final logo"
      className="w-full h-auto block"
    />
  </div>

  <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
    <img
      src="/assets/streetwear brand identity/logo application.png"
      alt="AXEN logo application"
      className="w-full h-auto block"
    />
  </div>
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
  <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
    <img
      src="/assets/streetwear brand identity/typography.png"
      alt="AXEN typography type system"
      className="w-full h-auto block"
    />
  </div>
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

  <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">

    {/* LEFT */}
    <div className="rounded-[1.2rem] border border-white/5 overflow-hidden">
      <img
        src="/assets/streetwear brand identity/tshirt hoodie mockup.png"
        alt="AXEN T-shirt and hoodie mockup"
        className="w-full h-auto block"
      />
    </div>

    {/* CENTER */}
    <div className="rounded-[1rem] border border-white/5 overflow-hidden">
      <img
        src="/assets/streetwear brand identity/packaging.png"
        alt="AXEN packaging"
        className="w-full h-auto block"
      />
    </div>

    {/* RIGHT */}
    <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
      <img
        src="/assets/streetwear brand identity/label-tag.png"
        alt="AXEN label and tag"
        className="w-full h-auto block"
      />
    </div>

  </div>
</section>
      {/* CAMPAIGN / DROP 01 */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">CAMPAIGN / DROP 01</h3>
        <div className="mt-6">
          <img
  src="/assets/streetwear brand identity/campaign hero.png"
  alt="AXEN campaign hero"
  className="w-full h-auto block"
/>
        </div>
      </section>

      {/* DIGITAL PRESENCE */}
<section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
  <h3 className="text-2xl font-black">DIGITAL PRESENCE</h3>

  <div className="mt-6 columns-1 gap-6 md:columns-2 lg:columns-3 lg:gap-8">

    {/* INSTAGRAM POST 01 */}
    <div className="mb-6 break-inside-avoid overflow-hidden rounded-[1.2rem] border border-white/10 lg:mb-8">
      <img
        src="/assets/streetwear brand identity/instagram post 01.png"
        alt="AXEN Instagram post"
        className="block h-auto w-full"
      />
    </div>

    {/* INSTAGRAM POST 02 */}
    <div className="mb-6 break-inside-avoid overflow-hidden rounded-[1.2rem] border border-white/10 lg:mb-8">
      <img
        src="/assets/streetwear brand identity/instagram post 02.png"
        alt="AXEN Instagram post"
        className="block h-auto w-full"
      />
    </div>

    {/* STORY ASSET */}
    <div className="mb-6 break-inside-avoid overflow-hidden rounded-[1.2rem] border border-white/10 lg:mb-8">
      <img
        src="/assets/streetwear brand identity/story.png"
        alt="AXEN Instagram story asset"
        className="block h-auto w-full"
      />
    </div>

    {/* PROMOTIONAL CREATIVE */}
    <div className="mb-6 break-inside-avoid overflow-hidden rounded-[1.2rem] border border-white/10 lg:mb-8">
      <img
        src="/assets/streetwear brand identity/promotional creative.png"
        alt="AXEN promotional creative"
        className="block h-auto w-full"
      />
    </div>

  </div>
</section>

     {/* DIGITAL EXPERIENCE */}
<section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
  <h3 className="text-2xl font-black">DIGITAL EXPERIENCE</h3>

  <p className="mt-3 text-sm text-muted">
    Design direction and key screens imagined for the AXEN ecommerce and product showcase.
  </p>

  <div className="mt-6 grid items-end gap-6 lg:grid-cols-[2.2fr_1fr]">

    {/* AXEN WEBSITE HOMEPAGE */}
    <div className="overflow-hidden rounded-[1.2rem] border border-white/10">
      <img
        src="/assets/streetwear brand identity/webpage.png"
        alt="AXEN website homepage"
        className="block h-auto w-full"
      />
    </div>

    {/* MOBILE UI */}
    <div className="mx-auto w-full max-w-[360px] overflow-hidden rounded-[1.2rem] border border-white/10">
      <img
        src="/assets/streetwear brand identity/mobile ui.png"
        alt="AXEN mobile UI"
        className="block h-auto w-full"
      />
    </div>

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
    <div className="relative overflow-hidden rounded-[1.2rem] border border-white/10">

      <video
        src="/assets/streetwear brand identity/axen motion.mp4"
        className="block h-auto w-full"
        controls
        playsInline
        preload="metadata"
      />

    </div>
  </div>
</section>

      {/* SELECTED EXECUTIONS */}
<section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
  <div className="flex items-end justify-between gap-6">
    <div>
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
        Selected Work
      </p>
      <h3 className="mt-2 text-2xl font-black">SELECTED EXECUTIONS</h3>
    </div>

    <span className="hidden text-xs uppercase tracking-[0.15em] text-muted sm:block">
      06 Applications
    </span>
  </div>

  <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

    <div className="group flex min-h-[110px] flex-col justify-between rounded-[1rem] border border-white/10 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
      <div className="flex items-start justify-between">
        <span className="text-xs text-muted">01</span>
        <span className="text-sm opacity-40 transition-transform duration-300 group-hover:translate-x-1">
          ↗
        </span>
      </div>
      <p className="mt-8 text-sm font-bold tracking-wide">BRAND IDENTITY</p>
    </div>

    <div className="group flex min-h-[110px] flex-col justify-between rounded-[1rem] border border-white/10 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
      <div className="flex items-start justify-between">
        <span className="text-xs text-muted">02</span>
        <span className="text-sm opacity-40 transition-transform duration-300 group-hover:translate-x-1">
          ↗
        </span>
      </div>
      <p className="mt-8 text-sm font-bold tracking-wide">STREETWEAR CAMPAIGN</p>
    </div>

    <div className="group flex min-h-[110px] flex-col justify-between rounded-[1rem] border border-white/10 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
      <div className="flex items-start justify-between">
        <span className="text-xs text-muted">03</span>
        <span className="text-sm opacity-40 transition-transform duration-300 group-hover:translate-x-1">
          ↗
        </span>
      </div>
      <p className="mt-8 text-sm font-bold tracking-wide">APPAREL</p>
    </div>

    <div className="group flex min-h-[110px] flex-col justify-between rounded-[1rem] border border-white/10 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
      <div className="flex items-start justify-between">
        <span className="text-xs text-muted">04</span>
        <span className="text-sm opacity-40 transition-transform duration-300 group-hover:translate-x-1">
          ↗
        </span>
      </div>
      <p className="mt-8 text-sm font-bold tracking-wide">DIGITAL CREATIVE</p>
    </div>

    <div className="group flex min-h-[110px] flex-col justify-between rounded-[1rem] border border-white/10 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
      <div className="flex items-start justify-between">
        <span className="text-xs text-muted">05</span>
        <span className="text-sm opacity-40 transition-transform duration-300 group-hover:translate-x-1">
          ↗
        </span>
      </div>
      <p className="mt-8 text-sm font-bold tracking-wide">WEBSITE</p>
    </div>

    <div className="group flex min-h-[110px] flex-col justify-between rounded-[1rem] border border-white/10 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
      <div className="flex items-start justify-between">
        <span className="text-xs text-muted">06</span>
        <span className="text-sm opacity-40 transition-transform duration-300 group-hover:translate-x-1">
          ↗
        </span>
      </div>
      <p className="mt-8 text-sm font-bold tracking-wide">MOTION</p>
    </div>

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
