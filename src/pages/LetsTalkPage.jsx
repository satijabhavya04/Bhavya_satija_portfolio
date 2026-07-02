import { useState } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

const projectTypes = [
  'Graphic Design',
  'Brand Identity',
  'UI/UX Design',
  'Motion Graphics',
  'Video Editing',
  'Internship Opportunity',
  'Other',
]

const contactOptions = [
  {
    label: 'Phone',
    value: '+91 89503 99107',
    href: 'tel:+918950399107',
    icon: Phone,
  },
  {
    label: 'WhatsApp',
    value: 'Start a quick chat',
    href: 'https://wa.me/918950399107',
    icon: MessageCircle,
  },
  {
    label: 'Email',
    value: 'satijabhavya04@gmail.com',
    href: 'mailto:satijabhavya04@gmail.com?subject=Lets%20Talk',
    icon: Mail,
  },
  {
    label: 'LinkedIn',
    value: 'bhavya-satija',
    href: 'https://linkedin.com/in/bhavya-satija',
    icon: ExternalLink,
  },
]

const reasons = [
  {
    title: 'Brand Identity',
    text: 'I shape strong visual systems that make brands instantly recognizable and memorable.',
  },
  {
    title: 'UI/UX Design',
    text: 'I craft thoughtful interfaces that feel polished, intuitive, and conversion-ready.',
  },
  {
    title: 'Motion & Video',
    text: 'I blend motion, storytelling, and pacing to add energy to campaigns and reels.',
  },
]

const steps = ['Say Hello', 'Discussion', 'Design & Create', 'Delivery']

