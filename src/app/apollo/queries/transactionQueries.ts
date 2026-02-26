import { gql } from '@apollo/client';

export const FETCH_TRANSACTIONS_QUERY = gql`
  query Transactions($page: Int!, $pageSize: Int!, $sortBy: TransactionSortField, $sortOrder: SortOrder) {
    transactions(page: $page, pageSize: $pageSize, sortBy: $sortBy, sortOrder: $sortOrder) {
      totalCount
      transactions {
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