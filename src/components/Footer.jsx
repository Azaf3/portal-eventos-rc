import React from 'react'

export default function Footer(){
  return (
    <footer className="mt-12 bg-white border-t">
      <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-gray-600">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <strong className="text-gray-800">PortalEventos</strong>
            <div>Conectando educação e cultura</div>
          </div>
          <div className="text-xs">© {new Date().getFullYear()} PortalEventos. Todos os direitos reservados.</div>
        </div>
      </div>
    </footer>
  )
}
