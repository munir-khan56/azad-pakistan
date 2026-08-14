import { useEffect, useState } from "react"

const navItems = [
  {
    name: "Home",
    target: "home"
  },
  {
    name: "History",
    target: "history"
  },
  {
    name: "Founders",
    target: "founders"
  },
  {
    name: "Places",
    target: "places"
  },
  {
    name: "Quiz",
    target: "quiz"
  },
  {
    name: "Music",
    target: "music"
  }
]


function Navbar() {

  const [menuOpen, setMenuOpen] =
    useState(false)

  const [activeSection, setActiveSection] =
    useState("home")


  /* =========================
     SCROLL TO SECTION
  ========================= */

  const scrollToSection = (target) => {

    const section =
      document.getElementById(target)

    if (section) {

      section.scrollIntoView({
        behavior: "smooth"
      })

    }

    setMenuOpen(false)
  }


  /* =========================
     ACTIVE SECTION
  ========================= */

  useEffect(() => {

    const handleScroll = () => {

      const scrollPosition =
        window.scrollY + 150


      for (const item of navItems) {

        const section =
          document.getElementById(
            item.target
          )

        if (!section) {
          continue
        }


        const sectionTop =
          section.offsetTop

        const sectionBottom =
          sectionTop +
          section.offsetHeight


        if (
          scrollPosition >= sectionTop &&
          scrollPosition < sectionBottom
        ) {

          setActiveSection(
            item.target
          )

          break
        }

      }

    }


    window.addEventListener(
      "scroll",
      handleScroll
    )


    handleScroll()


    return () => {

      window.removeEventListener(
        "scroll",
        handleScroll
      )

    }

  }, [])


  /* =========================
     CLOSE MENU ON RESIZE
  ========================= */

  useEffect(() => {

    const handleResize = () => {

      if (window.innerWidth > 768) {

        setMenuOpen(false)

      }

    }


    window.addEventListener(
      "resize",
      handleResize
    )


    return () => {

      window.removeEventListener(
        "resize",
        handleResize
      )

    }

  }, [])


  return (

    <header className="navbar">

      <div className="navbar-container">


        {/* LOGO */}

        <button
          className="navbar-logo"
          onClick={() =>
            scrollToSection("home")
          }
        >

          <span className="logo-flag">
            🇵🇰
          </span>

          <span>
            Pakistan
          </span>

        </button>


        {/* DESKTOP NAV */}

        <nav className="desktop-nav">

          {navItems.map((item) => (

            <button
              key={item.target}
              className={
                activeSection === item.target
                  ? "nav-link active"
                  : "nav-link"
              }
              onClick={() =>
                scrollToSection(
                  item.target
                )
              }
            >
              {item.name}
            </button>

          ))}

        </nav>


        {/* MOBILE BUTTON */}

        <button
          className={
            menuOpen
              ? "hamburger open"
              : "hamburger"
          }
          onClick={() =>
            setMenuOpen(
              (previous) =>
                !previous
            )
          }
          aria-label="Toggle navigation"
        >

          <span></span>
          <span></span>
          <span></span>

        </button>


      </div>


      {/* MOBILE MENU */}

      {menuOpen && (

        <nav className="mobile-nav">

          {navItems.map((item) => (

            <button
              key={item.target}
              className={
                activeSection === item.target
                  ? "mobile-nav-link active"
                  : "mobile-nav-link"
              }
              onClick={() =>
                scrollToSection(
                  item.target
                )
              }
            >

              {item.name}

            </button>

          ))}

        </nav>

      )}

    </header>
  )
}


export default Navbar