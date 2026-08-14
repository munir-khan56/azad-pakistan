import { useRef, useState } from "react"

function MusicPlayer() {

  const audioContextRef = useRef(null)
  const oscillatorRef = useRef(null)

  const [isPlaying, setIsPlaying] = useState(false)

  const playMusic = () => {

    if (isPlaying) {
      stopMusic()
      return
    }

    const AudioContext =
      window.AudioContext || window.webkitAudioContext

    const audioContext = new AudioContext()

    audioContextRef.current = audioContext

    const oscillator = audioContext.createOscillator()

    const gainNode = audioContext.createGain()

    oscillatorRef.current = oscillator

    oscillator.type = "sine"

    oscillator.frequency.value = 440

    gainNode.gain.value = 0.08

    oscillator.connect(gainNode)

    gainNode.connect(audioContext.destination)

    oscillator.start()

    setIsPlaying(true)
  }


  const stopMusic = () => {

    if (oscillatorRef.current) {

      oscillatorRef.current.stop()

      oscillatorRef.current = null
    }

    if (audioContextRef.current) {

      audioContextRef.current.close()

      audioContextRef.current = null
    }

    setIsPlaying(false)
  }


  return (

    <section
      className="music-section"
      id="music"
    >

      <div className="music-card">

        <div className="music-icon">
          🎵
        </div>


        <div className="music-info">

          <p className="eyebrow">
            PAKISTAN
          </p>

          <h2>
            Independence Day Music
          </h2>

          <p>
            Celebrate Pakistan 🇵🇰
          </p>

        </div>


        <button
          className="play-button"
          onClick={playMusic}
        >

          {isPlaying ? "❚❚" : "▶"}

        </button>

      </div>

    </section>

  )
}

export default MusicPlayer