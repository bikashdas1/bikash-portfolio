import { useReveal } from '../hooks/useReveal'
import './Contact.css'

function Contact() {
  const { ref, isVisible } = useReveal()

  const email = 'bikashdas.connect@gmail.com'

  const sendMessage = () => {
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <section id="contact">
      <div
        ref={ref}
        className={`section-content contact-content ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="section-label">05 / CONTACT</div>

        <div className="contact-main">
          <div className="contact-heading">
            <h2>
              Let's build
              <br />
              something.
            </h2>

            <p>
              Have an idea, a project, or just want to connect?
              <br />
              Feel free to reach out.
            </p>
          </div>

          <button
            className="contact-message-button"
            onClick={sendMessage}
          >
            <span>Send a message</span>
            <span className="contact-arrow">↗</span>
          </button>
        </div>

        <div className="contact-footer">
          <div className="contact-email">
            <span className="contact-meta">EMAIL</span>
            <span>{email}</span>
          </div>

          <div className="contact-socials">

            <a
                href="https://github.com/bikashdas1"
                target="_blank"
                rel="noopener noreferrer"
                className="social-button github"
                aria-label="GitHub"
            >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    fill="currentColor"
                    d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.06 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.77.11 3.06.73.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.08.78 2.18v3.23c0 .3.21.66.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
                />
                </svg>
                <span>GitHub</span>
            </a>

            <a
                href="https://www.linkedin.com/in/bikashdas1"
                target="_blank"
                rel="noopener noreferrer"
                className="social-button linkedin"
                aria-label="LinkedIn"
            >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    fill="currentColor"
                    d="M20.45 20.45h-3.56v-5.58c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.95v5.67H9.35V8.99h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.61 0 4.28 2.37 4.28 5.45v6.3ZM5.33 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM3.55 20.45h3.56V8.99H3.55v11.46ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z"
                />
                </svg>
                <span>LinkedIn</span>
            </a>

            <a
                href="https://www.instagram.com/THE_BIKASH_DAS/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-button instagram"
                aria-label="Instagram"
            >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                    ry="5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                />
                <circle
                    cx="12"
                    cy="12"
                    r="4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                />
                <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
                </svg>
                <span>Instagram</span>
            </a>

            </div>
        </div>
      </div>
    </section>
  )
}

export default Contact