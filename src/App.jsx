import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Specials from './components/Specials'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import About from './components/About'

const App = () => {
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <Specials />
        <Testimonials />
        <About />
      </main>
      <Footer />
    </div>
  )
}

export default App
