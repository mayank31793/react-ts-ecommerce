import { Route, Routes } from "react-router-dom"
import { lazy } from "react"
import Navbar from "./components/Navbar"
const Home = lazy(() => import("./pages/Home"))
const Cart = lazy(() => import("./pages/Cart"))
const Auth = lazy(() => import("./pages/Auth"))
const ProductDetail = lazy(() => import("./pages/ProductDetail"))

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/productDetail/:id" element={<ProductDetail />} />
      </Routes>
    </>
  )
}

export default App