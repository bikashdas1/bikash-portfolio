import { useEffect, useState } from 'react'

const COLORS = [
  '#e63946',
  '#f77f00',
  '#d4a72c',
  '#2a9d8f',
  '#3a86ff',
  '#8338ec',
  '#d63384',
  '#00897b'
]

function getRandomColor(previousColor) {
  const availableColors = COLORS.filter(
    color => color !== previousColor
  )

  return availableColors[
    Math.floor(Math.random() * availableColors.length)
  ]
}

function TypewriterText({
  phrases,
  typingSpeed = 105,
  deletingSpeed = 65,
  pauseDuration = 1700
}) {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  const [color, setColor] = useState(
    COLORS[0]
  )

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex]

    let timeout

    if (!isDeleting) {
      if (displayText.length < currentPhrase.length) {
        timeout = setTimeout(() => {
          setDisplayText(
            currentPhrase.slice(
              0,
              displayText.length + 1
            )
          )
        }, typingSpeed)
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true)
        }, pauseDuration)
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(
            currentPhrase.slice(
              0,
              displayText.length - 1
            )
          )
        }, deletingSpeed)
      } else {
        setIsDeleting(false)

        setPhraseIndex(currentIndex => {
          const nextIndex =
            (currentIndex + 1) % phrases.length

          setColor(previousColor =>
            getRandomColor(previousColor)
          )

          return nextIndex
        })
      }
    }

    return () => clearTimeout(timeout)
  }, [
    displayText,
    isDeleting,
    phraseIndex,
    phrases,
    typingSpeed,
    deletingSpeed,
    pauseDuration
  ])

  return (
    <span
      className="typewriter"
      style={{
        '--typewriter-color': color
      }}
    >
      <span className="typewriter-text">
        {displayText}
      </span>

      <span
        className="typewriter-cursor"
        aria-hidden="true"
      >
        |
      </span>
    </span>
  )
}

export default TypewriterText