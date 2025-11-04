import { useEffect, useState } from 'react'
import { Dialog, DialogTitle, DialogContent, Typography, Box } from '@mui/material'
import type { Company } from '../types/Company'
import { api } from '../services/api'

interface Props {
  empresa: Company | null
  open: boolean
  onClose: () => void
}

export default function CompanyModal({ empresa, open, onClose }: Props) {
  const [rendimento, setRendimento] = useState<number | null>(null)

  useEffect(() => {
  if (empresa?.cnpj) {
    const cnpjLimpo = empresa.cnpj.replace(/\D/g, '')
    console.log('Buscando rendimento para CNPJ:', cnpjLimpo)

    api.get(`http://localhost:3001/api/rendimento/${cnpjLimpo}`)
      .then(response => {
        console.log('Resposta da API:', response.data)
        setRendimento(response.data.valor_rendimento)
      })
      .catch((error) => {
        console.error('Erro ao buscar rendimento:', error)
        setRendimento(null)
      })
  }
}, [empresa])


  if (!empresa) return null

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      data-testid="modal-rendimento"
    >
      <DialogTitle sx={{ fontWeight: 'bold', fontSize: '1.5rem' }}>
        {empresa.nome_fantasia}
      </DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography variant="body1">Razão Social: {empresa.razao_social}</Typography>
          <Typography variant="body1">CNPJ: {empresa.cnpj}</Typography>
          <Typography variant="body1">Localização: {empresa.municipio} - {empresa.estado}</Typography>

          <Typography data-testid="valor-rendimento" variant="h6" sx={{ mt: 2, fontWeight: 'bold' }}>
            {rendimento === null
              ? 'Rendimento não disponível no momento.'
              : `Rendimento atual: R$ ${rendimento.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
          </Typography>


        </Box>
      </DialogContent>
    </Dialog>
  )
}
