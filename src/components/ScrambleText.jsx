import { useEffect, useState } from 'react'

const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

function ScrambleText({ text, className = '' }) {
  const [displayText, setDisplayText] = useState(text)
  const [isGlitching, setIsGlitching] = useState(false)

  useEffect(() => {
    let frame
    let timeout

    const duration =1600
    const startTime = performance.now()

    setIsGlitching(true)

    function animate(now) {
      const progress = Math.min((now - startTime) / duration, 1)

      const resolvedCount = Math.floor(progress * text.length)

      const result = text
        .split('')
        .map((char, index) => {
          if (char === ' ') return ' '

          // Resolve characters gradually
          if (index < resolvedCount) {
            return char
          }

          // Only scramble occasionally
          if (Math.random() < 0.35) {
            return characters[
              Math.floor(Math.random() * characters.length)
            ]
          }

          return char
        })
        .join('')

      setDisplayText(result)

      if (progress < 1) {
        frame = requestAnimationFrame(animate)
      } else {
        setDisplayText(text)

        timeout = setTimeout(() => {
          setIsGlitching(false)
        }, 120)
      }
    }

    frame = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timeout)
    }
  }, [text])

  return (
    <span
      className={`scramble-text ${isGlitching ? 'glitch' : ''} ${className}`}
      data-text={displayText}
    >
      {displayText}
    </span>
  )
}

export default ScrambleText