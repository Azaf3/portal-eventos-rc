import React, {useState} from 'react'

export default function RegistrationForm({events, onSubmit}){
  const [form, setForm] = useState({name:'', email:'', eventId: events?.[0]?.id || ''})
  const [status, setStatus] = useState(null)

  function validate(){
    return form.name.trim() && /@/.test(form.email) && form.eventId
  }

  function handleSubmit(e){
    e.preventDefault()
    if(!validate()){
      setStatus({type:'error', message:'Preencha todos os campos corretamente.'})
      return
    }
    // simulate submit
    setTimeout(()=>{
      setStatus({type:'success', message:'Inscrição realizada com sucesso!'})
      onSubmit?.(form)
      setForm({name:'', email:'', eventId: events?.[0]?.id || ''})
    }, 700)
  }

  return (
    <form className="bg-white p-6 rounded shadow-sm max-w-2xl" onSubmit={handleSubmit}>
      <h2 className="text-xl font-semibold mb-4">Formulário de Inscrição</h2>
      <div className="grid grid-cols-1 gap-3">
        <input className="border rounded px-3 py-2" placeholder="Nome completo" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        <input className="border rounded px-3 py-2" placeholder="E-mail" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
        <select className="border rounded px-3 py-2" value={form.eventId} onChange={e=>setForm({...form, eventId:e.target.value})}>
          {events?.map(ev=> <option key={ev.id} value={ev.id}>{ev.title} — {new Date(ev.date).toLocaleDateString()}</option>)}
        </select>
        <div className="flex gap-3">
          <button className="bg-primary text-white px-4 py-2 rounded" type="submit">Enviar inscrição</button>
          <button type="button" className="px-4 py-2 border rounded" onClick={()=>setForm({name:'', email:'', eventId: events?.[0]?.id || ''})}>Limpar</button>
        </div>
        {status && (
          <div className={status.type === 'success' ? 'text-green-600' : 'text-red-600'}>{status.message}</div>
        )}
      </div>
    </form>
  )
}
