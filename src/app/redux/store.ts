import { configureStore } from '@reduxjs/toolkit';

import { themeConfigSlice } from './slices';
import { themeConfigActionTypes } from './actionTypes';

export const store = configureStore({
  reducer: {
    [themeConfigActionTypes.SLICE_NAME]: themeConfigSlice
  },
  devTools: import.meta.env.NODE_ENV !== 'production',
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;