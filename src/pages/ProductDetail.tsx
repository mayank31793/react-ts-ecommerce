import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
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
    setIsItemAddedInCart(true)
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
      <div className="grid grid-cols-2">
        <div>
          <div>
            <img src={activeImage} />
          </div>
          {showimageCarousel && (
            <div>
              <div className="flex items-center justify-center gap-2">
                {productDetail?.images.map((res) => (
                  <div
                    className="w-[150px] h-[150px]"
                    onClick={() => handleSelectedImage(res)}
                  >
                    <img src={res} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="relative">
          <div
            className="absolute top-2 right-2 cursor-pointer text-blue-400 underline"
            onClick={getReviews}
          >
            Reviews {productDetail?.reviews.length}
          </div>
          <div className="text-2xl">{productDetail?.title}</div>
          <div className="text">{productDetail?.description}</div>
          <div className="font-bold">{productDetail?.price}</div>
          <div className="flex justify-start">
            <button onClick={handleDecrementCount} className="bg-gray-500 w-5 h-5 text-indigo-50 cursor-pointer font-bold flex items-center justify-center">-</button>
            <input type="number" value={itemCount} className="w-10 h-5 border [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none text-center"/>
            <button onClick={handleIncrementCount} className="bg-gray-500 w-5 h-5 text-indigo-50 cursor-pointer font-bold flex items-center justify-center">+</button>
          </div>
          <button
            onClick={addToCart}
            className="rounded-xs bg-amber-600 px-3 py-1 border-amber-900 cursor-pointer mt-3"
          >
            {isItemAddedInCart ?"Added in Cart" :"Add To Cart"}
          </button>
        </div>
      </div>
      <div className="review section" ref={reviewSection}>
        <h1 className="ml-2">Reviews</h1>
        {productDetail?.reviews.map((res) => (
          <div className="border m-2 rounded-2xl p-3 relative">
            <p>{res.reviewerName}</p>
            <p>{res.comment}</p>
            <p>Reviewed On {new Date(res.date).toLocaleDateString()}</p>
            <p className="absolute top-2 right-2">
              {" "}
              {`Rating: (${res.rating}/5)`}
            </p>
          </div>
        ))}
      </div>
    </>
  );
};

export default ProductDetail;
