import {createApi} from '@reduxjs/toolkit/query/react';
import baseQuery from './baseApi';
import {tagTypes} from './tags';

export const OrderApi = createApi({
  reducerPath: 'orderApi',
  baseQuery: baseQuery,
  tagTypes: [tagTypes.ORDER],
  endpoints: (builder) => ({
    // Get orders by user
    getOrdersByUser: builder.query({
      query: () => ({
        url: 'order-api/orders/',
        method: 'GET',
      }),
      providesTags: (result = []) =>
        result?.data
          ? [
              ...result.data.map(({id}) => ({type: 'Order', id})),
              {type: 'Order', id: 'LIST'},
            ]
          : [{type: 'Order', id: 'LIST'}],
    }),

    getOrderDetail: builder.query({
      query: (orderId) => ({
        url: `/order-api/get?order_id=${orderId}`,
        method: 'GET',
      }),
      providesTags: (result, error, orderId) =>
        result?.data
          ? [{type: 'Order', id: result.data.order_id}]
          : [{type: 'Order', id: orderId}],
    }),

    placeOrder: builder.mutation({
      query: (data) => ({
        url: '/order-api/create/',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{type: 'Order', id: 'LIST'}],
    }),
  }),
});

export const {
  useGetOrdersByUserQuery,
  useGetOrderDetailQuery,
  usePlaceOrderMutation,
} = OrderApi;
