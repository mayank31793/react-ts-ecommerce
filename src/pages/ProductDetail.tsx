import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../api/productsApi";
import type { ProductDetail } from "../types/productsApiType";

const ProductDetail = () => {
  const [productDetail, setProductDetail] = useState<ProductDetail>();
  const { id } = useParams<{ id: string | undefined }>();
  const [activeImage, setActiveImage] = useState<string>();
  const [showimageCarousel, setShowimageCarousel] = useState<boolean>(false);
  const reviewSection = useRef<HTMLDivElement>(null);
  const [itemCount, setItemCount] = useState<number>(1);
  const [isItemAddedInCart, setIsItemAddedInCart] = useState<boolean>(false);

  useEffect(() => {
    if (!id) return;
    getProductById(id).then((res) => {
      setProductDetail(res.data);
      setActiveImage(res.data.images[0]);
      if (res.data.images.length > 1) {
        setShowimageCarousel(!showimageCarousel);
      }
    });
  }, [id]);

  const addToCart = () => {
    const addedItem: ProductDetail[] = [{ ...productDetail, itemCount: itemCount }];
    if (!localStorage.getItem("cartItems")) {
      localStorage.setItem("cartItems", JSON.stringify(addedItem));
      setIsItemAddedInCart(true);
    }
    else{
      console.log(JSON.parse(localStorage.getItem('cartItems'),addedItem))
      console.log(addedItem)
      const newArr:ProductDetail[]= [...JSON.parse(localStorage.getItem('cartItems')),...addedItem]
      console.log('newArr',newArr)
      localStorage.setItem("cartItems", JSON.stringify(newArr));
      setIsItemAddedInCart(true)
    }
  };

  const handleIncrementCount = () => {
    setItemCount(itemCount + 1);
  };

  const handleDecrementCount = () => {
    if (itemCount != 1) {
      setItemCount(itemCount - 1);
    }
  };

  const handleSelectedImage = (imgSrc: string) => {
    setActiveImage(imgSrc);
  };

  const getReviews = () => {
    reviewSection.current?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 px-6 py-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div>
            <div className="flex h-96 items-center justify-center rounded-lg border border-gray-200 bg-white p-4">
              <img
                src={activeImage}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            {showimageCarousel && (
              <div>
                <div className="mt-4 flex items-center justify-center gap-2">
                  {productDetail?.images.map((res) => (
                    <div
                      className={`h-[80px] w-[80px] cursor-pointer overflow-hidden rounded-md border p-1 transition-colors duration-200 ${activeImage === res ? "border-blue-600" : "border-gray-200 hover:border-gray-400"}`}
                      onClick={() => handleSelectedImage(res)}
                    >
                      <img src={res} className="h-full w-full object-contain" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="relative rounded-lg border border-gray-200 bg-white p-6">
            <div
              className="absolute top-4 right-4 cursor-pointer text-sm text-blue-600 underline"
              onClick={getReviews}
            >
              Reviews {productDetail?.reviews.length}
            </div>
            <div className="pr-24 text-2xl font-bold text-gray-900">
              {productDetail?.title}
            </div>
            <div className="text mt-3 text-sm text-gray-600">
              {productDetail?.description}
            </div>
            <div className="mt-4 text-2xl font-bold text-gray-900">
              {`$ ${productDetail?.price}`}
            </div>
            <div className="mt-4 flex justify-start">
              <button
                onClick={handleDecrementCount}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-l-md bg-gray-600 font-bold text-white hover:bg-gray-700"
              >
                -
              </button>
              <input
                type="number"
                value={itemCount}
                className="h-8 w-12 border-y border-gray-300 text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
              <button
                onClick={handleIncrementCount}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-r-md bg-gray-600 font-bold text-white hover:bg-gray-700"
              >
                +
              </button>
            </div>
            <button
              onClick={addToCart}
              className="mt-4 cursor-pointer rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-700"
            >
              {isItemAddedInCart ? (
                <Link to="/cart">Go to Cart</Link>
              ) : (
                "Add To Cart"
              )}
            </button>
          </div>
        </div>
        <div className="review section mt-10" ref={reviewSection}>
          <h1 className="mb-4 text-xl font-bold text-gray-900">Reviews</h1>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {productDetail?.reviews.map((res) => (
              <div className="relative rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                <p className="font-semibold text-gray-900">
                  {res.reviewerName}
                </p>
                <p className="mt-1 text-sm text-gray-600">{res.comment}</p>
                <p className="mt-2 text-xs text-gray-400">
                  Reviewed On {new Date(res.date).toLocaleDateString()}
                </p>
                <p className="absolute top-4 right-4 text-sm font-medium text-blue-600">
                  {" "}
                  {`Rating: (${res.rating}/5)`}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetail;
