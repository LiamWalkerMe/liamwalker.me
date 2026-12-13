import { Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout'
import Home from './pages/Home'
import Miracosta from './pages/Miracosta'
import NotFound from './pages/NotFound'
import PageUnderConstruction from './pages/PageUnderConstruction'
import Photography from './pages/Photography'
import Season2022 from './pages/Season2022'
import Season2023 from './pages/Season2023'
import Socials from './pages/Socials'
import StoveSolutions from './pages/StoveSolutions'
import Website from './pages/Website'
import Zora2024 from './pages/Zora2024'
import SportsMedia from './pages/SportsMedia'
import SportsMediaArticle from './pages/SportsMediaArticle'
import { isPageUnderConstruction } from './config/siteFlags'

export default function App() {
  const location = useLocation()

  return (
    <Layout>
      <Routes key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route
          path="/miracosta"
          element={isPageUnderConstruction('miracosta') ? <PageUnderConstruction title="MiraCosta" /> : <Miracosta />}
        />
        <Route path="/stovesolutions" element={<StoveSolutions />} />
        <Route path="/photography" element={<Photography />} />
        <Route path="/socials" element={<Socials />} />
        <Route
          path="/website"
          element={isPageUnderConstruction('website') ? <PageUnderConstruction title="Website" /> : <Website />}
        />
        <Route path="/2022-23-season" element={<Season2022 />} />
        <Route path="/2023-24-season" element={<Season2023 />} />
        <Route path="/zora2024" element={<Zora2024 />} />
        <Route path="/sports-media" element={<SportsMedia />} />
        <Route path="/sports-media/:articleSlug" element={<SportsMediaArticle />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}
