import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, CheckCircle2, Copy, ExternalLink, Mail, MapPin, Phone, Send, Sparkles } from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

const AVAILABLE_ITEMS = [
  { label: 'Graphic Design Internship', available: true },
  { label: 'UI/UX Internship', available: true },
  { label: 'Freelance Projects', available: true },
  { label: 'Remote Collaboration', available: true },
]

const CARD_ACTIONS = [
  { label: 'Copy Email', type: 'copyEmail' },
  { label: 'Call Now', type: 'callNow' },
  { label: 'Copy Number', type: 'copyNumber' },
]

const FAQ_ITEMS = [
  {
    question: 'What type of projects do you work on?',
    answer: 'I work on branding, UI/UX, motion, video editing, and creative digital campaigns that balance visual impact with strong storytelling.',
  },
  {
    question: 'Are you available for internships?',
    answer: 'Yes, I am open to internships and eager to learn from practical design experiences while contributing to real projects.',
  },
  {
    question: 'Do you work remotely?',
    answer: 'Yes. I collaborate remotely with teams and clients across locations using clear communication and shared design systems.',
  },
  {
    question: 'Which design tools do you use?',
    answer: 'I use Photoshop, Illustrator, Figma, Premiere Pro, DaVinci Resolve and other tools suited for branding, UI and motion design.',
  },
]

const projectTypes = [
  'Graphic Design',
  'Brand Identity',
  'UI/UX Design',
  'Video Editing',
  'Motion Graphics',
  'Other',
]

const EMAIL = 'satijabhavya04@gmail.com'
const PHONE = '+91 89503 99107'
const PHONE_TEL = 'tel:+918950399107'
const RESUME_PATH = '/Bhavya_Satija_Resume.pdf'
const LINKEDIN_URL = 'https://www.linkedin.com/in/bhavya-satija2401'
const INSTAGRAM_URL = 'https://www.instagram.com/bhavyasatija24'

