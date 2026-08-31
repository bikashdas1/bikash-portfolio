import { useEffect, useState } from 'react'
import Terminal from '../components/Terminal'
import TypewriterText from '../components/TypewriterText'
import ScrambleText from '../components/ScrambleText'

const HERO_PHRASES = [
  'scales',
  'solves problems',
  'handles complexity',
  'stays reliable',
  'survives growth',
  'works at scale'
]

function Hero({ onNavigate }) {
  const [isHeroVisible, setIsHeroVisible] = useState(true)

  useEffect(() => {
    const hero = document.getElementById('hero')

    if (!hero) {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsHeroVisible(entry.isIntersecting)
      },
      {
        threshold: 0.5
      }
    )

    observer.observe(hero)

    return () => observer.disconnect()
  }, [])

  function goToNextSection() {
    const element = document.getElementById('about')

    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  return (
    <section id="hero">
      <div className="hero-content">

        <div className="hero-text">

          <div className="hero-identity">
            <h1 className="hero-name">
              <ScrambleText
                text="Bikash Das"
                duration={2500}
              />
            </h1>

            <p className="hero-skills">
              Software Developer
              <span>/</span>
              Full Stack
              <span>/</span>
              System Designer
            </p>
          </div>

          <h2 className="hero-statement">
            Building software
            <br />
            that{' '}
            <span className="hero-dynamic-word">
              <TypewriterText
                phrases={HERO_PHRASES}
                typingSpeed={105}
                deletingSpeed={65}
                pauseDuration={1700}
              />
            </span>
          </h2>

          <p className="hero-description">
            I build scalable backend systems, design reliable
            architectures, and turn complex engineering problems
            into simple solutions.
          </p>

          <div className="hero-actions">
            <a
              href="#projects"
              className="hero-button"
            >
              View my work
            </a>

            <a
              href="#contact"
              className="hero-button secondary"
            >
              Let's connect
            </a>
          </div>

        </div>

        <Terminal onNavigate={onNavigate} />

      </div>

      <button
        className={`hero-scroll-button ${
          isHeroVisible
            ? 'hero-scroll-visible'
            : ''
        }`}
        onClick={goToNextSection}
        aria-label="Scroll to About section"
      >
        <span>↓</span>
      </button>
    </section>
  )
}

export default Hero