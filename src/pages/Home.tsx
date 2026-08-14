import { useEffect, useState } from "react";
import {
  getProductFromCategory,
  getProductFromSearch,
  getProducts,
  type Product,
} from "../api/productsApi";
import Sidebar from "../components/Sidebar";
// import { Grid } from "react-window";
import { Link, useSearchParams } from "react-router-dom";

const Home = () => {
  const [productsList, getProductsList] = useState<Product[]>([]);

  const [searchParam] = useSearchParams();
  const category = searchParam.get("category");
  const searchCategory = searchParam.get("search");

  useEffect(() => {
    if (category) {
      getProductFromCategory(category).then((res) =>
        getProductsList(res.data.products),
      );
    } else if (searchCategory) {
      getProductFromSearch(searchCategory).then((res) =>
        getProductsList(res.data.products),
      );
    } else {
      getProducts().then((res) => getProductsList(res.data.products));
      // getProducts().then(res => console.log(res.data.products))
    }
  }, [category,searchCategory]);
  return (
    <>
      <div className="grid grid-cols-[250px_1fr] min-h-screen bg-gray-50">
        <Sidebar />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6 py-8">
          {/* <Grid 
            style={{ height: "600px", width: "100%" }}
            columnCount={3} 
            columnWidth={200} 
            rowCount={Math.ceil(productsList.length / 3)} 
            rowHeight={150}
            cellProps={{}}
            cellComponent={({ columnIndex, rowIndex, style }) => {
              const index = rowIndex * 3 + columnIndex;
              const product = productsList[index];

              return (
                <div style={style}>
                  {product?.brand}
                </div>
              );
            }}
          /> */}

          {productsList.map((res) => (
            <div
              key={res.id}
              className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <div className="flex h-50 items-center justify-center bg-gray-100 p-4">
                <img
                  src={res.images[0]}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-4">
                <p className="line-clamp-2 text-sm text-gray-600">
                  {res.description}
                </p>
                <p className="text-lg font-bold text-gray-900">{` $ ${res.price}`}</p>
                <Link
                  to={`/productDetail/${res.id}`}
                  className="mt-auto inline-block rounded-md bg-blue-600 px-3 py-2 text-center text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-700"
                >
                  View Detail
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
