import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

const heroImages = [
  { src: '/assets/projects/Raju brand.png', alt: 'Raju Inverter Battery brand presentation' },
  { src: '/assets/projects/sethi brother brand full/primary brand visual.png', alt: 'Sethi Brothers brand presentation' },
]

function BrandAssetCard({ src, alt, size = 'large', fit = 'contain' }) {
  const heightMap = {
    large: 'h-96',
    medium: 'h-64',
    small: 'h-48',
  }
  const fitClass = fit === 'cover' ? 'object-cover' : 'object-contain'

  return <img src={src} alt={alt} className={`w-full ${heightMap[size]} ${fitClass} bg-black`} loading="lazy" />
}

function ProjectCard({ number, category, title, subtitle, description }) {
  return (
    <div className="mt-12">
      <div className="text-white/70 text-sm uppercase tracking-wider mb-3">{number}</div>
      <div className="text-white/70 text-xs uppercase tracking-widest mb-6">{category}</div>
      <h2 className="text-4xl sm:text-5xl font-black mb-3 leading-tight">{title}</h2>
      <p className="text-lg font-semibold text-white/70 mb-6">{subtitle}</p>
      <p className="text-sm leading-relaxed text-muted max-w-2xl">{description}</p>
    </div>
  )
}

function ProjectInfoRow({ role, scope, year, deliverables }) {
  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-4 py-8 border-y border-white/10">
      <div>
        <div className="text-xs text-white/70 uppercase tracking-wider mb-2">Role</div>
        <div className="font-semibold text-sm">{role}</div>
      </div>
      <div>
        <div className="text-xs text-white/70 uppercase tracking-wider mb-2">Scope</div>
        <div className="font-semibold text-sm">{scope}</div>
      </div>
      <div>
        <div className="text-xs text-white/70 uppercase tracking-wider mb-2">Year</div>
        <div className="font-semibold text-sm">{year}</div>
      </div>
      <div>
        <div className="text-xs text-white/70 uppercase tracking-wider mb-2">Deliverables</div>
        <div className="font-semibold text-sm">{deliverables}</div>
      </div>
    </div>
  )
}

function ProjectsSlideshow() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative rounded-[1.2rem] border border-white/10 overflow-hidden">
      <div className="relative w-full h-96">
        {heroImages.map((image, idx) => (
          <img
            key={idx}
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              opacity: idx === currentImageIndex ? 1 : 0,
              transition: 'opacity 800ms ease-in-out',
            }}
          />
        ))}
      </div>
    </div>
  )
}

function HeroSlideshow() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
    }, 3500)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative rounded-[1.2rem] border border-white/10 overflow-hidden">
      {heroImages.map((image, idx) => (
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          loading={idx === 0 ? 'eager' : 'lazy'}
          className={idx === 0 ? 'w-full h-auto object-cover' : 'absolute inset-0 w-full h-full object-cover'}
          style={{
            opacity: idx === currentImageIndex ? 1 : 0,
            transition: 'opacity 800ms ease-in-out',
          }}
        />
      ))}
      <div className="absolute inset-0 border border-accent/20 rounded-[1.2rem] pointer-events-none" />
    </div>
  )
}

