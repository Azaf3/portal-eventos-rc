import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Events from './pages/Events'
import EventDetails from './pages/EventDetails'
import Registration from './pages/Registration'
import About from './pages/About'

export default function App(){
  return (
    <div className="min-h-screen bg-soft text-gray-900">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/eventos" element={<Events/>} />
        <Route path="/eventos/:id" element={<EventDetails/>} />
        <Route path="/inscricao" element={<Registration/>} />
        <Route path="/sobre" element={<About/>} />
      </Routes>
      <Footer />
    </div>
  )
}
