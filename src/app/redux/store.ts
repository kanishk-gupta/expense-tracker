import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

import {
  uiReducer,
  settingReducer,
  transactionReducer,
  authReducer,
} from './slices';
import {
  uiActionTypes,
  settingActionTypes,
  transactionsActionTypes,
  authActionTypes,
} from './actionTypes';
import baseApi from './apis/baseApi';
import { errorMiddleware } from './apis';

const settingsPersistConfig = {
  key: 'settings',
  version: 1,
  storage,
};
/* const transactionsPersistConfig = {
  key: 'transactions',
  version: 1,
  storage,
}; */

const authPersistConfig = {
  key: 'user',
  version: 1,
  storage,
};

const persistedSettingsReducer = persistReducer(settingsPersistConfig, settingReducer);
const presistedAuthReducer = persistReducer(authPersistConfig, authReducer);
// const presistedtransactionReducer = persistReducer(transactionsPersistConfig, transactionReducer);

export const store = configureStore({
  reducer: {
    [uiActionTypes.SLICE_NAME]: uiReducer,
    [settingActionTypes.SLICE_NAME]: persistedSettingsReducer,
    [transactionsActionTypes.SLICE_NAME]: transactionReducer,
    [authActionTypes.SLICE_NAME]: presistedAuthReducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  devTools: import.meta.env.NODE_ENV !== 'production',
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // Disable the serializable check for the specific actions redux-persist dispatches
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(baseApi.middleware, errorMiddleware)
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;