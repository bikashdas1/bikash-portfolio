import { useEffect, useRef } from 'react'

function ScrollParticles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')

    let width = 0
    let height = 0

    let particles = []

    let scrollVelocity = 0
    let targetVelocity = 0
    let lastScrollY = window.scrollY
    let lastTime = performance.now()

    const particleCount = 65

    function resize() {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)

      width = window.innerWidth
      height = window.innerHeight

      canvas.width = width * pixelRatio
      canvas.height = height * pixelRatio

      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`

      context.setTransform(
        pixelRatio,
        0,
        0,
        pixelRatio,
        0,
        0
      )
    }

    function createParticle(initial = false) {
      return {
        x: Math.random() * width,
        y: initial
          ? Math.random() * height
          : -Math.random() * 100,

        size: Math.random() * 2.5 + 1,
        speed: Math.random() * 0.7 + 0.25,
        opacity: Math.random() * 0.45 + 0.15
      }
    }

    function createParticles() {
      particles = []

      for (let i = 0; i < particleCount; i++) {
        particles.push(createParticle(true))
      }
    }

    function handleScroll() {
      const currentScrollY = window.scrollY
      const difference = currentScrollY - lastScrollY

      targetVelocity = Math.max(
        -15,
        Math.min(15, difference)
      )

      lastScrollY = currentScrollY
    }

    function animate(time) {
      const deltaTime = Math.min(
        time - lastTime,
        32
      )

      lastTime = time

      context.clearRect(0, 0, width, height)

      scrollVelocity +=
        (targetVelocity - scrollVelocity) * 0.08

      targetVelocity *= 0.92

      const scrollBoost =
        Math.abs(scrollVelocity) * 0.8

      const direction =
        scrollVelocity >= 0 ? 1 : -1

      particles.forEach((particle) => {
        const movement =
          (particle.speed + scrollBoost) *
          direction *
          (deltaTime / 16)

        particle.y += movement

        /*
         * Continuous vertical wrapping.
         */
        if (direction > 0 && particle.y > height + 20) {
          particle.y = -20
          particle.x = Math.random() * width
        }

        if (direction < 0 && particle.y < -20) {
          particle.y = height + 20
          particle.x = Math.random() * width
        }

        const rootStyle =
          getComputedStyle(document.documentElement)

        const particleColor =
          rootStyle.getPropertyValue('--particle-color')

        context.beginPath()

        context.arc(
          particle.x,
          particle.y,
          particle.size,
          0,
          Math.PI * 2
        )

        context.fillStyle = particleColor
        context.globalAlpha = particle.opacity

        context.fill()
      })

      context.globalAlpha = 1

      requestAnimationFrame(animate)
    }

    resize()
    createParticles()

    window.addEventListener('resize', resize)
    window.addEventListener('scroll', handleScroll, {
      passive: true
    })

    requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="scroll-particles"
      aria-hidden="true"
    />
  )
}

export default ScrollParticles