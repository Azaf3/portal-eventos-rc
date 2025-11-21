import React from 'react'
import { Link } from 'react-router-dom'

export default function EventCard({event}){
  return (
    <article className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
      <div className="h-40 sm:h-44 md:h-36 lg:h-44 bg-gray-100">
        <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-800">{event.title}</h3>
        <p className="text-sm text-gray-500 mt-1">{event.excerpt}</p>
        <div className="mt-3 flex items-center justify-between text-sm text-gray-600">
          <div className="flex gap-3 items-center">
            <span className="px-2 py-1 bg-soft rounded text-xs">{new Date(event.date).toLocaleDateString()}</span>
            <span className="text-xs">{event.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2 py-1 rounded bg-gray-100">{event.type}</span>
            <Link to={`/eventos/${event.id}`} className="text-white bg-primary px-3 py-1 rounded text-sm">Ver detalhes</Link>
          </div>
        </div>
      </div>
    </article>
  )
}
