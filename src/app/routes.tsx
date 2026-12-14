import { lazy, type ComponentType } from "react";
import { Navigate, useParams, type RouteObject } from "react-router-dom";
import { AccountLayout } from "@/components/layout/AccountLayout";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { StoreLayout } from "@/components/layout/StoreLayout";
import Home from "@/pages/Home/Home";
import { GuestRoute, Lazy, ProtectedRoute } from "./shell";

const Shop = lazy(() => import("@/pages/Shop/Shop"));
const ProductDetails = lazy(() => import("@/pages/Product/ProductDetails"));
const Cart = lazy(() => import("@/pages/Cart/Cart"));
const Wishlist = lazy(() => import("@/pages/Wishlist/Wishlist"));
const Checkout = lazy(() => import("@/pages/Checkout/Checkout"));
const Payment = lazy(() => import("@/pages/Payment/Payment"));
const OrderSuccess = lazy(() => import("@/pages/OrderSuccess/OrderSuccess"));
const NotFound = lazy(() => import("@/pages/NotFound/NotFound"));

const Login = lazy(() => import("@/pages/Auth/Login"));
const Register = lazy(() => import("@/pages/Auth/Register"));
const ForgotPassword = lazy(() => import("@/pages/Auth/ForgotPassword"));
const VerifyOtp = lazy(() => import("@/pages/Auth/VerifyOtp"));
const ResetPassword = lazy(() => import("@/pages/Auth/ResetPassword"));

const Dashboard = lazy(() => import("@/pages/Account/Dashboard"));
const Orders = lazy(() => import("@/pages/Account/Orders"));
const OrderDetail = lazy(() => import("@/pages/Account/OrderDetail"));
const Addresses = lazy(() => import("@/pages/Account/Addresses"));
const Profile = lazy(() => import("@/pages/Account/Profile"));
const ChangePassword = lazy(() => import("@/pages/Account/ChangePassword"));

const About = lazy(() => import("@/pages/Info/About"));
const Contact = lazy(() => import("@/pages/Info/Contact"));
const Faq = lazy(() => import("@/pages/Info/Faq"));
const ShippingPolicy = lazy(() => import("@/pages/Info/ShippingPolicy"));
const ReturnPolicy = lazy(() => import("@/pages/Info/ReturnPolicy"));
const PrivacyPolicy = lazy(() => import("@/pages/Info/PrivacyPolicy"));
const Terms = lazy(() => import("@/pages/Info/Terms"));

const el = (Page: ComponentType) => (
  <Lazy>
    <Page />
  </Lazy>
);

const go = (to: string) => <Navigate to={to} replace />;

function LegacyOrderRedirect() {
  const { id } = useParams();
  return <Navigate to={id ? `/orders/${id}` : "/orders"} replace />;
}

export const appRoutes: RouteObject[] = [
  {
    element: <GuestRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: "/login", element: el(Login) },
          { path: "/register", element: el(Register) },
          { path: "/signup", element: go("/register") },
          { path: "/forgot-password", element: el(ForgotPassword) },
          { path: "/verify-otp", element: el(VerifyOtp) },
          { path: "/reset-password", element: el(ResetPassword) },
        ],
      },
    ],
  },
  {
    element: <StoreLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/shop", element: el(Shop) },
      { path: "/keychains", element: go("/shop?collection=keychains") },
      { path: "/accessories", element: go("/shop?collection=accessories") },
      { path: "/stationery", element: go("/shop?collection=stationery") },
      { path: "/product/:id", element: el(ProductDetails) },
      { path: "/product-details", element: go("/shop") },
      { path: "/cart", element: el(Cart) },
      { path: "/wishlist", element: el(Wishlist) },
      { path: "/about", element: el(About) },
      { path: "/contact", element: el(Contact) },
      { path: "/faq", element: el(Faq) },
      { path: "/shipping-policy", element: el(ShippingPolicy) },
      { path: "/return-policy", element: el(ReturnPolicy) },
      { path: "/returns", element: go("/return-policy") },
      { path: "/privacy-policy", element: el(PrivacyPolicy) },
      { path: "/privacy", element: go("/privacy-policy") },
      { path: "/terms", element: el(Terms) },
      {
        element: <ProtectedRoute />,
        children: [
          { path: "/checkout", element: el(Checkout) },
          { path: "/payment", element: el(Payment) },
          { path: "/order-success", element: el(OrderSuccess) },
          {
            element: <AccountLayout />,
            children: [
              { path: "/dashboard", element: el(Dashboard) },
              { path: "/orders", element: el(Orders) },
              { path: "/orders/:id", element: el(OrderDetail) },
              { path: "/address", element: el(Addresses) },
              { path: "/profile", element: el(Profile) },
              { path: "/change-password", element: el(ChangePassword) },
            ],
          },
          { path: "/my-orders", element: go("/orders") },
          { path: "/my-address", element: go("/address") },
          { path: "/order-details/:id", element: <LegacyOrderRedirect /> },
          { path: "/order-tracking/:id?", element: <LegacyOrderRedirect /> },
        ],
      },
      { path: "*", element: el(NotFound) },
    ],
  },
];
