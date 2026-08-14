import { useEffect, useState } from "react"

function MemoryWall() {

  const [name, setName] = useState("")
  const [city, setCity] = useState("")
  const [place, setPlace] = useState("")
  const [message, setMessage] = useState("")

  const [memories, setMemories] = useState(() => {

    const savedMemories =
      localStorage.getItem("pakistanMemories")

    return savedMemories
      ? JSON.parse(savedMemories)
      : []

  })


  // Save memories whenever memories changes

  useEffect(() => {

    localStorage.setItem(
      "pakistanMemories",
      JSON.stringify(memories)
    )

  }, [memories])


  const handleSubmit = (e) => {

    e.preventDefault()


    if (
      name.trim() === "" ||
      city.trim() === "" ||
      message.trim() === ""
    ) {

      alert(
        "Please fill in Name, City and Message."
      )

      return
    }


    const newMemory = {

      id: Date.now(),

      name: name.trim(),

      city: city.trim(),

      place: place.trim(),

      message: message.trim()

    }


    setMemories([
      ...memories,
      newMemory
    ])


    // Clear form

    setName("")
    setCity("")
    setPlace("")
    setMessage("")
  }


  const deleteMemory = (id) => {

    const updatedMemories =
      memories.filter(
        (memory) => memory.id !== id
      )

    setMemories(updatedMemories)
  }


  return (

    <section
      className="memory-section"
      id="memories"
    >

      <div className="section-heading">

        <p className="eyebrow">
          YOUR VOICE
        </p>

        <h2>
          Share Your Pakistan 🇵🇰
        </h2>

        <p>
          Tell us what Pakistan means to you.
        </p>

      </div>


      {/* FORM */}

      <form
        className="memory-form"
        onSubmit={handleSubmit}
      >

        <div className="form-group">

          <label>
            Your Name
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            placeholder="Enter your name"
          />

        </div>


        <div className="form-group">

          <label>
            Your City
          </label>

          <input
            type="text"
            value={city}
            onChange={(e) =>
              setCity(e.target.value)
            }
            placeholder="e.g. Peshawar"
          />

        </div>


        <div className="form-group">

          <label>
            Favourite Place
          </label>

          <input
            type="text"
            value={place}
            onChange={(e) =>
              setPlace(e.target.value)
            }
            placeholder="e.g. Hunza"
          />

        </div>


        <div className="form-group">

          <label>
            Your Message
          </label>

          <textarea
            value={message}
            onChange={(e) =>
              setMessage(e.target.value)
            }
            placeholder="Pakistan means..."
            rows="4"
          />

        </div>


        <button
          type="submit"
          className="memory-submit"
        >
          Post My Message 🇵🇰
        </button>

      </form>


      {/* MEMORY CARDS */}

      <div className="memory-grid">

        {memories.map((memory) => (

          <div
            className="memory-card"
            key={memory.id}
          >

            <div className="memory-card-top">

              <div>

                <h3>
                  🇵🇰 {memory.name}
                </h3>

                <span>
                  📍 {memory.city}
                </span>

              </div>

            </div>


            {memory.place && (

              <p className="memory-place">
                ❤️ Favourite: {memory.place}
              </p>

            )}


            <p className="memory-message">
              "{memory.message}"
            </p>


            <button
              className="delete-memory"
              onClick={() =>
                deleteMemory(memory.id)
              }
            >
              Delete
            </button>

          </div>

        ))}

      </div>


      {memories.length === 0 && (

        <p className="empty-memory">
          Be the first person to share a message 🇵🇰
        </p>

      )}

    </section>

  )
}

export default MemoryWall