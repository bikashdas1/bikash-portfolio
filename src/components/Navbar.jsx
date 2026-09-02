import { useEffect, useState } from 'react'

const navigation = [
  {
    id: 'about',
    label: 'About',
    icon: '◎'
  },
  {
    id: 'experience',
    label: 'Experience',
    icon: '◫'
  },
  {
    id: 'projects',
    label: 'Projects',
    icon: '◇'
  },
  {
    id: 'skills',
    label: 'Skills',
    icon: '✦'
  },
  {
    id: 'contact',
    label: 'Contact',
    icon: '@'
  }
]

function Navbar({ theme, onToggleTheme }) {
  const [isCompact, setIsCompact] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const hero = document.getElementById('hero')

    if (!hero) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsCompact(!entry.isIntersecting)
      },
      {
        threshold: 0.35
      }
    )

    observer.observe(hero)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const sections = [
      'hero',
      'about',
      'experience',
      'projects',
      'skills',
      'contact'
    ]

    const elements = sections
      .map(id => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      entries => {
        const visibleEntries = entries
          .filter(entry => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          )

        if (visibleEntries.length > 0) {
          setActiveSection(
            visibleEntries[0].target.id
          )
        }
      },
      {
        threshold: [0.2, 0.4, 0.6],
        rootMargin: '-15% 0px -15% 0px'
      }
    )

    elements.forEach(element =>
      observer.observe(element)
    )

    return () => observer.disconnect()
  }, [])

  function navigateTo(id) {
    const element = document.getElementById(id)

    if (!element) return

    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }

  return (
    <nav
      className={`navbar ${
        isCompact ? 'navbar-is-compact' : 'navbar-is-expanded'
      }`}
    >
      <button
        className="navbar-mark"
        onClick={() => navigateTo('hero')}
        aria-label="Go to home"
      >
        BD
      </button>

      <div className="navbar-links">
        {navigation.map(item => (
          <button
            key={item.id}
            className={`navbar-link ${
              activeSection === item.id
                ? 'navbar-link-active'
                : ''
            }`}
            onClick={() => navigateTo(item.id)}
          >
            <span className="navbar-icon">
              {item.icon}
            </span>

            <span className="navbar-label">
              {item.label}
            </span>
          </button>
        ))}
      </div>

      <div className="navbar-actions">
        <button
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={`Switch to ${
            theme === 'light' ? 'dark' : 'light'
          } mode`}
        >
          {theme === 'light' ? '☾' : '☀'}
        </button>

        <button
          className="navbar-contact"
          onClick={() => navigateTo('contact')}
        >
          Let's talk
        </button>
      </div>
    </nav>
  )
}

export default Navbar