import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Product } from "../types/product-type.ts";
import type { Comment } from "../types/comment-type.ts";
import { baseUrl, productsConstants } from '@/constatnts.ts';

export const productsApi = createApi({
    reducerPath: 'productsApi',
    baseQuery: fetchBaseQuery({
        baseUrl: baseUrl,
        prepareHeaders: (headers) => {
            headers.set('Content-Type', 'application/json');
            return headers;
        },
    }),
    tagTypes: ['Products', 'Comments'],
    endpoints: (builder) => ({
        getProducts: builder.query<Product[], void>({
            query: () => productsConstants.getProducts,
            providesTags: (result) =>
                result
                    ? [
                        ...result.map(({ id }) => ({ type: 'Products' as const, id })),
                        { type: 'Products', id: 'LIST' },
                    ]
                    : [{ type: 'Products', id: 'LIST' }],
        }),
        getComments: builder.query<Comment[], number>({
            query: (productId) => productsConstants.getProductById(productId),
            providesTags: (_result, _error, productId) => [
                { type: 'Comments', id: productId },
            ],
        }),
        addComment: builder.mutation<Comment, { productId: number; text: string }>({
            query: ({ productId, text }) => ({
                url: productsConstants.getProductById(productId),
                method: 'POST',
                body: { text },
            }),
            invalidatesTags: (_result, _error, { productId }) => [
                { type: 'Comments', id: productId },
            ],
        }),
        deleteProduct: builder.mutation<void, number>({
            query: (id) => ({
                url: productsConstants.getProductById(id),
                method: 'DELETE',
            }),
            invalidatesTags: (_result, _error, id) => [
                { type: 'Products', id },
                { type: 'Products', id: 'LIST' }
            ],
        }),
        addProduct: builder.mutation<Product, Partial<Product>>({
            query: (newProduct) => ({
                url: productsConstants.getProducts,
                method: 'POST',
                body: newProduct,
            }),
            invalidatesTags: [{ type: 'Products', id: 'LIST' }],
        }),
        getProductById: builder.query<Product, number>({
            query: (id) => productsConstants.getProductById(id),
            providesTags: (_result, _error, id) => [{ type: 'Products', id }],
        }),
        deleteComment: builder.mutation<void, { productId: number }>({
            query: ({ productId }) => ({
                url: productsConstants.getProductById(productId),
                method: 'DELETE',
            }),
            invalidatesTags: (_result, _error, { productId }) => [
                { type: 'Comments', id: productId },
            ],
        }),
    }),
});

export const {
    useGetProductsQuery,
    useGetCommentsQuery,
    useAddCommentMutation,
    useDeleteProductMutation,
    useAddProductMutation,
    useGetProductByIdQuery,
    useDeleteCommentMutation,
} = productsApi;

export default productsApi;
