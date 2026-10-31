import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Campaign from "./pages/Campaign.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Products from "./pages/Products.jsx";
import Product from "./pages/Product.jsx";
import Cart from "./pages/Cart.jsx";
import NewArrivals from "./pages/NewArrivals.jsx";

import AdminLayout from "./admin/AdminLayout.jsx";
import AdminHome from "./admin/AdminHome.jsx";
import AdminFaq from "./admin/AdminFaq.jsx";
import AdminProducts from "./admin/AdminProducts.jsx";
import AdminProduct from "./admin/AdminProduct.jsx";
import AdminCreateProduct from "./admin/AdminCreateProduct.jsx";

import { AuthProvider } from "./AuthContext.jsx";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/campaign" element={<Campaign />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/products" element={<Products />}/>
          <Route path="/product" element={<Product />}/>
          <Route path="/cart" element={<Cart />}/>
          <Route path="/new-arrivals" element={<NewArrivals/>}/>

          <Route path="/admin" element={<AdminLayout/>}>
            <Route index element={<AdminHome/>}/>
            <Route path="faq" element={<AdminFaq/>}/>
            <Route path="products" element={<AdminProducts/>}/>
            <Route path="products/product" element={<AdminProduct/>}/>
            <Route path="/admin/products/create" element={<AdminCreateProduct />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App
