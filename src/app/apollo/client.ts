import {
  ApolloClient,
  HttpLink,
  InMemoryCache,
  ApolloLink,
  ServerError,
  Observable
} from '@apollo/client';
import { SetContextLink } from '@apollo/client/link/context';
import { ErrorLink } from '@apollo/client/link/error';

import { BASE_URL, INVALID_TOKEN_CODE } from '../../../config';
import type { TApiResponse } from '../types';
import { store } from '../redux/store';
import { authActions, uiActions } from '../redux/slices';
import { snackHelper } from '../helpers';

const httpLink = new HttpLink({ uri: `${BASE_URL}graphql` });

/**
 * Fetch token from localStorage
 *
 * @returns {string | null}
 */
const fetchToken = (): string | null => {
  const user = localStorage.getItem('persist:user');
  if (!user) return null;
  let token = null;
  if (user) { token = JSON.parse(user)?.token?.replace(/"/g, ""); }
  return token;
};

const authLink = new SetContextLink(({ headers }) => {
  const accessToken = fetchToken();
  return {
    headers: {
      ...headers,
      authorization: accessToken ? `Bearer ${accessToken}` : "",
    },
  };
});

const errorLink = new ErrorLink(({ error }) => {
  if (ServerError.is(error) && error?.bodyText) {
    const errorResponse = JSON.parse(error?.bodyText) as TApiResponse<unknown>;
    if (errorResponse?.code === INVALID_TOKEN_CODE) {
      store.dispatch(authActions.logout());
    } else if (errorResponse?.code && errorResponse?.errorMessage) {
      snackHelper.triggerGlobalSnackbar(errorResponse?.errorMessage, 'error');
    }
  }
});

/**
 * loadingLink: dispatch startLoading on request start and stopLoading on complete/error.
 * Uses a robust Observable wrapper so stopLoading runs on both error and complete.
 */
const loadingLink = new ApolloLink((operation, forward) => {
  store.dispatch(uiActions.setProgressBar(true));
  const observable = forward(operation);

  return new Observable(observer => {
    const subscription = observable.subscribe({
      next: (result) => {
        observer.next(result);
      },
      error: (err) => {
        store.dispatch(uiActions.setProgressBar(false));
        observer.error(err);
      },
      complete: () => {
        store.dispatch(uiActions.setProgressBar(false));
        observer.complete();
      }
    });

    // cleanup
    return () => {
      try {
        subscription.unsubscribe();
      } catch (error) {
        console.log("ERROR in subscription.unsubscribe : ", error);
      }
    };
  });

});

const apolloClient = new ApolloClient({
  link: ApolloLink.from([loadingLink, errorLink, authLink, httpLink]),
  cache: new InMemoryCache(),
});

export default apolloClient;