import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

const filters = ['All', 'Branding', 'UI/UX', 'Social Media', 'Motion', 'AI Film', 'Illustration']

const featuredProject = {
  title: 'Raju Inverter Battery — Brand Identity & Digital Presence',
  tags: ['Branding', 'Print', 'Website', 'Motion'],
  description:
    'A complete real business branding project including logo design, business collateral, promotional creatives, website layout, and motion preview.',
  image: '/assets/project1.png',
  slug: '/work/raju-battery',
}

const projects = [
  {
    title: '01 Brand Identity & Business Collateral',
    meta: 'Branding • Print • Identity',
      image: '/assets/project1.png',
      slug: '/work/raju-battery',
  },
  {
    title: '02 Streetwear Brand Identity',
    meta: 'Branding • Apparel • Identity',
    image: '/assets/project2.png',
  },
  {
    title: '03 UI/UX Website Concept',
    meta: 'UI/UX • Web Design • Prototype',
    image: '/assets/project3.png',
  },
  {
    title: '04 Social Media & Poster Design',
    meta: 'Social Media • Posters • Creatives',
    image: '/assets/project4.jpg',
  },
  {
    title: '05 Motion Design / Video Editing',
    meta: 'Motion • Edit • Typography',
    image: '/assets/project5.png',
  },
  {
    title: '06 AI Film Visual Development',
    meta: 'AI Film • Concept • Visuals',
    image: '/assets/project6.png',
  },
]

const creativeWork = ['Illustration & Vector Art', 'Event Posters', 'Product Ads', 'Experimental Concepts']

const stats = ['15+ Practice Projects', '5+ Branding Concepts', '1+ Real Business Project', 'Continuous Learning & Creating']

export default function WorkPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-night text-white">
      <div className="site-glow" />
      <Navbar />

      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-32 sm:px-8 lg:px-16 lg:pb-24 lg:pt-40">
        <div className="max-w-3xl">
          <div className="section-label">Portfolio</div>
          <h1 className="mt-5 text-4xl font-black leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
            Selected <span className="text-accent">Work</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            A curated collection of branding, UI/UX, social media, motion, and visual storytelling projects.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button key={filter} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/80 transition hover:border-accent/60 hover:text-accent">
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-10 rounded-[1.6rem] border border-white/10 bg-white/5 p-4 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-6">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="overflow-hidden rounded-[1.2rem] border border-white/10">
              <img src={featuredProject.image} alt={featuredProject.title} className="h-full w-full object-cover" loading="lazy" />
            </div>
            <div className="flex flex-col justify-center">
              <div className="section-label">Featured Project</div>
              <h2 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">{featuredProject.title}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {featuredProject.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-accent">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-sm leading-7 text-muted">{featuredProject.description}</p>
              {featuredProject.slug ? (
                <a href={featuredProject.slug} className="btn-primary mt-7 w-fit inline-flex items-center gap-2">
                  View Case Study <ArrowUpRight size={18} />
                </a>
              ) : (
                <button className="btn-primary mt-7 w-fit">
                  View Case Study <ArrowUpRight size={18} />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <div className="section-label">Selected Projects</div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            project.slug ? (
                <Link key={project.title} to={project.slug} className="overflow-hidden rounded-[1.2rem] border border-white/10 bg-white/5 backdrop-blur-xl block">
                  <img src={project.image} alt={project.title} className="h-56 w-full object-cover" loading="lazy" />
                  <div className="p-5">
                    <h3 className="text-lg font-black leading-tight">{project.title}</h3>
                    <p className="mt-3 text-sm text-muted">{project.meta}</p>
                  </div>
                </Link>
            ) : (
              <div key={project.title} className="overflow-hidden rounded-[1.2rem] border border-white/10 bg-white/5 backdrop-blur-xl">
                <img src={project.image} alt={project.title} className="h-56 w-full object-cover" loading="lazy" />
                <div className="p-5">
                  <h3 className="text-lg font-black leading-tight">{project.title}</h3>
                  <p className="mt-3 text-sm text-muted">{project.meta}</p>
                </div>
              </div>
            )
          ))}
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <div className="section-label">More Creative Work</div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {creativeWork.map((item) => (
            <div key={item} className="rounded-[1.2rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 backdrop-blur-xl">
              <p className="text-lg font-black">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat} className="rounded-[1.1rem] border border-white/10 bg-white/5 p-6 text-center backdrop-blur-xl">
              <p className="text-lg font-black">{stat}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
