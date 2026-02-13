import React from 'react'
import NavbarComponents from './Components/NavbarComponents'
import HeroConponents from './Components/HeroConponents'
import LogoConponents from './Components/LogoConponents'
import ProductComponents from './Components/ProductComponents'
import LatestComponents from './Components/LatestComponents'
import FooterComponets from './Components/FooterComponets'
import ContactComponents from './Components/ContactComponents'


const App = () => {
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