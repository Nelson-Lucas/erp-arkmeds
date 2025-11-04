import { useQuery } from 'react-query'
import { api } from '../services/api'
import type { Company } from '../types/company'

export function useCompanies() {
  return useQuery<Company[]>('companies', async () => {
    const { data } = await api.get('/companies/')
    return data
  })
}
