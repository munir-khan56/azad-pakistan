import { useState } from "react"

function Hero() {

  const [celebrating, setCelebrating] = useState(false)

  const toggleCelebration = () => {
    setCelebrating(!celebrating)
  }

  return (
    <section
      className={`hero-section ${
        celebrating ? "celebration-mode" : ""
      }`}
      id="home"
    >

      {/* Celebration particles */}

      {celebrating && (

        <div className="celebration-particles">

          <span>✦</span>
          <span>✧</span>
          <span>★</span>
          <span>✦</span>
          <span>✧</span>
          <span>★</span>
          <span>✦</span>
          <span>★</span>
          <span>✧</span>
          <span>✦</span>
          <span>★</span>
          <span>✧</span>

        </div>

      )}


      {/* Main content */}

      <div className="hero-content">

        <p className="eyebrow">
          14 AUGUST 2026
        </p>


        <h1>
          Pakistan
          <span>
            Zindabad 🇵🇰
          </span>
        </h1>


        {celebrating ? (

          <p className="celebration-message">
            🎆 Happy Independence Day, Pakistan!
            <br />
            May our beautiful country continue to shine.
          </p>

        ) : (

          <p className="hero-description">
            Celebrating the spirit, history and
            beautiful journey of our beloved homeland.
          </p>

        )}


        {/* ACTION BUTTON */}

        <button
          className="celebrate-button"
          onClick={toggleCelebration}
        >

          {celebrating
            ? "Stop Celebration ✕"
            : "Celebrate Pakistan 🇵🇰"}

        </button>


        {/* Quick navigation */}

        <div className="hero-actions">

          <a href="#history">
            Explore Our History ↓
          </a>

          <a href="#places">
            Discover Pakistan ↓
          </a>

        </div>

      </div>


      {/* Pakistan Flag */}

      <div className="hero-flag">

        <div className="flag">

          <div className="flag-white"></div>

          <div className="flag-green">

            <div className="crescent">
              ☾
            </div>

            <div className="star">
              ★
            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Hero