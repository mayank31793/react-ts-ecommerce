import api from "./axios";
import type { ProductResponse, ProductDetail, ProductsCategoryArray } from "../types/productsApiType";

export const getProducts = () => {
  return api.get<ProductResponse>("/products?limit=0");
};

export const getProductById = (id: string) => {
  return api.get<ProductDetail>(`/products/${id}`);
};

export const getProductCategories = () => {
  return api.get<ProductsCategoryArray>("/products/categories");
};

export const getProductFromCategory = (category:string) => {
  return api.get<ProductResponse>(`/products/category/${category}`);
};

export const getProductFromSearch = (search:string) => {
  return api.get<ProductResponse>(`/products/search?q=${search}`);
};


