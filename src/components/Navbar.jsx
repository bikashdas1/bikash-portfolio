function Navbar({ theme, onToggleTheme }) {
  return (
    <nav className="navbar">

      <div className="navbar-links">
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </div>

      <div className="navbar-actions">
        <button
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={`Switch to ${
            theme === 'light' ? 'dark' : 'light'
          } mode`}
        >
          {theme === 'light' ? '☾' : '☀'}
        </button>

        <a
          href="#contact"
          className="navbar-contact"
        >
          Let's talk
        </a>
      </div>

    </nav>
  )
}

export default Navbar