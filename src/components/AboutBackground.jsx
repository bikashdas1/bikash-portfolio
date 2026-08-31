function AboutBackground({ isVisible }) {
  return (
    <div
      className={`about-background ${
        isVisible ? 'is-visible' : ''
      }`}
      aria-hidden="true"
    >
      <div className="about-orbit orbit-1">
        <span />
        <span />
        <span />
      </div>

      <div className="about-orbit orbit-2">
        <span />
        <span />
        <span />
      </div>

      <div className="about-node node-1" />
      <div className="about-node node-2" />
      <div className="about-node node-3" />
      <div className="about-node node-4" />

      <div className="about-line line-1" />
      <div className="about-line line-2" />
      <div className="about-line line-3" />

      <div className="about-grid" />
    </div>
  )
}

export default AboutBackground