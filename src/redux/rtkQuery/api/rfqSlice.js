import {createApi} from '@reduxjs/toolkit/query/react';
import baseQuery from './baseApi';
import {tagTypes} from './tags';

export const RFQApi = createApi({
  reducerPath: 'rfqApi',
  baseQuery: baseQuery,
  tagTypes: [tagTypes.RFQ],
  endpoints: (builder) => ({
    // Create RFQ
    createRFQ: builder.mutation({
      query: (data) => ({
        url: '/quote-api/rfq/',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{type: 'RFQ', id: 'LIST'}],
    }),

    // Update RFQ (Admin)
    updateRFQ: builder.mutation({
      query: (RFQ_id, data) => ({
        url: `/quote-api/update-RFQ/?RFQ_id=${RFQ_id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, RFQ_id) => [{type: 'RFQ', id: RFQ_id}],
    }),

    // Get all RFQs
    getAllRFQs: builder.query({
      query: () => ({
        url: '/quote-api/all-rfq/',
        method: 'GET',
      }),
      providesTags: (result) =>
        result?.data?.length
          ? [
              ...result.data.map(({id}) => ({type: 'RFQ', id})),
              {type: 'RFQ', id: 'LIST'},
            ]
          : [{type: 'RFQ', id: 'LIST'}],
    }),

    acceptRFQ: builder.mutation({
      query: (RFQ_id) => ({
        url: `/quote-api/rfq-accept?RFQ_id=${RFQ_id}`,
        method: 'PUT',
        body: {},
      }),
      invalidatesTags: (result, error, RFQ_id) => [
        {type: 'RFQ', id: 'LIST'},
        {type: 'RFQ', id: RFQ_id},
      ],
    }),

    // Reject RFQ (Admin)
    rejectRFQ: builder.mutation({
      query: (RFQ_id) => ({
        url: `/quote-api/rfq-reject?RFQ_id=${RFQ_id}`,
        method: 'PUT',
        body: {},
      }),
      invalidatesTags: (result, error, RFQ_id) => [
        {type: 'RFQ', id: 'LIST'},
        {type: 'RFQ', id: RFQ_id},
      ],
    }),

    // Filter RFQs by Status
    filterRFQByStatus: builder.query({
      query: (quote_status) => ({
        url: `/quote-api/rfq-filter?quote_status=${quote_status}`,
        method: 'GET',
      }),
      providesTags: (result) =>
        result?.data ? result.data.map(({id}) => ({type: 'RFQ', id})) : [],
    }),

    // Get RFQ Details
    getRFQDetails: builder.query({
      query: (RFQ_id) => ({
        url: `/quote-api/get?RFQ_id=${RFQ_id}&_=${new Date().getTime()}`,
        method: 'GET',
      }),
      providesTags: (result, error, RFQ_id) => [{type: 'RFQ', id: RFQ_id}],
    }),
  }),
});

export const {
  useCreateRFQMutation,
  useUpdateRFQMutation,
  useGetAllRFQsQuery,
  useAcceptRFQMutation,
  useRejectRFQMutation,
  useFilterRFQByStatusQuery,
  useGetRFQDetailsQuery,
} = RFQApi;