export default function LetsTalkPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    projectType: projectTypes[0],
    message: '',
  })

  const handleSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#080808] text-white">
      <div className="site-glow" />
      <Navbar />

      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-32 sm:px-8 lg:px-16 lg:pb-24 lg:pt-40">
        <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C6FF3D]/20 bg-[#C6FF3D]/10 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.36em] text-[#C6FF3D]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#C6FF3D] shadow-[0_0_12px_#C6FF3D]" />
              READY TO CONNECT
            </div>

            <div className="space-y-5">
              <h1 className="max-w-3xl text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-7xl">
                Let&apos;s Build Something{' '}
                <span className="text-[#C6FF3D]">Amazing Together</span>.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
                I create thoughtful brand visuals, interface experiences, and motion-led stories for founders, creative teams, and growing businesses.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="tel:+918950399107" className="btn-primary inline-flex items-center justify-center gap-3 px-6 py-3">
                <Phone size={18} /> Call Me
              </a>
              <a href="mailto:satijabhavya04@gmail.com?subject=Lets%20Talk" className="btn-secondary inline-flex items-center justify-center gap-3 px-6 py-3">
                <Mail size={18} /> Email Me
              </a>
              <a href="https://wa.me/918950399107" target="_blank" rel="noreferrer" className="btn-secondary inline-flex items-center justify-center gap-3 px-6 py-3">
                <MessageCircle size={18} /> WhatsApp
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">Current Status</p>
                <p className="mt-2 text-2xl font-semibold text-white">Open for exciting collaborations</p>
              </div>
              <div className="rounded-2xl border border-[#C6FF3D]/20 bg-[#C6FF3D]/10 p-3 text-[#C6FF3D]">
                <Sparkles size={22} />
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.25rem] border border-white/10 bg-black/30 p-4">
                <div className="flex items-center gap-2 text-sm text-white/70">
                  <Clock3 size={16} className="text-[#C6FF3D]" /> Response Time
                </div>
                <p className="mt-3 text-2xl font-semibold text-white">Within 24 Hours</p>
              </div>
              <div className="rounded-[1.25rem] border border-white/10 bg-black/30 p-4">
                <div className="flex items-center gap-2 text-sm text-white/70">
                  <CheckCircle2 size={16} className="text-[#C6FF3D]" /> Availability
                </div>
                <p className="mt-3 text-xl font-semibold text-white">Freelance & Internships</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-16 lg:pb-24">
        <div className="rounded-[2.1rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 shadow-[0_24px_90px_rgba(0,0,0,0.38)] backdrop-blur-2xl sm:p-8">
          <div className="section-label">Preferred Contact</div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {contactOptions.map(({ label, value, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                className="group flex items-center justify-between rounded-[1.35rem] border border-white/10 bg-black/35 p-4 transition duration-300 hover:-translate-y-1 hover:border-[#C6FF3D]/40 hover:bg-[#C6FF3D]/10"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-3 text-[#C6FF3D]">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{label}</p>
                    <p className="mt-1 text-sm text-zinc-400">{value}</p>
                  </div>
                </div>
                <ArrowUpRight size={18} className="text-zinc-400 transition group-hover:text-[#C6FF3D]" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-16 lg:pb-24">
        <div className="rounded-[2rem] border border-white/10 bg-black/25 p-6 shadow-[0_18px_80px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:p-8 lg:p-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="section-label">Why Work With Me</div>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
                Creative thinking with a polished, premium finish.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-zinc-300">
              Every project is approached with strategy, storytelling, and strong visual detail to make your brand feel memorable.
            </p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {reasons.map((item) => (
              <div key={item.title} className="rounded-[1.5rem] border border-white/10 bg-white/8 p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C6FF3D]/30 hover:bg-[#C6FF3D]/10">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#C6FF3D]/20 bg-[#C6FF3D]/10 text-[#C6FF3D]">
                  <Sparkles size={18} />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-16 lg:pb-24">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-[0_18px_80px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:p-8">
            <div className="section-label">Project Inquiry</div>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-white">Tell me about your idea.</h2>
            <p className="mt-3 text-sm leading-7 text-zinc-300">
              Share a few details below and I&apos;ll review it with a thoughtful response.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block rounded-[1.2rem] border border-white/10 bg-black/30 px-4 py-3">
                  <span className="text-[0.7rem] uppercase tracking-[0.28em] text-white/60">Name</span>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                    placeholder="Your name"
                    className="mt-2 w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
                  />
                </label>
                <label className="block rounded-[1.2rem] border border-white/10 bg-black/30 px-4 py-3">
                  <span className="text-[0.7rem] uppercase tracking-[0.28em] text-white/60">Email</span>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(event) => setForm({ ...form, email: event.target.value })}
                    placeholder="you@example.com"
                    className="mt-2 w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
                  />
                </label>
              </div>

              <label className="block rounded-[1.2rem] border border-white/10 bg-black/30 px-4 py-3">
                <span className="text-[0.7rem] uppercase tracking-[0.28em] text-white/60">Project Type</span>
                <select
                  value={form.projectType}
                  onChange={(event) => setForm({ ...form, projectType: event.target.value })}
                  className="mt-2 w-full bg-transparent text-sm text-white outline-none"
                >
                  {projectTypes.map((type) => (
                    <option key={type} value={type} className="bg-[#080808] text-white">
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block rounded-[1.2rem] border border-white/10 bg-black/30 px-4 py-3">
                <span className="text-[0.7rem] uppercase tracking-[0.28em] text-white/60">Message</span>
                <textarea
                  required
                  rows="5"
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                  placeholder="Tell me about your vision, goals, and timeline..."
                  className="mt-2 w-full resize-none bg-transparent text-sm text-white outline-none placeholder:text-white/35"
                />
              </label>

              <button type="submit" className="btn-primary inline-flex items-center justify-center gap-3 px-6 py-3">
                <Send size={18} /> Send Inquiry
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 shadow-[0_18px_80px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:p-8">
              <div className="section-label">Collaboration Process</div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {steps.map((step, index) => (
                  <div key={step} className="rounded-[1.3rem] border border-white/10 bg-black/30 p-5">
                    <div className="text-sm font-semibold text-[#C6FF3D]">0{index + 1}</div>
                    <h3 className="mt-3 text-xl font-semibold text-white">{step}</h3>
                    <p className="mt-2 text-sm leading-7 text-zinc-400">
                      {index === 0 && 'We begin with a quick hello and a clear view of your goals.'}
                      {index === 1 && 'We explore the project brief, audience, and desired feeling.'}
                      {index === 2 && 'I build concepts, visuals, and motion with attention to detail.'}
                      {index === 3 && 'We polish the final assets and deliver them with care.'}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-[0_18px_80px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:p-8">
              <div className="section-label">Availability</div>
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between rounded-[1.2rem] border border-white/10 bg-black/30 px-4 py-4">
                  <span className="text-sm text-zinc-400">Internship</span>
                  <span className="text-sm font-semibold text-white">Available</span>
                </div>
                <div className="flex items-center justify-between rounded-[1.2rem] border border-white/10 bg-black/30 px-4 py-4">
                  <span className="text-sm text-zinc-400">Freelance</span>
                  <span className="text-sm font-semibold text-white">Open</span>
                </div>
                <div className="flex items-center justify-between rounded-[1.2rem] border border-white/10 bg-black/30 px-4 py-4">
                  <span className="text-sm text-zinc-400">Remote Work</span>
                  <span className="text-sm font-semibold text-white">Yes</span>
                </div>
                <div className="flex items-center justify-between rounded-[1.2rem] border border-white/10 bg-black/30 px-4 py-4">
                  <span className="text-sm text-zinc-400">Location</span>
                  <span className="text-sm font-semibold text-white">Faridabad, Haryana, India</span>
                </div>
                <div className="flex items-center justify-between rounded-[1.2rem] border border-white/10 bg-black/30 px-4 py-4">
                  <span className="text-sm text-zinc-400">Response Time</span>
                  <span className="text-sm font-semibold text-white">24 Hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-16 lg:pb-24">
        <div className="rounded-[2rem] border border-[#C6FF3D]/20 bg-gradient-to-br from-[#C6FF3D]/12 via-black/25 to-black/10 p-8 shadow-[0_20px_90px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="section-label">Let&apos;s Create</div>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
                Let&apos;s Create Something Great.
              </h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="tel:+918950399107" className="btn-primary inline-flex items-center justify-center gap-3 px-6 py-3">
                <Phone size={18} /> Call Me
              </a>
              <a href="https://wa.me/918950399107" target="_blank" rel="noreferrer" className="btn-secondary inline-flex items-center justify-center gap-3 px-6 py-3">
                <MessageCircle size={18} /> WhatsApp
              </a>
              <a href="mailto:satijabhavya04@gmail.com?subject=Lets%20Talk" className="btn-secondary inline-flex items-center justify-center gap-3 px-6 py-3">
                <Mail size={18} /> Email Me
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
