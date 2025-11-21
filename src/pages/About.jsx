import React from 'react'

export default function About(){
  return (
    <main className="pt-20 max-w-6xl mx-auto px-4">
      <h1 className="text-2xl font-bold mb-4">Quem Somos</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow-sm">
          <h3 className="font-semibold">Missão</h3>
          <p className="text-sm text-gray-600 mt-2">Promover acesso à cultura e educação através de eventos inclusivos.</p>
        </div>
        <div className="bg-white p-4 rounded shadow-sm">
          <h3 className="font-semibold">Visão</h3>
          <p className="text-sm text-gray-600 mt-2">Ser referência regional em programação cultural e educativa.</p>
        </div>
        <div className="bg-white p-4 rounded shadow-sm">
          <h3 className="font-semibold">Valores</h3>
          <p className="text-sm text-gray-600 mt-2">Inclusão, sustentabilidade e colaboração comunitária.</p>
        </div>
      </div>
    </main>
  )
}
