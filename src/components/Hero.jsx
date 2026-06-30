import { useEffect, useState } from 'react'
import { ArrowDownToLine, ArrowUpRight } from 'lucide-react'
import { heroCards, tools } from '../data.js'
import MediaCard from './MediaCard.jsx'

const fixedPositions = [
  { x: '16%', y: '12%', zIndex: 12, opacity: 1, blur: '0px', brightness: 1 },
  { x: '74%', y: '10%', zIndex: 10, opacity: 0.5, blur: '4px', brightness: 0.68 },
  { x: '80%', y: '42%', zIndex: 8, opacity: 0.45, blur: '4px', brightness: 0.62 },
  { x: '60%', y: '76%', zIndex: 7, opacity: 0.4, blur: '5px', brightness: 0.58 },
  { x: '18%', y: '78%', zIndex: 6, opacity: 0.42, blur: '4px', brightness: 0.6 },
  { x: '6%', y: '46%', zIndex: 5, opacity: 0.38, blur: '5px', brightness: 0.56 },
]

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev - 1 + heroCards.length) % heroCards.length)
    }, 3000)

    return () => window.clearInterval(timer)
  }, [])

  const orderedCards = heroCards.map((card, index) => ({
    ...card,
    className: `hero-card hero-card-${index + 1}`,
  }))

  return (
    <section id="top" className="mx-auto grid max-w-[1440px] gap-12 px-5 pb-8 pt-28 sm:px-8 lg:grid-cols-[0.95fr_1.35fr] lg:px-16 lg:pb-12 lg:pt-32">
      <div className="relative z-10 flex flex-col justify-center">
        <div className="label-line">Hey, I&apos;m</div>
        <h1 className="mt-4 max-w-[680px] text-[4.2rem] font-black leading-[0.91] tracking-tight sm:text-[6.4rem] lg:text-[6.9rem]">
          Bhavya
          <br />
          Satija<span className="text-accent">.</span>
        </h1>

        <p className="mt-7 flex flex-wrap gap-x-3 gap-y-2 text-base font-bold sm:text-lg">
          Graphic Designer <span className="text-accent">•</span> UI/UX Learner <span className="text-accent">•</span> Video Editor
        </p>

        <p className="mt-6 max-w-[650px] text-base leading-8 text-muted sm:text-lg">
          I create clean brand identities, social media visuals, UI layouts, and motion-led digital content that connects and inspires.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <a href="/work" className="btn-primary">
            View My Work <ArrowUpRight size={18} />
          </a>
          <a href="/Bhavya_Satija_Resume.pdf" download="Bhavya_Satija_Resume.pdf" aria-label="Download Bhavya Satija Resume PDF" className="btn-secondary">
            Download Resume <ArrowDownToLine size={18} />
          </a>
        </div>

        <div className="mt-9">
          <p className="mb-3 text-sm text-white/85">Tools I Use</p>
          <div className="flex flex-wrap gap-4">
            {tools.map((tool) => (
              <span key={tool.label} className="tool-chip">
                <span className={`grid h-8 w-8 place-items-center rounded-md bg-gradient-to-br ${tool.tone} text-base font-black`}>
                  {tool.label}
                  <img src={tool.image} alt={tool.label} loading="lazy" onError={(event) => { event.currentTarget.hidden = true }} />
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="hero-stage">
        {orderedCards.map((card, index) => {
          const positionIndex = (index - activeIndex + heroCards.length) % heroCards.length
          const position = fixedPositions[positionIndex]

          return (
            <MediaCard
              key={card.title}
              {...card}
              className={card.className}
              isActive={index === activeIndex}
              style={{
                left: position.x,
                top: position.y,
                zIndex: position.zIndex,
                opacity: position.opacity,
                filter: `blur(${position.blur}) brightness(${position.brightness})`,
              }}
            />
          )
        })}
      </div>
    </section>
  )
}
