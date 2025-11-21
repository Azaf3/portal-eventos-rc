import React from 'react'
import RegistrationForm from '../components/RegistrationForm'
import { events } from '../data/events'

export default function Registration(){
  function handleSubmit(data){
    console.log('inscricao', data)
  }

  return (
    <main className="pt-20 max-w-4xl mx-auto px-4">
      <h1 className="text-2xl font-bold mb-4">Inscrição</h1>
      <RegistrationForm events={events} onSubmit={handleSubmit} />
    </main>
  )
}
