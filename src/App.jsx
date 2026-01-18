import React from 'react'
import { Dock, Navbar, Welcome } from './components'
import { Draggable } from 'gsap/Draggable'
import gsap from 'gsap'
import { Terminal } from './windows'

gsap.registerPlugin(Draggable)

const App = () => {
  return (
    <main id="app">
      <Navbar />
      <Welcome />
      <Dock />

      <Terminal />
    </main>
  )
}

export default App