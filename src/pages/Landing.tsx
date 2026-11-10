import Header from "../components/Header"
import Hero from "../components/Hero"
import Mission from "../components/Mission"
import Curated from "../components/Curated"
import Access from "../components/Access"
import Carousel from "../components/Carousel"
import Exhibition from "../components/Exhibition"
import Impact from "../components/Impact"
import Technology from "../components/Technology"
import News from "../components/News"
import Support from "../components/Support"
import Footer from "../components/Footer"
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
        <Access />
        <Carousel />
        <News />
        <Impact />
        <Technology />
        <Support />
      </main>
      <Footer />
    </>
  )
}
