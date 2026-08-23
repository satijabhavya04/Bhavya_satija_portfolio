import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { Link } from 'react-router-dom'

const rajuCaseStudyImages = {
  hero: '/assets/projects/Raju brand all/business collateral presentation.png',
  logo: '/assets/projects/Raju brand all/logo.png',
  collateral: '/assets/projects/Raju brand all/business collateral presentation.png',
  promotional: '/assets/projects/Raju brand all/promotional design.png',
  businessCard: '/assets/projects/Raju brand all/business card.png',
  website: '/assets/projects/Raju brand all/digital website visual.png',
}

const rajuProject = {
  hero: { src: rajuCaseStudyImages.hero, alt: 'Raju Inverter Battery brand presentation' },
  images: [
    { src: rajuCaseStudyImages.logo, alt: 'Raju Inverter Battery logo system' },
    { src: rajuCaseStudyImages.collateral, alt: 'Raju business collateral and stationery' },
    { src: rajuCaseStudyImages.promotional, alt: 'Raju promotional design' },
    { src: rajuCaseStudyImages.businessCard, alt: 'Raju business card' },
    { src: rajuCaseStudyImages.website, alt: 'Raju digital website visual' },
  ],
}

export default function RajuBatteryCaseStudy() {
  return (
    <main className="min-h-screen overflow-hidden bg-night text-white">
      <div className="site-glow" />

      <Navbar />

      {/* HERO */}
      <header className="mx-auto max-w-[1200px] px-5 pb-12 pt-28 sm:px-8 lg:px-16">
        <div className="section-label">Case Study</div>

        <h1 className="mt-4 max-w-[1100px] text-4xl font-black leading-[0.95] sm:text-5xl lg:text-6xl">
          Raju Inverter Battery — Brand Identity & Digital Presence
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
          A full brand refresh, collateral set, website layout and motion preview
          for a real business client.
        </p>

        <div className="mt-8 overflow-hidden rounded-[1.2rem] border border-white/10">
          <img
            src={rajuProject.hero.src}
            alt="Raju case study hero"
            className="block h-auto w-full"
            loading="lazy"
          />
        </div>
      </header>

      {/* PROJECT CONTENT */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.6fr]">
          {/* MAIN CONTENT */}
          <div>
            {/* PROJECT OVERVIEW */}
            <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h2 className="text-2xl font-black">Project Overview</h2>

              <p className="mt-4 text-sm leading-7 text-muted">
                Raju is a local inverter & battery business that required a clean,
                trustworthy brand identity and an effective digital presence to
                drive inquiries and distributor relationships.
              </p>

              <h3 className="mt-7 text-xl font-black">The Challenge</h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                Different product variants, inconsistent branding across print and
                digital, and a weak online presence made it hard for Raju to
                convert leads.
              </p>

              <h3 className="mt-7 text-xl font-black">Project Goals</h3>

              <ul className="mt-3 list-inside list-disc space-y-2 text-sm leading-6 text-muted">
                <li>Develop a modern, trustworthy visual identity.</li>
                <li>Create print-ready business collateral.</li>
                <li>Design a simple marketing website layout for lead capture.</li>
                <li>Produce a short motion preview for social promotion.</li>
              </ul>

              <h3 className="mt-7 text-xl font-black">Design Process Timeline</h3>

              <ol className="mt-3 list-inside list-decimal space-y-2 text-sm leading-6 text-muted">
                <li>Discovery & research — competitor review, product mapping.</li>
                <li>Identity sketches & logo explorations.</li>
                <li>Color, typography & systemization.</li>
                <li>Collateral design & packaging mockups.</li>
                <li>Website layout & motion preview.</li>
              </ol>
            </div>

            {/* FINAL OUTCOME */}
            <div className="mt-10 rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h3 className="text-xl font-black">Final Outcome</h3>

              <p className="mt-4 text-sm leading-7 text-muted">
                A compact identity system, print-ready templates, a focused
                website layout for lead capture and a motion preview that
                highlights product reliability.
              </p>
            </div>
          </div>

          {/* SIDEBAR */}
          <aside>
            <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/70">
                Project Details
              </h4>

              <div className="mt-4 space-y-2 text-sm text-muted">
                <p>
                  <strong className="text-accent">Role:</strong> Brand Designer, Motion
                </p>

                <p>
                  <strong className="text-accent">Duration:</strong> 6 weeks
                </p>

                <p>
                  <strong className="text-accent">Tools:</strong> Photoshop, Illustrator,
                  Figma, Premiere
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/70">
                Next Project
              </h4>

              <div className="mt-4">
                <Link to="/work" className="btn-secondary block w-full text-center">
                  Back To Projects
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* BRAND GALLERY */}
        <div className="mt-12 w-full">
          <div className="mb-6">
            <div className="section-label">Selected Applications</div>

            <h2 className="mt-2 text-2xl font-black">Brand Identity Gallery</h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              Selected identity and brand applications developed across physical
              and digital touchpoints.
            </p>
          </div>

          <div className="flex justify-center">
            <img
              src={rajuProject.images[2].src}
              alt={rajuProject.images[2].alt}
              className="block h-auto w-auto max-w-full max-h-[620px] object-contain"
              loading="lazy"
            />
          </div>

          <div className="mt-8 grid items-center gap-4 sm:gap-6 lg:grid-cols-[35%_65%] lg:gap-8">
            <div className="flex justify-start">
              <img
                src={rajuProject.images[3].src}
                alt={rajuProject.images[3].alt}
                className="block h-auto w-full max-w-[500px] object-contain"
                loading="lazy"
              />
            </div>

            <div className="flex justify-end">
              <img
                src={rajuProject.images[4].src}
                alt={rajuProject.images[4].alt}
                className="block h-auto w-full max-w-[760px] object-contain"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
