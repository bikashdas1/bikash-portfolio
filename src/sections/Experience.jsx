import { useReveal } from '../hooks/useReveal'

function Experience() {
  const { ref, isVisible } = useReveal()

  return (
    <section id="experience">
      <div
        ref={ref}
        className={`section-content experience-content ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="section-label">
          EXPERIENCE
        </div>

        <div className="experience-header">
          <h2>
            Where I've
            <br />
            been.
          </h2>

          <p>
            Over 5 years of experience building scalable applications,
            working across backend systems, APIs, microservices, and
            modern software architectures.
          </p>
        </div>

        <div className="experience-list">
          <article className="experience-item">
            <div className="experience-meta">
              <span>01</span>
              <span>5+ YEARS</span>
            </div>

            <div className="experience-details">
              <h3>Software Engineer</h3>

              <p className="experience-company">
                Professional Experience
              </p>

              <p>
                Building and maintaining scalable applications with a
                strong focus on backend engineering, clean architecture,
                and reliable software design.
              </p>

              <div className="experience-technologies">
                <span>Java</span>
                <span>Spring Boot</span>
                <span>SQL</span>
                <span>Microservices</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Experience