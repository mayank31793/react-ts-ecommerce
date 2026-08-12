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
      <div className="grid grid-cols-[250px_1fr]">
        <Sidebar />
        <div className="grid grid-cols-3 gap-8 px-3 py-5">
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
            <div key={res.id} className="border">
              <div className="h-50 flex items-center justify-center">
                <img
                  src={res.images[0]}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div>
                <p className="line-clamp-2">{res.description}</p>
                <p className="font-bold">{` $ ${res.price}`}</p>
                <Link to={`/productDetail/${res.id}`}>View Detail</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
