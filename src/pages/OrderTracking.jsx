
import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { findOrderById } from "../data/orders";

function OrderTracking() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  const [orderId, setOrderId] = useState(
    id || location.state?.orderId || ""
  );

  const [searchedOrder, setSearchedOrder] = useState(
    id || location.state?.orderId || ""
  );

  const order = findOrderById(searchedOrder);

  const orderDate = new Date(
    order?.createdAt || order?.date || "2026-01-01T00:00:00Z"
  );
  const formatDate = (offset = 0) => {
    const date = new Date(orderDate);
    date.setDate(date.getDate() + offset);
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const standardSteps = [
    {
      title: "Order Placed",
      description: "Your order has been successfully placed.",
      date: formatDate(),
      icon: "fa-bag-shopping",
    },
    {
      title: "Processing",
      description: "Your order is being prepared.",
      date: formatDate(1),
      icon: "fa-box",
    },
    {
      title: "Shipped",
      description: "Your order is on its way to you.",
      date: formatDate(3),
      icon: "fa-truck-fast",
    },
    {
      title: "Out for Delivery",
      description: "Your order is out for delivery.",
      date: formatDate(5),
      icon: "fa-motorcycle",
    },
    {
      title: "Delivered",
      description: "Your order has been delivered successfully.",
      date: formatDate(6),
      icon: "fa-house-circle-check",
    },
  ];

  const trackingSteps =
    order?.status === "Cancelled"
      ? [
          standardSteps[0],
          {
            title: "Cancelled",
            description: "This order was cancelled.",
            date: formatDate(),
            icon: "fa-circle-xmark",
          },
        ]
      : standardSteps;

  const statusStepMap = {
    Processing: 1,
    Shipped: 2,
    "Out for Delivery": 3,
    Delivered: 4,
    Cancelled: 1,
  };
  const currentStep = order ? statusStepMap[order.status] ?? 0 : -1;

  const handleSearch = (e) => {
    e.preventDefault();

    if (!orderId.trim()) {
      alert("Please enter your order ID.");
      return;
    }

    setSearchedOrder(orderId.trim().toUpperCase());
  };

  const isOrderFound = Boolean(order);

  return (
    <div className="min-h-screen bg-white text-[#202A50] pb-20 md:pb-0">

      <div className="bg-[#202A50] text-white text-center py-2 text-xs sm:text-sm">
        ✨ Welcome to MiniNest – Little Things, Big Happiness!
      </div>

      

      <section className="bg-[#F7F4EC] py-9 sm:py-11">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <p className="text-xs text-[#806F5B] mb-2">
            Home / My Account / My Orders / Track Order
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold">
            Track Your Order
          </h1>

          <p className="text-sm text-[#806F5B] mt-2">
            Follow your order journey and know when your little joys will arrive.
          </p>

        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">

        <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5 sm:p-6 mb-8">

          <h2 className="text-lg font-bold mb-2">
            Track Another Order
          </h2>

          <p className="text-xs text-gray-500 mb-4">
            Enter your order ID to check its delivery status.
          </p>

          <form
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input
              type="text"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="Enter Order ID (e.g. MN1024)"
              className="flex-1 border border-[#E9EBF1] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#B18A47] bg-white"
            />

            <button
              type="submit"
              className="bg-[#202A50] hover:bg-[#B18A47] text-white px-7 py-3 rounded-xl text-sm font-semibold transition"
            >
              <i className="fa-solid fa-magnifying-glass mr-2"></i>
              Track Order
            </button>
          </form>

        </div>

        {isOrderFound ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">

            <div className="lg:col-span-2 space-y-7">

              <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5 sm:p-7">

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                  <div>
                    <p className="text-xs text-gray-500 mb-2">
                      ORDER ID: #{order.id}
                    </p>

                    <h2 className="text-2xl font-bold">
                      Your Order is {order.status}!
                    </h2>

                    <p className="text-sm text-gray-500 mt-2">
                      Order placed on {order.date}
                    </p>
                  </div>

                  <span className="w-fit bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-xs font-bold">
                    <i className="fa-solid fa-truck-fast mr-2"></i>
                    {order.status}
                  </span>

                </div>

                <div className="mt-7 bg-white border border-[#E9EBF1] rounded-xl p-5 flex items-center gap-4">

                  <div className="w-14 h-14 rounded-xl bg-[#F7F4EC] flex items-center justify-center text-3xl">
                    🚚
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Estimated Delivery
                    </p>

                    <h3 className="text-lg font-bold mt-1">
                      {order.estimatedDelivery}
                    </h3>

                    <p className="text-xs text-green-600 mt-1">
                      Your order is on its way!
                    </p>
                  </div>

                </div>

              </div>

              <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5 sm:p-7">

                <h2 className="text-xl font-bold mb-7">
                  Order Tracking Updates
                </h2>

                <div className="relative">

                  {trackingSteps.map((step, index) => {
                    const completed = index <= currentStep;
                    const isCurrent = index === currentStep;

                    return (
                      <div
                        key={step.title}
                        className="relative flex gap-4 sm:gap-5 pb-8 last:pb-0"
                      >

                        {index !== trackingSteps.length - 1 && (
                          <div
                            className={`absolute left-5 top-11 w-0.5 h-full ${
                              index < currentStep
                                ? "bg-green-500"
                                : "bg-[#E1E4EC]"
                            }`}
                          ></div>
                        )}

                        <div
                          className={`relative z-10 w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${
                            completed
                              ? "bg-[#202A50] text-white"
                              : "bg-white border-2 border-[#E1E4EC] text-gray-400"
                          }`}
                        >
                          <i className={`fa-solid ${step.icon}`}></i>
                        </div>

                        <div className="flex-1 pt-1">

                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">

                            <h3
                              className={`text-sm font-bold ${
                                completed
                                  ? "text-[#202A50]"
                                  : "text-gray-400"
                              }`}
                            >
                              {step.title}

                              {isCurrent && (
                                <span className="ml-2 text-[10px] bg-[#B18A47]/10 text-[#B18A47] px-2 py-1 rounded-full">
                                  Current Status
                                </span>
                              )}
                            </h3>

                            <span className="text-xs text-gray-500">
                              {step.date}
                            </span>

                          </div>

                          <p className="text-xs text-gray-500 mt-2">
                            {step.description}
                          </p>

                        </div>

                      </div>
                    );
                  })}

                </div>

              </div>

              <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5 sm:p-7">

                <h2 className="text-xl font-bold mb-5">
                  Order Items
                </h2>

                {order.products.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-4 bg-white border border-[#E9EBF1] rounded-xl p-4"
                  >

                    <div className="w-16 h-16 rounded-xl bg-[#F7F4EC] flex items-center justify-center text-4xl">
                      {product.image}
                    </div>

                    <div className="flex-1">
                      <h3 className="text-sm font-bold">
                        {product.name}
                      </h3>

                      <p className="text-xs text-gray-500 mt-1">
                        Quantity: {product.quantity}
                      </p>
                    </div>

                    <p className="text-sm font-bold">
                      ₹{product.price}
                    </p>

                  </div>
                ))}

              </div>

            </div>

            <div className="space-y-6">

              <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5">

                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-[#202A50] text-white rounded-xl flex items-center justify-center">
                    <i className="fa-solid fa-location-dot"></i>
                  </div>

                  <h2 className="font-bold">Delivery Address</h2>
                </div>

                <h3 className="text-sm font-bold">
                  {order.customer}
                </h3>

                <p className="text-xs text-gray-500 leading-6 mt-2">
                  {order.address}
                </p>

                <p className="text-xs text-gray-600 mt-3">
                  <i className="fa-solid fa-phone text-[#B18A47] mr-2"></i>
                  {order.phone}
                </p>

              </div>

              <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5">

                <h2 className="font-bold text-lg mb-5">
                  Payment Details
                </h2>

                <div className="space-y-4 text-sm">

                  <div className="flex justify-between text-gray-500">
                    <span>Payment Status</span>
                    <span className="text-green-600 font-semibold">
                      {order.payment}
                    </span>
                  </div>

                  <div className="flex justify-between text-gray-500">
                    <span>Payment Method</span>
                    <span className="font-semibold text-[#202A50]">
                      Online Payment
                    </span>
                  </div>

                  <div className="border-t border-[#E1E4EC] pt-4 flex justify-between font-bold">
                    <span>Total Amount</span>
                    <span className="text-[#B18A47]">
                      ₹{order.total}
                    </span>
                  </div>

                </div>

              </div>

              <div className="bg-[#F7F4EC] rounded-2xl p-5">

                <div className="flex items-center gap-3">
                  <i className="fa-solid fa-headset text-2xl text-[#B18A47]"></i>
                  <h3 className="font-bold">Need Help?</h3>
                </div>

                <p className="text-xs text-gray-600 leading-5 mt-3">
                  Have questions about your delivery? Our customer
                  support team is here to help.
                </p>

                <button
                  onClick={() => navigate("/contact")}
                  className="mt-4 text-sm font-bold text-[#202A50] hover:text-[#B18A47]"
                >
                  Contact Support
                  <i className="fa-solid fa-arrow-right ml-2"></i>
                </button>

              </div>

            </div>

          </div>
        ) : (
          <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl py-16 px-5 text-center">

            <div className="w-20 h-20 bg-[#F7F4EC] rounded-full flex items-center justify-center mx-auto text-3xl text-[#B18A47]">
              <i className="fa-solid fa-box-open"></i>
            </div>

            <h2 className="text-xl font-bold mt-5">
              Order Not Found
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              We couldn't find an order with ID "{searchedOrder === "not-found" ? orderId : searchedOrder}".
            </p>

            <button
              onClick={() => {
                setOrderId("");
                setSearchedOrder("");
              }}
              className="mt-5 bg-[#202A50] hover:bg-[#B18A47] text-white px-6 py-3 rounded-xl text-sm font-semibold transition"
            >
              Try Again
            </button>

          </div>
        )}

      </main>

      

      

    </div>
  );
}

export default OrderTracking;
