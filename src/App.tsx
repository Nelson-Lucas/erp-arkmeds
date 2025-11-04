import { Routes, Route } from 'react-router-dom'
import CompanyList from './pages/CompanyList'
import CompanyForm from './pages/CompanyForm'
import Toast from './components/Toast' 


export default function App() {
  return (
      <><Routes>
      <Route path="/" element={<CompanyList />} />
      <Route path="/new" element={<CompanyForm />} />
    </Routes><Toast message={''} /></>
  )
}
