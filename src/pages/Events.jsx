import React, {useState, useMemo} from 'react'
import { events as allEvents } from '../data/events'
import EventCard from '../components/EventCard'
import FilterBar from '../components/FilterBar'

export default function Events(){
  const [filters, setFilters] = useState({q:'', date:'', type:''})

  const filtered = useMemo(()=>{
    return allEvents.filter(ev => {
      if(filters.q && !ev.title.toLowerCase().includes(filters.q.toLowerCase())) return false
      if(filters.date && ev.date !== filters.date) return false
      if(filters.type && ev.type !== filters.type) return false
      return true
    })
  }, [filters])

  return (
    <main className="pt-20 max-w-6xl mx-auto px-4">
      <h1 className="text-2xl font-bold mb-4">Eventos</h1>
      <FilterBar filters={filters} setFilters={setFilters} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(ev=> <EventCard key={ev.id} event={ev} />)}
      </div>
    </main>
  )
}
