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
    console.log("added to cart");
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
          <button
            onClick={addToCart}
            className="rounded-xs bg-amber-600 px-3 py-1 border-amber-900 cursor-pointer"
          >
            Add To Cart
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
