
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllOrders } from "../data/orders";

function MyOrders() {
  const navigate = useNavigate();

  const [activeFilter, setActiveFilter] = useState("All Orders");

  const [orders] = useState(getAllOrders);

  const filters = [
    "All Orders",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled",
  ];

  const filteredOrders =
    activeFilter === "All Orders"
      ? orders
      : orders.filter((order) => order.status === activeFilter);

  const getStatusStyle = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-50 text-green-700";

      case "Shipped":
        return "bg-blue-50 text-blue-700";

      case "Processing":
        return "bg-yellow-50 text-yellow-700";

      case "Cancelled":
        return "bg-red-50 text-red-600";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const handleTrackOrder = (orderId) => {
    navigate(`/order-tracking/${orderId}`);
  };

  return (
    <div className="min-h-screen bg-white text-[#202A50] pb-20 md:pb-0">

      <div className="bg-[#202A50] text-white text-center py-2 text-xs sm:text-sm">
        ✨ Welcome to MiniNest – Little Things, Big Happiness!
      </div>

      

      <section className="bg-[#F7F4EC] py-9 sm:py-11">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <p className="text-xs text-[#806F5B] mb-2">
            Home / My Account / My Orders
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold">
            My Orders
          </h1>

          <p className="text-sm text-[#806F5B] mt-2">
            Keep track of all your MiniNest purchases in one place.
          </p>

        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

          <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-4 sm:p-5">
            <div className="w-10 h-10 rounded-xl bg-[#202A50] text-white flex items-center justify-center mb-3">
              <i className="fa-solid fa-box"></i>
            </div>
            <p className="text-xs text-gray-500">Total Orders</p>
            <h2 className="text-2xl font-bold mt-1">{orders.length}</h2>
          </div>

          <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-4 sm:p-5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
              <i className="fa-solid fa-truck"></i>
            </div>
            <p className="text-xs text-gray-500">In Progress</p>
            <h2 className="text-2xl font-bold mt-1">
              {orders.filter(
                (order) =>
                  order.status === "Processing" ||
                  order.status === "Shipped"
              ).length}
            </h2>
          </div>

          <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-4 sm:p-5">
            <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center mb-3">
              <i className="fa-solid fa-circle-check"></i>
            </div>
            <p className="text-xs text-gray-500">Delivered</p>
            <h2 className="text-2xl font-bold mt-1">
              {orders.filter((order) => order.status === "Delivered").length}
            </h2>
          </div>

          <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-4 sm:p-5">
            <div className="w-10 h-10 rounded-xl bg-[#F7F4EC] text-[#B18A47] flex items-center justify-center mb-3">
              <i className="fa-solid fa-indian-rupee-sign"></i>
            </div>
            <p className="text-xs text-gray-500">Total Spent</p>
            <h2 className="text-2xl font-bold mt-1">
              ₹{orders
                .filter((order) => order.status !== "Cancelled")
                .reduce((sum, order) => sum + order.total, 0)}
            </h2>
          </div>

        </div>

        <div className="bg-white border border-[#E9EBF1] rounded-2xl overflow-hidden">

          <div className="p-5 sm:p-6 border-b border-[#E9EBF1]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

              <div>
                <h2 className="text-xl font-bold">Order History</h2>
                <p className="text-xs text-gray-500 mt-1">
                  You have {orders.length} orders in total.
                </p>
              </div>

              <button
                onClick={() => navigate("/shop")}
                className="bg-[#202A50] hover:bg-[#B18A47] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition"
              >
                <i className="fa-solid fa-plus mr-2"></i>
                Shop More
              </button>

            </div>

            <div className="flex gap-2 overflow-x-auto mt-6 pb-2">

              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition ${
                    activeFilter === filter
                      ? "bg-[#202A50] text-white"
                      : "bg-[#F8F9FC] text-gray-600 hover:bg-[#F7F4EC]"
                  }`}
                >
                  {filter}
                </button>
              ))}

            </div>
          </div>

          <div className="p-4 sm:p-6 space-y-5">

            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (

                <div
                  key={order.id}
                  className="border border-[#E9EBF1] rounded-2xl p-4 sm:p-5 hover:shadow-md transition"
                >

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9EBF1]">

                    <div className="flex flex-wrap gap-x-8 gap-y-3">

                      <div>
                        <p className="text-xs text-gray-500">Order ID</p>
                        <h3 className="text-sm font-bold mt-1">
                          #{order.id}
                        </h3>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500">Order Date</p>
                        <h3 className="text-sm font-semibold mt-1">
                          {order.date}
                        </h3>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500">Total Amount</p>
                        <h3 className="text-sm font-bold mt-1">
                          ₹{order.total}
                        </h3>
                      </div>

                    </div>

                    <span
                      className={`w-fit px-4 py-2 rounded-full text-xs font-bold ${getStatusStyle(
                        order.status
                      )}`}
                    >
                      <i className="fa-solid fa-circle text-[7px] mr-2"></i>
                      {order.status}
                    </span>

                  </div>

                  <div className="py-4 space-y-4">

                    {order.products.map((product, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3"
                      >

                        <div className="w-16 h-16 rounded-xl bg-[#F7F4EC] flex items-center justify-center text-3xl shrink-0">
                          {product.image}
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-sm">
                            {product.name}
                          </h3>

                          <p className="text-xs text-gray-500 mt-1">
                            Quantity: {product.quantity}
                          </p>

                          <p className="text-xs text-gray-500 mt-1">
                            Payment: {order.payment}
                          </p>
                        </div>

                        <p className="text-sm font-bold">
                          ₹{product.price}
                        </p>

                      </div>
                    ))}

                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[#E9EBF1]">

                    <p className="text-xs text-gray-500">
                      Need help with this order?
                      <button
                        onClick={() => navigate("/contact")}
                        className="text-[#B18A47] font-semibold ml-1"
                      >
                        Contact Support
                      </button>
                    </p>

                    <div className="flex flex-wrap gap-2">

                      {order.status === "Shipped" ||
                      order.status === "Processing" ? (
                        <button
                          onClick={() => handleTrackOrder(order.id)}
                          className="px-4 py-2 bg-[#202A50] hover:bg-[#B18A47] text-white rounded-lg text-xs font-semibold transition"
                        >
                          Track Order
                        </button>
                      ) : null}

                      <button
                        onClick={() =>
                          navigate(`/order-details/${order.id}`, {
                            state: { order },
                          })
                        }
                        className="px-4 py-2 border border-[#E9EBF1] hover:border-[#B18A47] text-[#202A50] rounded-lg text-xs font-semibold transition"
                      >
                        View Details
                        <i className="fa-solid fa-arrow-right ml-2"></i>
                      </button>

                    </div>

                  </div>

                </div>

              ))
            ) : (

              <div className="text-center py-16">
                <div className="w-20 h-20 rounded-full bg-[#F7F4EC] flex items-center justify-center mx-auto text-3xl text-[#B18A47]">
                  <i className="fa-solid fa-box-open"></i>
                </div>

                <h3 className="text-lg font-bold mt-5">
                  No Orders Found
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  You don't have any {activeFilter.toLowerCase()} orders.
                </p>

                <button
                  onClick={() => navigate("/shop")}
                  className="mt-5 bg-[#202A50] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#B18A47] transition"
                >
                  Start Shopping
                </button>
              </div>

            )}

          </div>
        </div>

      </main>

      

      

    </div>
  );
}

export default MyOrders;
