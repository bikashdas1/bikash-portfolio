import { useReveal } from '../hooks/useReveal'
import AboutBackground from '../components/AboutBackground'
import './About.css'

function About() {
  const { ref, isVisible } = useReveal()

  return (
    <section id="about">
      <div
        ref={ref}
        className={`section-content about-content ${
          isVisible ? 'is-visible' : ''
        }`}
      >

        <div className="about-header">
          <p className="section-eyebrow">
            01 / ABOUT
          </p>

          <h2>
            Building with
            <br />
            curiosity.
          </h2>
        </div>

        <div className="about-description">
          <p>
            I am an enthusiastic software engineer with
            over 5 years of experience building scalable
            applications and solving complex engineering
            problems.
          </p>

          <p>
            I enjoy working across the stack, but I am
            particularly interested in backend engineering,
            system design, distributed systems, and building
            software that remains reliable as it grows.
          </p>
        </div>

        {/* Interactive details */}
        <div className="about-details">

          <div className="about-detail">
            <div className="detail-header">
              <span className="detail-number">01</span>

              <h3>Education</h3>

              <span className="detail-arrow">↗</span>
            </div>

            <div className="detail-content">
              <p>Electronics & Telecommunication Enginnering</p>

              <span>
                Bachelor's Degree From{' '}
                <a
                    href="https://aec.ac.in"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Assam Engineering College
                </a>
                </span>
            </div>
          </div>

          <div className="about-detail">
            <div className="detail-header">
              <span className="detail-number">02</span>

              <h3>Location</h3>

              <span className="detail-arrow">↗</span>
            </div>

            <div className="detail-content">
              <p>Bangalore, India</p>

              <span>
                Open to interesting opportunities
              </span>
            </div>
          </div>

          <div className="about-detail">
            <div className="detail-header">
              <span className="detail-number">03</span>

              <h3>Hobbies</h3>

              <span className="detail-arrow">↗</span>
            </div>

            <div className="detail-content">
              <p>Where do I even begin...</p>

            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default About