import { useEffect, useState } from 'react'

function ScrambleText({ text, duration = 2500 }) {
  const [displayText, setDisplayText] = useState('')
  const [isGlitching, setIsGlitching] = useState(false)
  const [glitchType, setGlitchType] = useState(1)

  // Existing scramble animation
  useEffect(() => {
    const characters =
      '!@#$%^&*()_+-=[]{}<>?/\\|~'

    let startTime
    let animationFrame

    function scramble() {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)

      const resolvedCharacters = Math.floor(
        progress * text.length
      )

      let result = ''

      for (let i = 0; i < text.length; i++) {
        if (i < resolvedCharacters) {
          result += text[i]
        } else {
          result +=
            characters[
              Math.floor(
                Math.random() * characters.length
              )
            ]
        }
      }

      setDisplayText(result)

      if (progress < 1) {
        animationFrame =
          requestAnimationFrame(scramble)
      } else {
        setDisplayText(text)
      }
    }

    startTime = Date.now()
    scramble()

    return () => {
      cancelAnimationFrame(animationFrame)
    }
  }, [text, duration])

  // Random glitch trigger
  useEffect(() => {
    let timeout
    let endTimeout

    function scheduleGlitch() {
      const delay =
        Math.random() * 5000 + 4000

      timeout = setTimeout(() => {
        setGlitchType(
          Math.floor(Math.random() * 6) + 1
        )

        setIsGlitching(true)

        endTimeout = setTimeout(() => {
          setIsGlitching(false)
        }, 180 + Math.random() * 220)

        scheduleGlitch()
      }, delay)
    }

    scheduleGlitch()

    return () => {
      clearTimeout(timeout)
      clearTimeout(endTimeout)
    }
  }, [])

  return (
    <span
      className={`scramble-text ${
        isGlitching
          ? `glitch glitch-${glitchType}`
          : ''
      }`}
      data-text={displayText}
    >
      {displayText}
    </span>
  )
}

export default ScrambleText