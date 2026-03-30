// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Layoutlar
import Layout from "./components/Layout";
import SellerDashboardLayout from "./pages/SellerDashboardLayout";
import ErrorPage from "./components/ErrorPage";

// Mijoz (Client) sahifalari
import Home from "./components/Home";
import Elektronika from "./components/Elektronika";
import Kiyim from "./components/Kiyim";
import Poyabzallar from "./components/Poyabzallar";
import ProductDetail from "./components/ProductDetail";
import Accessories from "./components/Accessories";
import Cart from "./components/Cart";
import Uyrozgor from "./components/Uyjihozlari";
import QishgiKolleksiya from "./components/QishgiKolleksiya";
import Gozallik from "./components/Gozallik";
import Kanselyariya from "./components/Kanselyariya";
import Profile from "./components/Profile";
import Topshirishpunktlari from "./components/Topshirishpunkti";
import Checkout from "./components/Checkout";
import OrderSuccess from "./components/Ordersuccess";

// Seller sahifalari
import SellerLanding from "../public/SellerLanding"
import CreateStore from "../public/CreateStore"

// Seller ichki sahifalari (pages papkasida)
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import Supplies from "./pages/Supplies";
import FbsDbs from "./pages/FbsDbs";
import Promotion from "./pages/Promotion";
import Analytics from "./pages/Analytics";
import Reports from "./pages/Reports";
import PersonalInfo from "./pages/PersonalInfo";
import Reviews from "./pages/Reviews";
import Marketing from "./pages/Marketing"
import AddProduct from "./pages/AddProduct";

export default function App() {
  return (
    <Router>
      <Routes>

        {/* ====================== MIJOZ TOMONI ====================== */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/elektronika" element={<Elektronika />} />
          <Route path="/kiyim" element={<Kiyim />} />
          <Route path="/poyabzallar" element={<Poyabzallar />} />
          <Route path="/aksessuarlar" element={<Accessories />} />
          <Route path="/uy-rozgor" element={<Uyrozgor />} />
          <Route path="/qishgi-kolleksiya" element={<QishgiKolleksiya />} />
          <Route path="/gozallik" element={<Gozallik />} />
          <Route path="/kanselyariya" element={<Kanselyariya />} />
          
          <Route path="/profile" element={<Profile />} />
          <Route path="/topshirishpunktlari" element={<Topshirishpunktlari />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/success" element={<OrderSuccess />} />
          <Route path="/product/:category/:id" element={<ProductDetail />} />
          
          <Route path="*" element={<ErrorPage />} />
        </Route>

        {/* ====================== SELLER TOMONI ====================== */}
        <Route path="/uzum-seller" element={<SellerLanding />} />
        <Route path="/create-store" element={<CreateStore />} />

        {/* Seller Dashboard - To'g'ri nested route */}
        <Route path="/seller-dashboard" element={<SellerDashboardLayout />}>
          <Route index element={<Dashboard />} />                    {/* /seller-dashboard */}
          <Route path="dashboard" element={<Dashboard />} />        {/* /seller-dashboard/dashboard */}
          <Route path="products" element={<Products />} />
          <Route path="orders" element={<Orders />} />
          <Route path="supplies" element={<Supplies />} />
          <Route path="fbs-dbs" element={<FbsDbs />} />
          <Route path="promotion" element={<Promotion />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="reports" element={<Reports />} />
          <Route path="personal" element={<PersonalInfo />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="marketing" element={<Marketing />} />
          <Route path="add-product" element={<AddProduct />} />
        </Route>

      </Routes>

      {/* Toast Notification */}
      <Toaster 
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#333",
            color: "#fff",
            borderRadius: "12px",
            padding: "16px",
          },
        }}
      />
    </Router>
  );
}