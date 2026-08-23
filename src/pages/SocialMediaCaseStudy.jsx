import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { Link } from 'react-router-dom'

function Placeholder({ label, className = '', style = {} }) {
  return (
    <div
      className={`rounded-[1.2rem] border border-white/10 bg-black flex items-center justify-center text-center p-4 ${className}`}
      style={{ minHeight: 120, ...style }}
    >
      <div className="text-sm text-white/70">{label}</div>
    </div>
  )
}

export default function SocialMediaCaseStudy() {
  return (
    <main className="min-h-screen overflow-hidden bg-night text-white">
      <div className="site-glow" />
      <Navbar />

      {/* HERO */}
      <header className="mx-auto max-w-[1200px] px-5 pt-28 pb-12 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] items-start">
          <div>
            
            <h1 className="mt-4 text-5xl font-black leading-[0.95] sm:text-6xl lg:text-7xl">SOCIAL MEDIA</h1>
            <h2 className="mt-2 text-xl font-semibold text-muted">POSTER & CAMPAIGN DESIGN</h2>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-muted">A comprehensive social media and poster campaign designed to engage audiences across platforms — combining editorial direction with strategic design that communicates brand values through visual storytelling.</p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Role</div>
                <div className="mt-1 font-black">Design Director</div>
              </div>
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Category</div>
                <div className="mt-1 font-black">Social Media</div>
              </div>
              
              <div className="rounded-[0.8rem] border border-white/10 bg-white/5 p-3">
                <div className="text-[0.72rem] text-white/70">Year</div>
                <div className="mt-1 font-black">2025-26</div>
              </div>
            </div>

            
          </div>

          <div>
            <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
  <img
    src="/assets/social media/hero.jpg"
    alt="Social media and poster design"
    className="w-full h-auto block"
  />
</div>
          </div>
        </div>
      </header>

      {/* THE PROJECT */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="text-2xl font-black">THE PROJECT</h2>
          <p className="mt-4 text-sm text-muted">A multi-platform social media campaign with poster designs for offline visibility. The objective was to create a cohesive visual language that works across Instagram, TikTok, and physical advertising while maintaining strong brand presence and engagement.</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-[0.8rem] border border-white/10 p-4">Campaign Direction</div>
            <div className="rounded-[0.8rem] border border-white/10 p-4">Social Media Design</div>
            <div className="rounded-[0.8rem] border border-white/10 p-4">Poster Design</div>
            <div className="rounded-[0.8rem] border border-white/10 p-4">Digital Advertising</div>
          </div>
        </div>
      </section>

      {/* CREATIVE DIRECTION */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-black">Stop the Scroll. Capture Attention.</h3>
            <p className="mt-4 text-sm text-muted">The visual direction leverages bold typography, high contrast imagery, and strategic negative space. Every post is designed to stand out in a crowded feed while remaining on-brand and purposeful.</p>
          </div>
          <div>
  <div className="rounded-[1.2rem] border border-white/10 overflow-hidden">
    <img
      src="/assets/social media/visual direction.png"
      alt="Visual direction and mood"
      className="w-full h-auto block"
    />
  </div>
</div>
        </div>
      </section>

      

      {/* POSTER DESIGN */}
<section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
  <h3 className="text-2xl font-black">POSTER DESIGN</h3>

  <p className="mt-3 text-sm text-muted">
    High-impact poster designs created for offline advertising and print visibility across venues and locations.
  </p>

  <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

    <div className="flex h-[420px] items-center justify-center overflow-hidden rounded-[1.2rem] border border-white/5">
      <img
        src="/assets/social media/poster 01.png"
        alt="Social media poster design 01"
        className="h-full w-full object-contain"
      />
    </div>

    <div className="flex h-[420px] items-center justify-center overflow-hidden rounded-[1.2rem] border border-white/5">
      <img
        src="/assets/social media/poster 02.jpg"
        alt="Social media poster design 02"
        className="h-full w-full object-contain"
      />
    </div>

    <div className="flex h-[420px] items-center justify-center overflow-hidden rounded-[1.2rem] border border-white/5">
      <img
        src="/assets/social media/poster 03.jpg"
        alt="Social media poster design 03"
        className="h-full w-full object-contain"
      />
    </div>

    <div className="flex h-[420px] items-center justify-center overflow-hidden rounded-[1.2rem] border border-white/5">
      <img
        src="/assets/social media/poster 04.png"
        alt="Social media poster design 04"
        className="h-full w-full object-contain"
      />
    </div>

  </div>
</section>
      {/* SOCIAL MEDIA SYSTEM */}
<section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">

  <h3 className="text-2xl font-black">SOCIAL MEDIA SYSTEM</h3>

  <p className="mt-3 max-w-[760px] text-sm text-muted">
    A comprehensive collection of social media assets optimized for multiple platforms including feed posts, stories and carousel content.
  </p>

  {/* INSTAGRAM POSTS */}
  <div className="mt-8">

    <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-muted">
      Instagram Feed
    </h4>

    <div className="columns-1 gap-6 sm:columns-2 lg:columns-4 lg:gap-7">

      {/* POST 01 */}
      <div className="mb-6 break-inside-avoid overflow-hidden rounded-[1.2rem] border border-white/10 bg-white/[0.02] lg:mb-7">
        <img
          src="/assets/social media/instagram post 01.jpg"
          alt="Instagram post design 01"
          className="block h-auto w-full"
        />
      </div>

      {/* POST 02 */}
      <div className="mb-6 break-inside-avoid overflow-hidden rounded-[1.2rem] border border-white/10 bg-white/[0.02] lg:mb-7">
        <img
          src="/assets/social media/instagram post 02.jpg"
          alt="Instagram post design 02"
          className="block h-auto w-full"
        />
      </div>

      {/* POST 03 */}
      <div className="mb-6 break-inside-avoid overflow-hidden rounded-[1.2rem] border border-white/10 bg-white/[0.02] lg:mb-7">
        <img
          src="/assets/social media/instagram post 03.jpg"
          alt="Instagram post design 03"
          className="block h-auto w-full"
        />
      </div>

      {/* POST 04 */}
      <div className="mb-6 break-inside-avoid overflow-hidden rounded-[1.2rem] border border-white/10 bg-white/[0.02] lg:mb-7">
        <img
          src="/assets/social media/instagram post 04.jpg"
          alt="Instagram post design 04"
          className="block h-auto w-full"
        />
      </div>

    </div>
  </div>


  {/* STORIES + CAROUSEL */}
  <div className="mt-12">

    

    <div className="mt-6 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:gap-8">

      {/* STORY 01 */}
      <div className="overflow-hidden rounded-[1.2rem] border border-white/10 bg-white/[0.02]">
        <img
          src="/assets/social media/story 01.jpg"
          alt="Instagram story design 01"
          className="block h-auto w-full"
        />
      </div>

      {/* STORY 02 */}
      <div className="overflow-hidden rounded-[1.2rem] border border-white/10 bg-white/[0.02]">
        <img
          src="/assets/social media/story 02.png"
          alt="Instagram story design 02"
          className="block h-auto w-full"
        />
      </div>

    </div>

  </div>

</section>

      {/* CAMPAIGN APPLICATIONS */}
<section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">

  <h3 className="text-2xl font-black">CAMPAIGN APPLICATIONS</h3>

  <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-8">

    {/* PROMOTIONAL CREATIVE */}
    <div className="overflow-hidden rounded-[1.2rem] border border-white/10">
      <img
        src="/assets/social media/promotional creative.jpg"
        alt="Promotional creative"
        className="block h-auto w-full"
      />
    </div>

    {/* DIGITAL AD */}
    <div className="overflow-hidden rounded-[1.2rem] border border-white/10">
      <img
        src="/assets/social media/digital ad.jpg"
        alt="Digital advertisement"
        className="block h-auto w-full"
      />
    </div>

    {/* CAMPAIGN BANNER */}
    <div className="flex items-center overflow-hidden rounded-[1.2rem] border border-white/10 lg:col-span-2">
      <img
        src="/assets/social media/campaign banner.jpg"
        alt="Campaign banner"
        className="block h-auto w-full"
      />
    </div>

  </div>

</section>
      {/* DESIGN PROCESS */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">DESIGN PROCESS</h3>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 items-start">
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">1</div>
              <div>
                <div className="font-black">CONCEPT</div>
                <div className="text-sm text-muted">Campaign idea.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">2</div>
              <div>
                <div className="font-black">DIRECTION</div>
                <div className="text-sm text-muted">Visual strategy.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">3</div>
              <div>
                <div className="font-black">DESIGN</div>
                <div className="text-sm text-muted">Asset creation.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">4</div>
              <div>
                <div className="font-black">ADAPTATION</div>
                <div className="text-sm text-muted">Platform optimization.</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-black border border-white/10 text-accent w-9 h-9 flex items-center justify-center font-black">5</div>
              <div>
                <div className="font-black">FINAL</div>
                <div className="text-sm text-muted">Ready to publish.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      

      {/* KEY LEARNINGS */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h3 className="text-2xl font-black">KEY LEARNINGS</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-[0.8rem] border border-white/10 p-4">Platform-specific design increases engagement and performance.</div>
          <div className="rounded-[0.8rem] border border-white/10 p-4">Visual consistency across channels builds brand recognition faster.</div>
          <div className="rounded-[0.8rem] border border-white/10 p-4">Bold design choices resonate better than playing it safe.</div>
        </div>
      </section>

      {/* NEXT PROJECT */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12 sm:px-8 lg:px-16">
        <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/70">NEXT PROJECT</h4>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 items-center">
          <div>
            <div className="text-2xl font-black">Motion Design / Video Editing</div>
            <div className="mt-2 text-sm text-muted">Cinematic motion design and video editing work.</div>
          </div>
          <div className="text-right">
            <Link to="/work/motion" className="btn-secondary">View Next Project →</Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
