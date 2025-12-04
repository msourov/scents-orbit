import {createApi} from '@reduxjs/toolkit/query/react';
import baseQuery from './baseApi';
import {tagTypes} from './tags';

export const walletApi = createApi({
  reducerPath: 'walletApi',
  baseQuery: baseQuery,
  tagTypes: [tagTypes.WALLET],
  endpoints: (builder) => ({
    getTransactionHistory: builder.query({
      query: (queryParam) => ({
        url: queryParam
          ? `/wallet-api/transaction-history/${queryParam || ''}`
          : `/wallet-api/transaction-history/`,
        method: 'GET',
      }),
      providesTags: (result = []) => [
        {type: tagTypes.WALLET, id: 'LIST'},
        ...result.data.map(({id}) => ({type: tagTypes.WALLET, id})),
      ],
    }),
    deposit: builder.mutation({
      query: (data) => ({
        url: '/wallet-api/deposit/',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{type: tagTypes.WALLET, id: 'LIST'}],
    }),
    getBalance: builder.query({
      query: () => ({
        url: '/wallet-api/balance/',
        method: 'GET',
      }),
      providesTags: [{type: tagTypes.WALLET, id: 'BALANCE'}],
    }),
    getTransactionDetails: builder.query({
      query: (transaction_id) => ({
        url: `/wallet-api/transaction/?transaction_id=${transaction_id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{type: tagTypes.WALLET, id}],
    }),
    approveDeposit: builder.mutation({
      query: (transaction_id) => ({
        url: `/wallet-api/transaction/approve/?transaction_id=${transaction_id}`,
        method: 'POST',
        body: {transaction_id},
      }),
      invalidatesTags: [{type: tagTypes.WALLET, id: 'LIST'}],
    }),
    rejectDeposit: builder.mutation({
      query: (transaction_id) => ({
        url: `/wallet-api/transaction/reject/?transaction_id=${transaction_id}`,
        method: 'POST',
        body: {transaction_id},
      }),
      invalidatesTags: [{type: tagTypes.WALLET, id: 'LIST'}],
    }),

    // Withdraw endpoints
    // 1. Make a withdrawal request by providing the amount
    withdraw: builder.mutation({
      query: (amount) => ({
        url: `/wallet-api/withdraw?amount=${amount}`,
        method: 'POST',
      }),
      invalidatesTags: [
        {type: tagTypes.WALLET, id: 'LIST'}, // Refresh transaction history
        {type: tagTypes.WALLET, id: 'BALANCE'}, // Refresh balance
      ],
    }),
    // 2. Get all withdraw requests
    getWithdrawRequests: builder.query({
      query: () => ({
        url: '/wallet-api/withdraw-request/',
        method: 'GET',
      }),
      providesTags: (result = []) => [
        {type: tagTypes.WALLET, id: 'LIST'},
        ...result.data.map(({id}) => ({type: tagTypes.WALLET, id})),
      ],
    }),
    // 3. Get details for a specific withdraw request
    getWithdrawDetails: builder.query({
      query: (request_id) => ({
        url: `/wallet-api/withdraw-details?request_id=${request_id}`,
        method: 'GET',
      }),
      providesTags: (result, error, request_id) => [
        {type: tagTypes.WALLET, id: request_id},
      ],
    }),
    // 4. Approve a withdraw request
    approveWithdrawRequest: builder.mutation({
      query: (request_id) => ({
        url: `/wallet-api/withdraw-request/approve?request_id=${request_id}`,
        method: 'POST',
        body: {request_id},
      }),
      invalidatesTags: [{type: tagTypes.WALLET, id: 'LIST'}],
    }),
    // 5. Reject a withdraw request
    rejectWithdrawRequest: builder.mutation({
      query: (request_id) => ({
        url: `/wallet-api/withdraw-request/reject?request_id=${request_id}`,
        method: 'POST',
        body: {request_id},
      }),
      invalidatesTags: [{type: tagTypes.WALLET, id: 'LIST'}],
    }),
  }),
});

export const {
  useGetTransactionHistoryQuery,
  useDepositMutation,
  useGetBalanceQuery,
  useGetTransactionDetailsQuery,
  useApproveDepositMutation,
  useRejectDepositMutation,
  useWithdrawMutation,
  useGetWithdrawRequestsQuery,
  useGetWithdrawDetailsQuery,
  useApproveWithdrawRequestMutation,
  useRejectWithdrawRequestMutation,
} = walletApi;
