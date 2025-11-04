import { useForm } from 'react-hook-form'
import { joiResolver } from '@hookform/resolvers/joi'
import InputMask from 'react-input-mask'
import { toast } from 'react-toastify'

import Joi from 'joi'
import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import axios from 'axios'
import {
  TextField,
  Button,
  Box,
  Typography,
  Alert
} from '@mui/material'
import type { Company } from '../types/Company'

const schema = Joi.object({
  cnpj: Joi.string()
    .required()
    .messages({
      'string.empty': 'O CNPJ é obrigatório.',
      'any.required': 'O CNPJ é obrigatório.'
    }),

  razao_social: Joi.string()
    .max(100)
    .required()
    .messages({
      'string.empty': 'A Razão Social é obrigatória.',
      'string.max': 'A Razão Social deve ter no máximo 100 caracteres.',
      'any.required': 'A Razão Social é obrigatória.'
    }),

  nome_fantasia: Joi.string()
    .max(30)
    .required()
    .messages({
      'string.empty': 'O Nome Fantasia é obrigatório.',
      'string.max': 'O Nome Fantasia deve ter no máximo 30 caracteres.',
      'any.required': 'O Nome Fantasia é obrigatório.'
    }),

  cep: Joi.string()
    .pattern(/^\d{5}-\d{3}$/)
    .required()
    .messages({
      'string.empty': 'O CEP é obrigatório.',
      'string.pattern.base': 'O CEP deve estar no formato 00000-000.',
      'any.required': 'O CEP é obrigatório.'
    }),

  estado: Joi.string()
    .length(2)
    .uppercase()
    .required()
    .messages({
      'string.empty': 'O Estado é obrigatório.',
      'string.length': 'O Estado deve conter 2 letras.',
      'string.uppercase': 'O Estado deve estar em letras maiúsculas.',
      'any.required': 'O Estado é obrigatório.'
    }),

  municipio: Joi.string()
    .max(30)
    .required()
    .messages({
      'string.empty': 'O Município é obrigatório.',
      'string.max': 'O Município deve ter no máximo 30 caracteres.',
      'any.required': 'O Município é obrigatório.'
    }),

  logradouro: Joi.string()
    .max(100)
    .optional()
    .messages({
      'string.empty': 'O Logradouro é obrigatório.',
      'string.max': 'O Logradouro deve ter no máximo 100 caracteres.',
      'any.required': 'O Logradouro é obrigatório.'
    }),

  numero: Joi.string()
    .pattern(/^\d{1,6}$/)
    .optional()
    .messages({
      'string.empty': 'O Número é obrigatório.',
      'string.pattern.base': 'O Número deve conter até 6 dígitos numéricos.',
      'any.required': 'O Número é obrigatório.'
    }),

  complemento: Joi.string()
    .max(100)
    .optional()
    .messages({
      'string.empty': 'O Complemento é obrigatório.',
      'string.max': 'O Complemento deve ter no máximo 100 caracteres.',
      'any.required': 'O Complemento é obrigatório.'
    })
})

