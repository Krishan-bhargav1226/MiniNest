
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { getStoredOrders } from "../data/orders";

function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const { wishlistItems } = useWishlist();
  const [activeTab, setActiveTab] = useState("Dashboard");

  const menuItems = [
    { name: "Dashboard", icon: "⌂" },
    { name: "My Orders", icon: "▣" },
    { name: "Wishlist", icon: "♡" },
    { name: "My Profile", icon: "♙" },
  ];

  const storedOrders = getStoredOrders();
  const orders = storedOrders.slice(0, 3).map((order) => {
    const product = order.products[0] || {};
    return {
      id: `#${order.id}`,
      name: product.name || "Order",
      emoji: product.image || "📦",
      price: order.total,
      date: order.date,
      status: order.status,
    };
  });
  const wishlist = wishlistItems.slice(0, 3);
  const totalSpent = storedOrders
    .filter((order) => order.status !== "Cancelled")
    .reduce((sum, order) => sum + order.total, 0);

  const stats = [
    { title: "Total Orders", value: storedOrders.length, icon: "🛍️" },
    { title: "Total Spent", value: `₹${totalSpent}`, icon: "💰" },
    {
      title: "Wishlist Items",
      value: wishlistItems.length,
      icon: "💗",
    },
    { title: "Cart Items", value: cartCount, icon: "🛒" },
  ];

  const handleMenuClick = (name) => {
    setActiveTab(name);

    if (name === "Wishlist") navigate("/wishlist");
    if (name === "My Profile") navigate("/profile");
    if (name === "My Orders") navigate("/orders");
  };

  const getStatusStyle = (status) => {
    if (status === "Delivered") {
      return "bg-green-50 text-green-700";
    }
    if (status === "Shipped") {
      return "bg-blue-50 text-blue-700";
    }
    return "bg-amber-50 text-amber-700";
  };

  return (
    <div className="min-h-screen bg-white text-[#202A50]">

      <aside className="hidden md:flex fixed left-0 top-0 h-screen w-64 bg-white border-r border-[#E9EBF1] flex-col justify-between p-5 z-40">

        <div>

          <div
            onClick={() => navigate("/")}
            className="flex items-center gap-2 mb-12 cursor-pointer"
          >
            <div className="w-11 h-11 rounded-xl bg-[#F7F4EC] flex items-center justify-center text-2xl">
              🍂
            </div>

            <div>
              <h1 className="text-2xl font-extrabold tracking-tight">
                MiniNest
              </h1>
              <p className="text-[9px] tracking-[3px] text-[#B18A47] font-semibold">
                LITTLE JOYS STORE
              </p>
            </div>
          </div>

          <p className="text-[11px] font-bold text-[#9298A8] uppercase tracking-[2px] mb-4 px-3">
            Main Menu
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleMenuClick(item.name)}
                className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-semibold transition ${
                  activeTab === item.name
                    ? "bg-[#202A50] text-white shadow-md shadow-[#202A50]/10"
                    : "text-[#73798B] hover:bg-[#F8F9FC] hover:text-[#B18A47]"
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                {item.name}

                {activeTab === item.name && (
                  <span className="ml-auto w-2 h-2 rounded-full bg-[#D9B979]"></span>
                )}
              </button>
            ))}
          </nav>

        </div>

        <div className="space-y-4">

          <div className="bg-[#F7F4EC] rounded-2xl p-4">
            <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-xl mb-3">
              💬
            </div>

            <p className="font-bold text-sm">
              Need Help?
            </p>

            <p className="text-xs text-[#858B9B] mt-1">
              We're here to help you!
            </p>

            <button
              onClick={() => navigate("/contact")}
              className="block mt-3 text-xs font-bold text-[#B18A47] hover:text-[#202A50]"
            >
              Contact Support →
            </button>
          </div>

          <button
            onClick={() => {
              logout();
              navigate("/login", { replace: true });
            }}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-[#73798B] hover:text-red-500 hover:bg-red-50 rounded-xl transition"
          >
            <span className="text-xl">↪</span>
            Logout
          </button>

        </div>

      </aside>

      <main className="md:ml-64 min-h-screen bg-[#F8F9FC]">

        <header className="bg-white border-b border-[#E9EBF1] sticky top-0 z-30">

          <div className="px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">

            <div>
              <p className="text-xs text-[#9298A8]">
                My Account / {activeTab}
              </p>

              <h2 className="text-lg font-extrabold mt-1">
                {activeTab}
              </h2>
            </div>

            <div className="flex items-center gap-3 sm:gap-5">

              <button
                onClick={() => navigate("/shop")}
                className="w-9 h-9 rounded-full bg-[#F8F9FC] flex items-center justify-center text-xl hover:bg-[#F7F4EC]"
                aria-label="Search"
              >
                ⌕
              </button>

              <button
                onClick={() => navigate("/wishlist")}
                className="w-9 h-9 rounded-full bg-[#F8F9FC] flex items-center justify-center text-xl hover:bg-[#F7F4EC]"
                aria-label="Wishlist"
              >
                ♡
              </button>

              <button
                onClick={() => navigate("/cart")}
                className="relative w-9 h-9 rounded-full bg-[#F8F9FC] flex items-center justify-center text-lg hover:bg-[#F7F4EC]"
                aria-label="Cart"
              >
                🛒

                <span className="absolute -top-1 -right-1 bg-[#B18A47] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              </button>

              <div className="flex items-center gap-2 border-l border-[#E9EBF1] pl-3 sm:pl-5">
                <div className="w-9 h-9 rounded-full bg-[#F7F4EC] flex items-center justify-center text-xl">
                  👤
                </div>

                <div className="hidden sm:block">
                  <p className="text-sm font-bold">{user?.name || "Customer"}</p>
                  <p className="text-[10px] text-[#9298A8]">
                    Customer
                  </p>
                </div>
              </div>

            </div>

          </div>

        </header>

        <div className="p-4 sm:p-6 lg:p-8 pb-24 md:pb-8">

          <section className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-7">

            <div>
              <p className="text-xs font-bold text-[#B18A47] tracking-[2px]">
                YOUR ACCOUNT OVERVIEW
              </p>

              <h1 className="text-2xl sm:text-3xl font-extrabold mt-2">
                Welcome Back! 👋
              </h1>

              <p className="text-sm text-[#858B9B] mt-2">
                Here's your shopping summary.
              </p>
            </div>

            <button
              onClick={() => navigate("/shop")}
              className="inline-flex items-center justify-center gap-2 bg-[#202A50] hover:bg-[#303C68] text-white px-5 py-3 rounded-xl text-sm font-semibold transition"
            >
              Continue Shopping →
            </button>

          </section>

          <section className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-5 mb-8">

            {stats.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-[#E9EBF1] rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md transition"
              >

                <div className="flex justify-between items-center gap-2">

                  <div>
                    <p className="text-xs sm:text-sm text-[#858B9B]">
                      {item.title}
                    </p>

                    <h3 className="text-xl sm:text-2xl font-extrabold mt-2">
                      {item.value}
                    </h3>
                  </div>

                  <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl bg-[#F7F4EC] flex items-center justify-center text-xl sm:text-2xl">
                    {item.icon}
                  </div>

                </div>

              </div>
            ))}

          </section>

          <section className="bg-white border border-[#E9EBF1] rounded-2xl p-4 sm:p-6 mb-7 shadow-sm">

            <div className="flex justify-between items-center mb-5">

              <div>
                <h2 className="text-lg font-extrabold">
                  Recent Orders
                </h2>

                <p className="text-xs text-[#858B9B] mt-1">
                  Track your recent purchases
                </p>
              </div>

              <button
                onClick={() => handleMenuClick("My Orders")}
                className="text-xs sm:text-sm font-bold text-[#B18A47] hover:text-[#202A50]"
              >
                View All →
              </button>

            </div>

            <div className="hidden sm:block overflow-x-auto">

              <table className="w-full text-left">

                <thead>
                  <tr className="text-xs text-[#9298A8] border-b border-[#E9EBF1]">
                    <th className="pb-4 font-semibold">Product</th>
                    <th className="pb-4 font-semibold">Order ID</th>
                    <th className="pb-4 font-semibold">Date</th>
                    <th className="pb-4 font-semibold">Price</th>
                    <th className="pb-4 font-semibold">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order) => (
                    <tr
                      key={order.id}
                      className="border-b last:border-0 border-[#F0F1F5]"
                    >

                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-[#F8F9FC] flex items-center justify-center text-2xl">
                            {order.emoji}
                          </div>

                          <span className="text-sm font-bold">
                            {order.name}
                          </span>
                        </div>
                      </td>

                      <td className="text-xs text-[#858B9B]">
                        {order.id}
                      </td>

                      <td className="text-xs text-[#858B9B]">
                        {order.date}
                      </td>

                      <td className="text-sm font-extrabold">
                        ₹{order.price}
                      </td>

                      <td>
                        <span className={`text-[11px] px-3 py-1.5 rounded-full font-bold ${getStatusStyle(order.status)}`}>
                          {order.status}
                        </span>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>

            </div>

            <div className="sm:hidden space-y-3">

              {orders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center gap-3 border border-[#E9EBF1] rounded-xl p-3"
                >

                  <div className="w-14 h-14 shrink-0 rounded-xl bg-[#F8F9FC] flex items-center justify-center text-3xl">
                    {order.emoji}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold truncate">
                      {order.name}
                    </h3>

                    <p className="text-[10px] text-[#9298A8] mt-1">
                      {order.id} · {order.date}
                    </p>

                    <p className="font-extrabold text-sm mt-1">
                      ₹{order.price}
                    </p>
                  </div>

                  <span className={`shrink-0 text-[9px] px-2 py-1 rounded-full font-bold ${getStatusStyle(order.status)}`}>
                    {order.status}
                  </span>

                </div>
              ))}

            </div>

          </section>

          <section className="grid grid-cols-1 xl:grid-cols-2 gap-5">

            <div className="bg-white border border-[#E9EBF1] rounded-2xl p-4 sm:p-6 shadow-sm">

              <div className="flex justify-between items-center mb-5">

                <div>
                  <h2 className="text-lg font-extrabold">
                    Your Wishlist
                  </h2>

                  <p className="text-xs text-[#858B9B] mt-1">
                    Your favorite products
                  </p>
                </div>

                <button
                  onClick={() => navigate("/wishlist")}
                  className="text-xs font-bold text-[#B18A47] hover:text-[#202A50]"
                >
                  View All →
                </button>

              </div>

              <div className="grid grid-cols-3 gap-3">

                {wishlist.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl border border-[#E9EBF1] overflow-hidden hover:shadow-md transition"
                  >

                    <div className="h-24 sm:h-28 bg-[#F8F9FC] flex items-center justify-center text-5xl">
                      {item.emoji}
                    </div>

                    <div className="p-2">
                      <h3 className="text-[11px] sm:text-xs font-bold truncate">
                        {item.name}
                      </h3>

                      <p className="text-xs font-extrabold mt-1">
                        ₹{item.price}
                      </p>
                    </div>

                  </div>
                ))}

              </div>

            </div>

            <div className="bg-white border border-[#E9EBF1] rounded-2xl p-4 sm:p-6 shadow-sm">

              <div className="mb-5">
                <h2 className="text-lg font-extrabold">
                  Order Tracking
                </h2>

                <p className="text-xs text-[#858B9B] mt-1">
                  Your latest order updates
                </p>
              </div>

              <div className="bg-[#F8F9FC] rounded-xl p-4">

                <div className="flex justify-between items-center">

                  <div>
                    <p className="text-xs text-[#858B9B]">
                      Order ID
                    </p>

                    <h3 className="font-extrabold text-sm mt-1">
                      #MN1024
                    </h3>
                  </div>

                  <span className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-bold">
                    Shipped
                  </span>

                </div>

                <div className="flex items-center justify-between mt-7">

                  {[
                    { icon: "✓", name: "Ordered", done: true },
                    { icon: "✓", name: "Packed", done: true },
                    { icon: "●", name: "Shipped", done: true },
                    { icon: "○", name: "Delivered", done: false },
                  ].map((step, index) => (
                    <div
                      key={step.name}
                      className="flex-1 text-center relative"
                    >

                      <div className="flex items-center">

                        {index !== 0 && (
                          <div className={`h-0.5 flex-1 ${
                            step.done ? "bg-[#B18A47]" : "bg-[#DDE0E8]"
                          }`} />
                        )}

                        <div className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-xs ${
                          step.done
                            ? "bg-[#202A50] text-white"
                            : "bg-[#E9EBF1] text-[#9298A8]"
                        }`}>
                          {step.icon}
                        </div>

                        {index !== 3 && (
                          <div className={`h-0.5 flex-1 ${
                            index < 2 ? "bg-[#B18A47]" : "bg-[#DDE0E8]"
                          }`} />
                        )}

                      </div>

                      <p className="text-[9px] sm:text-[10px] mt-2 text-[#73798B]">
                        {step.name}
                      </p>

                    </div>
                  ))}

                </div>

                <button
                  onClick={() => handleMenuClick("My Orders")}
                  className="w-full mt-5 bg-[#202A50] hover:bg-[#303C68] text-white rounded-lg py-2.5 text-xs font-bold transition"
                >
                  Track Order →
                </button>

              </div>

            </div>

          </section>

        </div>

      </main>

      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-[#E9EBF1] z-50 shadow-[0_-4px_15px_rgba(0,0,0,0.05)]">

        <div className="flex justify-around items-center py-3">

          {[
            { name: "Home", icon: "⌂", path: "/" },
            { name: "Orders", icon: "▣", path: "/orders" },
            { name: "Wishlist", icon: "♡", path: "/wishlist" },
            { name: "Profile", icon: "♙", path: "/profile" },
          ].map((item) => (
            <button
              key={item.name}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-1 ${
                item.name === "Home"
                  ? "text-[#B18A47]"
                  : "text-[#73798B]"
              }`}
            >
              <span className="text-xl">
                {item.icon}
              </span>

              <span className="text-[10px] font-semibold">
                {item.name}
              </span>
            </button>
          ))}

        </div>

      </nav>

    </div>
  );
}

export default Dashboard;
