import React from 'react'

export default function FilterBar({filters, setFilters}){
  return (
    <div className="bg-white p-4 rounded shadow-sm mb-6">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          value={filters.q}
          onChange={e=>setFilters({...filters, q: e.target.value})}
          className="flex-1 border rounded px-3 py-2"
          placeholder="Buscar por nome..."
        />
        <input
          type="date"
          value={filters.date}
          onChange={e=>setFilters({...filters, date: e.target.value})}
          className="border rounded px-3 py-2"
        />
        <select
          value={filters.type}
          onChange={e=>setFilters({...filters, type: e.target.value})}
          className="border rounded px-3 py-2"
        >
          <option value="">Todos os tipos</option>
          <option>Workshop</option>
          <option>Cultural</option>
          <option>Palestra</option>
          <option>Exposição</option>
        </select>
      </div>
    </div>
  )
}
