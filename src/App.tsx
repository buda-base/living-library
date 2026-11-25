import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Landing from "./pages/Landing"
import UnderConstruction from "./pages/UnderConstruction"
import GettingStarted from "./pages/GettingStarted"
import Exhibition from "./pages/Exhibition"
import CollectionExhibition from "./pages/CollectionExhibition"
import Exhibitions from "./pages/Exhibitions"
import Publications from "./pages/Publications"
import Tools from "./pages/Tools"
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
          <Route path="/tools" element={<Tools />} />
          <Route path="/exhibitions" element={<Exhibitions />} />
          <Route path="/exhibition/fpl" element={<Exhibition page="entry" />} />
          <Route path="/exhibition/fpl/pali" element={<Exhibition page="pali" />} />
          <Route path="/exhibition/fpl/skilling" element={<Exhibition page="skilling" />} />
          {/* Fragile Palm Leaves' first addresses, before it moved under its slug like the others */}
          <Route path="/exhibition" element={<Navigate to="/exhibition/fpl" replace />} />
          <Route path="/exhibition/pali" element={<Navigate to="/exhibition/fpl/pali" replace />} />
          <Route path="/exhibition/skilling" element={<Navigate to="/exhibition/fpl/skilling" replace />} />
          <Route path="/exhibition/:slug" element={<CollectionExhibition />} />
          <Route path="/exhibition/:slug/:chapter" element={<CollectionExhibition />} />
          <Route path="*" element={<UnderConstruction />} />
        </Routes>
      </BrowserRouter>
      <CookieConsent />
    </ConsentProvider>
  )
}
