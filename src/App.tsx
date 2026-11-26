import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import Home from './pages/Home'

const Solutions = lazy(() => import('./pages/Solutions'))
const ITAutomation = lazy(() => import('./pages/ITAutomation'))
const Stationery = lazy(() => import('./pages/Stationery'))
const Furniture = lazy(() => import('./pages/Furniture'))
const SolarPower = lazy(() => import('./pages/SolarPower'))
const Cooling = lazy(() => import('./pages/Cooling'))
const Leasing = lazy(() => import('./pages/Leasing'))
const Services = lazy(() => import('./pages/Services'))
const Brands = lazy(() => import('./pages/Brands'))
const Catalogues = lazy(() => import('./pages/Catalogues'))
const About = lazy(() => import('./pages/About'))
const Operations = lazy(() => import('./pages/Operations'))
const Teams = lazy(() => import('./pages/Teams'))
const Contact = lazy(() => import('./pages/Contact'))
const Quote = lazy(() => import('./pages/Quote'))
const FAQs = lazy(() => import('./pages/FAQs'))
const Privacy = lazy(() => import('./pages/Privacy'))
const Terms = lazy(() => import('./pages/Terms'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="solutions" element={<Solutions />} />
        <Route path="solutions/it-office-automation" element={<ITAutomation />} />
        <Route path="solutions/stationery" element={<Stationery />} />
        <Route path="solutions/office-furniture" element={<Furniture />} />
        <Route path="solutions/solar-power" element={<SolarPower />} />
        <Route path="solutions/cooling" element={<Cooling />} />
        <Route path="solutions/leasing" element={<Leasing />} />
        <Route path="services" element={<Services />} />
        <Route path="brands" element={<Brands />} />
        <Route path="catalogues" element={<Catalogues />} />
        <Route path="about" element={<About />} />
        <Route path="operations" element={<Operations />} />
        <Route path="teams" element={<Teams />} />
        <Route path="contact" element={<Contact />} />
        <Route path="request-a-quote" element={<Quote />} />
        <Route path="faqs" element={<FAQs />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
