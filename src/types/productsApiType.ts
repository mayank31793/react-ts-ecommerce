
export interface Product {
  brand: string;
  category: string;
  id: number;
  price: number;
  description:string,
  images:string[]
}

export interface ProductResponse {
  products: Product[];
}

export interface reviewDetail{
  reviewerName:string,
  comment:string,
  rating:number,
  date:string
}

export interface ProductDetail {
  title?:string,
  description?:string,
  price?:number,
  images?:string[],
  reviews?:reviewDetail[],
  itemCount?:number
}

export interface ProductsCategory {
  slug:string,
  name:string,
  url:string
}

export interface ProductsCategoryArray {
  productsCategoryArray:ProductsCategory[]
}