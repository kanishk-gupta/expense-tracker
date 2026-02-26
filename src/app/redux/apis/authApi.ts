import baseApi from './baseApi';
import type {
  TApiResponse,
  TSignupRequest,
  TSigninResponse,
  TSigninRequest,
  TVerifyOTPRequest,
  TResendOTPRequest,
  TChangePassProps,
} from '../../types';


const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    signup: builder.mutation<TApiResponse<object>, TSignupRequest>({
      query: (body) => ({
        url: 'signup',
        method: 'POST',
        body,
      })
    }),
    signin: builder.mutation<TApiResponse<TSigninResponse>, TSigninRequest>({
      query: (body) => ({
        url: 'signin',
        method: 'POST',
        body,
      })
    }),
    verifyOTP: builder.mutation<TApiResponse<unknown>, TVerifyOTPRequest>({
      query: (body) => ({
        url: 'otp/verify',
        method: 'POST',
        body,
      })
    }),
    resendOTP: builder.mutation<TApiResponse<unknown>, TResendOTPRequest>({
      query: (body) => ({
        url: 'otp/resend',
        method: 'POST',
        body,
      })
    }),
    changePassword: builder.mutation<TApiResponse<unknown>, TChangePassProps>({
      query: (body) => ({
        url: 'password/change',
        method: 'PUT',
        body,
      })
    }),
  }),
  overrideExisting: false,
});

export const {
  useSignupMutation,
  useSigninMutation,
  useResendOTPMutation,
  useVerifyOTPMutation,
  useChangePasswordMutation
} = authApi;

export default authApi;