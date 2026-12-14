
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { createOrder, saveOrder } from "../data/orders";

function Payment() {
  const navigate = useNavigate();
  const location = useLocation();
  const { removeFromCart } = useCart();
  const order = location.state?.order || (() => {
    try {
      const saved = sessionStorage.getItem("mininest-payment");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  })();

  const [paymentMethod, setPaymentMethod] = useState(
    order?.paymentMethod || "upi"
  );
  const [upiId, setUpiId] = useState("");
  const [cardDetails, setCardDetails] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });

  const [loading, setLoading] = useState(false);
  const paymentInProgress = useRef(false);

  const orderAmount = order?.total || 0;

  useEffect(() => {
    if (!order) {
      navigate("/checkout", { replace: true });
    }
  }, [order, navigate]);

  const handlePayment = (e) => {
    e.preventDefault();

    if (paymentInProgress.current) return;

    if (paymentMethod === "upi" && !/^[\w.-]+@[\w.-]+$/.test(upiId.trim())) {
      alert("Please enter a valid UPI ID.");
      return;
    }

    if (paymentMethod === "card") {
      const digits = cardDetails.number.replace(/\D/g, "");
      if (
        digits.length < 16 ||
        cardDetails.name.trim().length < 2 ||
        !/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardDetails.expiry) ||
        !/^\d{3,4}$/.test(cardDetails.cvv)
      ) {
        alert("Please enter valid demo card details.");
        return;
      }
    }

    if (!order?.items?.length || !order?.address) {
      alert("Your checkout information is missing. Please checkout again.");
      navigate("/checkout", { replace: true });
      return;
    }

    paymentInProgress.current = true;
    setLoading(true);

    // Demo payment only. Connect a payment gateway for real payments.
    setTimeout(() => {
      const completedOrder = saveOrder(
        createOrder({
          ...order,
          paymentMethod,
        })
      );
      setLoading(false);
      if (order.mode !== "buyNow") {
        order.items.forEach((item) => removeFromCart(item.id));
      }
      sessionStorage.removeItem("mininest-payment");
      sessionStorage.removeItem("mininest-checkout");
      sessionStorage.setItem(
        "mininest-order-success",
        JSON.stringify(completedOrder)
      );
      navigate("/order-success", {
        state: { order: completedOrder },
      });
    }, 1000);
  };

  const inputStyle =
    "w-full px-4 py-3 rounded-xl border border-[#E9EBF1] bg-white text-sm outline-none focus:border-[#B18A47] focus:ring-2 focus:ring-[#B18A47]/10";

  return (
    <div className="min-h-screen bg-white text-[#202A50] pb-20 md:pb-0">

      <div className="bg-[#202A50] text-white text-center py-2 text-xs sm:text-sm">
        ✨ Welcome to MiniNest – Little Things, Big Happiness!
      </div>

      

      <div className="bg-[#F7F4EC] py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-xs text-[#806F5B] mb-2">
            Home / Cart / Checkout / Payment
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold">
            Payment
          </h1>

          <p className="text-sm text-[#806F5B] mt-2">
            Choose your preferred payment method to complete your order.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2">

            <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5 sm:p-7">

              <div className="flex items-center gap-3 mb-7">
                <div className="w-11 h-11 rounded-xl bg-[#202A50] text-white flex items-center justify-center">
                  <i className="fa-solid fa-credit-card text-lg"></i>
                </div>

                <div>
                  <h2 className="text-xl font-bold">Select Payment Method</h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Demo payment — no real transaction will be processed
                  </p>
                </div>
              </div>

              <form onSubmit={handlePayment}>

                <label
                  className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer mb-3 ${
                    paymentMethod === "upi"
                      ? "border-[#B18A47] bg-[#B18A47]/5"
                      : "border-[#E9EBF1] bg-white"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={paymentMethod === "upi"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="accent-[#B18A47]"
                  />

                  <div className="w-11 h-11 bg-[#F7F4EC] rounded-xl flex items-center justify-center text-[#B18A47]">
                    <i className="fa-solid fa-mobile-screen-button text-xl"></i>
                  </div>

                  <div>
                    <h3 className="font-bold text-sm">UPI Payment</h3>
                    <p className="text-xs text-gray-500">
                      Google Pay, PhonePe, Paytm
                    </p>
                  </div>
                </label>

                {paymentMethod === "upi" && (
                  <div className="bg-white border border-[#E9EBF1] rounded-xl p-4 mb-5">
                    <label className="text-sm font-semibold block mb-2">
                      Enter UPI ID
                    </label>

                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="example@upi"
                      className={inputStyle}
                    />

                    <p className="text-xs text-gray-500 mt-2">
                      Enter your registered UPI ID.
                    </p>
                  </div>
                )}

                <label
                  className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer mb-3 ${
                    paymentMethod === "card"
                      ? "border-[#B18A47] bg-[#B18A47]/5"
                      : "border-[#E9EBF1] bg-white"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === "card"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="accent-[#B18A47]"
                  />

                  <div className="w-11 h-11 bg-[#F7F4EC] rounded-xl flex items-center justify-center text-[#B18A47]">
                    <i className="fa-solid fa-credit-card text-xl"></i>
                  </div>

                  <div>
                    <h3 className="font-bold text-sm">
                      Credit / Debit Card
                    </h3>
                    <p className="text-xs text-gray-500">
                      Visa, Mastercard, RuPay
                    </p>
                  </div>
                </label>

                {paymentMethod === "card" && (
                  <div className="bg-white border border-[#E9EBF1] rounded-xl p-4 mb-5 space-y-4">

                    <div>
                      <label className="text-sm font-semibold block mb-2">
                        Card Number
                      </label>

                      <input
                        type="text"
                        maxLength="19"
                        value={cardDetails.number}
                        onChange={(e) =>
                          setCardDetails({
                            ...cardDetails,
                            number: e.target.value,
                          })
                        }
                        placeholder="1234 5678 9012 3456"
                        className={inputStyle}
                      />
                    </div>

                    <div>
                      <label className="text-sm font-semibold block mb-2">
                        Card Holder Name
                      </label>

                      <input
                        type="text"
                        value={cardDetails.name}
                        onChange={(e) =>
                          setCardDetails({
                            ...cardDetails,
                            name: e.target.value,
                          })
                        }
                        placeholder="Name on card"
                        className={inputStyle}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-semibold block mb-2">
                          Expiry Date
                        </label>

                        <input
                          type="text"
                          value={cardDetails.expiry}
                          onChange={(e) =>
                            setCardDetails({
                              ...cardDetails,
                              expiry: e.target.value,
                            })
                          }
                          placeholder="MM/YY"
                          maxLength="5"
                          className={inputStyle}
                        />
                      </div>

                      <div>
                        <label className="text-sm font-semibold block mb-2">
                          CVV
                        </label>

                        <input
                          type="password"
                          value={cardDetails.cvv}
                          onChange={(e) =>
                            setCardDetails({
                              ...cardDetails,
                              cvv: e.target.value,
                            })
                          }
                          placeholder="***"
                          maxLength="4"
                          className={inputStyle}
                        />
                      </div>
                    </div>

                    <p className="text-xs text-gray-500">
                      Demo form only. Never collect or store raw card details
                      in your own app. Use a payment gateway's secure checkout.
                    </p>
                  </div>
                )}

                <label
                  className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer mb-6 ${
                    paymentMethod === "cod"
                      ? "border-[#B18A47] bg-[#B18A47]/5"
                      : "border-[#E9EBF1] bg-white"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="accent-[#B18A47]"
                  />

                  <div className="w-11 h-11 bg-[#F7F4EC] rounded-xl flex items-center justify-center text-[#B18A47]">
                    <i className="fa-solid fa-money-bill-wave text-xl"></i>
                  </div>

                  <div>
                    <h3 className="font-bold text-sm">Cash on Delivery</h3>
                    <p className="text-xs text-gray-500">
                      Pay when your order arrives
                    </p>
                  </div>
                </label>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#202A50] hover:bg-[#B18A47] text-white py-3.5 rounded-xl font-semibold text-sm transition disabled:opacity-60"
                >
                  {loading
                    ? "Processing..."
                    : paymentMethod === "cod"
                      ? "Confirm Demo COD & Continue"
                      : `Demo Pay ₹${orderAmount} & Continue`}
                  {!loading && (
                    <i className="fa-solid fa-arrow-right ml-2"></i>
                  )}
                </button>

              </form>
            </div>

            <div className="mt-5 flex items-start gap-3 bg-[#F7F4EC] p-4 rounded-xl">
              <i className="fa-solid fa-shield-halved text-[#B18A47] text-xl mt-1"></i>
              <div>
                <h3 className="font-bold text-sm">Demo Payment</h3>
                <p className="text-xs text-gray-600 mt-1">
                  This frontend demo does not process real payments or store
                  card details. Backend payment integration is required for live payments.
                </p>
              </div>
            </div>

          </div>

          <div>
            <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5 sm:p-6 lg:sticky lg:top-24">

              <h2 className="text-xl font-bold mb-6">
                Order Summary
              </h2>

              <div className="space-y-4">

                {(order?.items || []).map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="w-14 h-14 bg-white border border-[#E9EBF1] rounded-xl flex items-center justify-center text-3xl">
                      {item.emoji || item.image}
                    </div>

                    <div className="flex-1">
                      <h3 className="text-sm font-bold">{item.name}</h3>
                      <p className="text-xs text-gray-500">
                        Qty: {item.quantity}
                      </p>
                    </div>

                    <span className="text-sm font-bold">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}

              </div>

              <div className="border-t border-[#E1E4EC] mt-6 pt-4 space-y-3 text-sm">

                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{order?.subtotal || 0}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span className="text-green-600">
                    {order?.deliveryCharge ? `₹${order.deliveryCharge}` : "FREE"}
                  </span>
                </div>

                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-₹{order?.discount || 0}</span>
                </div>

                <div className="border-t border-[#E1E4EC] pt-4 flex justify-between text-base font-bold">
                  <span>Total</span>
                  <span className="text-[#B18A47]">₹{orderAmount}</span>
                </div>

              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full mt-5 border border-[#202A50] text-[#202A50] hover:bg-[#202A50] hover:text-white py-3 rounded-xl text-sm font-semibold transition"
              >
                <i className="fa-solid fa-arrow-left mr-2"></i>
                Back to Checkout
              </button>

            </div>
          </div>

        </div>
      </div>

      

      

    </div>
  );
}

export default Payment;
