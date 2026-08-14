import { NavLink, useSearchParams } from "react-router-dom";
import Search from "../svg/Search";
import { useState } from "react";

const Navbar = () => {
  const [searchedInputValue, setSearchedInputValue] = useState("");
    const [val,setVal] = useSearchParams()

  const handleSearchProduct = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setSearchedInputValue(e.target.value);

  };

  const searchParamRequestCall = () => {
    setVal({
        search:searchedInputValue
    })
  };

  return (
    <>
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-gray-900 px-6 py-3 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-white">Shop</h1>
        </div>
        <div className="relative w-80">
          <input
            type="text"
            value={searchedInputValue}
            className="h-10 w-full rounded-full bg-white pl-4 pr-10 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Search Products"
            onChange={(e) => handleSearchProduct(e)}
          />
          <div
            className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center text-gray-500 transition-colors duration-200 hover:text-blue-600"
            onClick={searchParamRequestCall}
          >
            <Search />
          </div>
        </div>
        <div className="flex items-center gap-1">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 ${isActive ? "bg-blue-600 text-white" : "text-gray-200 hover:bg-gray-800 hover:text-white"}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 ${isActive ? "bg-blue-600 text-white" : "text-gray-200 hover:bg-gray-800 hover:text-white"}`
            }
          >
            Cart
          </NavLink>
          <NavLink
            to="/auth"
            className={({ isActive }) =>
              `rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 ${isActive ? "bg-blue-600 text-white" : "text-gray-200 hover:bg-gray-800 hover:text-white"}`
            }
          >
            Sign In
          </NavLink>
        </div>
      </div>
    </>
  );
};

export default Navbar;
