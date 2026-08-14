import { useState } from "react"

function Message() {

  const [name, setName] = useState("")

  const [message, setMessage] = useState("")

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {

    e.preventDefault()

    if (
      name.trim() &&
      message.trim()
    ) {
      setSubmitted(true)
    }
  }

  return (
    <section className="message-section">

      <div className="section-heading">

        <p className="eyebrow">
          YOUR VOICE
        </p>

        <h2>
          What Does Pakistan Mean to You?
        </h2>

      </div>

      {!submitted ? (

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />

          <textarea
            placeholder="Write your message..."
            value={message}
            onChange={(e) =>
              setMessage(e.target.value)
            }
          />

          <button type="submit">
            Share My Message 🇵🇰
          </button>

        </form>

      ) : (

        <div className="success-message">

          <h3>
            Thank you, {name}! 🇵🇰
          </h3>

          <p>
            "{message}"
          </p>

          <button
            onClick={() =>
              setSubmitted(false)
            }
          >
            Write Another
          </button>

        </div>

      )}

    </section>
  )
}

export default Message