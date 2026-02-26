import { Outlet } from 'react-router';
import Box from '@mui/material/Box';

import './layout.scss';

export default function AuthLayout() {

  return (
    <Box className="mainlayout">
      <Box component="main" className='mainContent'>
        <Outlet />
      </Box>
    </Box>
  )
};
