
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";
import { getStoredOrders } from "../data/orders";

const PROFILE_STORAGE_KEY = "mininest-profile";

function readProfile(email, fallback) {
  try {
    const saved = localStorage.getItem(`${PROFILE_STORAGE_KEY}-${email}`);
    return saved
      ? JSON.parse(saved)
      : {
          name: fallback.name,
          email: fallback.email,
          phone: fallback.phone,
          address: "",
        };
  } catch (error) {
    console.error("Unable to read profile.", error);
    return {
      name: fallback.name,
      email: fallback.email,
      phone: fallback.phone,
      address: "",
    };
  }
}

function MyProfile() {
  const navigate = useNavigate();
  const { user: authUser, logout } = useAuth();
  const { wishlistCount } = useWishlist();
  const [edit, setEdit] = useState(false);
  const [notification, setNotification] = useState(true);

  const [user, setUser] = useState(() =>
    readProfile(authUser.email, authUser)
  );

  const menu = [
    ["⌂", "Dashboard", "/dashboard"],
    ["▣", "My Orders", "/orders"],
    ["♡", "Wishlist", "/wishlist"],
    ["♙", "My Profile", "/profile"],
  ];

  const storedOrders = getStoredOrders();
  const totalSpent = storedOrders
    .filter((order) => order.status !== "Cancelled")
    .reduce((sum, order) => sum + order.total, 0);
  const stats = [
    {
      icon: "▣",
      title: "Total Orders",
      value: storedOrders.length,
      detail: "All time orders",
    },
    {
      icon: "♡",
      title: "Wishlist Items",
      value: wishlistCount,
      detail: "Saved products",
    },
    {
      icon: "₹",
      title: "Total Spent",
      value: `₹${totalSpent}`,
      detail: "Lifetime spending",
    },
    { icon: "✧", title: "Reward Points", value: "0", detail: "Available points" },
  ];

  const orders = storedOrders.slice(0, 3).map((order) => {
    const product = order.products[0] || {};
    return {
      id: `#${order.id}`,
      name: product.name || "Order",
      date: order.date,
      price: `₹${order.total}`,
      status: order.status,
      emoji: product.image || "📦",
    };
  });

  const handleChange = (e) => {
    setUser((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (
      !user.name.trim() ||
      !user.email.trim() ||
      !user.phone.trim() ||
      !user.address.trim()
    ) {
      alert("Please fill all profile fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    try {
      localStorage.setItem(
        `${PROFILE_STORAGE_KEY}-${authUser.email}`,
        JSON.stringify(user)
      );
    } catch (error) {
      console.error("Unable to save profile.", error);
      alert("Profile changes could not be saved.");
      return;
    }

    setEdit(false);
    alert("Profile changes saved.");
  };

  return (
    <div className="min-h-screen bg-white text-[#202A50]">

      

      <div className="flex flex-col lg:flex-row">

        <aside className="lg:w-64 bg-[#F8F9FC] border-r border-gray-100 lg:min-h-screen p-4 md:p-5">

          <p className="hidden lg:block text-xs font-bold text-gray-400 uppercase tracking-widest px-4 mb-5">
            My Account
          </p>

          <div className="flex lg:flex-col gap-2 overflow-x-auto">

            {menu.map(([icon, name, link]) => (
              <button
                type="button"
                key={name}
                onClick={() => navigate(link)}
                aria-current={link === "/profile" ? "page" : undefined}
                className={`flex shrink-0 items-center gap-4 px-4 py-3.5 rounded-xl transition ${
                  name === "My Profile"
                    ? "bg-[#202A50] text-white shadow-md"
                    : "text-gray-600 hover:bg-white hover:text-[#202A50]"
                }`}
              >
                <span className="text-xl">{icon}</span>
                <span className="text-sm font-semibold whitespace-nowrap">{name}</span>
              </button>
            ))}

          </div>

          <div className="hidden lg:block mt-20 rounded-2xl bg-white border border-gray-100 p-5 text-center shadow-sm">
            <div className="text-6xl">🐼</div>
            <h3 className="font-bold mt-3">Need Help?</h3>
            <p className="text-xs text-gray-400 mt-2">
              We are always here to help you.
            </p>
            <button type="button" onClick={() => navigate("/contact")} className="inline-block bg-[#202A50] text-white px-5 py-2.5 rounded-lg mt-4 text-xs font-semibold">
              Contact Us
            </button>
          </div>

          <button
            onClick={() => {
              logout();
              navigate("/login", { replace: true });
            }}
            className="hidden lg:block text-red-500 font-semibold mt-8 px-4 text-sm"
          >
            ⇥ Logout
          </button>

        </aside>

        <main className="flex-1 min-w-0 p-4 md:p-7 lg:p-9 bg-white">

          <div className="flex flex-wrap justify-between items-center gap-4 mb-7">

            <div>
              <p className="text-[#C49A50] text-xs font-bold tracking-widest uppercase mb-2">
                HOME / MY ACCOUNT
              </p>
              <h1 className="text-3xl font-extrabold">My Profile</h1>
              <p className="text-gray-400 text-sm mt-2">
                Manage your personal information and account settings.
              </p>
            </div>

            <button
              onClick={() => setEdit(!edit)}
              className="bg-[#202A50] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#303c68] transition"
            >
              ✎ {edit ? "Cancel" : "Edit Profile"}
            </button>

          </div>

          <div className="relative overflow-hidden bg-gradient-to-r from-[#F8F5EE] via-[#FCFAF6] to-[#F1EADB] border border-[#E9DFC9] rounded-3xl p-6 md:p-8 mb-7">

            <div className="absolute -right-10 -top-20 w-64 h-64 rounded-full border border-[#D6B879]/30" />

            <div className="relative flex flex-col xl:flex-row items-center gap-6">

              <div className="relative shrink-0">
                <div className="w-32 h-32 rounded-full bg-white border-4 border-white shadow-lg flex items-center justify-center text-7xl">
                  🐼
                </div>
                <button className="absolute bottom-1 right-0 bg-[#202A50] text-white w-10 h-10 rounded-full border-4 border-[#F8F5EE]">
                  📷
                </button>
              </div>

              <div className="flex-1 text-center xl:text-left">

                <span className="text-[#B18A47] text-xs font-bold tracking-widest uppercase">
                  Premium Customer
                </span>

                <h2 className="text-3xl font-extrabold mt-2">
                  {user.name}
                </h2>

                <p className="text-gray-500 text-sm mt-2">
                  ✉ {user.email}
                </p>

                <div className="flex flex-wrap justify-center xl:justify-start gap-3 mt-4">
                  <span className="bg-[#EBD7A8] text-[#75531E] px-4 py-2 rounded-full text-xs font-bold">
                    ♛ Gold Member
                  </span>
                  <span className="bg-white text-gray-600 px-4 py-2 rounded-full text-xs font-semibold border border-gray-100">
                    ★ Since August 2026
                  </span>
                </div>

              </div>

              <div className="bg-white rounded-2xl border border-gray-100 p-5 text-center min-w-44 shadow-sm">
                <p className="text-xs text-gray-400 uppercase tracking-widest">Customer ID</p>
                <h3 className="text-xl font-extrabold text-[#C49A50] mt-2">PN-2026-001</h3>
                <p className="text-xs text-green-600 mt-3 font-semibold">● Active Account</p>
              </div>

            </div>
          </div>

          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-7">

            {stats.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
              >

                <div className="flex justify-between items-center">
                  <div className="w-12 h-12 rounded-xl bg-[#F5F0E6] text-[#B18A47] flex items-center justify-center text-2xl font-bold">
                    {item.icon}
                  </div>
                  <span className="text-[#C49A50]">↗</span>
                </div>

                <h2 className="text-2xl font-extrabold mt-5">{item.value}</h2>
                <p className="text-sm font-semibold mt-1">{item.title}</p>
                <p className="text-xs text-gray-400 mt-2">{item.detail}</p>

              </div>
            ))}

          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-7">

            <div className="bg-white border border-gray-100 rounded-2xl p-5 md:p-7 shadow-sm">

              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-bold">Personal Information</h2>
                  <p className="text-xs text-gray-400 mt-1">Your personal account details</p>
                </div>
                <div className="w-11 h-11 rounded-xl bg-[#F5F0E6] flex items-center justify-center text-xl">
                  ♙
                </div>
              </div>

              <form onSubmit={handleSave}>

                <div className="space-y-5">
                  {[
                    ["Full Name", "name"],
                    ["Email Address", "email"],
                    ["Phone Number", "phone"],
                    ["Delivery Address", "address"],
                  ].map(([label, name]) => (
                    <div key={name}>
                      <label className="block text-xs font-bold text-gray-500 mb-2">
                        {label}
                      </label>
                      <input
                        name={name}
                        value={user[name]}
                        onChange={handleChange}
                        readOnly={!edit}
                        className={`w-full px-4 py-3 rounded-xl text-sm outline-none border ${
                          edit
                            ? "bg-white border-[#C49A50] focus:ring-2 focus:ring-amber-100"
                            : "bg-[#F8F9FC] border-gray-100"
                        }`}
                      />
                    </div>
                  ))}
                </div>

                {edit && (
                  <button type="submit" className="w-full bg-[#202A50] text-white py-3 rounded-xl mt-6 font-semibold">
                    Save Changes
                  </button>
                )}

              </form>

            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-5 md:p-7 shadow-sm">

              <div className="flex justify-between items-center mb-5">
                <div>
                  <h2 className="text-xl font-bold">Account Settings</h2>
                  <p className="text-xs text-gray-400 mt-1">Manage your preferences</p>
                </div>
                <div className="w-11 h-11 rounded-xl bg-[#F5F0E6] flex items-center justify-center text-xl">
                  ⚙
                </div>
              </div>

              <div className="flex justify-between items-center py-5 border-b border-gray-100 gap-3">
                <div>
                  <h3 className="font-bold text-sm">Push Notifications</h3>
                  <p className="text-xs text-gray-400 mt-1">Get updates about orders and offers</p>
                </div>

                <button
                  onClick={() => setNotification(!notification)}
                  className={`w-12 h-6 rounded-full p-1 transition ${
                    notification ? "bg-[#202A50]" : "bg-gray-300"
                  }`}
                >
                  <span className={`block w-4 h-4 bg-white rounded-full transition ${
                    notification ? "translate-x-6" : ""
                  }`} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => navigate("/change-password")}
                className="w-full flex justify-between items-center py-5 border-b border-gray-100 text-left"
              >
                <div>
                  <h3 className="font-bold text-sm">Change Password</h3>
                  <p className="text-xs text-gray-400 mt-1">Update your login credentials</p>
                </div>
                <span className="text-[#C49A50] font-bold">Change →</span>
              </button>

              <button
                type="button"
                onClick={() => navigate("/privacy")}
                className="w-full flex justify-between items-center py-5 text-left"
              >
                <div>
                  <h3 className="font-bold text-sm">Privacy & Security</h3>
                  <p className="text-xs text-gray-400 mt-1">Manage your personal data</p>
                </div>
                <span className="text-[#C49A50] font-bold">Manage →</span>
              </button>

              <button
                onClick={() => {
                  logout();
                  navigate("/login", { replace: true });
                }}
                className="w-full bg-red-50 text-red-500 rounded-xl py-3 mt-2 text-sm font-bold hover:bg-red-100"
              >
                ⇥ Sign Out
              </button>

            </div>
          </div>

          <div className="bg-white border border-gray-100 rounded-2xl p-5 md:p-7 shadow-sm mb-7">

            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold">Recent Orders</h2>
                <p className="text-xs text-gray-400 mt-1">Your latest shopping activity</p>
              </div>
              <button type="button" onClick={() => navigate("/orders")} className="text-[#B18A47] text-sm font-bold">View All →</button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[650px]">

                <thead>
                  <tr className="text-xs text-gray-400 border-b border-gray-100">
                    <th className="pb-4">PRODUCT</th>
                    <th className="pb-4">ORDER ID</th>
                    <th className="pb-4">DATE</th>
                    <th className="pb-4">AMOUNT</th>
                    <th className="pb-4">STATUS</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-b last:border-0 border-gray-100">

                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-xl bg-[#F5F0E6] flex items-center justify-center text-2xl">
                            {order.emoji}
                          </div>
                          <span className="text-sm font-semibold">{order.name}</span>
                        </div>
                      </td>

                      <td className="text-xs text-gray-500">{order.id}</td>
                      <td className="text-xs text-gray-500">{order.date}</td>
                      <td className="font-bold text-sm">{order.price}</td>

                      <td>
                        <span className={`px-3 py-2 rounded-full text-xs font-bold ${
                          order.status === "Delivered"
                            ? "bg-green-50 text-green-700"
                            : "bg-blue-50 text-blue-700"
                        }`}>
                          ● {order.status}
                        </span>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#F7F4EC] to-[#EEE7D7] border border-[#E8DFC9] rounded-2xl p-7 md:p-9 flex flex-col sm:flex-row justify-between items-center gap-5">

            <div>
              <p className="text-[#B18A47] text-xs font-bold tracking-widest uppercase">
                Exclusive Collection
              </p>

              <h2 className="text-2xl md:text-3xl font-extrabold mt-3">
                Little Things, Big Happiness!
              </h2>

              <p className="text-gray-500 text-sm mt-3">
                Explore cute keychains and amazing study essentials.
              </p>

              <button type="button" onClick={() => navigate("/shop")} className="inline-block bg-[#202A50] text-white px-7 py-3 rounded-xl text-sm font-semibold mt-6 hover:bg-[#303c68]">
                Explore Collection →
              </button>
            </div>

            <div className="text-8xl md:text-9xl">🐼🎁</div>

          </div>

          <p className="text-center text-xs text-gray-400 mt-8">
            © 2026 MiniNest. All Rights Reserved.
          </p>

        </main>
      </div>
    </div>
  );
}

export default MyProfile;
