import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { PaletteMode } from '@mui/material';

import { themeConfigActionTypes } from '../actionTypes';

interface IThemeConfigState {
  themeMode: PaletteMode;
  drawerWidth: number;
  drawerOpen: boolean;
};

const initialState: IThemeConfigState = {
  themeMode: 'light',
  drawerWidth: 240,
  drawerOpen: false,
};

const themeConfigSlice = createSlice({
  name: themeConfigActionTypes.SLICE_NAME,
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.themeMode = state.themeMode === 'light' ? 'dark' : 'light';
    },
    toggleDrawer: (state) => {
      state.drawerOpen = !state.drawerOpen;
    },
    setDrawer: (state, action: PayloadAction<boolean>) => {
      state.drawerOpen = action.payload;
    }
  }
});

export const {
  toggleTheme,
  toggleDrawer,
  setDrawer,
} = themeConfigSlice.actions;

export const actions = themeConfigSlice.actions;

export default themeConfigSlice.reducer;