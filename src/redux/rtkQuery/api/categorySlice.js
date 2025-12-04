// features/api/categorySlice.js
import {createApi} from '@reduxjs/toolkit/query/react';
import baseQuery from './baseApi';
import {tagTypes} from './tags';

export const categoryApi = createApi({
  reducerPath: 'categoryApi',
  baseQuery: baseQuery,
  tagTypes: [tagTypes.CATEGORY],
  endpoints: (builder) => ({
    getCategories: builder.query({
      query: () => '/product-api/cat-get/',
      transformResponse: (response) => response.data,
      providesTags: [tagTypes.CATEGORY],
    }),

    createCategory: builder.mutation({
      query: (body) => ({
        url: '/product-api/cat-create/',
        method: 'POST',
        body: {category_name: body.category_name},
      }),
      invalidatesTags: [tagTypes.CATEGORY],
    }),

    updateCategory: builder.mutation({
      query: ({category_id, category_name}) => ({
        url: `/product-api/cat-update/?category_id=${category_id}`,
        method: 'PUT',
        body: {category_name},
      }),
      invalidatesTags: [tagTypes.CATEGORY],
    }),

    deleteCategory: builder.mutation({
      query: (category_id) => ({
        url: `/product-api/cat-delete/?category_id=${category_id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [tagTypes.CATEGORY],
    }),

    getSub1Categories: builder.query({
      query: () => '/product-api/sub1-get/',
      transformResponse: (response) => response.data,
    }),

    getSub2Categories: builder.query({
      query: () => '/product-api/sub2-get/',
      transformResponse: (response) => response.data,
    }),

    createSub1: builder.mutation({
      query: (body) => ({
        url: '/product-api/sub1-create/',
        method: 'POST',
        body,
      }),
      invalidatesTags: [tagTypes.CATEGORY],
    }),

    createSub2: builder.mutation({
      query: (body) => ({
        url: '/product-api/sub2-create/',
        method: 'POST',
        body,
      }),
      invalidatesTags: [tagTypes.CATEGORY],
    }),

    createSub3: builder.mutation({
      query: (body) => ({
        url: '/product-api/sub3-create/',
        method: 'POST',
        body,
      }),
      invalidatesTags: [tagTypes.CATEGORY],
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useGetSub1CategoriesQuery,
  useGetSub2CategoriesQuery,
  useCreateSub1Mutation,
  useCreateSub2Mutation,
  useCreateSub3Mutation,
} = categoryApi;
