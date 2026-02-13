import React, { useEffect } from 'react'
import NavbarComponents from './Components/NavbarComponents'
import HeroConponents from './Components/HeroConponents'
import LogoConponents from './Components/LogoConponents'
import ProductComponents from './Components/ProductComponents'
import LatestComponents from './Components/LatestComponents'
import FooterComponets from './Components/FooterComponets'
import ContactComponents from './Components/ContactComponents'
import AOS from 'aos'

const App = () => {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    })
  }, [])
  return (
    <main>
      <NavbarComponents />
      <HeroConponents />
      <LogoConponents />
      <ProductComponents />
      <LatestComponents />
      <ContactComponents  />
      <FooterComponets />
    </main>
  )
}

export default App