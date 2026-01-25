import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

import AppBar from '@mui/material/AppBar';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import BrightnessHighIcon from '@mui/icons-material/BrightnessHigh';

import type { RootState } from '../../redux/store';
import { uiActions, settingActions } from '../../redux/slices';
import budgetImg from '../../../assets/budget.png';
import TooltipIconButton from '../TooltipIconButton';


const HeaderComponent: React.FC = () => {
  const { themeMode } = useSelector((state: RootState) => state.settings);
  const dispatch = useDispatch();

  /**
   * Handle drawer toggle
   */
  const handleMenuToogle = () => {
    dispatch(uiActions.toggleDrawer());
  };

  /**
   * Handle theme toggle
   */
  const handleThemeChange = () => {
    dispatch(settingActions.toggleTheme());
  };

  return (
    <AppBar position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={handleMenuToogle}
          sx={{ mr: { sm: 1, md:  2 }, display: { sm: 'none' } }}
        >
          <MenuIcon />
        </IconButton>
        <img src={budgetImg} height={20} />
        <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1, textAlign: 'left', pl: 1 }}>
          Expense Tracker
        </Typography>

        <TooltipIconButton
          iconButtonProps={{ color: 'inherit' }}
          tooltipProps={{ title: `Swith to ${themeMode === 'light' ? 'dark' : 'light'} theme` }}
          onClick={handleThemeChange}
        >
          {themeMode === 'light' ? <Brightness4Icon /> : <BrightnessHighIcon/>}
        </TooltipIconButton>
      </Toolbar>
    </AppBar>
  );
};

export default HeaderComponent;
