import { Link as RouterLink } from 'react-router';

import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Box from '@mui/material/Box';
import ErrorIcon from '@mui/icons-material/Error';

const NotFound = () => {
  return (
    <Container>
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', p: 2 }}>
        <ErrorIcon fontSize="large" color="warning" sx={{ mr: 1 }} />
        <Typography variant='h4' color="textDisabled">
          404 - Not Found
        </Typography>
      </Box>
      <Typography>
        <Link component={RouterLink} to="/">Go back home</Link>
      </Typography>
    </Container>
  )
}

export default NotFound;