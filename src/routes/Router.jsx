import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import StoreLayout from "../layouts/StoreLayout";
import About from "../pages/AboutUs";
import Cart from "../pages/CartPage";
import Checkout from "../pages/CheckoutPage";
import Contact from "../pages/ContactUs";
import Dashboard from "../pages/Dashboard";
import FAQ from "../pages/FAQ";
import Home from "../pages/Home";
import MyAddress from "../pages/MyAddress";
import MyOrders from "../pages/MyOrder";
import OrderDetails from "../pages/OrderDetails";
import OrderTracking from "../pages/OrderTracking";
import OrderSuccess from "../pages/OrderSuccess";
import Payment from "../pages/PaymentPage";
import PrivacyPolicy from "../pages/PrivacyPolicy";
import ProductDetails from "../pages/ProductDetails";
import Profile from "../pages/Profile";
import ReturnPolicy from "../pages/ReturnPolicy";
import ShippingPolicy from "../pages/ShippingPolicy";
import Shop from "../pages/ShopPage";
import TermsConditions from "../pages/TermsAndConditions";
import Wishlist from "../pages/Wishlist";
import NotFound from "../pages/404NotFound";
import ChangePassword from "../auth/ChangePassword";
import ForgotPassword from "../auth/ForgotPage";
import Login from "../auth/LoginPage";
import Register from "../auth/Register";
import ResetPassword from "../auth/ResetPassword";
import VerifyOTP from "../auth/VerifyOtp";
import AuthLayout from "../layouts/AuthLayout";
import ProtectedRoute from "./ProtectedRoute";

function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/signup" element={<Navigate to="/register" replace />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-otp" element={<VerifyOTP />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Route>

        <Route element={<StoreLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/keychains" element={<Navigate to="/shop?category=Keychains" replace />} />
          <Route path="/stationery" element={<Navigate to="/shop?category=Stationery" replace />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/product-details" element={<Navigate to="/shop" replace />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/my-orders" element={<Navigate to="/orders" replace />} />
          <Route path="/my-address" element={<Navigate to="/address" replace />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/shipping-policy" element={<ShippingPolicy />} />
          <Route path="/returns" element={<ReturnPolicy />} />
          <Route path="/return-policy" element={<ReturnPolicy />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsConditions />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<StoreLayout />}>
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/order-success" element={<OrderSuccess />} />
            <Route path="/orders" element={<MyOrders />} />
            <Route path="/order-details/:id" element={<OrderDetails />} />
            <Route path="/order-tracking" element={<OrderTracking />} />
            <Route path="/order-tracking/:id" element={<OrderTracking />} />
            <Route path="/address" element={<MyAddress />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/change-password" element={<ChangePassword />} />
          </Route>
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default Router;
