import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { Link } from 'react-router-dom'

function Placeholder({ label, className = '', style = {}, src = '' }) {
  if (src) {
    return (
      <img
        src={src}
        alt={label}
        className={`w-full h-full object-cover rounded-[1.2rem] ${className}`}
        style={{ minHeight: 120, ...style }}
        loading="lazy"
      />
    )
  }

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
            <div className="section-label">CASE STUDY </div>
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

            
          </div>

          <div>
            <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
              <Placeholder label="Sethi Brothers hero image" src="/assets/projects/sethi brother brand full/primary brand visual.png" style={{ minHeight: 200 }} />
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
            <div className="mt-8 rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h3 className="text-xl font-black">Final Outcome</h3>
              <p className="mt-4 text-sm leading-7 text-muted">
                A professional identity system, comprehensive business collateral, and brand guidelines that ensure consistency across all business communication channels.
              </p>
            </div>
          </div></div>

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
  <h2 className="mb-6 text-2xl font-black">Brand Application Gallery</h2>

  <div className="grid gap-6">

    {/* PRIMARY LOGO — HERO */}
    <div className="overflow-hidden rounded-[1.2rem] border border-white/10 bg-white/[0.02]">
      <div className="flex min-h-[360px] items-center justify-center p-6 sm:min-h-[420px] lg:min-h-[500px]">
        <img
          src="/assets/projects/sethi brother brand full/logo.png"
          alt="Sethi Brothers primary logo and identity"
          className="block max-h-[460px] w-auto max-w-full object-contain"
        />
      </div>
    </div>

    {/* SOCIAL MEDIA + BUSINESS COLLATERAL */}
    <div className="grid gap-6 lg:grid-cols-2">

      {/* SOCIAL MEDIA */}
      <div className="overflow-hidden rounded-[1.2rem] border border-white/10 bg-white/[0.02]">
        <div className="flex min-h-[360px] items-center justify-center p-5 sm:min-h-[420px]">
          <img
            src="/assets/projects/sethi brother brand full/social media.png"
            alt="Sethi Brothers social media design"
            className="block max-h-[390px] w-auto max-w-full object-contain"
          />
        </div>
      </div>

      {/* BUSINESS COLLATERAL */}
      <div className="overflow-hidden rounded-[1.2rem] border border-white/10 bg-white/[0.02]">
        <div className="flex min-h-[360px] items-center justify-center p-5 sm:min-h-[420px]">
          <img
            src="/assets/projects/sethi brother brand full/business collatoral.png"
            alt="Sethi Brothers business collateral"
            className="block max-h-[390px] w-auto max-w-full object-contain"
          />
        </div>
      </div>

    </div>

   {/* THANK YOU POST — SUPPORTING APPLICATION */}
<div className="flex justify-center">
  <div className="w-full overflow-hidden rounded-[1.2rem] border border-white/10 bg-white/[0.02] lg:w-2/3">
    <div className="flex min-h-[320px] w-full items-center justify-center p-4">
      <img
        src="/assets/projects/sethi brother brand full/thank you post.png"
        alt="Sethi Brothers thank you post"
        className="block h-auto w-full object-contain"
      />
    </div>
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
