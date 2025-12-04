import {createApi} from '@reduxjs/toolkit/query/react';
import baseQuery from './baseApi';
import {tagTypes} from './tags';

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: baseQuery,
  tagTypes: [tagTypes.USER, tagTypes.KYC],
  endpoints: (builder) => ({
    checkEmailVerified: builder.query({
      query: (email) => ({
        url: `/user-api/check-email-verified/?email=${email}`,
        method: 'GET',
      }),
      refetchOnMountOrArgChange: false,
    }),
    verifyOTP: builder.mutation({
      query: (data) => ({
        url: '/user-api/verify-email/',
        method: 'POST',
        body: data,
      }),
    }),
    resendOTP: builder.mutation({
      query: (data) => ({
        url: '/user-api/resend-otp/',
        method: 'POST',
        body: data,
      }),
    }),
  }),
});

export const {
  useCheckEmailVerifiedQuery,
  useVerifyOTPMutation,
  useResendOTPMutation,
} = userApi;
