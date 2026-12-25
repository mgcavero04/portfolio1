import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithErrorHandling } from "../../app/api/baseApi";
import type { Basket} from "../../app/models/basket";

export const basketApi = createApi({
    reducerPath: "basketApi",
    baseQuery: baseQueryWithErrorHandling,
    tagTypes: ["Basket"],
    endpoints: (builder) => ({  
        fetchBasket: builder.query<Basket, void>({
            query: () => "basket",
            providesTags: ["Basket"]
        }),
        AddItemToBasket: builder.mutation<Basket, { productId: number; quantity: number }>({
            query: ({ productId, quantity }) => ({
                url: `basket?productId=${productId}&quantity=${quantity}`,
                method: "POST",
            }),
            onQueryStarted: async (_, { dispatch, queryFulfilled }) => {
                const isNewBasket = false;
                try {
                    await queryFulfilled;
                    if (isNewBasket) 
                        dispatch(basketApi.util.invalidateTags(["Basket"]));
                    
                } catch (error) {
                    console.log(error);
                }
            }
        }),
        RemoveItemFromBasket: builder.mutation<void, { productId: number; quantity: number }>({
            query: ({ productId, quantity }) => ({
                url: `basket?productId=${productId}&quantity=${quantity}`,
                method: "DELETE",
            })
        })
        
    })
});
export const { useFetchBasketQuery, useAddItemToBasketMutation, useRemoveItemFromBasketMutation } = basketApi;