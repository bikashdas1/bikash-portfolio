import { useReveal } from '../hooks/useReveal'

function Projects() {
  const { ref, isVisible } = useReveal()

  const projects = [
    {
      number: '01',
      title: 'Ticket Booking System',
      description:
        'A low-level design of a movie ticket booking platform focused on theatres, shows, seats, bookings, and concurrent seat reservations.',
      technologies: [
        'Java',
        'OOP',
        'Concurrency',
        'System Design'
      ]
    },
    {
      number: '02',
      title: 'Splitwise',
      description:
        'An expense-sharing system designed around clean domain modelling, balance calculation, and extensible settlement logic.',
      technologies: [
        'Java',
        'OOP',
        'Design Patterns'
      ]
    },
    {
      number: '03',
      title: 'More Coming Soon',
      description:
        'More engineering projects exploring backend systems, distributed architectures, and frontend development.',
      technologies: [
        'Backend',
        'React',
        'System Design'
      ]
    }
  ]

  return (
    <section id="projects">
      <div
        ref={ref}
        className={`section-content projects-content ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="section-label">
          PROJECTS
        </div>

        <div className="projects-header">
          <h2>
            Things I've
            <br />
            built.
          </h2>

          <p>
            A selection of projects where I explore software
            engineering, system design, and building scalable
            applications.
          </p>
        </div>

        <div className="projects-list">
          {projects.map((project) => (
            <article
              className="project-card"
              key={project.number}
            >
              <span className="project-number">
                {project.number}
              </span>

              <div className="project-info">
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <span className="project-arrow">
                ↗
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects