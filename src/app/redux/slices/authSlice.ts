import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import storage from 'redux-persist/lib/storage'

import { authActionTypes } from '../actionTypes';
import type { AuthStateProps, TApiResponse, TSigninResponse } from '../../types';
import { authApi } from '../apis';


const initialState: AuthStateProps = {
  user: null,
  token: null,
  isAuthenticated: false
};

const authSlice = createSlice({
  name: authActionTypes.SLICE_NAME,
  initialState,
  reducers: {
    logout: (state: AuthStateProps) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      storage.removeItem('persist:user');
    },
    /* addTransactions: (state: TransactionStateType, action: PayloadAction<NewTransactionProps[]>) => {
      const txns = action.payload.map((tx: NewTransactionProps) => ({ id: nanoid(), ...tx }));
      state.transactions = [
        ...state.transactions,
        ...txns
      ]
    },
    deleteTransaction: (state: TransactionStateType, action: PayloadAction<string>) => {
      state.transactions = state.transactions.filter(t => t.id !== action.payload);
    },
    clearAllTransactions: (state: TransactionStateType) => {
      state.transactions = [];
    },
    updateTransaction(state, action: PayloadAction<Transaction>) {
      const index = state.transactions.findIndex((t) => t.id === action.payload.id);
      if (index !== -1) {
        state.transactions[index] = action.payload;
      }
    }, */
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(authApi.endpoints.signin.matchFulfilled, (
        state: AuthStateProps, { payload }: PayloadAction<TApiResponse<TSigninResponse>>
      ) => {
        state.user = payload.resultData?.user ?? null;
        state.token = payload.resultData?.token ?? null;
        state.isAuthenticated = !!payload.resultData?.token;
      })
  }
});

export const {
  logout
} = authSlice.actions;

export const actions = authSlice.actions;

export default authSlice.reducer;