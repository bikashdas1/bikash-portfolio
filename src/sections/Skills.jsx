import { useReveal } from '../hooks/useReveal'

function Skills() {
  const { ref, isVisible } = useReveal()

  const skillGroups = [
    {
      title: 'Backend',
      skills: [
        'Java',
        'Spring Boot',
        'REST APIs',
        'Microservices',
        'Multithreading'
      ]
    },
    {
      title: 'Frontend',
      skills: [
        'React',
        'JavaScript',
        'HTML',
        'CSS'
      ]
    },
    {
      title: 'Database',
      skills: [
        'SQL',
        'Relational Databases',
        'Database Design'
      ]
    },
    {
      title: 'System Design',
      skills: [
        'Low-Level Design',
        'High-Level Design',
        'Distributed Systems',
        'Design Patterns',
        'OOP'
      ]
    },
    {
      title: 'Engineering',
      skills: [
        'Clean Code',
        'SOLID',
        'API Design',
        'Concurrency',
        'Git'
      ]
    }
  ]

  return (
    <section id="skills">
      <div
        ref={ref}
        className={`section-content skills-content ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="section-label">
          SKILLS
        </div>

        <div className="skills-header">
          <h2>
            Tools of
            <br />
            the trade.
          </h2>

          <p>
            Technologies and engineering concepts I use to
            design, build, and maintain software.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div
              className="skill-group"
              key={group.title}
            >
              <h3>{group.title}</h3>

              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span
                    className="skill-item"
                    key={skill}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills