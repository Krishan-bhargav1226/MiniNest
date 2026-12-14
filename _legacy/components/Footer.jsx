import { useNavigate } from "react-router-dom";

function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="hidden md:block bg-[#202A50] text-white">
      <div className="max-w-7xl mx-auto px-6 pt-12 pb-5">
        <div className="grid grid-cols-4 gap-10">
          <div>
            <h2 className="text-2xl font-bold">🍂 MiniNest</h2>
            <p className="text-[10px] tracking-[3px] text-[#D9B979] mt-1">
              LITTLE JOYS STORE
            </p>
            <p className="text-sm text-gray-300 mt-4 leading-6">
              Bringing little happiness to your everyday life with cute
              keychains and stationery essentials.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-[#D9B979] mb-4">Quick Links</h3>
            <div className="flex flex-col items-start gap-3 text-sm text-gray-300">
              <button onClick={() => navigate("/")}>Home</button>
              <button onClick={() => navigate("/shop")}>Shop</button>
              <button onClick={() => navigate("/about")}>About Us</button>
              <button onClick={() => navigate("/contact")}>Contact</button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-[#D9B979] mb-4">Customer Care</h3>
            <div className="flex flex-col items-start gap-3 text-sm text-gray-300">
              <button onClick={() => navigate("/faq")}>FAQs</button>
              <button onClick={() => navigate("/privacy")}>Privacy Policy</button>
              <button onClick={() => navigate("/shipping-policy")}>Shipping Policy</button>
              <button onClick={() => navigate("/return-policy")}>Return Policy</button>
              <button onClick={() => navigate("/terms")}>Terms & Conditions</button>
              <button onClick={() => navigate("/contact")}>Help Center</button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-[#D9B979] mb-4">My Account</h3>
            <div className="flex flex-col items-start gap-3 text-sm text-gray-300">
              <button onClick={() => navigate("/profile")}>My Profile</button>
              <button onClick={() => navigate("/orders")}>My Orders</button>
              <button onClick={() => navigate("/wishlist")}>Wishlist</button>
              <button onClick={() => navigate("/cart")}>My Cart</button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-10 pt-6 text-center text-xs text-gray-400">
          © 2026 MiniNest. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
