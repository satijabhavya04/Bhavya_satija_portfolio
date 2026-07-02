import { ArrowUpRight, Play, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

const createCards = [
  { title: 'Brand Motion Ads', description: 'Punchy promotional edits with motion graphics and rhythm-led pacing.' },
  { title: 'Short-Form Video Editing', description: 'Reels, shorts and social edits with crisp cuts and strong storytelling.' },
  { title: 'Motion Posters', description: 'Animated poster concepts built for launches, campaigns and digital displays.' },
  { title: 'Cinematic Visual Tests', description: 'Mood-led motion experiments with texture, color and atmosphere.' },
]

const projects = [
  { id: '01', title: 'Raju Inverter Battery Motion Ad', image: '/assets/project1.png', slug: '/work/raju-battery' },
  { id: '02', title: 'AXEN Drop 01 Motion Concept', image: '/assets/project2.png' },
  { id: '03', title: 'Love, Lies & A Fall Poster Motion', image: '/assets/project4.jpg' },
  { id: '04', title: 'AI Film Frame Motion Test', image: '/assets/project5.png' },
  { id: '05', title: 'Short-Form Editing Practice', image: '/assets/project6.png' },
]

const processSteps = ['Concept', 'Visual Assets', 'Motion & Editing', 'Final Export']

const tools = [
  { name: 'Final Cut Pro', image: '/assets/tools/pr.jpg' },
  { name: 'DaVinci Resolve', image: '/assets/tools/davinci.jpg' },
  { name: 'Photoshop', image: '/assets/tools/ps.jpg' },
  { name: 'Illustrator', image: '/assets/tools/ai.jpg' },
  { name: 'Figma', image: '/assets/tools/figma.jpg' },
  { name: 'Flow', image: '/assets/tools/flow.jpg' },
  { name: 'AI Video Tools', image: '/assets/motion.png' },
]

const formats = [
  'Instagram Reels 1080x1920',
  'YouTube Shorts 1080x1920',
  'Horizontal Videos 1920x1080',
  'Motion Posters 9:16 / 4:5 / 1:1',
  'Website Loops MP4/WebM',
]

export default function MotionPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-night text-white">
      <div className="site-glow" />
      <Navbar />

      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-32 sm:px-8 lg:px-16 lg:pb-24 lg:pt-40">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
          <div>
            <div className="section-label">Motion</div>
            <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-accent">Motion</span> &<br />
              Video Editing
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              Short-form edits, animated posters, brand promo videos, and cinematic motion tests built for digital storytelling.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href="/motion" className="btn-primary">
                Watch Showreel <Play size={18} />
              </a>
              <Link to="/work" className="btn-secondary">
                View Projects <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[1.7rem] border border-white/10 bg-white/5 p-3 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-xl">
              <div className="relative overflow-hidden rounded-[1.25rem] border border-white/10">
                <img src="/assets/motion.png" alt="Showreel preview" className="h-[420px] w-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="grid h-16 w-16 place-items-center rounded-full border border-white/25 bg-black/60 text-accent backdrop-blur-md">
                    <Play size={28} fill="currentColor" />
                  </button>
                </div>
                <div className="absolute bottom-5 left-5 right-5 rounded-full border border-white/10 bg-black/50 px-4 py-3 backdrop-blur-lg">
                  <div className="flex items-center gap-3">
                    <div className="h-2 flex-1 rounded-full bg-white/10">
                      <div className="h-2 w-2/3 rounded-full bg-accent" />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-[0.24em] text-white/70">01:18</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <div className="section-label">Featured Showreel</div>
        <div className="mt-8 overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/5 p-4 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-6">
          <div className="relative overflow-hidden rounded-[1.2rem] border border-white/10">
            <img src="/assets/hero4.png" alt="Featured motion reel" className="h-[320px] w-full object-cover sm:h-[420px]" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="grid h-16 w-16 place-items-center rounded-full border border-white/25 bg-black/60 text-accent backdrop-blur-md">
                <Play size={28} fill="currentColor" />
              </button>
            </div>
            <div className="absolute left-5 right-5 top-5 flex items-center justify-between rounded-full border border-white/10 bg-black/40 px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-white/70 backdrop-blur-lg">
              <span>Showreel 2026</span>
              <span>Motion / Edit / Color</span>
            </div>
            <div className="absolute bottom-5 left-5 right-5 rounded-[1rem] border border-white/10 bg-black/50 p-4 backdrop-blur-lg">
              <div className="flex items-center gap-3">
                <div className="h-2 flex-1 rounded-full bg-white/10">
                  <div className="h-2 w-3/4 rounded-full bg-accent" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-white/70">Preview</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <div className="section-label">What I Create</div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {createCards.map((card) => (
            <div key={card.title} className="rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 text-accent">
                <Sparkles size={18} />
              </div>
              <h3 className="mt-5 text-xl font-black">{card.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{card.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <div className="section-label">Featured Motion Projects</div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {projects.map((project) => (
            project.slug ? (
              <Link key={project.id} to={project.slug} className="overflow-hidden rounded-[1.2rem] border border-white/10 bg-white/5 backdrop-blur-xl block">
                <img src={project.image} alt={project.title} className="h-56 w-full object-cover" loading="lazy" />
                <div className="p-4">
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-accent">{project.id}</p>
                  <h3 className="mt-2 text-base font-black leading-tight">{project.title}</h3>
                </div>
              </Link>
            ) : (
              <div key={project.id} className="overflow-hidden rounded-[1.2rem] border border-white/10 bg-white/5 backdrop-blur-xl">
                <img src={project.image} alt={project.title} className="h-56 w-full object-cover" loading="lazy" />
                <div className="p-4">
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-accent">{project.id}</p>
                  <h3 className="mt-2 text-base font-black leading-tight">{project.title}</h3>
                </div>
              </div>
            )
          ))}
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <div className="section-label">My Motion Process</div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step, index) => (
            <div key={step} className="rounded-[1.1rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 backdrop-blur-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">0{index + 1}</p>
              <h3 className="mt-3 text-xl font-black">{step}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">Focused planning, asset shaping, motion execution and polished delivery.</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <div className="rounded-[1.45rem] border border-white/10 bg-gradient-to-br from-white/8 to-white/3 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-8">
          <div className="section-label">Editing Timeline & Process Proof</div>
          <div className="mt-7 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="overflow-hidden rounded-[1.2rem] border border-white/10">
              <img src="/assets/film.png" alt="Editing timeline preview" className="h-full w-full object-cover" loading="lazy" />
            </div>
            <div className="rounded-[1.2rem] border border-white/10 bg-black/25 p-6">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.28em] text-white/70">
                <span>Before / After</span>
                <span>Timeline Layers</span>
              </div>
              <div className="mt-5 space-y-4">
                <div className="rounded-[1rem] border border-white/10 bg-white/5 p-4">
                  <p className="text-sm font-semibold text-accent">Captions Layer</p>
                  <p className="mt-2 text-sm leading-7 text-muted">Clean text animation and timing aligned with beat drops.</p>
                </div>
                <div className="rounded-[1rem] border border-white/10 bg-white/5 p-4">
                  <p className="text-sm font-semibold text-accent">Sound Effects</p>
                  <p className="mt-2 text-sm leading-7 text-muted">Punchy audio transitions and synced motion cues.</p>
                </div>
                <div className="rounded-[1rem] border border-white/10 bg-white/5 p-4">
                  <p className="text-sm font-semibold text-accent">Color Correction</p>
                  <p className="mt-2 text-sm leading-7 text-muted">A cinematic finish with contrast and mood tuned for the story.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <div className="section-label">Tools I Use</div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool) => (
            <div key={tool.name} className="flex items-center gap-3 rounded-[1rem] border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-[0.8rem] border border-white/10 bg-black/20">
                <img src={tool.image} alt={tool.name} className="h-8 w-8 object-contain" loading="lazy" />
              </div>
              <span className="text-sm font-semibold text-white/85">{tool.name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <div className="section-label">Formats I Create</div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {formats.map((format) => (
            <div key={format} className="rounded-[1.1rem] border border-white/10 bg-white/5 p-5 text-center backdrop-blur-xl">
              <p className="text-sm font-semibold leading-7 text-white/90">{format}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <div className="rounded-[1.35rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl sm:p-10">
          <div className="section-label">Let&apos;s Create</div>
          <h2 className="mt-4 max-w-3xl text-3xl font-black tracking-tight sm:text-4xl">Need motion for your brand or content?</h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
            I create short motion previews, promotional reels, animated posters and visually engaging edits for brands and digital platforms.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a href="mailto:satijabhavya04@gmail.com" className="btn-primary">
              Contact Me <ArrowUpRight size={18} />
            </a>
            <Link to="/work" className="btn-secondary">
              View Work <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
