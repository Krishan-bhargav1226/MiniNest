
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function OrderSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const order = location.state?.order || (() => {
    try {
      const saved = sessionStorage.getItem("mininest-order-success");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  })();

  useEffect(() => {
    if (!order) {
      navigate("/orders", { replace: true });
    }
  }, [navigate, order]);

  if (!order) return null;

  const orderId = order?.id || "Order pending";
  const orderDate = order?.date || "Not available";
  const products = order?.products || [];
  const subtotal = order?.subtotal || 0;
  const discount = order?.discount || 0;
  const delivery = order?.deliveryCharge || 0;
  const total = order?.total || 0;

  return (
    <div className="min-h-screen bg-white text-[#202A50] pb-20 md:pb-0">

      <div className="bg-[#202A50] text-white text-center py-2 text-xs sm:text-sm">
        ✨ Welcome to MiniNest – Little Things, Big Happiness!
      </div>

      

      <section className="bg-[#F7F4EC] py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">

          <div className="w-24 h-24 bg-white rounded-full shadow-md mx-auto flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center">
              <i className="fa-solid fa-check text-3xl text-green-600"></i>
            </div>
          </div>

          <p className="text-[#B18A47] text-sm font-bold tracking-widest uppercase">
            Thank You For Shopping!
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold mt-3">
            Your Order is Confirmed!
          </h1>

          <p className="text-sm sm:text-base text-gray-600 mt-4 leading-7">
            Hurray! Your little joys are getting ready to reach you.
            We have received your order successfully.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
            <button
              onClick={() => navigate("/orders")}
              className="bg-[#202A50] hover:bg-[#B18A47] text-white px-7 py-3 rounded-xl text-sm font-semibold transition"
            >
              View My Orders
              <i className="fa-solid fa-arrow-right ml-2"></i>
            </button>

            <button
              onClick={() => navigate("/shop")}
              className="border border-[#202A50] text-[#202A50] hover:bg-[#202A50] hover:text-white px-7 py-3 rounded-xl text-sm font-semibold transition"
            >
              Continue Shopping
            </button>
          </div>

        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">

          <div className="lg:col-span-2 space-y-7">

            <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5 sm:p-7">

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-bold">Order Details</h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Your order has been placed successfully.
                  </p>
                </div>

                <span className="w-fit bg-green-50 text-green-700 text-xs font-bold px-4 py-2 rounded-full">
                  <i className="fa-solid fa-check-circle mr-1"></i>
                  Confirmed
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div className="bg-white border border-[#E9EBF1] rounded-xl p-4">
                  <p className="text-xs text-gray-500 mb-2">Order ID</p>
                  <h3 className="font-bold text-sm">{orderId}</h3>
                </div>

                <div className="bg-white border border-[#E9EBF1] rounded-xl p-4">
                  <p className="text-xs text-gray-500 mb-2">Order Date</p>
                  <h3 className="font-bold text-sm">{orderDate}</h3>
                </div>

                <div className="bg-white border border-[#E9EBF1] rounded-xl p-4">
                  <p className="text-xs text-gray-500 mb-2">Payment Method</p>
                  <h3 className="font-bold text-sm">
                    {order?.paymentMethod || "Payment pending"}
                  </h3>
                </div>

                <div className="bg-white border border-[#E9EBF1] rounded-xl p-4">
                  <p className="text-xs text-gray-500 mb-2">Estimated Delivery</p>
                  <h3 className="font-bold text-sm">
                    {order?.estimatedDelivery || "Will be confirmed"}
                  </h3>
                </div>

              </div>
            </div>

            <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5 sm:p-7">

              <h2 className="text-xl font-bold mb-6">
                Ordered Items
              </h2>

              <div className="space-y-4">
                {products.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 bg-white border border-[#E9EBF1] rounded-xl p-3 sm:p-4"
                  >

                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-[#F7F4EC] flex items-center justify-center text-4xl shrink-0">
                      {item.image}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-sm sm:text-base">
                        {item.name}
                      </h3>

                      <p className="text-xs text-gray-500 mt-1">
                        Quantity: {item.quantity}
                      </p>

                      <p className="text-xs text-green-600 font-semibold mt-1">
                        Order Confirmed
                      </p>
                    </div>

                    <p className="font-bold text-sm sm:text-base">
                      ₹{item.price * item.quantity}
                    </p>

                  </div>
                ))}
              </div>

            </div>

            <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5 sm:p-7">

              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 bg-[#202A50] text-white rounded-xl flex items-center justify-center">
                  <i className="fa-solid fa-truck"></i>
                </div>

                <div>
                  <h2 className="font-bold text-lg">Delivery Information</h2>
                  <p className="text-xs text-gray-500">
                    Your order will be delivered soon.
                  </p>
                </div>
              </div>

              <div className="bg-white border border-[#E9EBF1] rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-2">
                  Shipping Address
                </p>

                <h3 className="font-bold text-sm">
                  {order?.customer || "Customer"}
                </h3>

                <p className="text-sm text-gray-600 mt-1 leading-6">
                  {order?.address || "Address not available"}
                </p>

                <p className="text-sm text-gray-600 mt-2">
                  <i className="fa-solid fa-phone text-[#B18A47] mr-2"></i>
                  {order?.phone || "Phone not available"}
                </p>
              </div>

            </div>

          </div>

          <div className="lg:col-span-1">

            <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5 sm:p-6 lg:sticky lg:top-24">

              <h2 className="text-xl font-bold mb-6">
                Payment Summary
              </h2>

              <div className="space-y-4 text-sm">

                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Delivery Charge</span>
                  <span className="text-green-600">
                    {delivery ? `₹${delivery}` : "FREE"}
                  </span>
                </div>

                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-₹{discount}</span>
                </div>

                <div className="border-t border-[#E1E4EC] pt-4 flex justify-between font-bold text-base">
                  <span>Total Paid</span>
                  <span className="text-[#B18A47]">₹{total}</span>
                </div>

              </div>

              <div className="bg-white border border-[#E9EBF1] rounded-xl p-4 mt-6">

                <div className="flex items-center gap-2 text-green-600 mb-2">
                  <i className="fa-solid fa-circle-check"></i>
                  <h3 className="font-bold text-sm">
                    Order Placed Successfully
                  </h3>
                </div>

                <p className="text-xs text-gray-500 leading-5">
                  Thank you for choosing MiniNest. We will keep you
                  updated about your order.
                </p>

              </div>

              <button
                onClick={() => navigate(`/order-tracking/${orderId}`)}
                className="w-full mt-5 bg-[#202A50] hover:bg-[#B18A47] text-white py-3 rounded-xl text-sm font-semibold transition"
              >
                Track Your Order
                <i className="fa-solid fa-arrow-right ml-2"></i>
              </button>

              <button
                onClick={() => navigate("/")}
                className="w-full mt-3 border border-[#202A50] text-[#202A50] hover:bg-[#202A50] hover:text-white py-3 rounded-xl text-sm font-semibold transition"
              >
                Back to Home
              </button>

            </div>

          </div>

        </div>
      </section>

      

      

    </div>
  );
}

export default OrderSuccess;
