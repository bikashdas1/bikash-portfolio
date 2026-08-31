import { useReveal } from '../hooks/useReveal'

function Contact() {
  const { ref, isVisible } = useReveal()

  return (
    <section id="contact">
      <div
        ref={ref}
        className={`section-content contact-content ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="section-label">
          GET IN TOUCH
        </div>

        <h2>
          Let's build something
          <br />
          meaningful.
        </h2>

        <p>
          Have an interesting problem, a project worth discussing,
          or simply want to talk about software engineering?
        </p>

        <div className="contact-actions">
          <a
            href="mailto:your-email@example.com"
            className="hero-button"
          >
            Send me a message
          </a>
        </div>

        <div className="contact-links">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact