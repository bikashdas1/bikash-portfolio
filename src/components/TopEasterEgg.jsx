import { useEffect, useState } from 'react'
import './TopEasterEgg.css'

function TopEasterEgg() {
  const [pullDistance, setPullDistance] = useState(0)

  useEffect(() => {
    let accumulatedPull = 0
    let resetTimeout

    function handleWheel(event) {
      // Only interested in scrolling upward
      if (window.scrollY > 0 || event.deltaY >= 0) {
        accumulatedPull = 0
        setPullDistance(0)
        return
      }

      // Prevent the browser's normal overscroll behavior
      event.preventDefault()

      accumulatedPull += Math.abs(event.deltaY)

      // Clamp the animation
      const distance = Math.min(
        accumulatedPull * 0.45,
        180
      )

      setPullDistance(distance)

      clearTimeout(resetTimeout)

      resetTimeout = setTimeout(() => {
        accumulatedPull = 0
        setPullDistance(0)
      }, 300)
    }

    window.addEventListener(
      'wheel',
      handleWheel,
      { passive: false }
    )

    return () => {
      window.removeEventListener(
        'wheel',
        handleWheel
      )

      clearTimeout(resetTimeout)
    }
  }, [])

  const isVisible = pullDistance > 5

  return (
    <div
      className={`top-easter-egg ${
        isVisible ? 'is-visible' : ''
      }`}
      style={{
        '--pull-distance': `${pullDistance}px`
      }}
    >
      <div className="easter-terminal">

        <div className="easter-terminal-header">
          <span />
          <span />
          <span />

          <div className="easter-terminal-title">
            system
          </div>
        </div>

        <div className="easter-terminal-body">

          <div>
            <span className="terminal-prompt">
              $
            </span>{' '}
            whoami
          </div>

          <div className="terminal-output">
            bikash
          </div>

          <div>
            <span className="terminal-prompt">
              $
            </span>{' '}
            status
          </div>

          <div className="terminal-output">
            system online
          </div>

          <div className="terminal-hint">
            already at root.
          </div>

        </div>

      </div>
    </div>
  )
}

export default TopEasterEgg