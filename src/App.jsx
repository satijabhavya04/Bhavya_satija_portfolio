import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import WorkPage from './pages/WorkPage.jsx'
import MotionPage from './pages/MotionPage.jsx'
import ResumePage from './pages/ResumePage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import LetsTalkPage from './pages/LetsTalkPage.jsx'
import RajuBatteryCaseStudy from './pages/RajuBatteryCaseStudy.jsx'
import AxenCaseStudy from './pages/AxenCaseStudy.jsx'
import BrandIdentityPage from './pages/BrandIdentityPage.jsx'
import SethiBrothersCaseStudy from './pages/SethiBrothersCaseStudy.jsx'
import SocialMediaCaseStudy from './pages/SocialMediaCaseStudy.jsx'
import MotionDesignCaseStudy from './pages/MotionDesignCaseStudy.jsx'
import AiFilmCaseStudy from './pages/AiFilmCaseStudy.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/work" element={<WorkPage />} />
      <Route path="/work/raju-battery" element={<RajuBatteryCaseStudy />} />
      <Route path="/work/axen" element={<AxenCaseStudy />} />
      <Route path="/work/brand-identity" element={<BrandIdentityPage />} />
      <Route path="/work/sethi-brothers" element={<SethiBrothersCaseStudy />} />
      <Route path="/work/social-media" element={<SocialMediaCaseStudy />} />
      <Route path="/work/motion" element={<MotionDesignCaseStudy />} />
      <Route path="/work/ai-film" element={<AiFilmCaseStudy />} />
      <Route path="/motion" element={<MotionPage />} />
      <Route path="/resume" element={<ResumePage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/lets-talk" element={<LetsTalkPage />} />
    </Routes>
  )
}
