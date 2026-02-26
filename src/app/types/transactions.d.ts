export type TransactionType = 'credit' | 'debit';

export interface NewTransactionProps {
  amount: number;
  note?: string;
  datetime: any; // ISO string
  type: TransactionType;
};

export interface Transaction extends NewTransactionProps {
  id: string;
};

export type TransactionFormProps = {
  transactions: NewTransactionProps[];
};
