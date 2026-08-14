import { useState } from "react"

const founders = [
  {
    id: 1,
    name: "Quaid-e-Azam Muhammad Ali Jinnah",
    shortName: "Quaid-e-Azam",
    role: "Founder of Pakistan",
    years: "1876 – 1948",
    emoji: "🇵🇰",
    description:
      "Muhammad Ali Jinnah was the founder of Pakistan and the first Governor-General of the country. His leadership and political struggle played a central role in the creation of Pakistan.",
    contribution:
      "He led the political struggle for a separate homeland for Muslims of the Indian subcontinent and became the first Governor-General of Pakistan."
  },

  {
    id: 2,
    name: "Allama Muhammad Iqbal",
    shortName: "Allama Iqbal",
    role: "Poet & Philosopher",
    years: "1877 – 1938",
    emoji: "📖",
    description:
      "Allama Iqbal was a renowned poet, philosopher and thinker whose ideas inspired Muslims of the subcontinent.",
    contribution:
      "His philosophical ideas and vision for a separate political future for Muslims greatly influenced the Pakistan Movement."
  },

  {
    id: 3,
    name: "Liaquat Ali Khan",
    shortName: "Liaquat Ali Khan",
    role: "First Prime Minister",
    years: "1895 – 1951",
    emoji: "🏛️",
    description:
      "Liaquat Ali Khan was one of the leading figures of the Pakistan Movement and became Pakistan's first Prime Minister.",
    contribution:
      "He worked closely with Quaid-e-Azam during the Pakistan Movement and played an important role in establishing the new state."
  },

  {
    id: 4,
    name: "Fatima Jinnah",
    shortName: "Fatima Jinnah",
    role: "Mother of the Nation",
    years: "1893 – 1967",
    emoji: "🌸",
    description:
      "Fatima Jinnah was a prominent political figure and the sister of Quaid-e-Azam Muhammad Ali Jinnah.",
    contribution:
      "She supported her brother throughout the Pakistan Movement and remained an important voice for democracy and the rights of the people."
  }
]


function Founders() {

  const [selectedFounder, setSelectedFounder] =
    useState(null)


  return (

    <section
      className="founders-section"
      id="founders"
    >

      {/* HEADING */}

      <div className="section-heading">

        <p className="eyebrow">
          OUR NATIONAL HEROES
        </p>

        <h2>
          The People Behind the Dream 🇵🇰
        </h2>

        <p>
          Meet some of the remarkable people
          whose vision, leadership and struggle
          shaped Pakistan.
        </p>

      </div>


      {/* CARDS */}

      <div className="founders-grid">

        {founders.map((founder) => (

          <article
            className="founder-card"
            key={founder.id}
            onClick={() =>
              setSelectedFounder(founder)
            }
          >

            <div className="founder-avatar">
              {founder.emoji}
            </div>


            <span className="founder-role">
              {founder.role}
            </span>


            <h3>
              {founder.shortName}
            </h3>


            <p>
              {founder.years}
            </p>


            <button
              className="founder-button"
              onClick={(e) => {
                e.stopPropagation()

                setSelectedFounder(founder)
              }}
            >
              Read Story →
            </button>

          </article>

        ))}

      </div>


      {/* MODAL */}

      {selectedFounder && (

        <div
          className="founder-modal-overlay"
          onClick={() =>
            setSelectedFounder(null)
          }
        >

          <div
            className="founder-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <button
              className="founder-close"
              onClick={() =>
                setSelectedFounder(null)
              }
            >
              ✕
            </button>


            <div className="founder-modal-avatar">
              {selectedFounder.emoji}
            </div>


            <span className="founder-role">
              {selectedFounder.role}
            </span>


            <h2>
              {selectedFounder.name}
            </h2>


            <p className="founder-years">
              {selectedFounder.years}
            </p>


            <div className="founder-story">

              <h3>
                About
              </h3>

              <p>
                {selectedFounder.description}
              </p>

            </div>


            <div className="founder-story">

              <h3>
                Contribution
              </h3>

              <p>
                {selectedFounder.contribution}
              </p>

            </div>


            <button
              className="founder-done"
              onClick={() =>
                setSelectedFounder(null)
              }
            >
              Close
            </button>

          </div>

        </div>

      )}

    </section>
  )
}


export default Founders