export default function CompanyForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    getValues,
    reset
  } = useForm({ resolver: joiResolver(schema) })

  const navigate = useNavigate()
  const [loadingCNPJ, setLoadingCNPJ] = useState(false)
  const [erroCNPJ, setErroCNPJ] = useState('')
  const [empresas, setEmpresas] = useState<Company[]>([])


  useEffect(() => {
    const armazenadas = localStorage.getItem('empresas')
    if (armazenadas) {
      setEmpresas(JSON.parse(armazenadas))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('empresas', JSON.stringify(empresas))
  }, [empresas])

  const onSubmit = (data: any) => {
  setEmpresas(prev => [...prev, data])
  toast.success('Empresa cadastrada com sucesso!')
  reset()
  navigate('/')
}


  const buscarCNPJ = async () => {
  const cnpjLimpo = getValues('cnpj')?.replace(/\D/g, '')

  if (!cnpjLimpo || cnpjLimpo.length !== 14) {
  toast.error('Informe um CNPJ válido com 14 dígitos.')
  return
}


  setLoadingCNPJ(true)
  setErroCNPJ('')

  try {
    const response = await axios.post(
      'https://api.arkmeds.com/cnpj',
      { cnpj: cnpjLimpo },
      {
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': 'nNCansFlSv8¢YLTZfiPENó1sGyhDnSsqF3eIny8IA'
        }
      }
    )

    const data = response.data

    setValue('razao_social', data.razaosocial || '')
    setValue('nome_fantasia', data.nomeFantasia || '')
    setValue('logradouro', data.logradouro || '')
    setValue('numero', data.numero || '')
    setValue('complemento', data.complemento || '')
    setValue('municipio', data.municipio || '')
    setValue('estado', data.uf || '')

    if (data.cep) {
      setValue('cep', data.cep)

      const viaCepResponse = await axios.get(`https://viacep.com.br/ws/${data.cep.replace('-', '')}/json/`)
      const viaCepData = viaCepResponse.data

      if (!data.logradouro) setValue('logradouro', viaCepData.logradouro || '')
      if (!data.municipio) setValue('municipio', viaCepData.localidade || '')
      if (!data.uf) setValue('estado', viaCepData.uf || '')
    }
  } catch (error) {
  toast.error('Erro ao buscar dados do CNPJ ou do CEP.')
}
 finally {
    setLoadingCNPJ(false)
  }
}


  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#e3f2fd' }}>
      <Box sx={{ backgroundColor: '#0d47a1', paddingY: 2, paddingX: 4, color: '#fff' }}>
        <Typography variant="h6" fontWeight="bold">ERP ArkMeds</Typography>
      </Box>

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{
          maxWidth: 600,
          margin: '40px auto',
          padding: 4,
          backgroundColor: '#f5faff',
          border: '2px solid #0d47a1',
          borderRadius: 2,
          boxShadow: '0px 4px 12px rgba(0,0,0,0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        <Typography variant="h5" gutterBottom sx={{ color: '#0d47a1', fontWeight: 'bold' }}>
          Cadastrar Empresa
        </Typography>

        {erroCNPJ && <Alert severity="error">{erroCNPJ}</Alert>}

        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField
            label="CNPJ"
            {...register('cnpj')}
            fullWidth
            error={Boolean(errors.cnpj)}
            helperText={String(errors.cnpj?.message || '')}
          />
          <Button
            variant="outlined"
            onClick={buscarCNPJ}
            disabled={loadingCNPJ}
            sx={{ whiteSpace: 'nowrap', minWidth: 120 }}
          >
            {loadingCNPJ ? 'Buscando...' : 'Buscar CNPJ'}
          </Button>
        </Box>

        <TextField
          label="Razão Social"
          {...register('razao_social')}
          inputProps={{ maxLength: 100 }}
          fullWidth
          error={Boolean(errors.razao_social)}
          helperText={String(errors.razao_social?.message || '')}
        />

        <TextField
          label="Nome Fantasia"
          {...register('nome_fantasia')}
          inputProps={{ maxLength: 30 }}
          fullWidth
          error={Boolean(errors.nome_fantasia)}
          helperText={String(errors.nome_fantasia?.message || '')}
        />

        <InputMask mask="99999-999" {...register('cep')}>
          {(inputProps) => (
            <TextField
              {...inputProps}
              label="CEP"
              fullWidth
              error={Boolean(errors.cep)}
              helperText={String(errors.cep?.message || '')}
            />
          )}
        </InputMask>

        <TextField
          label="Estado (Sigla)"
          {...register('estado')}
          inputProps={{
            maxLength: 2,
            style: { textTransform: 'uppercase' }
          }}
          fullWidth
          error={Boolean(errors.estado)}
          helperText={String(errors.estado?.message || '')}
        />

        <TextField
          label="Município"
          {...register('municipio')}
          inputProps={{ maxLength: 30 }}
          fullWidth
          error={Boolean(errors.municipio)}
          helperText={String(errors.municipio?.message || '')}
        />

        <TextField
          label="Logradouro"
          {...register('logradouro')}
          inputProps={{ maxLength: 100 }}
          fullWidth
          error={Boolean(errors.logradouro)}
          helperText={String(errors.logradouro?.message || '')}
        />

        <TextField
          label="Número"
          {...register('numero')}

          inputProps={{ maxLength: 6 }}
          fullWidth
          error={Boolean(errors.numero)}
          helperText={String(errors.numero?.message || '')}
        />

        <TextField
          label="Complemento"
          {...register('complemento')}
          inputProps={{ maxLength: 100 }}
          fullWidth
          error={Boolean(errors.complemento)}
          helperText={String(errors.complemento?.message || '')}
        />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
          <Button
            variant="outlined"
            onClick={() => navigate('/')}
            sx={{
              backgroundColor: '#fff',
              color: '#0d47a1',
              borderColor: '#0d47a1',
              '&:hover': {
                backgroundColor: '#bbdefb',
              },
            }}
          >
            Voltar
          </Button>

          <Button
            type="submit"
            variant="contained"
            sx={{
              backgroundColor: '#1976d2',
              '&:hover': {
                backgroundColor: '#1565c0',
              },
            }}
          >
            Cadastrar
          </Button>
        </Box>
           </Box>
    </Box>
  )
}

