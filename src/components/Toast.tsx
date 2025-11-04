import { Snackbar, Alert } from '@mui/material'
import { useState } from 'react'

interface Props {
  message: string
  severity?: 'success' | 'error' | 'info' | 'warning'
}

export default function Toast({ message, severity = 'info' }: Props) {
  const [open, setOpen] = useState(true)

  return (
    <Snackbar open={open} autoHideDuration={4000} onClose={() => setOpen(false)}>
      <Alert onClose={() => setOpen(false)} severity={severity} sx={{ width: '100%' }}>
        {message}
      </Alert>
    </Snackbar>
  )
}
