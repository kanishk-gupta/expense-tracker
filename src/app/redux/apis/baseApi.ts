import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError, FetchBaseQueryMeta, QueryReturnValue } from '@reduxjs/toolkit/query';
import type { RootState } from '../store';
import { logout } from '../slices/authSlice';
import { BASE_URL, INVALID_TOKEN_CODE } from '../../../../config';
import type { TApiResponse } from '../../types';

const rawBaseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).authentication.token;
    if (token) headers.set('authorization', `Bearer ${token}`);
    return headers;
  },
});

// Interceptor: checks backend response for token validity
const baseQueryWithInterceptor: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions) as QueryReturnValue<TApiResponse<unknown>, FetchBaseQueryError, FetchBaseQueryMeta>;

  if (result?.data?.code === INVALID_TOKEN_CODE) {
    api.dispatch(logout());
  }
  return result;
};

const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithInterceptor,
  endpoints: () =>  ({})
});

export default baseApi;