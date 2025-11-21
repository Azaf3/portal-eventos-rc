import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { events } from '../data/events'

export default function EventDetails(){
  const { id } = useParams()
  const navigate = useNavigate()
  const ev = events.find(e=>e.id === id)
  if(!ev) return <div className="pt-20 max-w-4xl mx-auto p-4">Evento não encontrado.</div>

  return (
    <main className="pt-20 max-w-4xl mx-auto px-4">
      <div className="bg-white rounded shadow-sm overflow-hidden">
        <img src={ev.image} alt={ev.title} className="w-full h-64 object-cover" />
        <div className="p-6">
          <h1 className="text-2xl font-bold">{ev.title}</h1>
          <p className="text-gray-600 mt-2">{new Date(ev.date).toLocaleDateString()} • {ev.location} • {ev.type}</p>
          <p className="mt-4 text-gray-700">{ev.excerpt}</p>
          <div className="mt-6">
            <button onClick={()=>navigate('/inscricao')} className="bg-primary text-white px-4 py-2 rounded">Inscrever-se</button>
          </div>
        </div>
      </div>
    </main>
  )
}
