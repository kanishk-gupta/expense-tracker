import { configureStore } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,

} from 'redux-persist';
import storage from 'redux-persist/lib/storage';

import {
  uiReducer,
  settingReducer,
  transactionReducer,
} from './slices';
import {
  uiActionTypes,
  settingActionTypes,
  transactionsActionTypes,
} from './actionTypes';

const settingsPersistConfig = {
  key: 'settings',
  version: 1,
  storage,
};
const transactionsPersistConfig = {
  key: 'transactions',
  version: 1,
  storage,
};

const persistedSettingsReducer = persistReducer(settingsPersistConfig, settingReducer);
const transactionSettingsReducer = persistReducer(transactionsPersistConfig, transactionReducer);

export const store = configureStore({
  reducer: {
    [uiActionTypes.SLICE_NAME]: uiReducer,
    [settingActionTypes.SLICE_NAME]: persistedSettingsReducer,
    [transactionsActionTypes.SLICE_NAME]: transactionSettingsReducer,
  },
  devTools: import.meta.env.NODE_ENV !== 'production',
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // Disable the serializable check for the specific actions redux-persist dispatches
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    })
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;