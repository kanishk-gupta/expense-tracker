import { Link as RouterLink } from 'react-router';

import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Box from '@mui/material/Box';
import ErrorIcon from '@mui/icons-material/Error';

const NotFound = () => {
  return (
    <Container maxWidth="lg" sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center' }} >
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', p: 2 }}>
        <ErrorIcon fontSize="large" color="warning" sx={{ mr: 1 }} />
        <Typography variant='h4' color="textDisabled" align="center">
          404 - Not Found
        </Typography>
      </Box>
      <Link align="center" component={RouterLink} to="/">Go back home</Link>
    </Container>
  )
}

export default NotFound;