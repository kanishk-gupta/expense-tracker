import { gql } from '@apollo/client';

export const CREATE_TRANSACTIONS_MUTATION = gql`
  mutation CreateTransactions($input: [CreateTransactionInput!]!) {
    createTransactions(input: $input) {
      success
      message
      insertCount
    }
  }
`;


export const UPDATE_TRANSACTION_MUTATION = gql`
  mutation UpdateTransaction($input: UpdateTransactionInput!) {
    updateTransaction(input: $input) {
      success
      message
      transaction {
        id
        amount
        datetime
        type
        note
        userId
        createdAt
      }
    }
  }
`;

export const DELETE_TRANSACTION_MUTATION = gql`
  mutation DeleteTransaction($id: ID!) {
    deleteTransaction(id: $id) {
      success
      message
      deleted
    }
  }
`;