export default function ContactPage() {
  const [toast, setToast] = useState('')
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    projectType: projectTypes[0],
    message: '',
  })
  const [expandedFaq, setExpandedFaq] = useState(null)

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(''), 2200)
    return () => window.clearTimeout(timer)
  }, [toast])

  const availabilityStatus = useMemo(
    () => AVAILABLE_ITEMS.map((item) => ({ ...item, status: item.available ? 'Available' : 'Future' })),
    []
  )

  const copyToClipboard = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value)
      setToast(label)
    } catch (error) {
      setToast(`${label}`)
    }
  }

  const buildMailto = () => {
    const subject = 'Portfolio Inquiry'
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Company: ${form.company || 'N/A'}`,
      `Project Type: ${form.projectType}`,
      `Message: ${form.message}`,
    ].join('%0A')

    return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const handleFormSubmit = (event) => {
    event.preventDefault()
    window.location.href = buildMailto()
  }

  return (
    <main className="min-h-screen overflow-hidden bg-night text-white">
      <div className="site-glow" />
      <Navbar />

      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-32 sm:px-8 lg:px-16 lg:pb-24 lg:pt-40">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-8">
            <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.28em] text-accent">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Contact
            </div>
            <div className="space-y-6 max-w-3xl">
              <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
                Let&apos;s Build
                <br />
                Something <span className="text-accent">Together</span>.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg">
                Whether you&apos;re looking for a graphic designer, UI/UX intern, motion designer, or someone to create engaging visual experiences, I&apos;d love to hear about your project.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a href={`mailto:${EMAIL}?subject=Portfolio%20Inquiry`} className="btn-primary inline-flex items-center justify-center gap-3 px-6 py-3" aria-label="Email Bhavya Satija">
                <Mail size={18} /> Email Me <ArrowUpRight size={18} />
              </a>
              <a href={RESUME_PATH} download="Bhavya_Satija_Resume.pdf" className="btn-secondary inline-flex items-center justify-center gap-3 px-6 py-3" aria-label="Download Bhavya Satija Resume PDF">
                <ArrowDownToLineIcon /> Download Resume
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-[0_40px_120px_rgba(0,0,0,0.45)] sm:p-8">
            <div className="flex items-center justify-between rounded-[1.5rem] border border-white/10 bg-black/40 p-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white/70">Currently Available</p>
                <p className="mt-2 text-2xl font-black text-white">Opportunity Focus</p>
              </div>
              <Sparkles size={28} className="text-accent" />
            </div>
            <div className="mt-8 space-y-4">
              {availabilityStatus.map((item) => (
                <div key={item.label} className="flex items-center gap-3 rounded-[1.35rem] border border-white/10 bg-black/40 p-4">
                  <CheckCircle2 className="text-accent" size={20} />
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-white/60">{item.label}</p>
                    <p className="mt-1 text-sm font-semibold text-white">{item.status}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-[1.4rem] border border-white/10 bg-black/30 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-white/60">Response Time</p>
              <p className="mt-3 text-2xl font-black text-white">Within 24 Hours</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-16 lg:pb-24">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <Mail className="rounded-2xl border border-white/10 bg-black/30 p-3 text-accent" size={22} />
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-white/60">Email</p>
                  <p className="mt-2 text-sm font-semibold text-white">{EMAIL}</p>
                </div>
              </div>
              <button
                type="button"
                className="btn-secondary mt-6 w-full"
                onClick={() => copyToClipboard(EMAIL, 'Email copied!')}
                aria-label="Copy email address"
              >
                <Copy size={18} /> Copy Email
              </button>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <Phone className="rounded-2xl border border-white/10 bg-black/30 p-3 text-accent" size={22} />
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-white/60">Phone</p>
                  <p className="mt-2 text-sm font-semibold text-white">{PHONE}</p>
                </div>
              </div>
              <div className="mt-6 flex flex-col gap-3">
                <a href={PHONE_TEL} className="btn-primary inline-flex items-center justify-center gap-3 px-6 py-3" aria-label="Call Bhavya Satija">
                  <Phone size={18} /> Call Now
                </a>
                <button
                  type="button"
                  className="btn-secondary inline-flex items-center justify-center gap-3 px-6 py-3"
                  onClick={() => copyToClipboard(PHONE, 'Phone number copied!')}
                  aria-label="Copy phone number"
                >
                  <Copy size={18} /> Copy Number
                </button>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <MapPin className="rounded-2xl border border-white/10 bg-black/30 p-3 text-accent" size={22} />
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-white/60">Location</p>
                  <p className="mt-2 text-sm font-semibold text-white">Faridabad</p>
                  <p className="text-sm text-muted">Haryana</p>
                  <p className="text-sm text-muted">India</p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <ExternalLink className="rounded-2xl border border-white/10 bg-black/30 p-3 text-accent" size={22} />
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-white/60">LinkedIn</p>
                  <p className="mt-2 text-sm font-semibold text-white">Bhavya Satija</p>
                </div>
              </div>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary mt-6 inline-flex items-center justify-center gap-3 px-6 py-3"
                aria-label="Open LinkedIn profile"
              >
                <ExternalLink size={18} /> View Profile
              </a>
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-[1fr_auto] xl:items-start">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <div className="section-label">Send a Message</div>
              <p className="mt-3 text-sm leading-6 text-muted">Have a project in mind? Let&apos;s talk.</p>
              <form onSubmit={handleFormSubmit} className="mt-8 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="group block rounded-[1.25rem] border border-white/10 bg-black/40 px-4 py-3">
                    <span className="text-xs uppercase tracking-[0.24em] text-white/60">Full Name</span>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(event) => setForm({ ...form, name: event.target.value })}
                      className="mt-2 w-full bg-transparent text-white outline-none placeholder:text-white/40"
                      placeholder="Enter your name"
                      aria-label="Full Name"
                    />
                  </label>
                  <label className="group block rounded-[1.25rem] border border-white/10 bg-black/40 px-4 py-3">
                    <span className="text-xs uppercase tracking-[0.24em] text-white/60">Email Address</span>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(event) => setForm({ ...form, email: event.target.value })}
                      className="mt-2 w-full bg-transparent text-white outline-none placeholder:text-white/40"
                      placeholder="Enter your email"
                      aria-label="Email Address"
                    />
                  </label>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="group block rounded-[1.25rem] border border-white/10 bg-black/40 px-4 py-3">
                    <span className="text-xs uppercase tracking-[0.24em] text-white/60">Company (optional)</span>
                    <input
                      type="text"
                      value={form.company}
                      onChange={(event) => setForm({ ...form, company: event.target.value })}
                      className="mt-2 w-full bg-transparent text-white outline-none placeholder:text-white/40"
                      placeholder="Company name"
                      aria-label="Company"
                    />
                  </label>
                  <label className="group block rounded-[1.25rem] border border-white/10 bg-black/40 px-4 py-3">
                    <span className="text-xs uppercase tracking-[0.24em] text-white/60">Project Type</span>
                    <select
                      value={form.projectType}
                      onChange={(event) => setForm({ ...form, projectType: event.target.value })}
                      className="mt-2 w-full bg-transparent text-white outline-none"
                      aria-label="Project Type"
                    >
                      {projectTypes.map((option) => (
                        <option key={option} value={option} className="bg-night text-white">
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="group block rounded-[1.25rem] border border-white/10 bg-black/40 px-4 py-3">
                  <span className="text-xs uppercase tracking-[0.24em] text-white/60">Message</span>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(event) => setForm({ ...form, message: event.target.value })}
                    className="mt-2 w-full bg-transparent text-white outline-none placeholder:text-white/40 resize-none"
                    placeholder="Tell me about your project"
                    aria-label="Message"
                  />
                </label>
                <button type="submit" className="btn-primary inline-flex items-center justify-center gap-3 px-6 py-3" aria-label="Send message">
                  <Send size={18} /> Send Message <ArrowRight size={18} />
                </button>
              </form>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_top_left,_rgba(183,255,42,0.18),_transparent_35%)]" />
              <div className="relative flex h-full flex-col items-center justify-center gap-6 py-10 text-center">
                <div className="grid h-24 w-24 place-items-center rounded-full border border-accent/40 bg-black/50 text-accent">
                  <Sparkles size={32} />
                </div>
                <div className="space-y-2 text-left text-sm text-white/80">
                  <p className="uppercase tracking-[0.3em] text-accent">Creative Work</p>
                  <p className="text-xl font-black">Design systems, motion layouts and polished digital visuals.</p>
                </div>
                <div className="grid w-full gap-3">
                  <div className="rounded-[1.25rem] border border-white/10 bg-black/40 p-4 text-left">
                    <p className="text-xs uppercase tracking-[0.24em] text-white/60">Available for</p>
                    <p className="mt-2 text-sm text-white">Internships, freelance and remote collaborations.</p>
                  </div>
                  <div className="rounded-[1.25rem] border border-white/10 bg-black/40 p-4 text-left">
                    <p className="text-xs uppercase tracking-[0.24em] text-white/60">Response</p>
                    <p className="mt-2 text-sm text-white">Quick replies for new project requests.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-16 lg:pb-24">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-accent/90">Current Availability</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Open for new creative projects</h2>
            </div>
            <p className="text-sm text-muted">Usually replies within 24 hours.</p>
          </div>

          <div className="mt-8 overflow-hidden rounded-[1.8rem] border border-white/10 bg-black/30 p-5">
            <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div className="space-y-4">
                {availabilityStatus.map((item, index) => (
                  <div key={item.label} className="flex items-center gap-4 rounded-[1.25rem] border border-white/10 bg-white/5 px-4 py-4">
                    <div className="grid h-11 w-11 place-items-center rounded-2xl bg-accent/10 text-accent">
                      <CheckCircle2 size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{item.label}</p>
                      <p className="text-xs text-muted">{item.status}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-[1.4rem] border border-white/10 bg-black/40 p-6 text-center">
                <p className="text-sm uppercase tracking-[0.28em] text-white/60">Usually replies</p>
                <p className="mt-4 text-2xl font-black text-accent">within 24 hours</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-16 lg:pb-24">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
          <div className="grid gap-4">
            <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.28em] text-accent">
              <span className="h-2 w-2 rounded-full bg-accent" />
              FAQ
            </div>
            <p className="text-sm text-muted">Quick answers to common questions.</p>
          </div>
          <div className="mt-6 space-y-3">
            {FAQ_ITEMS.map((item, index) => {
              const expanded = expandedFaq === index
              return (
                <div key={item.question} className="overflow-hidden rounded-[1.4rem] border border-white/10 bg-black/40">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-white transition hover:text-accent"
                    onClick={() => setExpandedFaq(expanded ? null : index)}
                    aria-expanded={expanded}
                    aria-controls={`faq-panel-${index}`}
                  >
                    <span>{item.question}</span>
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-black/50 text-white">
                      {expanded ? '-' : '+'}
                    </span>
                  </button>
                  <div
                    id={`faq-panel-${index}`}
                    className={`overflow-hidden px-5 transition-[max-height] duration-300 ${expanded ? 'max-h-40 py-4' : 'max-h-0 py-0'}`}
                  >
                    <p className="text-sm leading-7 text-muted">{item.answer}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-16">
        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-r from-white/5 via-black/10 to-accent/5 p-8 backdrop-blur-xl sm:p-10">
          <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-center">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.28em] text-accent/90">Have a Project in Mind?</p>
              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
                I&apos;m always excited to collaborate on branding, UI/UX, motion design, and creative digital experiences.
              </h2>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-end">
              <a
                href={`mailto:${EMAIL}?subject=Portfolio%20Inquiry`}
                className="btn-primary inline-flex items-center justify-center gap-3 px-6 py-3"
                aria-label="Contact Me"
              >
                <Mail size={18} /> Contact Me
              </a>
              <a
                href={PHONE_TEL}
                className="btn-secondary inline-flex items-center justify-center gap-3 px-6 py-3"
                aria-label="Call Me"
              >
                <Phone size={18} /> Call Me
              </a>
            </div>
          </div>
        </div>
      </section>

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 rounded-[1rem] border border-white/10 bg-black/80 px-5 py-3 text-sm font-semibold text-white shadow-[0_24px_80px_rgba(0,0,0,0.4)] backdrop-blur-xl">
          {toast}
        </div>
      )}

      <Footer />
    </main>
  )
}

function ArrowDownToLineIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <path d="M12 5v14" />
      <path d="M19 12l-7 7-7-7" />
    </svg>
  )
}
