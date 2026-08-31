function WandCursor({ enabled }) {
  if (!enabled) {
    return null
  }

  return (
    <div className="wand-cursor" aria-hidden="true">
      <svg
        className="wand"
        viewBox="0 0 160 40"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          className="wand-tip-glow"
          cx="8"
          cy="20"
          r="7"
        />

        <path
          d="M 5 20
             C 25 18, 45 15, 65 14
             C 85 13, 105 12, 125 10"
          className="wand-shaft"
        />

        <path
          d="M 62 14
             C 75 10, 95 8, 120 10
             C 133 11, 143 15, 152 20
             C 143 25, 133 29, 120 30
             C 95 32, 75 27, 62 26
             Z"
          className="wand-handle"
        />

        <path
          d="M 76 12 L 82 28
             M 91 10 L 96 30
             M 107 10 L 111 30
             M 123 11 L 126 29"
          className="wand-detail"
        />

        <path
          d="M 8 20
             C 35 17, 55 15, 75 15
             C 95 15, 115 14, 137 18"
          className="wand-core"
        />
      </svg>

      <span className="wand-spark spark-one">✦</span>
      <span className="wand-spark spark-two">·</span>
      <span className="wand-spark spark-three">✧</span>
    </div>
  )
}

export default WandCursor