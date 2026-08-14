import { useEffect, useState } from "react"

function Countdown() {

  const calculateTime = () => {

    // Pakistan Independence Day:
    // August 14, 2026 - 12:00 AM Pakistan Time
    //
    // Pakistan = UTC + 5
    // So midnight in Pakistan = August 13, 2026 at 19:00 UTC

    const target = Date.UTC(
      2026,
      7,
      13,
      19,
      0,
      0
    )

    const now = Date.now()

    const difference = target - now

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
      }
    }

    return {
      days: Math.floor(
        difference / (1000 * 60 * 60 * 24)
      ),

      hours: Math.floor(
        (difference / (1000 * 60 * 60)) % 24
      ),

      minutes: Math.floor(
        (difference / (1000 * 60)) % 60
      ),

      seconds: Math.floor(
        (difference / 1000) % 60
      )
    }
  }


  const [time, setTime] = useState(
    calculateTime()
  )


  useEffect(() => {

    const timer = setInterval(() => {
      setTime(calculateTime())
    }, 1000)

    return () => {
      clearInterval(timer)
    }

  }, [])


  return (
    <section className="countdown-section">

      <p className="eyebrow">
        COUNTDOWN TO INDEPENDENCE DAY
      </p>

      <h2>
        Pakistan Zindabad 🇵🇰
      </h2>

      <div className="countdown">

        <div>
          <strong>{time.days}</strong>
          <span>Days</span>
        </div>

        <div>
          <strong>{time.hours}</strong>
          <span>Hours</span>
        </div>

        <div>
          <strong>{time.minutes}</strong>
          <span>Minutes</span>
        </div>

        <div>
          <strong>{time.seconds}</strong>
          <span>Seconds</span>
        </div>

      </div>

    </section>
  )
}

export default Countdown