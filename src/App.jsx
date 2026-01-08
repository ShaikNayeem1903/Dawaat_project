import React from 'react'
import Navbar from './components/Navbar'
import Hero from './pages/Hero'
import Submain from './pages/subMain'
import Menu from './pages/menu'

function App() {
  return (
    <div className='p-1 px-2 bg-[#FFF9E9]'>
      <Navbar/>
      <Hero/>
      <Submain/>
      <Menu/>
    </div>
  )
}

export default App