import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseApi = createApi({
  reducerPath: "meghbunonApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL || "/api",
  }),
  tagTypes: ["Product", "Category", "Lookbook"],
  keepUnusedDataFor: 300,
  endpoints: () => ({}),
});
