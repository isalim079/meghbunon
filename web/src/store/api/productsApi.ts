import { baseApi } from "./baseApi";
import type {
  EnquiryPayload,
  EnquiryResponse,
  PaginatedProductsResponse,
  ProductFilterParams,
} from "@/types/api";
import type { Product } from "@/types/product";

export const productsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<PaginatedProductsResponse, ProductFilterParams>({
      query: (params) => {
        const sp = new URLSearchParams();
        if (params.category) sp.set("category", params.category);
        if (params.sizes?.length) sp.set("size", params.sizes.join(","));
        if (params.colors?.length) sp.set("color", params.colors.join(","));
        if (typeof params.min === "number") sp.set("min", String(params.min));
        if (typeof params.max === "number") sp.set("max", String(params.max));
        if (params.sort) sp.set("sort", params.sort);
        if (params.page) sp.set("page", String(params.page));
        if (params.limit) sp.set("limit", String(params.limit));
        if (params.q) sp.set("q", params.q);
        return `/products?${sp.toString()}`;
      },
      providesTags: ["Product"],
    }),
    getProductsByIds: builder.query<PaginatedProductsResponse, string[]>({
      query: (ids) => `/products?ids=${encodeURIComponent(ids.join(","))}`,
      providesTags: ["Product"],
    }),
    getProductBySlug: builder.query<Product, string>({
      query: (slug) => `/products/${slug}`,
      providesTags: (_res, _err, slug) => [{ type: "Product", id: slug }],
    }),
    submitEnquiry: builder.mutation<EnquiryResponse, EnquiryPayload>({
      query: (body) => ({
        url: "/enquiry",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductsByIdsQuery,
  useGetProductBySlugQuery,
  useSubmitEnquiryMutation,
} = productsApi;
