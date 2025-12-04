import {createApi} from '@reduxjs/toolkit/query/react';
import baseQuery from './baseApi';
import {tagTypes} from './tags';

export const kycApi = createApi({
  reducerPath: 'kycApi',
  baseQuery: baseQuery,
  tagTypes: [tagTypes.KYC],
  endpoints: (builder) => ({
    // Submit KYC Form
    submitKycForm: builder.mutation({
      query: (data) => ({
        url: '/user-api/kyc-form/',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{type: 'KYC', id: 'LIST'}],
    }),

    // Get Eligible KYC
    getEligibleKyc: builder.query({
      query: () => ({
        url: '/user-api/eligible-kyc/',
        method: 'GET',
      }),
      providesTags: (result = []) =>
        result?.data
          ? [
              ...result.data.map(({id}) => ({type: 'KYC', id})),
              {type: 'KYC', id: 'LIST'},
            ]
          : [{type: 'KYC', id: 'LIST'}],
    }),

    // Get Pending Review
    getPendingReview: builder.query({
      query: () => ({
        url: '/user-api/pending-review/',
        method: 'GET',
      }),
      providesTags: (result = []) =>
        result?.data
          ? [
              ...result.data.map(({id}) => ({type: 'KYC', id})),
              {type: 'KYC', id: 'PENDING'},
            ]
          : [{type: 'KYC', id: 'PENDING'}],
    }),

    // Get User KYC
    getUserKyc: builder.query({
      query: () => ({
        url: '/user-api/user-kyc/',
        method: 'GET',
      }),
      providesTags: (result = []) =>
        result?.data
          ? [{type: 'KYC', id: result.data.id}]
          : [{type: 'KYC', id: 'USER'}],
    }),

    // Accept KYC
    acceptKyc: builder.mutation({
      query: (controlId) => ({
        url: `/user-api/accept-kyc/?Control_id=${controlId}`,
        method: 'POST',
      }),
      invalidatesTags: [
        {type: 'KYC', id: 'PENDING'},
        {type: 'KYC', id: 'LIST'},
      ],
    }),

    // Reject KYC
    rejectKyc: builder.mutation({
      query: (controlId) => ({
        url: `/user-api/reject-kyc/?Control_id=${controlId}`,
        method: 'POST',
      }),
      invalidatesTags: [
        {type: 'KYC', id: 'PENDING'},
        {type: 'KYC', id: 'LIST'},
      ],
    }),
    // Get KYC Form by ID
    getKycFormById: builder.query({
      query: (formId) => ({
        url: `/user-api/kyc-Form?form_id=${formId}`,
        method: 'GET',
      }),
      providesTags: (result, error, formId) =>
        result?.data
          ? [{type: 'KYC', id: result.data.form_id}]
          : [{type: 'KYC', id: formId}],
    }),
  }),
});

export const {
  useSubmitKycFormMutation,
  useGetEligibleKycQuery,
  useGetPendingReviewQuery,
  useGetUserKycQuery,
  useAcceptKycMutation,
  useRejectKycMutation,
  useGetKycFormByIdQuery,
} = kycApi;
