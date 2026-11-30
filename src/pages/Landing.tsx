import Header from "../components/Header"
import Hero from "../components/Hero"
import Mission from "../components/Mission"
import Curated from "../components/Curated"
import Access from "../components/Access"
import Carousel from "../components/Carousel"
import Exhibition from "../components/Exhibition"
import Impact from "../components/Impact"
import News from "../components/News"
import Support from "../components/Support"
import Footer from "../components/Footer"
// Sections brought over from bdrc.io's home page
import Highlights from "../components/Highlights"
import History from "../components/History"
import Organization from "../components/Organization"
import useHashScroll from "../hooks/useHashScroll"

export default function Landing() {
  // Arriving on "/#browse" should scroll, as it would on a served document
  useHashScroll()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Mission />
        <Exhibition />
        <Curated />
        {/* moved up from after Highlights, so the 30 million pages show early */}
        <Impact />
        <Access />
        <Carousel />
        <News />
        <Highlights />
        <History />
        <Organization />
        <Support />
      </main>
      <Footer />
    </>
  )
}
