import { useState } from "react"

const places = [
  {
    id: 1,
    name: "Hunza Valley",
    region: "Gilgit-Baltistan",
    emoji: "🏔️",
    tagline: "Where the mountains touch the sky",
    description:
      "Hunza is one of Pakistan's most spectacular mountain valleys, famous for dramatic peaks, peaceful villages and breathtaking landscapes.",
    highlights: [
      "Attabad Lake",
      "Baltit Fort",
      "Passu Cones",
      "Khunjerab Pass"
    ],
    bestTime: "April – October"
  },

  {
    id: 2,
    name: "Skardu",
    region: "Gilgit-Baltistan",
    emoji: "🏔️",
    tagline: "Gateway to the great mountains",
    description:
      "Skardu is surrounded by some of the world's highest peaks and offers spectacular lakes, valleys, deserts and mountain landscapes.",
    highlights: [
      "Shangrila Resort",
      "Upper Kachura Lake",
      "Deosai Plains",
      "Shigar Fort"
    ],
    bestTime: "April – October"
  },

  {
    id: 3,
    name: "Swat Valley",
    region: "Khyber Pakhtunkhwa",
    emoji: "🌲",
    tagline: "The Switzerland of Pakistan",
    description:
      "Swat is known for lush green mountains, rivers, forests and beautiful valleys surrounded by the Hindu Kush mountain range.",
    highlights: [
      "Malam Jabba",
      "Mingora",
      "Kalam",
      "Mahodand Lake"
    ],
    bestTime: "March – October"
  },

  {
    id: 4,
    name: "Naran & Kaghan",
    region: "Khyber Pakhtunkhwa",
    emoji: "🏞️",
    tagline: "Lakes, rivers and alpine valleys",
    description:
      "The Kaghan Valley is famous for its spectacular scenery, clear lakes, rushing rivers and beautiful mountain landscapes.",
    highlights: [
      "Lake Saif-ul-Malook",
      "Lulusar Lake",
      "Babusar Pass",
      "Naran"
    ],
    bestTime: "May – September"
  },

  {
    id: 5,
    name: "Lahore",
    region: "Punjab",
    emoji: "🏛️",
    tagline: "The heart of culture and history",
    description:
      "Lahore is one of Pakistan's major cultural centers, known for historic architecture, food, gardens and vibrant city life.",
    highlights: [
      "Badshahi Mosque",
      "Lahore Fort",
      "Minar-e-Pakistan",
      "Walled City"
    ],
    bestTime: "October – March"
  }
]


function Places() {

  const [selectedPlace, setSelectedPlace] =
    useState(places[0])


  return (

    <section
      className="places-section"
      id="places"
    >

      {/* HEADING */}

      <div className="section-heading">

        <p className="eyebrow">
          DISCOVER PAKISTAN
        </p>

        <h2>
          Explore Our Beautiful Land 🇵🇰
        </h2>

        <p>
          From the world's highest mountains
          to historic cities, discover some of
          Pakistan's most beautiful destinations.
        </p>

      </div>


      {/* PLACE SELECTOR */}

      <div className="places-selector">

        {places.map((place) => (

          <button
            key={place.id}
            className={
              selectedPlace.id === place.id
                ? "place-tab active"
                : "place-tab"
            }
            onClick={() =>
              setSelectedPlace(place)
            }
          >

            <span>
              {place.emoji}
            </span>

            {place.name}

          </button>

        ))}

      </div>


      {/* MAIN DESTINATION */}

      <div className="place-detail">

        <div className="place-visual">

          <span className="place-big-emoji">
            {selectedPlace.emoji}
          </span>

          <span className="place-region">
            {selectedPlace.region}
          </span>

        </div>


        <div className="place-content">

          <p className="eyebrow">
            {selectedPlace.region}
          </p>

          <h3>
            {selectedPlace.name}
          </h3>

          <h4>
            {selectedPlace.tagline}
          </h4>

          <p className="place-description">
            {selectedPlace.description}
          </p>


          {/* HIGHLIGHTS */}

          <div className="place-highlights">

            <strong>
              Places to explore
            </strong>

            <div className="highlight-list">

              {selectedPlace.highlights.map(
                (highlight) => (

                  <span key={highlight}>
                    ✓ {highlight}
                  </span>

                )
              )}

            </div>

          </div>


          {/* BEST TIME */}

          <div className="place-info">

            <div>

              <span>
                🗓️
              </span>

              <div>

                <small>
                  Best time to visit
                </small>

                <strong>
                  {selectedPlace.bestTime}
                </strong>

              </div>

            </div>


            <button
              className="place-explore-button"
              onClick={() => {

                alert(
                  `Explore ${selectedPlace.name} 🇵🇰`
                )

              }}
            >
              Explore {selectedPlace.name} →
            </button>

          </div>

        </div>

      </div>


      {/* DESTINATION COUNT */}

      <div className="places-footer">

        <span>
          Showing destination{" "}
          <strong>
            {places.findIndex(
              (place) =>
                place.id === selectedPlace.id
            ) + 1}
          </strong>{" "}
          of{" "}
          <strong>
            {places.length}
          </strong>
        </span>

        <span>
          Pakistan 🇵🇰
        </span>

      </div>

    </section>
  )
}


export default Places