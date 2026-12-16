// import React from 'react'

import Navbar from "./Navbar"
import Projects from "../src/Project"
import Home from "./Home"
import About from "./About"
import Skills from "./Skills"
import Education from "./Education"
import Contact from "./Contact"
import { BrowserRouter, Route, Routes } from "react-router"


const App = () => {
  return (
    <>
    <BrowserRouter>
      <Navbar/>
      <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/skill" element={<Skills/>}/>
          <Route path="/project" element={<Projects/>}/>
          <Route path="/education" element={<Education/>}/>
          <Route path="/contact" element={<Contact/>}/>
      </Routes>

    </BrowserRouter>

    </>
  )
}

export default App