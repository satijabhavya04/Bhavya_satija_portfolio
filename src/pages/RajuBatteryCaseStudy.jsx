import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { Link } from 'react-router-dom'

export default function RajuBatteryCaseStudy() {
  return (
    <main className="min-h-screen overflow-hidden bg-night text-white">
      <div className="site-glow" />
      <Navbar />

      <header className="mx-auto max-w-[1200px] px-5 pt-28 pb-12 sm:px-8 lg:px-16">
        <div className="section-label">Case Study</div>
        <h1 className="mt-4 text-4xl font-black leading-[0.95] sm:text-5xl lg:text-6xl">
          Raju Inverter Battery — Brand Identity & Digital Presence
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
          A full brand refresh, collateral set, website layout and motion preview for a real business client.
        </p>
        <div className="mt-8">
          <img src="/reference/raju-battery-case-study-reference.png" alt="Raju case study hero" className="w-full rounded-[1rem] object-cover" loading="lazy" />
        </div>
      </header>

      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.6fr]">
          <div>
            <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h2 className="text-2xl font-black">Project Overview</h2>
              <p className="mt-4 text-sm leading-7 text-muted">
                Raju is a local inverter & battery business that required a clean, trustworthy brand identity and an effective digital presence to drive inquiries and distributor relationships.
              </p>

              <h3 className="mt-7 text-xl font-black">The Challenge</h3>
              <p className="mt-3 text-sm text-muted">Different product variants, inconsistent branding across print and digital, and a weak online presence made it hard for Raju to convert leads.</p>

              <h3 className="mt-7 text-xl font-black">Project Goals</h3>
              <ul className="mt-3 list-inside list-disc text-sm text-muted">
                <li>Develop a modern, trustworthy visual identity.</li>
                <li>Create print-ready business collateral.</li>
                <li>Design a simple marketing website layout for lead capture.</li>
                <li>Produce a short motion preview for social promotion.</li>
              </ul>

              <h3 className="mt-7 text-xl font-black">Design Process Timeline</h3>
              <ol className="mt-3 list-inside list-decimal text-sm text-muted">
                <li>Discovery & research — competitor review, product mapping.</li>
                <li>Identity sketches & logo explorations.</li>
                <li>Color, typography & systemization.</li>
                <li>Collateral design & packaging mockups.</li>
                <li>Website layout & motion preview.
                </li>
              </ol>
            </div>

            <div className="mt-8 grid gap-6">
              <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
                <img src="/assets/project1.png" alt="Showcase 1" className="w-full object-cover" loading="lazy" />
              </div>
              <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
                <img src="/assets/hero/raju.jpg" alt="Showcase 2" className="w-full object-cover" loading="lazy" />
              </div>
            </div>

            <div className="mt-8 rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h3 className="text-xl font-black">Final Outcome</h3>
              <p className="mt-4 text-sm leading-7 text-muted">
                A compact identity system, print-ready templates, a focused website layout for lead capture and a motion preview that highlights product reliability.
              </p>
            </div>
          </div>

          <aside>
            <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/70">Project Details</h4>
              <div className="mt-4 text-sm text-muted">
                <p><strong className="text-accent">Role:</strong> Brand Designer, Motion</p>
                <p className="mt-2"><strong className="text-accent">Duration:</strong> 6 weeks</p>
                <p className="mt-2"><strong className="text-accent">Tools:</strong> Photoshop, Illustrator, Figma, Premiere</p>
              </div>
            </div>

            <div className="mt-6 rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/70">Next Project</h4>
              <div className="mt-4">
                <Link to="/work" className="btn-secondary w-full">Back To Projects</Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  )
}
