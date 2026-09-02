import { useEffect, useState } from 'react'
import './App.css'

import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Contact from './sections/Contact'
import CursorLight from './components/CursorLight'
import CursorDot from './components/CursorDot'
import ScrollResistance from './components/ScrollResistance'
import ScrollParticles from './components/ScrollParticles'

import { useScrollAnimations } from './hooks/useScrollAnimations'

function App() {
  
  useScrollAnimations()

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light'
  })
  function navigateTo(section) {
    const element = document.getElementById(section)

    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      })
    }
  }

  function toggleTheme() {
    setTheme(currentTheme =>
      currentTheme === 'light' ? 'dark' : 'light'
    )
  }

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <>
    <ScrollResistance />
    <ScrollParticles />
    <CursorLight />
    <CursorDot />
    <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero onNavigate={navigateTo} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </>
  )
}

export default App