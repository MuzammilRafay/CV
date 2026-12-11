import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { About, AIEngineering, Contact, Education, Expertise, Experience, Footer, Practice } from './components/Sections'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-on-accent">Skip to content</a>
    <Nav />
    <main id="main">
      <Hero /><About /><Expertise /><Experience /><Projects /><AIEngineering /><Practice /><Education /><Contact />
    </main>
    <Footer />
  </StrictMode>,
)
