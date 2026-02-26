import { gql } from '@apollo/client';

export const PROFILE_QUERY = gql`
  query User {
    profile {
      id
      email
      firstname
      lastname
      fullname
    }
  }
`;