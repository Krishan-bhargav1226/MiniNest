
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const navigate = useNavigate();
  const {
    cartItems,
    cartCount,
    updateQuantity,
    removeFromCart,
  } = useCart();

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);

  const increaseQty = (id) => {
    const item = cartItems.find((cartItem) => cartItem.id === id);
    if (item) updateQuantity(id, item.quantity + 1);
    setDiscount(0);
    setCouponApplied(false);
  };

  const decreaseQty = (id) => {
    const item = cartItems.find((cartItem) => cartItem.id === id);
    if (item) updateQuantity(id, Math.max(1, item.quantity - 1));
    setDiscount(0);
    setCouponApplied(false);
  };

  const removeItem = (id) => {
    removeFromCart(id);
    setDiscount(0);
    setCouponApplied(false);
  };

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal > 0 && subtotal < 499 ? 49 : 0;
  const total = subtotal + shipping - discount;

  const totalItems = cartCount;

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "MINI10" && subtotal > 0) {
      setDiscount(Math.round(subtotal * 0.1));
      setCouponApplied(true);
      alert("Coupon applied successfully!");
    } else {
      setDiscount(0);
      setCouponApplied(false);
      alert("Invalid coupon code!");
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#202A50] pb-20 lg:pb-0">

      <div className="announcement-bar bg-[#202A50] text-white py-2 px-3 text-xs sm:text-sm" role="region" aria-label="Special offer">
        <div className="announcement-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="announcement-segment" aria-hidden={copy === 1}>
              <span>
                ✨ Special Offer – Get 20% OFF on your first order!
                <span className="announcement-highlight"> Shop Now</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        <section className="pt-9 pb-8">
          <div className="bg-[#F7F4EC] rounded-3xl p-6 sm:p-9 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5">

            <div>
              <div className="flex items-center gap-2 text-[#B18A47] text-xs font-bold tracking-[2px]">
                <span>YOUR SHOPPING BAG</span>
                <span>✦</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold mt-3">
                My Cart <span className="text-[#B18A47]">🛒</span>
              </h2>

              <p className="text-sm text-[#73798B] mt-3">
                Your favourite little things are waiting for you.
              </p>
            </div>

            <div className="bg-white rounded-2xl px-7 py-5 shadow-sm border border-[#E9E3D7] min-w-36">
              <p className="text-xs text-[#858B9B] font-medium">
                Total Items
              </p>

              <h3 className="text-3xl font-extrabold text-[#202A50] mt-1">
                {totalItems}
              </h3>
            </div>

          </div>
        </section>

        <section className="pb-12">

          <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
            <div>
              <h3 className="text-xl font-extrabold">
                Shopping Cart
              </h3>

              <p className="text-xs text-[#858B9B] mt-1">
                Review your selected products before checkout.
              </p>
            </div>

            <button
              onClick={() => navigate("/shop")}
              className="text-sm font-bold text-[#B18A47] hover:text-[#202A50] transition"
            >
              Continue Shopping →
            </button>
          </div>

          {cartItems.length > 0 ? (

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">

              <div className="lg:col-span-2 space-y-4">

                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-[#E9EBF1] rounded-2xl p-4 sm:p-5 flex flex-wrap sm:flex-nowrap items-center gap-4 sm:gap-6 hover:shadow-md transition"
                  >

                    <div className="w-24 h-24 sm:w-32 sm:h-32 shrink-0 rounded-xl bg-[#F8F9FC] flex items-center justify-center text-5xl sm:text-6xl">
                      {item.emoji}
                    </div>

                    <div className="flex-1 min-w-[110px]">
                      <p className="text-[10px] text-[#B18A47] font-semibold">
                        {item.category}
                      </p>

                      <h3 className="font-bold text-sm sm:text-base mt-1">
                        {item.name}
                      </h3>

                      <p className="text-[#202A50] font-extrabold mt-2">
                        ₹{item.price}
                      </p>

                      <p className="text-xs text-green-600 mt-1">
                        In Stock
                      </p>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                      <span className="text-[10px] text-[#858B9B] font-semibold">
                        QUANTITY
                      </span>

                      <div className="flex items-center border border-[#E9EBF1] rounded-xl overflow-hidden">
                        <button
                          onClick={() => decreaseQty(item.id)}
                          className="px-3 py-2.5 text-[#202A50] hover:bg-[#F7F4EC] transition"
                        >
                          −
                        </button>

                        <span className="px-3 text-sm font-bold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => increaseQty(item.id)}
                          className="px-3 py-2.5 text-[#202A50] hover:bg-[#F7F4EC] transition"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center justify-between sm:justify-center gap-4 w-full sm:w-auto sm:min-w-[85px] sm:ml-2">
                      <p className="font-extrabold text-[#202A50]">
                        ₹{item.price * item.quantity}
                      </p>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-xs font-semibold text-red-500 hover:text-red-700 transition"
                        title="Remove item"
                      >
                        ✕ Remove
                      </button>
                    </div>

                  </div>
                ))}

                <div className="bg-[#F8F9FC] rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-center gap-3">
                  <p className="text-sm text-[#73798B]">
                    Looking for something more cute?
                  </p>

                  <button
                    onClick={() => navigate("/shop")}
                    className="text-sm font-bold text-[#B18A47] hover:text-[#202A50]"
                  >
                    Explore More Products →
                  </button>
                </div>

              </div>

              <div className="lg:col-span-1">
                <div className="bg-white border border-[#E9EBF1] rounded-2xl p-5 sm:p-6 shadow-sm lg:sticky lg:top-24">

                  <h3 className="text-xl font-extrabold mb-6">
                    Order Summary
                  </h3>

                  <div className="flex justify-between mb-5 text-sm text-[#73798B]">
                    <span>Subtotal ({totalItems} items)</span>
                    <span className="font-semibold text-[#202A50]">
                      ₹{subtotal}
                    </span>
                  </div>

                  <div className="flex justify-between mb-5 text-sm text-[#73798B]">
                    <span>Shipping</span>
                    <span className={`font-semibold ${shipping ? "text-[#202A50]" : "text-green-600"}`}>
                      {shipping ? `₹${shipping}` : "Free"}
                    </span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between mb-5 text-sm text-green-600">
                      <span>Discount</span>
                      <span className="font-semibold">
                        -₹{discount}
                      </span>
                    </div>
                  )}

                  <div className="border-t border-dashed border-[#DDE0E8] my-5"></div>

                  <div className="flex justify-between text-lg font-extrabold mb-6">
                    <span>Total Amount</span>
                    <span className="text-[#B18A47]">
                      ₹{total}
                    </span>
                  </div>

                  <div className="mb-6">
                    <label className="text-sm font-bold">
                      Apply Coupon
                    </label>

                    <div className="flex gap-2 mt-2">
                      <input
                        type="text"
                        placeholder="Enter coupon code"
                        value={coupon}
                        onChange={(e) => setCoupon(e.target.value)}
                        className="w-full min-w-0 border border-[#E9EBF1] rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#B18A47]"
                      />

                      <button
                        onClick={applyCoupon}
                        className="bg-[#202A50] text-white px-4 rounded-xl text-xs font-semibold hover:bg-[#303C68] transition"
                      >
                        Apply
                      </button>
                    </div>

                    <p className={`text-xs mt-2 ${couponApplied ? "text-green-600" : "text-[#9298A8]"}`}>
                      {couponApplied
                        ? "✓ MINI10 coupon applied successfully!"
                        : "Use MINI10 to get 10% off."}
                    </p>
                  </div>

                  <button
                    disabled={cartItems.length === 0}
                    onClick={() =>
                      navigate("/checkout", {
                        state: { discount },
                      })
                    }
                    className="w-full bg-[#202A50] text-white py-3.5 rounded-xl text-sm font-bold hover:bg-[#303C68] transition disabled:opacity-50"
                  >
                    Proceed to Checkout →
                  </button>

                  <div className="flex items-center justify-center gap-2 mt-5 text-xs text-[#858B9B]">
                    🔒 Secure & Safe Payment
                  </div>

                  <div className="border-t border-[#E9EBF1] mt-5 pt-5 flex justify-center gap-4 text-xl">
                    <span>💳</span>
                    <span>🏦</span>
                    <span>📱</span>
                  </div>

                </div>
              </div>

            </div>

          ) : (

            <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-3xl py-16 px-5 text-center">

              <div className="w-24 h-24 bg-[#F7F4EC] rounded-full flex items-center justify-center text-5xl mx-auto">
                🛒
              </div>

              <h3 className="text-2xl font-extrabold mt-6">
                Your Cart is Empty!
              </h3>

              <p className="text-sm text-[#858B9B] mt-3">
                You haven't added any products yet.
                Explore our collection and find something cute.
              </p>

              <button
                onClick={() => navigate("/shop")}
                className="mt-7 bg-[#202A50] text-white px-8 py-3 rounded-xl text-sm font-semibold hover:bg-[#303C68] transition"
              >
                Explore Products →
              </button>

            </div>

          )}

        </section>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">

          {[
            {
              icon: "🚚",
              title: "Free Shipping",
              desc: "On orders above ₹499",
            },
            {
              icon: "🔒",
              title: "Secure Payment",
              desc: "100% secure checkout",
            },
            {
              icon: "💝",
              title: "Easy Returns",
              desc: "Hassle-free returns",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5 flex items-center gap-4 hover:shadow-md transition"
            >
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-2xl">
                {item.icon}
              </div>

              <div>
                <h3 className="text-sm font-bold">
                  {item.title}
                </h3>
                <p className="text-xs text-[#858B9B] mt-1">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}

        </section>

      </main>

      

      

    </div>
  );
}

export default Cart;
