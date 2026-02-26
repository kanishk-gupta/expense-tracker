import { Outlet } from 'react-router';
import { useSelector } from 'react-redux';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';

import './layout.scss';
import { Header, Drawer, ProgressBar } from '../components';
import type { RootState } from '../redux/store';

export default function MainLayout() {
  const { drawerWidth } = useSelector((state: RootState) => state.uiConfig);

  return (
    <Box className="mainlayout">
      <Header />
      <ProgressBar />
      <Drawer />
      <Box component="main" className='mainContent'
        sx={{ ml: { sm: `${drawerWidth}px`, } }}
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  )
};
