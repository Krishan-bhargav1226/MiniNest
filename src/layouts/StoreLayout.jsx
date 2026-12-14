import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";
import "./StoreLayout.css";

function StoreLayout() {
  return (
    <>
      <Navbar />
      <div className="store-layout__page">
        <Outlet />
      </div>
      <Footer />
    </>
  );
}

export default StoreLayout;
