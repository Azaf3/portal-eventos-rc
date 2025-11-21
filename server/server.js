const express = require('express')
const path = require('path')
const app = express()
const PORT = process.env.PORT || 3333

app.use(express.json())

app.get('/api/events', (req, res) => {
  const data = require('./events.json')
  res.json(data)
})

app.post('/api/register', (req, res) => {
  // Simula armazenamento e retorna sucesso
  console.log('Nova inscrição', req.body)
  res.json({ok:true, message: 'Inscrição recebida'})
})

app.listen(PORT, ()=>{
  console.log(`Mock API rodando em http://localhost:${PORT}`)
})
