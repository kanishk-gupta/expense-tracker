import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import { settingActionTypes } from '../actionTypes';

interface ISettingState {
  currency: string;
};

const initialState: ISettingState = {
  currency: 'INR',
};

const settingSlice = createSlice({
  name: settingActionTypes.SLICE_NAME,
  initialState,
  reducers: {
    setCurrency: (state, action: PayloadAction<string>) => {
      state.currency = action.payload;
    }
  }
});

export const {
  setCurrency,
} = settingSlice.actions;

export const actions = settingSlice.actions;

export default settingSlice.reducer;