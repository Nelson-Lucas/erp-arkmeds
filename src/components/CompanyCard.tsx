import { Card, CardContent, Typography } from '@mui/material'
import { useState } from 'react'
import CompanyModal from './CompanyModal'

interface Company {
  razao_social: string
  nome_fantasia: string
  estado: string
  municipio: string
  cnpj: string
}

interface Props {
  company: Company
}

export default function CompanyCard({ company }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Card sx={{ marginBottom: 2 }} onClick={() => setOpen(true)} data-testid="company-card">
        <CardContent>
          <Typography variant="h6">{company.nome_fantasia}</Typography>
          <Typography variant="body2">Razão Social: {company.razao_social}</Typography>
          <Typography variant="body2">CNPJ: {company.cnpj}</Typography>
          <Typography variant="body2">
            Localização: {company.municipio} - {company.estado}
          </Typography>
        </CardContent>
      </Card>
      <CompanyModal cnpj={company.cnpj} open={open} onClose={() => setOpen(false)} />
    </>
  )
}
