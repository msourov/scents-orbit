import {createApi} from '@reduxjs/toolkit/query/react';
import baseQuery from './baseApi';
import {tagTypes} from './tags';

export const productApi = createApi({
  reducerPath: 'productApi',
  baseQuery: baseQuery,
  tagTypes: [tagTypes.PRODUCT],
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: (page = 1) => ({
        url: `/product-api/product-all?page=${page}`,
        method: 'GET',
      }),
      providesTags: (result = []) =>
        result?.data
          ? [
              ...result.data.map(({id}) => ({type: 'Product', id})),
              {type: 'Product', id: 'LIST'},
            ]
          : [{type: 'Product', id: 'LIST'}],
    }),
    getSingleProduct: builder.query({
      query: (id) => ({
        url: `/product-api/product?product_id=${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{type: 'Product', id}],
    }),
    searchProduct: builder.query({
      query: (name) => ({
        url: `/product-api/search?query=${name}`,
        method: 'GET',
      }),
      providesTags: [{type: 'Product', id: 'LIST'}],
    }),
    createSingleProduct: builder.mutation({
      query: (data) => ({
        url: '/product-api/product-create/',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{type: 'Product', id: 'LIST'}],
    }),
    editProduct: builder.mutation({
      query: ({id, data}) => ({
        url: `/product-api/product-update?product_id=${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, {id}) => [{type: 'Product', id}],
    }),
    deleteProduct: builder.mutation({
      query: ({id}) => ({
        url: `/product-api/product-delete?product_id=${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, {id}) => [{type: 'Product', id}],
    }),
    saveDrafts: builder.mutation({
      query: (drafts) => ({
        url: '/order-api/save-draft/',
        method: 'POST',
        body: drafts,
      }),
      invalidatesTags: [{type: 'Product', id: 'LIST'}],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetSingleProductQuery,
  useSearchProductQuery,
  useCreateSingleProductMutation,
  useEditProductMutation,
  useDeleteProductMutation,
  useSaveDraftsMutation,
} = productApi;
