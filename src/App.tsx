import { BrowserRouter, Routes, Route } from "react-router-dom"
import Landing from "./pages/Landing"
import UnderConstruction from "./pages/UnderConstruction"
import GettingStarted from "./pages/GettingStarted"
import Exhibition from "./pages/Exhibition"
import Publications from "./pages/Publications"
import { ConsentProvider } from "./consent/ConsentContext"
import CookieConsent from "./components/CookieConsent"
import VersionUpdate from "./components/VersionUpdate"

export default function App() {
  return (
    <ConsentProvider>
      <VersionUpdate />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/getting-started" element={<GettingStarted />} />
          <Route path="/getting-started/:slug" element={<GettingStarted />} />
          <Route path="/reading" element={<UnderConstruction titleKey="nav.reading" />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/exhibition" element={<Exhibition page="entry" />} />
          <Route path="/exhibition/pali" element={<Exhibition page="pali" />} />
          <Route path="/exhibition/skilling" element={<Exhibition page="skilling" />} />
          <Route path="*" element={<UnderConstruction />} />
        </Routes>
      </BrowserRouter>
      <CookieConsent />
    </ConsentProvider>
  )
}
