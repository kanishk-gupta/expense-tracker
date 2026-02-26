import { useState, type FC, type ElementType } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';

import AppBar from '@mui/material/AppBar';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import BrightnessHighIcon from '@mui/icons-material/BrightnessHigh';
import Divider from '@mui/material/Divider';
import Avatar from '@mui/material/Avatar';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';

import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

import type { RootState } from '../../redux/store';
import { uiActions, settingActions, authActions } from '../../redux/slices';
import budgetImg from '../../../assets/budget.png';
import TooltipIconButton from '../TooltipIconButton';
import { getInitial } from '../../utils';
import type { UserProps } from '../../types';


const HeaderComponent: FC = () => {
  const { themeMode } = useSelector((state: RootState) => state.settings);
  const { isAuthenticated, user } = useSelector((state: RootState) => state.authentication);
  const dispatch = useDispatch();
  
  const handleLogout = () => {
    dispatch(authActions.logout());
  };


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

        {isAuthenticated && <ProfileAvatar onLogout={handleLogout} user={user} />}
        
      </Toolbar>
    </AppBar>
  );
};

type TProfileAvatar = {
  onLogout: (event: React.MouseEvent<HTMLElement>) => void,
  user: UserProps | null
};

const ProfileAvatar: FC<TProfileAvatar> = ({ onLogout, user }) => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  /**
   * Handle navigation to path
   * @param {string} path 
   */
  const handleNavigation = (path: string) => {
    setAnchorEl(null);
    navigate(path);
  };

  /**
   * Open menu to anchor element
   *
   * @param event 
   */
  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  /**
   * Closes the menu
   */
  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <TooltipIconButton
        iconButtonProps={{ color: 'inherit' }}
        tooltipProps={{ title: 'Account settings' }}
        onClick={handleMenuClick}
      >
        <Avatar sx={{
          width: (theme) => theme.spacing(4),
          height: (theme) => theme.spacing(4),
          backgroundColor: (theme) => theme.palette.warning.main,
        }}>
          {getInitial(user)}
        </Avatar>
      </TooltipIconButton>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuItem disabled>
          <ListItemText slotProps={{ primary: { fontWeight: 500 } }} primary={user?.email} className="email" />
        </MenuItem>
        <Divider />
        <MenuNavItem
          onClick={() => handleNavigation('/profile')}
          ListIcon={AccountCircleIcon}
          title="My Account"
        />
        <MenuNavItem
          onClick={() => handleNavigation('/settings')}
          ListIcon={SettingsIcon}
          title="Settings"
        />
        <MenuNavItem
          onClick={onLogout}
          ListIcon={LogoutIcon}
          title="Logout"
        />
      </Menu>
    </>
  )
};

type TMenuNavItemProps = {
  onClick: (event: React.MouseEvent<HTMLElement>) => void;
  title: string;
  ListIcon: ElementType;
}

const MenuNavItem: React.FC<TMenuNavItemProps> = ({ onClick, ListIcon, title }) => {
  return (
    <MenuItem onClick={onClick}>
      <ListItemIcon><ListIcon fontSize="small" /></ListItemIcon>
      <ListItemText primary={title} />
    </MenuItem>
  )
};

export default HeaderComponent;
