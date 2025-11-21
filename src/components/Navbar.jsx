import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar(){
  return (
    <header className="bg-white shadow-sm fixed w-full z-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-primary font-bold text-xl">PortalEventos</Link>
            <span className="text-sm text-gray-500 hidden sm:inline">Educacional & Cultural</span>
          </div>
          <nav className="hidden md:flex items-center gap-4">
            <NavLink to="/" className={({isActive})=>isActive? 'text-primary font-semibold' : 'text-gray-700'}>Início</NavLink>
            <NavLink to="/eventos" className={({isActive})=>isActive? 'text-primary font-semibold' : 'text-gray-700'}>Eventos</NavLink>
            <NavLink to="/inscricao" className={({isActive})=>isActive? 'text-primary font-semibold' : 'text-gray-700'}>Inscrição</NavLink>
            <NavLink to="/sobre" className={({isActive})=>isActive? 'text-primary font-semibold' : 'text-gray-700'}>Sobre</NavLink>
          </nav>
          <div className="md:hidden">
            {/* Mobile simple menu - expand as needed */}
            <Link to="/eventos" className="text-sm bg-primary text-white px-3 py-2 rounded">Ver eventos</Link>
          </div>
        </div>
      </div>
    </header>
  )
}
