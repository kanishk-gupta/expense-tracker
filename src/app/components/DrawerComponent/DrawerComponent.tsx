import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';

import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';

import type { RootState } from '../../redux/store';
import { themeConfigActions } from '../../redux/slices';
import navItems from '../../navigation';


const DrawerComponent = () => {
  const { drawerWidth, drawerOpen } = useSelector((state: RootState) => state.themeConfiguration);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleDrawerClose = () => {
    dispatch(themeConfigActions.setDrawer(false));
  };

  const handleNavigate = (path: string) => {
    navigate(path);
    dispatch(themeConfigActions.setDrawer(false));
  };


  const drawer = (
    <div>
      <Toolbar />
      {/* <Typography variant="h6" noWrap>Expense Tracker</Typography> */}
      <Divider />
      <List disablePadding>
        {navItems.map((item) => (
          <ListItem key={item.path} disablePadding>
            <ListItemButton
              selected={location.pathname === item.path}
              onClick={() => handleNavigate(item.path)}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </div>
  );

  return (
    <Box
      component="nav"
      // sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      aria-label="Nav drawer"
    >
      <Drawer
        variant="temporary"
        open={drawerOpen}
        // onTransitionEnd={handleDrawerClose}
        onClose={handleDrawerClose}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
        }}
        slotProps={{
          root: {
            keepMounted: true, // Better open performance on mobile.
          },
        }}
      >
        {drawer}
      </Drawer>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', sm: 'block' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
        }}
        open
      >
        {drawer}
      </Drawer>
    </Box>
  );
};

export default DrawerComponent;
