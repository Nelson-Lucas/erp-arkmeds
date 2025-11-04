export const companyListStyles = {
  root: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: { xs: 'column', md: 'row' }, 
    backgroundColor: '#e3f2fd',
  },
  sidebar: {
    width: { xs: '100%', md: '250px' },
    backgroundColor: '#0d47a1',
    color: '#fff',
    padding: { xs: 2, md: '32px 24px' },
    display: 'flex',
    flexDirection: 'column',
    gap: 3,
    alignItems: { xs: 'center', md: 'flex-start' },
    textAlign: { xs: 'center', md: 'left' },
  },
  title: {
    fontWeight: 'bold',
    fontSize: '1.5rem',
  },
  tab: {
    color: '#fff',
    fontSize: '1rem',
    padding: '12px 0',
    width: '100%',
    justifyContent: 'flex-start',
    '&:hover': {
      backgroundColor: '#1565c0',
    },
  },
  listArea: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: 3,
    padding: { xs: 2, md: 4 },
  },
  searchBar: {
    backgroundColor: '#0d47a1',
    padding: { xs: 2, md: 3 },
    borderRadius: 2,
  },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 1,
    input: {
      color: '#000',
    },
  },
  cardWrapper: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 3,
    justifyContent: { xs: 'center', md: 'flex-start' },
  },
  cardItem: {
    width: { xs: '100%', sm: '45%', md: '30%' },
  },
  card: {
    height: '100%',
    backgroundColor: '#bbdefb',
  },
}
