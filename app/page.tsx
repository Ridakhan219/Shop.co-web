import React from 'react'
import Navbar from './src/components/navbar/page'
import Hero from './src/components/hero/page'
import Arrivals from './src/components/arrivals/page'
import Sellings from './src/components/sellings/page'
import BrowseDress from './src/components/browse by dress/page'
import Feedback from './src/components/feedback/page'
import Footer from './src/components/footer/page'

const Page = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Arrivals/>
      <Sellings/>
      <BrowseDress/>
      <Feedback/>
      <Footer/>
    </div>
  )
}

export default Page
