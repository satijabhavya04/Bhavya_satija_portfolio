import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

/* =========================================================
   HERO IMAGES
   ========================================================= */

const heroImages = [
  {
    src: '/assets/projects/hero image.png',
    alt: 'Raju Inverter Battery brand presentation',
  },
  
]

/* =========================================================
   BRAND ASSET CARD
   ========================================================= */

function BrandAssetCard({
  src,
  alt,
  size = 'large',
  fit = 'contain',
}) {
  const heightMap = {
    extralarge: 'min-h-[420px]',
    large: 'h-96',
    medium: 'h-64',
    small: 'h-48',
  }

  const fitClass =
    fit === 'cover'
      ? 'object-cover'
      : 'object-contain'

  return (
    <div
      className={`relative w-full ${
        heightMap[size] || heightMap.large
      } overflow-hidden bg-black`}
    >
      <img
        src={src}
        alt={alt}
        className={`absolute inset-0 w-full h-full ${fitClass}`}
        loading="lazy"
        draggable="false"
      />
    </div>
  )
}

/* =========================================================
   PREMIUM GALLERY MOTION CARD
   ========================================================= */

function GalleryMotionCard({
  src,
  alt,
  size = 'large',
  fit = 'contain',
  className = '',
}) {
  const cardRef = useRef(null)

  const handleMouseMove = (event) => {
    if (window.innerWidth < 768) return

    const card = cardRef.current

    if (!card) return

    const rect = card.getBoundingClientRect()

    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX =
      ((y - centerY) / centerY) * -2

    const rotateY =
      ((x - centerX) / centerX) * 2

    card.style.setProperty(
      '--rotate-x',
      `${rotateX}deg`
    )

    card.style.setProperty(
      '--rotate-y',
      `${rotateY}deg`
    )

    card.style.setProperty(
      '--mouse-x',
      `${x}px`
    )

    card.style.setProperty(
      '--mouse-y',
      `${y}px`
    )
  }

  const handleMouseLeave = () => {
    const card = cardRef.current

    if (!card) return

    card.style.setProperty(
      '--rotate-x',
      '0deg'
    )

    card.style.setProperty(
      '--rotate-y',
      '0deg'
    )
  }

  return (
    <div
      ref={cardRef}
      className={`gallery-motion-card ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="gallery-motion-inner">
        <BrandAssetCard
          src={src}
          alt={alt}
          size={size}
          fit={fit}
        />
      </div>

      <div
        className="gallery-motion-light"
        aria-hidden="true"
      />
    </div>
  )
}

/* =========================================================
   PROJECT CARD
   ========================================================= */

function ProjectCard({
  number,
  category,
  title,
  subtitle,
  description,
}) {
  return (
    <div className="mt-12">
      <div className="text-white/60 text-sm uppercase tracking-wider mb-3">
        {number}
      </div>

      <div className="text-white/50 text-xs uppercase tracking-[0.18em] mb-6">
        {category}
      </div>

      <h2 className="text-4xl sm:text-5xl font-black mb-3 leading-[0.95]">
        {title}
      </h2>

      <p className="text-lg font-semibold text-white/70 mb-6">
        {subtitle}
      </p>

      <p className="text-sm leading-relaxed text-muted max-w-2xl">
        {description}
      </p>
    </div>
  )
}

/* =========================================================
   PROJECT INFO ROW
   ========================================================= */

function ProjectInfoRow({
  role,
  scope,
  year,
  deliverables,
}) {
  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 py-8 border-y border-white/10">
      <div>
        <div className="text-xs text-white/50 uppercase tracking-wider mb-2">
          Role
        </div>

        <div className="font-semibold text-sm">
          {role}
        </div>
      </div>

      <div>
        <div className="text-xs text-white/50 uppercase tracking-wider mb-2">
          Scope
        </div>

        <div className="font-semibold text-sm">
          {scope}
        </div>
      </div>

      <div>
        <div className="text-xs text-white/50 uppercase tracking-wider mb-2">
          Year
        </div>

        <div className="font-semibold text-sm">
          {year}
        </div>
      </div>

      <div>
        <div className="text-xs text-white/50 uppercase tracking-wider mb-2">
          Deliverables
        </div>

        <div className="font-semibold text-sm leading-relaxed">
          {deliverables}
        </div>
      </div>
    </div>
  )
}

/* =========================================================
   HERO SLIDESHOW
   ========================================================= */

function HeroSlideshow() {
  const [currentImageIndex, setCurrentImageIndex] =
    useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => {
        return (prev + 1) % heroImages.length
      })
    }, 3500)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="brand-hero-slideshow">
      <div className="brand-hero-image-wrap">
        {heroImages.map((image, index) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            loading={index === 0 ? 'eager' : 'lazy'}
            className={`brand-hero-image ${
              index === currentImageIndex
                ? 'is-visible'
                : ''
            }`}
            draggable="false"
          />
        ))}

        <div
          className="brand-hero-overlay"
          aria-hidden="true"
        />

        <div
          className="brand-hero-border"
          aria-hidden="true"
        />
      </div>

      <div className="brand-hero-dots">
        {heroImages.map((image, index) => (
          <button
            key={image.src}
            type="button"
            aria-label={`Show brand image ${
              index + 1
            }`}
            onClick={() =>
              setCurrentImageIndex(index)
            }
            className={`brand-hero-dot ${
              index === currentImageIndex
                ? 'is-active'
                : ''
            }`}
          />
        ))}
      </div>
    </div>
  )
}

/* =========================================================
   BRAND SYSTEM CARD
   ========================================================= */

function BrandSystemCard({
  number,
  title,
  description,
}) {
  return (
    <div className="brand-system-item">
      <div className="text-accent font-black text-lg mb-3">
        {number}
      </div>

      <h4 className="font-black mb-2">
        {title}
      </h4>

      <p className="text-sm text-muted leading-relaxed">
        {description}
      </p>
    </div>
  )
}

/* =========================================================
   MAIN PAGE
   ========================================================= */

export default function BrandIdentityPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-night text-white">
      <div className="site-glow" />

      <Navbar />

      {/* =====================================================
          HERO
          ===================================================== */}

      <section className="mx-auto max-w-[1200px] px-5 pt-24 pb-16 sm:px-8 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.95fr] items-center">

          {/* LEFT CONTENT */}

          <div>
            <div className="section-label mb-6">
              BRAND IDENTITY / SELECTED WORK
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.92] mb-6">
              Building Brands{' '}
              <span className="text-accent">
                Beyond the Logo.
              </span>
            </h1>

            <p className="text-base leading-relaxed text-muted max-w-2xl mb-7">
              A selection of branding projects focused
              on creating consistent visual identities
              across print, digital, business
              communication, and real-world brand
              touchpoints.
            </p>

            <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs sm:text-sm text-white/60 uppercase tracking-wider">
              <div>02 Projects</div>
              <div>Branding</div>
              <div>Print + Digital</div>
              <div>2026</div>
            </div>
          </div>

          {/* HERO IMAGE */}

          <div className="mt-2 lg:mt-0">
            <HeroSlideshow />
          </div>
        </div>
      </section>

      {/* =====================================================
          DESIGN APPROACH
          ===================================================== */}

      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-2">

          <div>
            <div className="section-label mb-6">
              DESIGN APPROACH
            </div>

            <h2 className="text-4xl sm:text-5xl font-black leading-[0.95] mb-6">
              Identity is a System,
              <br />
              Not Just a Logo.
            </h2>

            <p className="text-sm leading-relaxed text-muted max-w-xl">
              Every brand identity is designed as a
              connected visual system — from the logo
              and typography to stationery,
              promotional material, digital
              touchpoints, and everyday brand
              communication.
            </p>
          </div>

          <div className="grid gap-4">
            <BrandSystemCard
              number="01"
              title="Consistency"
              description="A recognizable visual language across every touchpoint."
            />

            <BrandSystemCard
              number="02"
              title="Clarity"
              description="Design that communicates the brand quickly and clearly."
            />

            <BrandSystemCard
              number="03"
              title="Application"
              description="Identity systems designed to work in real-world situations."
            />
          </div>
        </div>
      </section>

      {/* =====================================================
          PROJECT 01 — RAJU
          ===================================================== */}

      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:px-16">
        <ProjectCard
          number="01"
          category="LOCAL BUSINESS / BRAND IDENTITY"
          title="Raju Inverter Battery"
          subtitle="Brand Identity & Business Collateral"
          description="A complete visual identity project developed for a local inverter battery business, covering the brand mark, stationery, business collateral, promotional communication, digital presence, and supporting visual assets."
        />

        {/* HERO IMAGE */}

        <div className="mt-8 brand-project-hero">
          <img
            src="/assets/projects/Raju brand.png"
            alt="Raju Inverter Battery project hero"
            loading="lazy"
            draggable="false"
          />
        </div>

        <ProjectInfoRow
          role="Graphic Designer"
          scope="Brand Identity · Print · Digital"
          year="2026"
          deliverables="Logo · Stationery · Business Collateral · Digital Assets"
        />

        {/* =================================================
            RAJU GALLERY
            ================================================= */}

        <div className="mt-12">

          {/* LOGO */}

          <div className="gallery-reveal gallery-reveal-delay-1 mb-6">
            <GalleryMotionCard
              src="/assets/projects/Raju brand all/logo.png"
              alt="Raju Inverter Battery logo system"
              size="extralarge"
              fit="contain"
            />
          </div>

          {/* COLLATERAL + PROMOTIONAL */}

          <div className="grid gap-6 lg:grid-cols-3">

            <div className="gallery-reveal gallery-reveal-delay-2 lg:col-span-2">
              <GalleryMotionCard
                src="/assets/projects/Raju brand all/business collateral presentation.png"
                alt="Raju business collateral and stationery"
                size="extralarge"
                fit="contain"
              />
            </div>

            <div className="gallery-reveal gallery-reveal-delay-3">
              <GalleryMotionCard
                src="/assets/projects/Raju brand all/promotional design.png"
                alt="Raju promotional design"
                size="extralarge"
                fit="contain"
              />
            </div>
          </div>

          {/* BUSINESS CARD + WEBSITE */}

          <div className="grid gap-6 lg:grid-cols-2 mt-6">

            <div className="gallery-reveal gallery-reveal-delay-2">
              <GalleryMotionCard
                src="/assets/projects/Raju brand all/business card.png"
                alt="Raju business card"
                size="extralarge"
                fit="contain"
              />
            </div>

            <div className="gallery-reveal gallery-reveal-delay-3">
              <GalleryMotionCard
                src="/assets/projects/Raju brand all/digital website visual.png"
                alt="Raju digital website visual"
                size="extralarge"
                fit="contain"
              />
            </div>
          </div>
        </div>

        {/* =================================================
            RAJU BRAND SYSTEM
            ================================================= */}

        <div className="brand-system-panel mt-12">
          <h3 className="text-2xl font-black mb-8">
            The Brand System
          </h3>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <BrandSystemCard
              number="01"
              title="Logo"
              description="Primary identity mark"
            />

            <BrandSystemCard
              number="02"
              title="Color"
              description="Brand color system"
            />

            <BrandSystemCard
              number="03"
              title="Type"
              description="Typography system"
            />

            <BrandSystemCard
              number="04"
              title="Application"
              description="Print + Digital touchpoints"
            />
          </div>
        </div>
      </section>

      {/* =====================================================
          TRANSITION
          ===================================================== */}

      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:px-16">
        <div className="brand-transition">
          <div className="section-label mb-6">
            NEXT PROJECT
          </div>

          <h2 className="text-3xl sm:text-5xl font-black leading-[0.95] mb-5">
            FROM LOCAL BUSINESS
            <br />
            TO WHOLESALE BRAND
          </h2>

          <p className="text-sm text-muted max-w-2xl">
            A different business context requires a
            different visual language.
          </p>
        </div>
      </section>

      {/* =====================================================
          PROJECT 02 — SETHI BROTHERS
          ===================================================== */}

      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:px-16">
        <ProjectCard
          number="02"
          category="WHOLESALE / BRAND IDENTITY"
          title="Sethi Brothers"
          subtitle="Brand Identity & Business Communication"
          description="A branding project developed for Sethi Brothers, focusing on creating a professional and consistent visual presence across business communication and brand applications."
        />

        {/* HERO */}

        <div className="mt-8 brand-project-hero">
          <img
            src="/assets/projects/sethi brother brand full/primary brand visual.png"
            alt="Sethi Brothers primary brand visual"
            loading="lazy"
            draggable="false"
          />
        </div>

        <ProjectInfoRow
          role="Graphic Designer"
          scope="Brand Identity · Business Communication"
          year="2026"
          deliverables="Logo · Brand Guidelines · Business Collateral"
        />

        {/* =================================================
            SETHI GALLERY
            ================================================= */}

        <div className="mt-12">

          {/* LOGO */}

          <div className="gallery-reveal gallery-reveal-delay-1 mb-8">
            <GalleryMotionCard
              src="/assets/projects/sethi brother brand full/logo.png"
              alt="Sethi Brothers logo identity"
              size="extralarge"
              fit="contain"
            />
          </div>

          {/* SUPPORTING ASSETS */}

          <div className="grid items-start gap-8 lg:grid-cols-12">

            <div className="gallery-reveal gallery-reveal-delay-2 lg:col-span-5">
              <GalleryMotionCard
                src="/assets/projects/sethi brother brand full/business collatoral.png"
                alt="Sethi Brothers business collateral"
                size="large"
                fit="contain"
              />
            </div>

            <div className="gallery-reveal gallery-reveal-delay-3 lg:col-span-4">
              <GalleryMotionCard
                src="/assets/projects/sethi brother brand full/social media.png"
                alt="Sethi Brothers social media"
                size="large"
                fit="contain"
              />
            </div>

            <div className="gallery-reveal gallery-reveal-delay-4 lg:col-span-3">
              <GalleryMotionCard
                src="/assets/projects/sethi brother brand full/thank you post.png"
                alt="Sethi Brothers thank you post"
                size="large"
                fit="contain"
              />
            </div>
          </div>
        </div>

        {/* =================================================
            SETHI BRAND SYSTEM
            ================================================= */}

        <div className="brand-system-panel mt-12">
          <h3 className="text-2xl font-black mb-8">
            The Brand System
          </h3>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <BrandSystemCard
              number="01"
              title="Logo"
              description="Primary identity mark"
            />

            <BrandSystemCard
              number="02"
              title="Color"
              description="Brand color system"
            />

            <BrandSystemCard
              number="03"
              title="Type"
              description="Typography system"
            />

            <BrandSystemCard
              number="04"
              title="Application"
              description="Business communication"
            />
          </div>
        </div>
      </section>

      {/* =====================================================
          COMPARISON / DESIGN THINKING
          ===================================================== */}

      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:px-16">
        <div className="grid gap-6 lg:grid-cols-2">

          {/* RAJU */}

          <div className="comparison-card">
            <div className="section-label mb-6">
              PROJECT 01
            </div>

            <h3 className="font-black text-xl mb-7">
              RAJU INVERTER BATTERY
            </h3>

            <div className="space-y-6">
              <div>
                <div className="text-xs text-white/50 uppercase tracking-wider mb-2">
                  Context
                </div>

                <p className="text-sm font-semibold">
                  Local business
                </p>
              </div>

              <div>
                <div className="text-xs text-white/50 uppercase tracking-wider mb-3">
                  Design Focus
                </div>

                <ul className="text-sm text-muted space-y-2">
                  <li>• Trust & Recognition</li>
                  <li>• Professional presence</li>
                  <li>• Digital + print consistency</li>
                </ul>
              </div>
            </div>
          </div>

          {/* SETHI */}

          <div className="comparison-card">
            <div className="section-label mb-6">
              PROJECT 02
            </div>

            <h3 className="font-black text-xl mb-7">
              SETHI BROTHERS
            </h3>

            <div className="space-y-6">
              <div>
                <div className="text-xs text-white/50 uppercase tracking-wider mb-2">
                  Context
                </div>

                <p className="text-sm font-semibold">
                  Wholesale & business communication
                </p>
              </div>

              <div>
                <div className="text-xs text-white/50 uppercase tracking-wider mb-3">
                  Design Focus
                </div>

                <ul className="text-sm text-muted space-y-2">
                  <li>• Clarity</li>
                  <li>• Professional communication</li>
                  <li>• Business usability</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          FINAL SHOWCASE
          ===================================================== */}

      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:px-16">
        <div className="mb-12">
          <div className="section-label mb-6">
            SELECTED CASE STUDIES
          </div>

          <h2 className="text-4xl sm:text-5xl font-black leading-[0.95] mb-5">
            Built to Work
            <br />
            Beyond the Portfolio.
          </h2>

          <p className="text-sm text-muted max-w-2xl">
            From identity systems to real-world
            applications, each project demonstrates
            how visual communication can create
            consistency, recognition, and professional
            brand presence.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">

          {/* RAJU CASE STUDY */}

          <Link
            to="/work/raju-battery"
            className="case-study-card group"
          >
            <div className="aspect-video overflow-hidden">
              <img
                src="/assets/projects/Raju brand.png"
                alt="Raju Inverter Battery branding showcase"
                className="w-full h-full object-cover"
                loading="lazy"
                draggable="false"
              />
            </div>

            <div className="p-6 flex items-center justify-between">
              <div>
                <div className="text-xs text-white/50 uppercase tracking-wider mb-2">
                  Case Study 01
                </div>

                <div className="font-black">
                  Raju Inverter Battery
                </div>
              </div>

              <ArrowUpRight
                size={20}
                className="text-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </div>
          </Link>

          {/* SETHI CASE STUDY */}

          <Link
            to="/work/sethi-brothers"
            className="case-study-card group"
          >
            <div className="aspect-video overflow-hidden">
              <img
                src="/assets/projects/sethi brother brand full/primary brand visual.png"
                alt="Sethi Brothers branding showcase"
                className="w-full h-full object-cover"
                loading="lazy"
                draggable="false"
              />
            </div>

            <div className="p-6 flex items-center justify-between">
              <div>
                <div className="text-xs text-white/50 uppercase tracking-wider mb-2">
                  Case Study 02
                </div>

                <div className="font-black">
                  Sethi Brothers
                </div>
              </div>

              <ArrowUpRight
                size={20}
                className="text-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </div>
          </Link>
        </div>
      </section>

      {/* =====================================================
          CTA
          ===================================================== */}

      <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:px-16">
        <div className="brand-cta">
          <div
            className="brand-cta-glow"
            aria-hidden="true"
          />

          <div className="relative z-10 text-center">
            <div className="section-label justify-center mb-6">
              LET'S WORK TOGETHER
            </div>

            <h2 className="text-4xl sm:text-5xl font-black leading-[0.95] mb-5">
              Have a Brand
              <br />
              Worth Building?
            </h2>

            <p className="text-base text-muted mb-8 max-w-xl mx-auto">
              Let's create a visual identity that works
              across every touchpoint.
            </p>

            <div className="flex gap-4 justify-center flex-wrap">
              <a
                href="/#contact"
                className="btn-primary"
              >
                Let's Talk
                <ArrowUpRight size={18} />
              </a>

              <a
                href="/resume"
                className="btn-secondary"
              >
                View Resume
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}