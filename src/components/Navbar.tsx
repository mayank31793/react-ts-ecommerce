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
      <div className="flex justify-between px-4 py-2 bg-yellow-700">
        <div>
          <h1 className="text-black text-2xl font-bold">Shop</h1>
        </div>
        <div className="relative">
          <input
            type="text"
            value={searchedInputValue}
            className="bg-amber-100 rounded-2xl w-80 h-8 focus pl-3"
            placeholder="Search Products"
            onChange={(e) => handleSearchProduct(e)}
          />
          <div
            className="w-7 h-7 absolute top-0 right-1 cursor-pointer"
            onClick={searchParamRequestCall}
          >
            <Search />
          </div>
        </div>
        <div>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `p-2 text-amber-50 font-bold ${isActive ? "bg-yellow-300" : ""}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `p-2 text-amber-50 font-bold ${isActive ? "bg-yellow-300" : ""}`
            }
          >
            Cart
          </NavLink>
          <NavLink
            to="/auth"
            className={({ isActive }) =>
              `p-2 text-amber-50 font-bold ${isActive ? "bg-yellow-300" : ""}`
            }
          >
            Auth
          </NavLink>
        </div>
      </div>
    </>
  );
};

export default Navbar;
