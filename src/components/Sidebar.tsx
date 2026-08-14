import { useEffect, useState } from "react";
import type { ProductsCategoryArray } from "../types/productsApiType";
import { getProductCategories } from "../api/productsApi";
import { useSearchParams } from "react-router-dom";

const Sidebar = () => {
  const [searchParam, setSearchParam] = useSearchParams();
  const [activeClass, setActiveClass] = useState<string>();

  const [productCategoryList, setProductCategoryList] =
    useState<ProductsCategoryArray>();

  useEffect(() => {
    getProductCategories().then((res) => setProductCategoryList(res.data));
  }, []);

  const getCategory = (slug: string) => {
    console.log("slug => ", slug);
    setSearchParam({
      category: slug,
    });
    setActiveClass(slug);
  };

  return (
    <>
      <div className="border-r border-gray-200 bg-white px-4 py-6">
        <h1 className="mb-4 text-xl font-bold text-gray-900">Categories</h1>
        <div className="flex flex-col gap-1">
          {productCategoryList?.map((resp) => (
            <p
              key={resp.url}
              onClick={() => getCategory(resp.slug)}
              className={`cursor-pointer rounded-md px-3 py-2 text-sm capitalize transition-colors duration-200 ${activeClass == resp.slug ? "bg-blue-600 font-semibold text-white" : "text-gray-700 hover:bg-gray-100"}`}
            >
              {resp.name}
            </p>
          ))}
        </div>
      </div>
    </>
  );
};

export default Sidebar;
