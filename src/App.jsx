import Celebration from "./components/Celebration"
import MemoryWall from "./components/MemoryWall"
import MusicPlayer from "./components/MusicPlayer"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Countdown from "./components/Countdown"
import History from "./components/History"
import Founders from "./components/Founders"
import Places from "./components/Places"
import Quiz from "./components/Quiz"
import Message from "./components/Message"
import Footer from "./components/Footer"

function App() {
  return (
    <>

      <Navbar />

      <main>

        <Hero />

        <Countdown />

        <History />

        <Founders />

        <Places />

        <Quiz />
        <MusicPlayer/>

<MemoryWall />
        <Message />

        <Celebration />

      </main>

      <Footer />
      

    </>
  )
}

export default App