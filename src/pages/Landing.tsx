import Header from "../components/Header"
import Hero from "../components/Hero"
import Mission from "../components/Mission"
import Curated from "../components/Curated"
import Access from "../components/Access"
import Exhibition from "../components/Exhibition"
import Impact from "../components/Impact"
import Technology from "../components/Technology"
import Highlights from "../components/Highlights"
import News from "../components/News"
import Support from "../components/Support"
import Footer from "../components/Footer"

export default function Landing() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Mission />
        <Curated />
        <Access />
        <Exhibition />
        <Impact />
        <Technology />
        <Highlights />
        <News />
        <Support />
      </main>
      <Footer />
    </>
  )
}
