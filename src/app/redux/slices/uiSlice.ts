import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import { uiActionTypes } from '../actionTypes';

export interface IUIState {
  drawerWidth: number;
  drawerOpen: boolean;
};

const initialState: IUIState = {
  drawerWidth: 240,
  drawerOpen: false,
};

const uiSlice = createSlice({
  name: uiActionTypes.SLICE_NAME,
  initialState,
  reducers: {
    toggleDrawer: (state) => {
      state.drawerOpen = !state.drawerOpen;
    },
    setDrawer: (state, action: PayloadAction<boolean>) => {
      state.drawerOpen = action.payload;
    }
  }
});

export const {
  toggleDrawer,
  setDrawer,
} = uiSlice.actions;

export const actions = uiSlice.actions;

export default uiSlice.reducer;