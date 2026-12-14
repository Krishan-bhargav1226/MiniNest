
import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Checkout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems } = useCart();

  const savedDraft = useMemo(() => {
    try {
      const saved = sessionStorage.getItem("mininest-checkout");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  }, []);

  const buyNowItem = location.state?.buyNowItem;
  const checkoutMode = buyNowItem
    ? "buyNow"
    : location.state?.discount !== undefined
      ? "cart"
      : savedDraft?.mode || "cart";
  const [paymentMethod, setPaymentMethod] = useState(
    savedDraft?.paymentMethod || "cod"
  );
  const [deliveryMethod, setDeliveryMethod] = useState(
    savedDraft?.deliveryMethod || "standard"
  );

  const [address, setAddress] = useState(savedDraft?.address || {
    name: "",
    email: "",
    phone: "",
    pincode: "",
    city: "",
    state: "",
    fullAddress: "",
  });

  const items = useMemo(
    () =>
      buyNowItem
        ? [buyNowItem]
        : checkoutMode === "buyNow"
          ? savedDraft?.items || []
          : cartItems,
    [buyNowItem, cartItems, checkoutMode, savedDraft]
  );

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryCharge =
    deliveryMethod === "express" ? 99 : subtotal >= 499 ? 0 : 49;
  const discount =
    location.state?.discount !== undefined
      ? location.state.discount
      : savedDraft?.discount || 0;
  const total = subtotal + deliveryCharge - discount;

  useEffect(() => {
    sessionStorage.setItem(
      "mininest-checkout",
      JSON.stringify({
        mode: checkoutMode,
        items,
        address,
        paymentMethod,
        deliveryMethod,
        discount,
      })
    );
  }, [address, checkoutMode, deliveryMethod, discount, items, paymentMethod]);

  const handleChange = (e) => {
    setAddress((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (items.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    if (
      !address.name ||
      !address.email ||
      !address.phone ||
      !address.pincode ||
      !address.city ||
      !address.state ||
      !address.fullAddress
    ) {
      alert("Please fill all delivery details.");
      return;
    }

    if (!/^\d{10}$/.test(address.phone)) {
      alert("Please enter a valid 10 digit mobile number.");
      return;
    }

    if (!/^\d{6}$/.test(address.pincode)) {
      alert("Please enter a valid 6 digit PIN code.");
      return;
    }

    const order = {
      items,
      address,
      subtotal,
      discount,
      deliveryCharge,
      total,
      deliveryMethod,
      paymentMethod,
      mode: checkoutMode,
    };

    sessionStorage.setItem("mininest-payment", JSON.stringify(order));
    navigate("/payment", {
      state: {
        order,
      },
    });
  };

  const inputStyle =
    "w-full border border-[#E9EBF1] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#B18A47] focus:ring-2 focus:ring-[#B18A47]/10 bg-white";

  return (
    <div className="min-h-screen bg-white text-[#202A50] pb-20 md:pb-0">

      <div className="bg-[#202A50] text-white text-center py-2 text-xs sm:text-sm tracking-wide">
        ✨ Welcome to MiniNest – Little Things, Big Happiness!
      </div>

      

      <div className="bg-[#F7F4EC] py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-xs text-[#806F5B] mb-2">
            Home / Cart / Checkout
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold">
            Checkout
          </h1>
          <p className="text-sm text-[#806F5B] mt-2">
            Just a few more steps to bring your little joys home!
          </p>
        </div>
      </div>

      <form
        onSubmit={handlePlaceOrder}
        className="max-w-7xl mx-auto px-4 sm:px-6 py-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 space-y-7">

            <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5 sm:p-7">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#202A50] text-white flex items-center justify-center text-lg">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div>
                  <h2 className="text-lg font-bold">Delivery Address</h2>
                  <p className="text-xs text-gray-500">
                    Enter your shipping details
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                  <label className="text-sm font-semibold block mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={address.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold block mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={address.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold block mb-2">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={address.phone}
                    onChange={handleChange}
                    placeholder="10 digit mobile number"
                    maxLength="10"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold block mb-2">
                    PIN Code *
                  </label>
                  <input
                    type="text"
                    name="pincode"
                    value={address.pincode}
                    onChange={handleChange}
                    placeholder="Enter PIN code"
                    maxLength="6"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold block mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={address.city}
                    onChange={handleChange}
                    placeholder="Enter city"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold block mb-2">
                    State *
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={address.state}
                    onChange={handleChange}
                    placeholder="Enter state"
                    className={inputStyle}
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-sm font-semibold block mb-2">
                    Full Address *
                  </label>
                  <textarea
                    name="fullAddress"
                    value={address.fullAddress}
                    onChange={handleChange}
                    placeholder="House no, street, area, landmark..."
                    rows="3"
                    className={inputStyle + " resize-none"}
                    required
                  />
                </div>

              </div>
            </div>

            <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5 sm:p-7">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#202A50] text-white flex items-center justify-center">
                  <i className="fa-solid fa-truck"></i>
                </div>
                <div>
                  <h2 className="text-lg font-bold">Delivery Method</h2>
                  <p className="text-xs text-gray-500">
                    Choose your preferred delivery option
                  </p>
                </div>
              </div>

              <div className="space-y-3">

                <label className={`flex items-center justify-between gap-3 p-4 rounded-xl border cursor-pointer transition ${
                  deliveryMethod === "standard"
                    ? "border-[#B18A47] bg-[#B18A47]/5"
                    : "border-[#E9EBF1] bg-white"
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="delivery"
                      value="standard"
                      checked={deliveryMethod === "standard"}
                      onChange={(e) => setDeliveryMethod(e.target.value)}
                      className="accent-[#B18A47]"
                    />
                    <div>
                      <h3 className="text-sm font-bold">Standard Delivery</h3>
                      <p className="text-xs text-gray-500">
                        Delivered in 5–7 business days
                      </p>
                    </div>
                  </div>
                  <span className={`text-sm font-bold ${subtotal >= 499 ? "text-green-600" : ""}`}>
                    {subtotal >= 499 ? "FREE" : "₹49"}
                  </span>
                </label>

                <label className={`flex items-center justify-between gap-3 p-4 rounded-xl border cursor-pointer transition ${
                  deliveryMethod === "express"
                    ? "border-[#B18A47] bg-[#B18A47]/5"
                    : "border-[#E9EBF1] bg-white"
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="delivery"
                      value="express"
                      checked={deliveryMethod === "express"}
                      onChange={(e) => setDeliveryMethod(e.target.value)}
                      className="accent-[#B18A47]"
                    />
                    <div>
                      <h3 className="text-sm font-bold">Express Delivery</h3>
                      <p className="text-xs text-gray-500">
                        Delivered in 2–3 business days
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-bold">₹99</span>
                </label>

              </div>
            </div>

            <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5 sm:p-7">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#202A50] text-white flex items-center justify-center">
                  <i className="fa-solid fa-credit-card"></i>
                </div>
                <div>
                  <h2 className="text-lg font-bold">Payment Method</h2>
                  <p className="text-xs text-gray-500">
                    Select how you want to pay
                  </p>
                </div>
              </div>

              <div className="space-y-3">

                {[
                  {
                    id: "cod",
                    title: "Cash on Delivery",
                    desc: "Pay when your order arrives",
                    icon: "fa-money-bill-wave",
                  },
                  {
                    id: "upi",
                    title: "UPI Payment",
                    desc: "Google Pay, PhonePe, Paytm",
                    icon: "fa-mobile-screen-button",
                  },
                  {
                    id: "card",
                    title: "Credit / Debit Card",
                    desc: "Visa, Mastercard and RuPay",
                    icon: "fa-credit-card",
                  },
                ].map((method) => (
                  <label
                    key={method.id}
                    className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition ${
                      paymentMethod === method.id
                        ? "border-[#B18A47] bg-[#B18A47]/5"
                        : "border-[#E9EBF1] bg-white"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="accent-[#B18A47]"
                    />

                    <div className="w-10 h-10 rounded-lg bg-[#F7F4EC] text-[#B18A47] flex items-center justify-center">
                      <i className={`fa-solid ${method.icon}`}></i>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold">{method.title}</h3>
                      <p className="text-xs text-gray-500">{method.desc}</p>
                    </div>
                  </label>
                ))}

              </div>
            </div>

          </div>

          <div className="lg:col-span-1">
            <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5 sm:p-6 lg:sticky lg:top-24">

              <h2 className="text-xl font-bold mb-5">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-xl bg-white border border-[#E9EBF1] flex items-center justify-center text-3xl">
                      {item.emoji || item.image}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold truncate">
                        {item.name}
                      </h3>
                      <p className="text-xs text-gray-500">
                        Qty: {item.quantity}
                      </p>
                    </div>

                    <p className="text-sm font-bold">
                      ₹{item.price * item.quantity}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#E1E4EC] pt-4 space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Delivery Charge</span>
                  <span>
                    {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
                  </span>
                </div>

                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-₹{discount}</span>
                </div>

                <div className="border-t border-[#E1E4EC] pt-4 flex justify-between text-base font-bold text-[#202A50]">
                  <span>Total Amount</span>
                  <span className="text-[#B18A47]">₹{total}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-6 bg-[#202A50] hover:bg-[#B18A47] text-white py-3.5 rounded-xl font-semibold text-sm transition duration-300"
              >
                Place Order <i className="fa-solid fa-arrow-right ml-2"></i>
              </button>

              <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-500">
                <i className="fa-solid fa-lock text-[#B18A47]"></i>
                Safe & Secure Checkout
              </div>

              <p className="text-center text-xs text-gray-400 mt-4">
                By placing your order, you agree to our Terms & Conditions.
              </p>

            </div>
          </div>

        </div>
      </form>

      

      

    </div>
  );
}

export default Checkout;
