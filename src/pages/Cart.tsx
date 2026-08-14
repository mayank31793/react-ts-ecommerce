import { useState } from "react";
import type { ProductDetail } from "../types/productsApiType";
import CartIcon from "../svg/EmptyCart";

const Cart = () => {
  const [product, setProduct] = useState<ProductDetail | null>(() => {
    const storedItem = localStorage.getItem("cartItems");
    return storedItem ? (JSON.parse(storedItem) as ProductDetail) : null;
  });
  return (
    <>{product ?
      <div className="min-h-screen bg-gray-50 px-6 py-8">
        <h1 className="mb-6 text-xl font-bold text-gray-900">Your Cart</h1>
        <div className="flex flex-col gap-4">
          {product?.map(res => (
            <div className="flex items-center gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-md bg-gray-100 p-2">
                <img src={res.thumbnail} className="max-h-full max-w-full object-contain" />
              </div>
              <div className="flex flex-1 flex-col gap-1">
                <p className="font-semibold text-gray-900">{res.title}</p>
                <p className="line-clamp-2 text-sm text-gray-600">{res.description}</p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <p className="font-bold text-gray-900">$ {res.price}</p>
                <p className="text-sm text-gray-500">Qty: {res.itemCount}</p>
              </div>
            </div>
          ))}

        </div>
      </div> :
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-gray-50">
        <div className="h-16 w-16 fill-gray-300">
          <CartIcon />
        </div>
        <p className="text-gray-500">No Item in cart</p>
      </div>}
    </>
  );
};

export default Cart;


