import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { PaletteMode } from '@mui/material';

import { settingActionTypes } from '../actionTypes';
import type { CurrencyCode } from '../../types';
import { currencyOptions } from '../../constants';

export interface ISettingState {
  currency: CurrencyCode;
  themeMode: PaletteMode;
  currencySymbol: string;
};

const initialState: ISettingState = {
  themeMode: 'light',
  currency: 'INR',
  currencySymbol: '₹',
};

const settingSlice = createSlice({
  name: settingActionTypes.SLICE_NAME,
  initialState,
  reducers: {
    setCurrency: (state: ISettingState, action: PayloadAction<CurrencyCode>) => {
      const selectedCurrency = currencyOptions.find(item => item.code === action.payload);
      state.currency = action.payload;
      state.currencySymbol = selectedCurrency?.symbol || action.payload;
    },
    toggleTheme: (state) => {
      state.themeMode = state.themeMode === 'light' ? 'dark' : 'light';
    },
  }
});

export const {
  toggleTheme,
  setCurrency,
} = settingSlice.actions;

export const actions = settingSlice.actions;

export default settingSlice.reducer;