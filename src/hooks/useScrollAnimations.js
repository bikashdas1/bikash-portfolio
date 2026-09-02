import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollAnimations() {
  useEffect(() => {
    const ctx = gsap.context(() => {

      /* =========================================
         HERO
         ========================================= */

      const hero = document.querySelector('#hero')

      if (hero) {
        gsap.to('.hero-text', {
          y: -80,
          opacity: 0.15,
          scale: 0.96,
          ease: 'none',

          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.2
          }
        })

        gsap.to('.terminal', {
          y: -40,
          opacity: 0.25,
          scale: 0.97,
          ease: 'none',

          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.4
          }
        })
      }


      /* =========================================
         SECTIONS
         ========================================= */

      const sections = document.querySelectorAll(
        'main > section:not(#hero)'
      )

      sections.forEach((section) => {

        const content = section.querySelector(
          '.section-content'
        )

        if (!content) return

        /* Main section entrance */

        gsap.fromTo(
          content,
          {
            y: 90,
            opacity: 0,
            scale: 0.97
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            ease: 'none',

            scrollTrigger: {
              trigger: section,
              start: 'top 90%',
              end: 'top 35%',
              scrub: 1.2
            }
          }
        )


        /* Section heading */

        const heading = content.querySelector(
          'h2'
        )

        if (heading) {
          gsap.fromTo(
            heading,
            {
              y: 50,
              opacity: 0
            },
            {
              y: 0,
              opacity: 1,
              ease: 'power2.out',

              scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                end: 'top 45%',
                scrub: 1
              }
            }
          )
        }


        /* Paragraphs */

        const paragraphs = content.querySelectorAll(
          'p'
        )

        if (paragraphs.length) {
          gsap.fromTo(
            paragraphs,
            {
              y: 30,
              opacity: 0
            },
            {
              y: 0,
              opacity: 1,
              stagger: 0.08,
              ease: 'power2.out',

              scrollTrigger: {
                trigger: section,
                start: 'top 75%',
                end: 'top 40%',
                scrub: 1
              }
            }
          )
        }
      })


      /* =========================================
         EXPERIENCE
         ========================================= */

      document
        .querySelectorAll('.experience-item')
        .forEach((item) => {

          gsap.fromTo(
            item,
            {
              x: -50,
              opacity: 0
            },
            {
              x: 0,
              opacity: 1,
              ease: 'power2.out',

              scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                end: 'top 55%',
                scrub: 1
              }
            }
          )
        })


      /* =========================================
         PROJECTS
         ========================================= */

      document
        .querySelectorAll('.project-card')
        .forEach((card, index) => {

          gsap.fromTo(
            card,
            {
              y: 45,
              opacity: 0
            },
            {
              y: 0,
              opacity: 1,
              ease: 'power2.out',

              scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                end: 'top 60%',
                scrub: 1
              }
            }
          )
        })


      /* =========================================
         SKILLS
         ========================================= */

      document
        .querySelectorAll('.skill-group')
        .forEach((group) => {

          gsap.fromTo(
            group,
            {
              y: 40,
              opacity: 0
            },
            {
              y: 0,
              opacity: 1,
              ease: 'power2.out',

              scrollTrigger: {
                trigger: group,
                start: 'top 90%',
                end: 'top 60%',
                scrub: 1
              }
            }
          )
        })


      /* =========================================
         REFRESH
         ========================================= */

      ScrollTrigger.refresh()

    })

    return () => {
      ctx.revert()
    }
  }, [])
}   