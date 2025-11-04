export const companyFormStyles = {
  root: {
    minHeight: '100vh',
    backgroundColor: '#e3f2fd', 
    padding: 4,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
  },
  title: {
    fontWeight: 'bold',
    color: '#0d47a1',
  },
  form: {
    width: '100%',
    maxWidth: '600px',
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  buttonGroup: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  backButton: {
    backgroundColor: '#fff',
    color: '#0d47a1',
    borderColor: '#0d47a1',
    '&:hover': {
      backgroundColor: '#bbdefb',
    },
  },
  submitButton: {
    backgroundColor: '#1976d2',
    '&:hover': {
      backgroundColor: '#1565c0',
    },
  },
}
