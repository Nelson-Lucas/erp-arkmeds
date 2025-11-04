import { useEffect, useState } from 'react'
import { api } from '../services/api'
import type { Company } from '../types/Company'
import { Box, Button, Card, CardContent, Typography, TextField } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { companyListStyles as styles } from '../styles/CompanyListStyles'
import CompanyModal from '../components/CompanyModal'

export default function CompanyList() {
  const [companies, setCompanies] = useState<Company[]>([])
  const [filtro, setFiltro] = useState('')
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null)
  const [openModal, setOpenModal] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 12
  const navigate = useNavigate()

useEffect(() => {
  const carregarEmpresas = async () => {
    try {
      const response = await api.get('/webhook/14686c31-d3ab-4356-9c90-9fbd2feff9f1/companies/')
      const dadosAPI = response.data || []

      const dadosLocal = JSON.parse(localStorage.getItem('empresas') || '[]')

      const combinadas = [...dadosAPI, ...dadosLocal]

      const unicos = combinadas.filter(
        (item, index, self) =>
          index === self.findIndex((t) => t.cnpj === item.cnpj)
      )

      setCompanies(unicos)
    } catch {
      alert('Erro ao carregar empresas da API externa')
    }
  }

  carregarEmpresas()
}, [])


  const empresasFiltradas = companies.filter((company) => {
    const termo = filtro.toLowerCase().trim()
    return (
      company.nome_fantasia?.toLowerCase().includes(termo) ||
      company.razao_social?.toLowerCase().includes(termo) ||
      company.cnpj?.replace(/\D/g, '').includes(termo.replace(/\D/g, ''))
    )
  })

  const totalPages = Math.ceil(empresasFiltradas.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const empresasPaginadas = empresasFiltradas.slice(startIndex, endIndex)

  return (
    <Box sx={styles.root}>
      <Box sx={styles.sidebar}>
        <Typography variant="h5" sx={styles.title}>ArkMeds ERP</Typography>
        <Button
          variant="text"
          onClick={() => navigate('/new')}
          sx={styles.tab}
        >
          Cadastrar nova empresa
        </Button>
      </Box>

      <Box sx={styles.listArea}>
        <Box sx={styles.searchBar}>
          <TextField
            label="Pesquisar empresa por CNPJ"
            variant="outlined"
            fullWidth
            value={filtro}
            onChange={(e) => {
              setFiltro(e.target.value)
              setCurrentPage(1)
            }}
            sx={styles.searchInput}
          />
        </Box>

        <Box sx={styles.cardWrapper}>
          {empresasPaginadas.map((company) => (
            <Box key={company.cnpj} sx={styles.cardItem}>
              <Card
                sx={styles.card}
                onClick={() => {
                  setSelectedCompany(company)
                  setOpenModal(true)
                }}
                style={{ cursor: 'pointer' }}
              >
                <CardContent>
                  <Typography variant="h6">{company.nome_fantasia}</Typography>
                  <Typography variant="body2">Razão Social: {company.razao_social}</Typography>
                  <Typography variant="body2">CNPJ: {company.cnpj}</Typography>
                  <Typography variant="body2">
                    Localização: {company.municipio} - {company.estado}
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          ))}
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            sx={{ mx: 1 }}
          >
            Página anterior
          </Button>

          <Typography variant="body2" sx={{ mx: 2 }}>
            Página {currentPage} de {totalPages}
          </Typography>

          <Button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            sx={{ mx: 1 }}
          >
            Próxima página
          </Button>
        </Box>
      </Box>

      <CompanyModal
        empresa={selectedCompany}
        open={openModal}
        onClose={() => {
          setOpenModal(false)
          setSelectedCompany(null)
        }}
      />
    </Box>
  )
}
