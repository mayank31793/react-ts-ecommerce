import { Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Cart from "./pages/Cart"
import Auth from "./pages/Auth"
import ProductDetail from "./pages/ProductDetail"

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