import { ArrowUpRight, Download, ExternalLink, Mail, Sparkles } from 'lucide-react'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

const skills = [
  'Graphic Design',
  'UI/UX Design',
  'Motion & Editing',
  'Tools',
]

const experience = [
  '01 Raju Inverter Battery',
  '02 AXEN',
  '03 AI Film Visual Development',
  '04 Motion & Video Editing Practice',
]

export default function ResumePage() {
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') setModalOpen(false)
    }

    if (modalOpen) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [modalOpen])
  return (
    <main className="min-h-screen overflow-hidden bg-night text-white">
      <div className="site-glow" />
      <Navbar />

      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-32 sm:px-8 lg:px-16 lg:pb-24 lg:pt-40">
        <div className="grid gap-10 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-8">
            <div className="rounded-full bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.33em] text-accent shadow-[0_15px_40px_rgba(16,185,129,0.12)]">
              RESUME
            </div>
            <div className="space-y-6 max-w-3xl">
              <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
                Bhavya Satija.
              </h1>
              <p className="text-[15px] font-semibold uppercase tracking-[0.12em] text-accent/90 md:text-[clamp(18px,1.5vw,28px)] md:tracking-[0.18em] xl:whitespace-nowrap">
                Graphic Designer • UI/UX Learner • Video Editor
              </p>
              <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg">
                B.Sc. Animation & Multimedia student focused on branding, UI layouts, motion visuals, and digital storytelling.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a href="/Bhavya_Satija_Resume.pdf" download="Bhavya_Satija_Resume.pdf" aria-label="Download Bhavya Satija Resume PDF" className="btn-primary inline-flex items-center justify-center gap-2 px-6 py-3">
                Download Resume <Download size={18} />
              </a>
              <a href="#contact" className="btn-secondary inline-flex items-center justify-center gap-2 px-6 py-3">
                Contact Me <ArrowUpRight size={18} />
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-[0_40px_120px_rgba(0,0,0,0.45)] sm:p-8">
            <div className="flex items-center justify-between rounded-[1.5rem] border border-white/10 bg-black/40 p-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white/70">Resume Preview</p>
                <p className="mt-2 text-2xl font-black text-white">CV — Digital Edition</p>
              </div>
              <Sparkles size={28} className="text-accent" />
            </div>
            <div className="mt-6 space-y-4 rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-white/5 to-black/30 p-5">
              <div className="rounded-[1.35rem] border border-white/10 bg-black/40 p-0 shadow-[0_30px_60px_rgba(0,0,0,0.35)] overflow-hidden">
                <div className="relative overflow-hidden rounded-[1.35rem] border border-accent/20 bg-black/85">
                  <div className="relative block overflow-hidden rounded-[18px] border border-accent/30 bg-white">
                    <img
                      src="/Bhavya_Satija_Resume_Preview.jpg"
                      alt="Resume preview - Bhavya Satija"
                      className="block w-full h-full object-contain bg-white rounded-[16px] cursor-zoom-in"
                      loading="lazy"
                      onError={(e) => { console.error('Resume preview failed to load:', e.currentTarget.src); e.currentTarget.style.display = 'none'; }}
                      onClick={() => setModalOpen(true)}
                      onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.02)'; e.currentTarget.style.transition = 'transform .3s ease' }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
                      style={{ transform: 'scale(1)', display: 'block' }}
                    />
                    <div className="absolute inset-0 flex items-end justify-center p-4 pointer-events-none">
                      <span className="rounded bg-black/60 px-3 py-1 text-sm text-white opacity-0 transition-opacity hover:opacity-100">Click to open resume</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-[1.2rem] border border-white/10 bg-black/30 p-4">
                  <p className="text-xs uppercase tracking-[0.28em] text-white/60">Location</p>
                  <p className="mt-2 text-sm font-semibold text-white">Faridabad, Haryana</p>
                </div>
                <div className="rounded-[1.2rem] border border-white/10 bg-black/30 p-4">
                  <p className="text-xs uppercase tracking-[0.28em] text-white/60">Availability</p>
                  <p className="mt-2 text-sm font-semibold text-white">Open to internships & freelance</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-12 rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-8">
          <div className="grid gap-4 sm:grid-cols-4">
            {['Faridabad, Haryana', 'Open to Internships', 'Available for Freelance', 'Portfolio Projects'].map((item) => (
              <div key={item} className="rounded-[1.25rem] border border-white/10 bg-black/40 px-5 py-4 text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/70">{item.split(',')[0]}</p>
                <p className="mt-2 text-sm text-white/90">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="space-y-6 rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
            <div className="section-label">Key Skills</div>
            <div className="grid gap-4 md:grid-cols-2">
              {skills.map((skill) => (
                <div key={skill} className="rounded-[1.4rem] border border-white/10 bg-black/25 p-6 transition hover:border-accent/40 hover:bg-white/5">
                  <p className="text-lg font-black text-white">{skill}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
            <div className="section-label">Education</div>
            <div className="rounded-[1.4rem] border border-white/10 bg-black/30 p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-accent/80">Degree</p>
              <h2 className="mt-3 text-2xl font-black text-white">B.Sc. Animation & Multimedia</h2>
              <p className="mt-4 text-sm leading-7 text-white/80">
                J.C. Bose University of Science & Technology, YMCA, Faridabad
              </p>
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.28em] text-accent">2025–2028</p>
            </div>
          </div>
        </section>

        <section className="mt-12 rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
          <div className="grid gap-8 xl:grid-cols-[0.85fr_1.15fr]">
            <div>
              <div className="section-label">Selected Projects</div>
              <div className="mt-6 space-y-4">
                {experience.map((item) => (
                  <div key={item} className="rounded-[1.35rem] border border-white/10 bg-black/30 p-5">
                    <p className="text-sm uppercase tracking-[0.28em] text-accent/80">Project</p>
                    <p className="mt-2 text-xl font-black text-white">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[1.8rem] border border-accent/20 bg-accent/5 p-6 sm:p-8">
              <div className="text-sm uppercase tracking-[0.24em] text-accent/80">Resume Preview</div>
              <div className="mt-5 space-y-6">
                <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/40">
                  <div className="relative block overflow-hidden rounded-[18px] border border-accent/30 bg-white">
                    <img
                      src="/Bhavya_Satija_Resume_Preview.jpg"
                      alt="Resume preview - Bhavya Satija"
                      className="block w-full h-full object-contain bg-white rounded-[16px] cursor-zoom-in"
                      loading="lazy"
                      onError={(e) => { console.error('Resume preview failed to load:', e.currentTarget.src); e.currentTarget.style.display = 'none'; }}
                      onClick={() => setModalOpen(true)}
                      onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.02)'; e.currentTarget.style.transition = 'transform .3s ease' }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
                      style={{ transform: 'scale(1)', display: 'block' }}
                    />
                    <div className="absolute inset-0 flex items-end justify-center p-4 pointer-events-none">
                      <span className="rounded bg-black/60 px-3 py-1 text-sm text-white opacity-0 transition-opacity hover:opacity-100">Click to open resume</span>
                    </div>
                  </div>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-black/40 p-6">
                  <p className="text-sm uppercase tracking-[0.28em] text-white/50">File</p>
                  <p className="mt-3 text-2xl font-black text-white">Bhavya_Satija_Resume.pdf</p>
                  <div className="mt-5 space-y-4 text-white/80">
                    <div className="flex items-center justify-between rounded-[1.25rem] border border-white/10 bg-white/5 px-4 py-3">
                      <span className="text-sm">Last Updated</span>
                      <span className="font-semibold text-white">June 2026</span>
                    </div>
                    <div className="flex items-center justify-between rounded-[1.25rem] border border-white/10 bg-white/5 px-4 py-3">
                      <span className="text-sm">Format</span>
                      <span className="font-semibold text-white">PDF Document</span>
                    </div>
                  </div>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a href="/Bhavya_Satija_Resume.pdf" download="Bhavya_Satija_Resume.pdf" aria-label="Download Bhavya Satija Resume PDF" className="btn-primary inline-flex items-center justify-center gap-2 px-5 py-3">
                      Download PDF <Download size={16} />
                    </a>
                    <a href="/Bhavya_Satija_Resume.pdf" target="_blank" rel="noopener noreferrer" aria-label="Open Bhavya Satija Resume PDF" className="btn-secondary inline-flex items-center justify-center gap-2 px-5 py-3">
                      Open Resume <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12 rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/5 to-black/40 p-6 backdrop-blur-xl sm:p-8">
          <div className="lg:flex lg:items-center lg:justify-between lg:gap-8">
            <div className="max-w-3xl">
              <div className="section-label">Let&apos;s Connect</div>
              <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
                I&apos;m open to design internships, freelance creative work, and visual design collaborations.
              </h2>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:mt-0 sm:flex-row">
              <a href="mailto:satijabhavya04@gmail.com" className="btn-primary inline-flex items-center justify-center gap-2 px-6 py-3">
                Email Me <Mail size={18} />
              </a>
              <Link to="/work" className="btn-secondary inline-flex items-center justify-center gap-2 px-6 py-3">
                View Work <ArrowUpRight size={18} />
              </Link>
              <a href="/Bhavya_Satija_Resume.pdf" download="Bhavya_Satija_Resume.pdf" aria-label="Download Bhavya Satija Resume PDF" className="btn-secondary inline-flex items-center justify-center gap-2 px-6 py-3">
                Download Resume <Download size={18} />
              </a>
            </div>
          </div>
        </section>
      </section>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md overflow-y-auto"
          onClick={(e) => { if (e.target === e.currentTarget) setModalOpen(false) }}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="fixed top-6 right-6 z-60 rounded-full bg-black/60 p-2 text-white"
            onClick={() => setModalOpen(false)}
            aria-label="Close preview"
          >
            ×
          </button>

          <div className="flex items-start justify-center py-10 px-4">
            <img
              src="/Bhavya_Satija_Resume_Preview.jpg"
              alt="Full resume preview - Bhavya Satija"
              className="mx-auto rounded-[12px]"
              style={{ width: 'auto', maxWidth: '100%', height: 'auto', imageRendering: 'auto' }}
            />
          </div>
        </div>
      )}

      <Footer />
    </main>
  )
}
