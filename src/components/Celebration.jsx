import { useState } from "react"

function Celebration() {

  const [celebrating, setCelebrating] = useState(false)

  const startCelebration = () => {

    setCelebrating(true)

    setTimeout(() => {
      setCelebrating(false)
    }, 5000)
  }


  return (

    <section
      className="celebration-section"
      id="celebration"
    >

      {/* FIREWORKS */}

      {celebrating && (

        <div className="fireworks">

          <span className="firework firework-1">
            ✦
          </span>

          <span className="firework firework-2">
            ✦
          </span>

          <span className="firework firework-3">
            ✦
          </span>

          <span className="firework firework-4">
            ✦
          </span>

          <span className="firework firework-5">
            ✦
          </span>

          <span className="firework firework-6">
            ✦
          </span>

        </div>

      )}


      {/* CONTENT */}

      <div className="celebration-content">

        <div className="celebration-flag">
          🇵🇰
        </div>


        <p className="eyebrow">
          14 AUGUST 2026
        </p>


        <h2>
          Pakistan Zindabad!
        </h2>


        <p className="celebration-text">
          One nation. One dream.
          <br />
          One beautiful Pakistan. 🇵🇰
        </p>


        <button
          className={
            celebrating
              ? "celebrate-button celebrating"
              : "celebrate-button"
          }
          onClick={startCelebration}
          disabled={celebrating}
        >

          {celebrating
            ? "🎉 Pakistan Zindabad!"
            : "🇵🇰 Celebrate Independence Day"}

        </button>


        {celebrating && (

          <div className="celebration-message">

            <span>
              ✨
            </span>

            <strong>
              Happy Independence Day!
            </strong>

            <span>
              ✨
            </span>

          </div>

        )}

      </div>

    </section>
  )
}


export default Celebration