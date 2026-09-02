import { useEffect } from 'react'

function ScrollResistance() {
  useEffect(() => {
    function handleWheel(event) {
      // Only affect normal mouse/trackpad wheel scrolling
      if (event.deltaMode !== 0) {
        return
      }

      event.preventDefault()

      const speed = Math.abs(event.deltaY)

      /*
       * Immediate response:
       *
       * Slow scroll  -> almost normal
       * Fast scroll  -> slightly more resistance
       */
      const resistance = Math.max(
        0.60,
        0.88 - speed / 1800
      )

      const nextScroll =
        window.scrollY + event.deltaY * resistance

      const maxScroll =
        document.documentElement.scrollHeight -
        window.innerHeight

      window.scrollTo({
        top: Math.max(
          0,
          Math.min(nextScroll, maxScroll)
        ),
        behavior: 'auto'
      })
    }

    window.addEventListener('wheel', handleWheel, {
      passive: false
    })

    return () => {
      window.removeEventListener('wheel', handleWheel)
    }
  }, [])

  return null
}

export default ScrollResistance