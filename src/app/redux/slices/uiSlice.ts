import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import { uiActionTypes } from '../actionTypes';

export interface IUIState {
  drawerWidth: number;
  drawerOpen: boolean;
  progressLoading: boolean;
};

const initialState: IUIState = {
  drawerWidth: 240,
  drawerOpen: false,
  progressLoading: false
};

const uiSlice = createSlice({
  name: uiActionTypes.SLICE_NAME,
  initialState,
  reducers: {
    toggleDrawer: (state: IUIState) => {
      state.drawerOpen = !state.drawerOpen;
    },
    setDrawer: (state: IUIState, action: PayloadAction<boolean>) => {
      state.drawerOpen = action.payload;
    },
    toggleProgressBar: (state: IUIState) => {
      state.progressLoading = !state.progressLoading;
    },
    setProgressBar: (state: IUIState, action: PayloadAction<boolean>) => {
      state.progressLoading = action.payload;
    },
  }
});

export const {
  toggleDrawer,
  setDrawer,
  toggleProgressBar,
  setProgressBar,
} = uiSlice.actions;

export const actions = uiSlice.actions;

export default uiSlice.reducer;