import { ArrowUpRight, Mail, MapPin, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

const focusCards = [
  { title: 'Brand Identity', description: 'Logos, systems, packaging and visual language that feel distinctive and lasting.' },
  { title: 'Digital Design', description: 'Clean interfaces, social creatives and compelling digital experiences with strong hierarchy.' },
  { title: 'Motion & Storytelling', description: 'Short-form edits, motion-led visuals and cinematic storytelling that connect emotionally.' },
]

const timeline = [
  { year: '2025', text: 'Started B.Sc. Animation & Multimedia with a focus on visual storytelling and design.' },
  { year: '2026', text: 'Built a portfolio and began working on real client-facing brand and social projects.' },
  { year: 'Currently', text: 'Creating internship-ready work across branding, UI/UX, motion and film visuals.' },
]

const tools = [
  { name: 'Photoshop', image: '/assets/tools/ps.jpg' },
  { name: 'Illustrator', image: '/assets/tools/ai.jpg' },
  { name: 'Figma', image: '/assets/tools/figma.jpg' },
  { name: 'Premiere Pro', image: '/assets/tools/pr.jpg' },
  { name: 'DaVinci Resolve', image: '/assets/tools/davinci.jpg' },
  { name: 'Flow', image: '/assets/tools/flow.jpg' },
]

const currentWork = ['Portfolio Website', 'UI/UX Practice', 'AI Short Film', 'Local Business Branding']

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-night text-white">
      <div className="site-glow" />
      <Navbar />

      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-32 sm:px-8 lg:px-16 lg:pb-24 lg:pt-40">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="section-label">About Me</div>
            <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
              I&apos;m <span className="text-accent">Bhavya Satija</span>,
              <br />
              a designer and
              <br />
              visual storyteller.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              I&apos;m a B.Sc. Animation & Multimedia student with a strong interest in graphic design, UI/UX, social media visuals, video editing and motion-led storytelling. I enjoy creating thoughtful work that feels clear, modern and memorable.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link to="/#work" className="btn-primary">
                View My Work <ArrowUpRight size={18} />
              </Link>
              <a href="/Bhavya_Satija_Resume.pdf" download="Bhavya_Satija_Resume.pdf" aria-label="Download Bhavya Satija Resume PDF" className="btn-secondary">
                Download Resume <ArrowUpRight size={18} />
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-xl">
              <img src="/assets/profile.png" alt="Bhavya Satija" className="h-[420px] w-full rounded-[1.25rem] object-cover" loading="lazy" />
            </div>
            <div className="absolute -bottom-5 left-5 rounded-[1.1rem] border border-accent/30 bg-black/80 px-5 py-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-accent">Based in</p>
              <p className="mt-2 text-lg font-black">Faridabad, Haryana</p>
              <p className="text-sm text-muted">India</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <div className="section-label">My Creative Focus</div>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {focusCards.map((card) => (
            <div key={card.title} className="rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h3 className="text-xl font-black">{card.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{card.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <div className="section-label">My Journey</div>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {timeline.map((item) => (
            <div key={item.year} className="rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">{item.year}</p>
              <p className="mt-3 text-sm leading-7 text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <div className="section-label">Skills & Tools</div>
        <div className="mt-8 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <h3 className="text-xl font-black">Design Skills</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-muted">
              <li>• Brand identity and visual systems</li>
              <li>• Social media design and campaign creatives</li>
              <li>• UI/UX thinking and layout exploration</li>
              <li>• Motion design and editorial-style storytelling</li>
            </ul>
          </div>

          <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <h3 className="text-xl font-black">Tools I Use</h3>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {tools.map((tool) => (
                <div key={tool.name} className="flex flex-col items-center gap-2 rounded-[0.95rem] border border-white/10 bg-black/20 p-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-[0.7rem] border border-white/10 bg-white/5">
                    <img src={tool.image} alt={tool.name} className="h-8 w-8 object-contain" loading="lazy" />
                  </div>
                  <span className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/80">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <div className="section-label">Education</div>
        <div className="mt-8 rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <h3 className="text-2xl font-black">B.Sc. Animation & Multimedia</h3>
          <p className="mt-3 text-sm leading-7 text-muted">J.C. Bose University of Science & Technology, YMCA, Faridabad</p>
          <p className="mt-2 text-sm font-semibold uppercase tracking-[0.25em] text-accent">2025–2028</p>
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <div className="section-label">What I&apos;m Currently Working On</div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {currentWork.map((item) => (
            <div key={item} className="rounded-[1.2rem] border border-white/10 bg-white/5 p-6 text-center backdrop-blur-xl">
              <p className="text-lg font-black">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <div className="section-label">My Design Belief</div>
        <div className="mt-8 rounded-[1.2rem] border border-accent/20 bg-gradient-to-br from-accent/10 to-white/5 p-8 backdrop-blur-xl">
          <p className="max-w-4xl text-xl font-semibold leading-9 text-white/90 sm:text-2xl">
            I believe good design should be clear, useful and visually memorable. My goal is to create designs that not only look good but also communicate the right message.
          </p>
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <div className="rounded-[1.35rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl sm:p-10">
          <div className="section-label">Let&apos;s Work Together</div>
          <h2 className="mt-4 max-w-3xl text-3xl font-black tracking-tight sm:text-4xl">I&apos;m open to design internships, freelance work and creative collaborations.</h2>
          <div className="mt-6 flex flex-col gap-3 text-sm text-muted sm:flex-row sm:items-center sm:gap-8">
            <a href="mailto:satijabhavya04@gmail.com" className="flex items-center gap-3 transition hover:text-accent">
              <Mail size={17} className="text-accent" /> satijabhavya04@gmail.com
            </a>
            <p className="flex items-center gap-3">
              <MapPin size={17} className="text-accent" /> Faridabad, Haryana, India
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link to="/#work" className="btn-primary">
              View My Work <ArrowUpRight size={18} />
            </Link>
            <Link to="/#contact" className="btn-secondary">
              Contact Me <ArrowUpRight size={18} />
            </Link>
            <a href="/Bhavya_Satija_Resume.pdf" download="Bhavya_Satija_Resume.pdf" aria-label="Download Bhavya Satija Resume PDF" className="btn-secondary">
              Download Resume <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
