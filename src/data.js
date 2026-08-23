import {
  BadgeCheck,
  Boxes,
  Clapperboard,
  Film,
  LayoutDashboard,
  PenTool,
  Sparkles,
} from 'lucide-react'

export const tools = [
  { label: 'Ps', image: '/assets/tools/ps.jpg', tone: 'from-sky-500 to-blue-900' },
  { label: 'Ai', image: '/assets/tools/ai.jpg', tone: 'from-orange-400 to-orange-950' },
  { label: 'Fg', image: '/assets/tools/figma.jpg', tone: 'from-fuchsia-500 via-cyan-500 to-lime-400' },
  { label: 'Pr', image: '/assets/tools/pr.jpg', tone: 'from-indigo-400 to-violet-950' },
  { label: 'Da', image: '/assets/tools/davinci.jpg', tone: 'from-yellow-400 via-green-500 to-cyan-600' },
  { label: 'Flow', image: '/assets/tools/flow.jpg', tone: 'from-zinc-400 to-zinc-950' },
]

export const heroCards = [
  { title: 'AXEN', subtitle: 'Brand Identity', image: '/assets/hero4.png', className: 'hero-card-a' },
  { title: 'BOULT', subtitle: 'Audio Z40', image: '/assets/hero2.png', className: 'hero-card-b' },
  { title: 'RAJU', subtitle: 'Business Collateral', image: '/assets/hero1.png', className: 'hero-card-c' },
  { title: 'LOVE LIES AFALL', subtitle: 'AI Film Poster', image: '/assets/hero3.png', className: 'hero-card-d' },
  { title: 'CREATIVE LAB', subtitle: 'PORTFOLIO VISUAL', image: '/assets/hero6.png', className: 'hero-card-e' },
  { title: 'NEON CITY', subtitle: 'VISUAL DEVELOPMENT', image: '/assets/hero5.jpg', className: 'hero-card-f' },
]

export const brandIdentityAssets = {
  raju: {
    id: 'raju-brand',
    hero: {
      src: '/assets/projects/Raju brand all/business collateral presentation.png',
      alt: 'Raju Inverter Battery brand presentation',
    },
    images: [
      { src: '/assets/projects/Raju brand all/logo.png', alt: 'Raju Inverter Battery logo system', aspectRatio: '1672 / 941' },
      { src: '/assets/projects/Raju brand all/business collateral presentation.png', alt: 'Raju business collateral and stationery', aspectRatio: '1600 / 1000' },
      { src: '/assets/projects/Raju brand all/promotional design.png', alt: 'Raju promotional design', aspectRatio: '1122 / 1402' },
      { src: '/assets/projects/Raju brand all/business card.png', alt: 'Raju business card', aspectRatio: '1400 / 1123' },
      { src: '/assets/projects/Raju brand all/digital website visual.png', alt: 'Raju digital website visual', aspectRatio: '1536 / 1024' },
    ],
  },
  sethi: {
    id: 'sethi-brothers',
    hero: {
      src: '/assets/projects/sethi brother brand full/primary brand visual.png',
      alt: 'Sethi Brothers primary brand visual',
    },
    images: [
      { src: '/assets/projects/sethi brother brand full/logo.png', alt: 'Sethi Brothers logo identity', aspectRatio: '1827 / 861' },
      { src: '/assets/projects/sethi brother brand full/primary brand visual.png', alt: 'Sethi Brothers primary brand visual', aspectRatio: '1536 / 1024' },
    ],
  },
}

export const projects = [
  {
    title: 'Brand Identity & Business Collateral',
    category: 'Branding',
    tags: ['Print', 'Digital'],
    image: brandIdentityAssets.raju.hero.src,
    slug: '/work/brand-identity',
    slideshow: [brandIdentityAssets.raju.hero.src, brandIdentityAssets.sethi.hero.src],
  },
  {
    title: 'Streetwear Brand Identity',
    category: 'Branding',
    tags: ['Packaging', 'Campaign'],
    image: '/assets/project2.png',
    slug: '/work/axen',
  },
  {
    title: 'Social Media & Poster Design',
    category: 'Social Media',
    tags: ['Posters', 'Ads'],
    image: '/assets/project4.jpg',
    slug: '/work/social-media',
  },
  {
    title: 'Motion Design / Video Editing',
    category: 'Editing',
    tags: ['Motion', 'Storytelling'],
    image: '/assets/project5.png',
    slug: '/work/motion',
  },
  {
    title: 'AI Film Visual Development',
    category: 'AI',
    tags: ['Cinematic', 'Visuals'],
    image: '/assets/project6.png',
    slug: '/work/ai-film',
  },
]

export const services = [
  {
    title: 'Brand Identity',
    description: 'Logos, color systems, typography, stationery and brand applications.',
    Icon: PenTool,
  },
  {
    title: 'Social Media Design',
    description: 'Posters, banners, ads, thumbnails and creatives that grab attention.',
    Icon: LayoutDashboard,
  },
  {
    title: 'UI / UX Design',
    description: 'User-friendly interfaces that are clean, modern and easy to use.',
    Icon: Boxes,
  },
  {
    title: 'Motion Design',
    description: 'Text animation, motion posters and engaging visual storytelling.',
    Icon: Clapperboard,
  },
  {
    title: 'Video Editing',
    description: 'Short-form edits, transitions, sound design and color grading.',
    Icon: Film,
  },
  {
    title: 'AI Visual Development',
    description: 'AI-assisted cinematic frames, concepts and film pre-visualization.',
    Icon: Sparkles,
  },
]

export const motionTiles = [
  { title: 'Motion Reel', image: '/assets/motion.png' },
]

export const filmFrames = [
  { title: '8th Class Ke Baad', image: '/assets/film.png' },
]

export const navLinks = ['Work', 'Motion', 'About', 'Resume', 'Contact']

export const BadgeIcon = BadgeCheck
