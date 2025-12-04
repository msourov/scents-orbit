import {createApi} from '@reduxjs/toolkit/query/react';
import baseQuery from './baseApi';
import {tagTypes} from './tags';

export const QuoteApi = createApi({
  reducerPath: 'quoteApi',
  baseQuery: baseQuery,
  tagTypes: [tagTypes.QUOTE],
  endpoints: (builder) => ({
    getAllQuotes: builder.query({
      query: () => ({
        url: '/quote-api/quotes-by-author/',
        method: 'GET',
      }),
      providesTags: (result = []) =>
        result?.data
          ? [
              ...result.data.map(({id}) => ({type: 'Quote', id})),
              {type: 'Quote', id: 'LIST'},
            ]
          : [{type: 'Quote', id: 'LIST'}],
    }),

    // Get quotes by RFQ
    getQuotesByRFQ: builder.query({
      query: (rfqId) => ({
        url: `/order-api/quotes/rfq/${rfqId}/`,
        method: 'GET',
      }),
      providesTags: (result, error, rfqId) => [{type: 'Quote', id: rfqId}],
    }),
  }),
});

export const {useGetAllQuotesQuery, useGetQuotesByRFQQuery} = QuoteApi;
