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
  { label: 'Ps', tone: 'from-sky-500 to-blue-900' },
  { label: 'Ai', tone: 'from-orange-400 to-orange-950' },
  { label: 'Id', tone: 'from-pink-500 to-rose-950' },
  { label: 'Fg', tone: 'from-fuchsia-500 via-cyan-500 to-lime-400' },
  { label: 'Pr', tone: 'from-indigo-400 to-violet-950' },
  { label: 'Ae', tone: 'from-purple-400 to-blue-950' },
  { label: 'Da', tone: 'from-yellow-400 via-green-500 to-cyan-600' },
]

export const heroCards = [
  { title: 'AXEN', subtitle: 'Brand Identity', image: '/assets/hero/axen.jpg', className: 'hero-card-a' },
  { title: 'BOULT', subtitle: 'Audio Z40', image: '/assets/hero/boult.jpg', className: 'hero-card-b' },
  { title: 'RAJU', subtitle: 'Business Collateral', image: '/assets/hero/raju.jpg', className: 'hero-card-c' },
  { title: 'LOVE LIES AFALL', subtitle: 'AI Film Poster', image: '/assets/hero/love-lies.jpg', className: 'hero-card-d' },
  { title: 'NEON CITY', subtitle: 'Visual Development', image: '/assets/hero/neon-city.jpg', className: 'hero-card-e' },
]

export const projects = [
  {
    title: 'Brand Identity & Business Collateral',
    category: 'Branding',
    tags: ['Print', 'Digital'],
    image: '/assets/projects/brand-identity.jpg',
  },
  {
    title: 'Streetwear Brand Identity',
    category: 'Branding',
    tags: ['Packaging', 'Campaign'],
    image: '/assets/projects/streetwear.jpg',
  },
  {
    title: 'UI/UX Website Concept',
    category: 'UI/UX',
    tags: ['Web Design', 'Prototyping'],
    image: '/assets/projects/ui-concept.jpg',
  },
  {
    title: 'Social Media & Poster Design',
    category: 'Social Media',
    tags: ['Posters', 'Ads'],
    image: '/assets/projects/poster-design.jpg',
  },
  {
    title: 'Motion Design / Video Editing',
    category: 'Editing',
    tags: ['Motion', 'Storytelling'],
    image: '/assets/projects/motion-editing.jpg',
  },
  {
    title: 'AI Film Visual Development',
    category: 'AI',
    tags: ['Cinematic', 'Visuals'],
    image: '/assets/projects/ai-film.jpg',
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
  { title: 'AXEN DROP 01', image: '/assets/motion/axen-drop.jpg' },
  { title: 'Product Spot', image: '/assets/motion/product-spot.jpg' },
  { title: 'LOVE LIES AFALL', image: '/assets/motion/love-lies.jpg' },
  { title: 'Story Frames', image: '/assets/motion/story-frames.jpg' },
]

export const filmFrames = [
  { title: 'Station Memory', image: '/assets/film/station.jpg' },
  { title: 'The Goodbye', image: '/assets/film/boy.jpg' },
  { title: 'Two Friends', image: '/assets/film/friends.jpg' },
  { title: 'Closure', image: '/assets/film/sunset.jpg' },
]

export const navLinks = ['Work', 'Motion', 'About', 'Resume', 'Contact']

export const BadgeIcon = BadgeCheck
