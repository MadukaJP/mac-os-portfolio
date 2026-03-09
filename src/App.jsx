import React from 'react'
import { Dock, Navbar, Welcome } from './components'
import { Draggable } from 'gsap/Draggable'
import gsap from 'gsap'
import { Terminal, Safari, Resume, Finder, Text, Image, Contact, Home } from './windows'


gsap.registerPlugin(Draggable)

const App = () => {
  return (
    <main id="app">
      <Navbar />
      <Welcome />
      <Dock />

      <Terminal />
      <Safari />
      <Resume />
      <Finder />
      <Text />
      <Image />
      <Contact />
      <Home />
    </main>
  )
}

export default App
