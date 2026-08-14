import { useState } from "react"

const events = [
  {
    year: "1930",
    title: "Allahabad Address",
    location: "Allahabad",
    icon: "💡",
    description:
      "Allama Muhammad Iqbal presented his vision of a consolidated Muslim state in the northwestern regions of the Indian subcontinent.",
    importance:
      "The idea became an important intellectual foundation for the future Pakistan Movement."
  },

  {
    year: "1940",
    title: "Lahore Resolution",
    location: "Lahore",
    icon: "📜",
    description:
      "On 23 March 1940, the All-India Muslim League adopted the Lahore Resolution at Minto Park in Lahore.",
    importance:
      "The resolution became a major political milestone in the demand for a separate homeland for Muslims."
  },

  {
    year: "1946",
    title: "Historic Elections",
    location: "British India",
    icon: "🗳️",
    description:
      "The Muslim League achieved major electoral success in the Muslim constituencies of British India.",
    importance:
      "The results demonstrated significant support for the Muslim League and strengthened its position in negotiations."
  },

  {
    year: "1947",
    title: "Pakistan Becomes Independent",
    location: "Pakistan",
    icon: "🇵🇰",
    description:
      "Pakistan emerged as an independent country on 14 August 1947.",
    importance:
      "A new nation was born after years of political struggle and sacrifice."
  },

  {
    year: "1948",
    title: "A New Beginning",
    location: "Pakistan",
    icon: "🌱",
    description:
      "Pakistan began building its institutions and establishing itself as a new independent state.",
    importance:
      "The early years focused on strengthening the new country and laying the foundations for its future."
  }
]


function History() {

  const [selectedEvent, setSelectedEvent] =
    useState(events[3])


  return (

    <section
      className="history-section"
      id="history"
    >

      {/* HEADING */}

      <div className="section-heading">

        <p className="eyebrow">
          OUR JOURNEY
        </p>

        <h2>
          The Road to Pakistan 🇵🇰
        </h2>

        <p>
          Explore some of the important
          milestones that shaped the journey
          towards independence.
        </p>

      </div>


      {/* TIMELINE */}

      <div className="history-timeline">

        {events.map((event, index) => (

          <button
            key={event.year}
            className={
              selectedEvent.year === event.year
                ? "timeline-item selected"
                : "timeline-item"
            }
            onClick={() =>
              setSelectedEvent(event)
            }
          >

            <span className="timeline-year">
              {event.year}
            </span>

            <span className="timeline-dot">
              {event.icon}
            </span>

            <span className="timeline-title">
              {event.title}
            </span>

          </button>

        ))}

      </div>


      {/* EVENT DETAIL */}

      <div className="history-detail">

        <div className="history-detail-icon">
          {selectedEvent.icon}
        </div>


        <div className="history-detail-content">

          <span className="history-location">
            {selectedEvent.location}
          </span>

          <h3>
            {selectedEvent.title}
          </h3>

          <p>
            {selectedEvent.description}
          </p>


          <div className="history-importance">

            <strong>
              Why it mattered
            </strong>

            <span>
              {selectedEvent.importance}
            </span>

          </div>

        </div>

      </div>


      {/* QUICK STATS */}

      <div className="history-stats">

        <div>
          <strong>
            1940
          </strong>

          <span>
            Lahore Resolution
          </span>
        </div>


        <div>
          <strong>
            1947
          </strong>

          <span>
            Independence
          </span>
        </div>


        <div>
          <strong>
            14 Aug
          </strong>

          <span>
            Independence Day
          </span>
        </div>

      </div>

    </section>
  )
}


export default History