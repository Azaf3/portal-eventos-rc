import React from 'react'
import { events } from '../data/events'
import EventCard from '../components/EventCard'

export default function Home(){
  const highlights = events.slice(0,4)
  return (
    <main className="pt-20 max-w-6xl mx-auto px-4">
      <section className="mb-8">
        <h1 className="text-3xl font-bold">Bem-vindo ao Portal de Eventos</h1>
        <p className="text-gray-600 mt-2">Eventos educacionais e culturais com curadoria local.</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Destaques</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {highlights.map(ev => (
            <EventCard key={ev.id} event={ev} />
          ))}
        </div>
      </section>
    </main>
  )
}
