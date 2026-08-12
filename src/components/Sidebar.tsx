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
      <div className="border-r pl-2">
        <h1 className="font-bold text-2xl ">Categories</h1>
        {productCategoryList?.map((resp) => (
          <p
            key={resp.url}
            onClick={() => getCategory(resp.slug)}
            className={`cursor-pointer ${activeClass == resp.slug ? "font-bold bg-amber-400" : ""}`}
          >
            {resp.name}
          </p>
        ))}
      </div>
    </>
  );
};

export default Sidebar;
