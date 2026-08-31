import { useEffect } from 'react'

function CursorLight() {
  useEffect(() => {
    function handlePointerMove(event) {
      document.documentElement.style.setProperty(
        '--cursor-x',
        `${event.clientX}px`
      )

      document.documentElement.style.setProperty(
        '--cursor-y',
        `${event.clientY}px`
      )
    }

    window.addEventListener('pointermove', handlePointerMove)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
    }
  }, [])

  return <div className="cursor-light" aria-hidden="true" />
}

export default CursorLight