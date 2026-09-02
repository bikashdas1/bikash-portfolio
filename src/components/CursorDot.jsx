import { useEffect } from 'react'

function CursorDot() {
  useEffect(() => {
    function handleMouseMove(event) {
      document.documentElement.style.setProperty(
        '--cursor-x',
        `${event.clientX}px`
      )

      document.documentElement.style.setProperty(
        '--cursor-y',
        `${event.clientY}px`
      )
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return <div className="cursor-dot" />
}

export default CursorDot