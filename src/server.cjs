const express = require('express')
const axios = require('axios')
const cors = require('cors')

const app = express()
const PORT = 3001

app.use(cors())

app.get('/api/rendimento/:cnpj', async (req, res) => {
  const cnpj = req.params.cnpj

  const mockRendimentos = {
    '11828067831111': 14227467.98,
    '47424893272768': 9876543.21,
    '53517229131137': 123456.78,
  }

  const valor = mockRendimentos[cnpj] || null

  if (valor !== null) {
    res.json({ valor_rendimento: valor })
  } else {
    res.status(404).json({ erro: 'CNPJ não encontrado no mock' })
  }
})


app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`)
})
