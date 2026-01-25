import { createSlice, nanoid } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import { transactionsActionTypes } from '../actionTypes';
import type { NewTransactionProps, Transaction } from '../../types';

type TransactionStateType = {
  transactions: Transaction[];
};

const initialState: TransactionStateType = {
  transactions: [],
};

const settingSlice = createSlice({
  name: transactionsActionTypes.SLICE_NAME,
  initialState,
  reducers: {
    addTransactions: (state: TransactionStateType, action: PayloadAction<NewTransactionProps[]>) => {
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
    },
  }
});

export const {
  addTransactions,
  deleteTransaction,
  clearAllTransactions,
  updateTransaction,
} = settingSlice.actions;

export const actions = settingSlice.actions;

export default settingSlice.reducer;