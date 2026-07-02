import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import WorkPage from './pages/WorkPage.jsx'
import MotionPage from './pages/MotionPage.jsx'
import ResumePage from './pages/ResumePage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import LetsTalkPage from './pages/LetsTalkPage.jsx'
import RajuBatteryCaseStudy from './pages/RajuBatteryCaseStudy.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/work" element={<WorkPage />} />
      <Route path="/work/raju-battery" element={<RajuBatteryCaseStudy />} />
      <Route path="/motion" element={<MotionPage />} />
      <Route path="/resume" element={<ResumePage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/lets-talk" element={<LetsTalkPage />} />
    </Routes>
  )
}
