import { ArrowUpRight, Mail, MapPin, Send } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer id="contact" className="section-shell border-t border-line pb-0">
      <div className="grid gap-8 lg:grid-cols-[0.16fr_0.31fr_0.08fr_0.45fr] lg:items-center">
        <div className="profile-card">
          <img src="/assets/profile.png" alt="Bhavya Satija" loading="lazy" onError={(event) => { event.currentTarget.hidden = true }} />
        </div>

        <div>
          <div className="section-label">About Me</div>
          <p className="mt-3 text-sm leading-6 text-muted">
            I&apos;m a B.Sc. Animation & Multimedia student passionate about graphic design, UI/UX, video editing and visual storytelling. I love turning ideas into impactful visuals that connect with people.
          </p>
          <Link to="/about" className="btn-secondary mt-5 w-fit px-5 py-3">
            More About Me <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="hidden h-full w-px bg-line lg:block" />

        <div className="relative overflow-hidden rounded-[1.35rem] border border-line bg-panel p-6 sm:p-8">
          <Send className="footer-cta-icon absolute right-8 top-8 rotate-12 text-accent/90" size={80} strokeWidth={1.2} />
          <div className="section-label">Let&apos;s Work Together</div>
          <h2 className="mt-3 max-w-lg text-3xl font-black tracking-tight sm:text-4xl">Have a project in mind?</h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
            I&apos;m available for internships, freelance work and creative collaborations.
          </p>
          <div className="mt-5 space-y-3 text-sm">
            <a className="flex items-center gap-3 transition hover:text-accent" href="mailto:satijabhavya04@gmail.com">
              <Mail size={17} className="text-accent" /> satijabhavya04@gmail.com
            </a>
            <p className="flex items-center gap-3">
              <MapPin size={17} className="text-accent" /> Faridabad, Haryana, India
            </p>
          </div>
          <a href="mailto:satijabhavya04@gmail.com" className="btn-secondary mt-7 w-fit">
            Contact Me <ArrowUpRight size={18} />
          </a>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-line py-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="text-3xl font-black text-white">
          BS<span className="text-accent">.</span>
        </p>
        <p>© 2026 Bhavya Satija. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="https://www.linkedin.com/in/bhavya-satija2401" target="_blank" rel="noopener noreferrer" className="transition hover:text-accent">LinkedIn</a>
          <a href="https://www.instagram.com/bhavyasatija24?igsh=MThpYm12MXN2bTBsOA==" target="_blank" rel="noopener noreferrer" className="transition hover:text-accent">Instagram</a>
        </div>
      </div>
    </footer>
  )
}