export default function BrandIdentityPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-night text-white">
      <div className="site-glow" />
      <Navbar />

      {/* HERO */}
      <section className="mx-auto max-w-[1200px] px-5 pt-24 pb-16 sm:px-8 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.95fr] items-start">
          <div>
            <div className="section-label mb-6">BRAND IDENTITY / SELECTED WORK</div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.95] mb-4">
              Building Brands{' '}
              <span className="text-accent">Beyond the Logo.</span>
            </h1>
            <p className="text-base leading-relaxed text-muted max-w-2xl mb-6">
              A selection of branding projects focused on creating consistent visual identities across print, digital, business communication, and real-world brand touchpoints.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70 mb-8">
              <div>02 PROJECTS</div>
              <div>BRANDING</div>
              <div>PRINT + DIGITAL</div>
              <div>2026</div>
            </div>
            <a href="#projects" className="btn-secondary w-fit">
              Explore Projects <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="mt-6 lg:mt-0">
            <HeroSlideshow />
          </div>
        </div>
      </section>

      {/* DESIGN APPROACH */}
      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <div className="section-label mb-6">DESIGN APPROACH</div>
            <h2 className="text-4xl font-black leading-tight mb-6">
              Identity is a System,<br />Not Just a Logo.
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Every brand identity is designed as a connected visual system — from the logo and typography to stationery, promotional material, digital touchpoints, and everyday brand communication.
            </p>
          </div>

          <div className="grid gap-6">
            <div className="rounded-[1rem] border border-white/10 p-6 bg-white/5">
              <div className="text-accent font-black text-lg mb-3">01</div>
              <h4 className="font-black mb-2">Consistency</h4>
              <p className="text-sm text-muted">A recognizable visual language across every touchpoint.</p>
            </div>
            <div className="rounded-[1rem] border border-white/10 p-6 bg-white/5">
              <div className="text-accent font-black text-lg mb-3">02</div>
              <h4 className="font-black mb-2">Clarity</h4>
              <p className="text-sm text-muted">Design that communicates the brand quickly and clearly.</p>
            </div>
            <div className="rounded-[1rem] border border-white/10 p-6 bg-white/5">
              <div className="text-accent font-black text-lg mb-3">03</div>
              <h4 className="font-black mb-2">Application</h4>
              <p className="text-sm text-muted">Identity systems designed to work in real-world situations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS INTRO */}
      <section id="projects" className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:px-16">
        <div className="section-label mb-6">SELECTED PROJECTS</div>
        <h2 className="text-5xl font-black leading-tight mb-4">
          Two Brands.<br />Two Visual Systems.
        </h2>
        <p className="text-base text-muted max-w-2xl">
          Explore the branding work created for businesses with different audiences, contexts, and visual requirements.
        </p>
      </section>

      {/* PROJECTS IMAGE AREA SLIDESHOW */}
      <section className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-8 lg:px-16">
        <ProjectsSlideshow />
      </section>

      {/* PROJECT 01: RAJU */}
      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:px-16">
        <ProjectCard
          number="01"
          category="LOCAL BUSINESS / BRAND IDENTITY"
          title="Raju Inverter Battery"
          subtitle="Brand Identity & Business Collateral"
          description="A complete visual identity project developed for a local inverter battery business, covering the brand mark, stationery, business collateral, promotional communication, digital presence, and supporting visual assets."
        />

        <div className="mt-8">
          <img src="/assets/projects/Raju brand.png" alt="Raju Inverter Battery project hero" className="w-full rounded-[1.2rem] object-cover" loading="lazy" />
        </div>

        <ProjectInfoRow
          role="Graphic Designer"
          scope="Brand Identity · Print · Digital"
          year="2026"
          deliverables="Logo · Stationery · Business Collateral · Digital Assets"
        />

        {/* Raju Gallery */}
        <div className="mt-12">
          <div className="grid gap-6">
            <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
              <BrandAssetCard src="/assets/projects/Raju brand all/logo.png" alt="Raju Inverter Battery logo system" size="large" />
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2 rounded-[1.2rem] border border-white/10 overflow-hidden">
                <BrandAssetCard src="/assets/projects/Raju brand all/business collateral presentation.png" alt="Raju business collateral and stationery" size="medium" />
              </div>
              <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
                <BrandAssetCard src="/assets/projects/Raju brand all/promotional design.png" alt="Raju promotional design" size="medium" />
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
                <BrandAssetCard src="/assets/projects/Raju brand all/business card.png" alt="Raju business card" size="medium" />
              </div>
              <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
                <BrandAssetCard src="/assets/projects/Raju brand all/digital website visual.png" alt="Raju digital website visual" size="medium" />
              </div>
            </div>
          </div>
        </div>

        {/* Raju Brand System */}
        <div className="mt-12 rounded-[1.2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          <h3 className="text-2xl font-black mb-8">The Brand System</h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            <div>
              <div className="text-xs text-white/70 uppercase tracking-wider mb-3">Logo</div>
              <p className="text-sm text-muted">Primary identity mark</p>
            </div>
            <div>
              <div className="text-xs text-white/70 uppercase tracking-wider mb-3">Color</div>
              <p className="text-sm text-muted">Brand color system</p>
            </div>
            <div>
              <div className="text-xs text-white/70 uppercase tracking-wider mb-3">Type</div>
              <p className="text-sm text-muted">Typography system</p>
            </div>
            <div>
              <div className="text-xs text-white/70 uppercase tracking-wider mb-3">Application</div>
              <p className="text-sm text-muted">Print + Digital touchpoints</p>
            </div>
          </div>
          <Link to="/work/raju-battery" className="btn-secondary w-fit">
            View Full Case Study <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* TRANSITION */}
      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:px-16">
        <div className="border-t border-white/10 pt-16">
          <h2 className="text-3xl sm:text-4xl font-black leading-tight mb-4">
            FROM LOCAL BUSINESS<br />
            TO WHOLESALE BRAND
          </h2>
          <p className="text-sm text-muted max-w-2xl">
            A different business context requires a different visual language.
          </p>
        </div>
      </section>

      {/* PROJECT 02: SETHI BROTHERS */}
      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:px-16">
        <ProjectCard
          number="02"
          category="WHOLESALE / BRAND IDENTITY"
          title="Sethi Brothers"
          subtitle="Brand Identity & Business Communication"
          description="A branding project developed for Sethi Brothers, focusing on creating a professional and consistent visual presence across business communication and brand applications."
        />

        <div className="mt-8">
          <img src="/assets/projects/sethi brother brand full/primary brand visual.png" alt="Sethi Brothers primary brand visual" className="w-full rounded-[1.2rem] object-cover" loading="lazy" />
        </div>

        <ProjectInfoRow
          role="Graphic Designer"
          scope="Brand Identity · Business Communication"
          year="2026"
          deliverables="Logo · Brand Guidelines · Business Collateral"
        />

        {/* Sethi Gallery */}
        <div className="mt-12">
          <div className="grid gap-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
                <BrandAssetCard src="/assets/projects/sethi brother brand full/logo.png" alt="Sethi Brothers logo identity" size="medium" />
              </div>
              <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
                <BrandAssetCard src="/assets/projects/sethi brother brand full/primary brand visual.png" alt="Sethi Brothers primary brand visual" size="medium" />
              </div>
            </div>
          </div>
        </div>

        {/* Sethi Brand System */}
        <div className="mt-12 rounded-[1.2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          <h3 className="text-2xl font-black mb-8">The Brand System</h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            <div>
              <div className="text-xs text-white/70 uppercase tracking-wider mb-3">Logo</div>
              <p className="text-sm text-muted">Primary identity mark</p>
            </div>
            <div>
              <div className="text-xs text-white/70 uppercase tracking-wider mb-3">Color</div>
              <p className="text-sm text-muted">Brand color system</p>
            </div>
            <div>
              <div className="text-xs text-white/70 uppercase tracking-wider mb-3">Type</div>
              <p className="text-sm text-muted">Typography system</p>
            </div>
            <div>
              <div className="text-xs text-white/70 uppercase tracking-wider mb-3">Application</div>
              <p className="text-sm text-muted">Business communication</p>
            </div>
          </div>
          <Link to="/work/sethi-brothers" className="btn-secondary w-fit">
            View Full Case Study <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* COMPARISON / DESIGN THINKING */}
      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-8">
            <h3 className="font-black text-xl mb-6">RAJU INVERTER BATTERY</h3>
            <div className="space-y-4">
              <div>
                <div className="text-xs text-white/70 uppercase tracking-wider mb-2">Context</div>
                <p className="text-sm font-semibold">Local business</p>
              </div>
              <div>
                <div className="text-xs text-white/70 uppercase tracking-wider mb-2">Design Focus</div>
                <ul className="text-sm text-muted space-y-1">
                  <li>• Trust & Recognition</li>
                  <li>• Professional presence</li>
                  <li>• Digital + print consistency</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-8">
            <h3 className="font-black text-xl mb-6">SETHI BROTHERS</h3>
            <div className="space-y-4">
              <div>
                <div className="text-xs text-white/70 uppercase tracking-wider mb-2">Context</div>
                <p className="text-sm font-semibold">Wholesale & business communication</p>
              </div>
              <div>
                <div className="text-xs text-white/70 uppercase tracking-wider mb-2">Design Focus</div>
                <ul className="text-sm text-muted space-y-1">
                  <li>• Clarity</li>
                  <li>• Professional communication</li>
                  <li>• Business usability</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL SHOWCASE */}
      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:px-16">
        <h2 className="text-4xl sm:text-5xl font-black leading-tight mb-4">
          Built to Work<br />Beyond the Portfolio.
        </h2>
        <p className="text-sm text-muted max-w-2xl mb-12">
          From identity systems to real-world applications, each project is designed to demonstrate how visual communication can create consistency, recognition, and professional brand presence.
        </p>

        <div className="grid gap-6 lg:grid-cols-2">
          <Link
            to="/work/raju-battery"
            className="group rounded-[1.2rem] border border-white/10 overflow-hidden bg-white/5 hover:bg-white/10 transition-all duration-300 hover:border-accent/50"
          >
            <div className="aspect-video">
              <img src="/assets/projects/Raju brand.png" alt="Raju Inverter Battery branding showcase" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="p-6 flex items-center justify-between">
              <div className="font-black">View Case Study</div>
              <ArrowUpRight
                size={18}
                className="text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </div>
          </Link>

          <Link
            to="/work/sethi-brothers"
            className="group rounded-[1.2rem] border border-white/10 overflow-hidden bg-white/5 hover:bg-white/10 transition-all duration-300 hover:border-accent/50"
          >
            <div className="aspect-video">
              <img src="/assets/projects/sethi brother brand full/primary brand visual.png" alt="Sethi Brothers branding showcase" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="p-6 flex items-center justify-between">
              <div className="font-black">View Case Study</div>
              <ArrowUpRight
                size={18}
                className="text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </div>
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:px-16">
        <div className="rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-12 sm:p-16 text-center backdrop-blur-xl">
          <div className="inline-block absolute inset-0 rounded-[1.5rem] bg-gradient-radial from-accent/10 via-transparent to-transparent opacity-50 pointer-events-none" />
          <div className="relative z-10">
            <h2 className="text-4xl sm:text-5xl font-black leading-tight mb-4">
              Have a Brand<br />Worth Building?
            </h2>
            <p className="text-base text-muted mb-8 max-w-xl mx-auto">
              Let's create a visual identity that works across every touchpoint.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <a href="/#contact" className="btn-secondary">
                Let's Talk <ArrowUpRight size={18} />
              </a>
              <a href="/resume" className="btn-secondary">
                View Resume <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
