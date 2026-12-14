import { useLocation, useNavigate, useParams } from "react-router-dom";
import { findOrderById } from "../data/orders";

function OrderDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const order = location.state?.order || findOrderById(id);

  if (!order) {
    return (
      <div className="min-h-screen bg-white text-[#202A50] flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-6xl mb-5">📦</p>
          <h1 className="text-2xl font-bold">Order Not Found</h1>
          <p className="text-sm text-[#858B9D] mt-3">
            We could not find order #{id}.
          </p>
          <button
            onClick={() => navigate("/orders")}
            className="mt-6 bg-[#202A50] text-white px-6 py-3 rounded-xl text-sm font-semibold"
          >
            Back to My Orders
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#202A50]">
      <section className="bg-[#F7F4EC] py-9 sm:py-11">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-xs text-[#806F5B] mb-2">
            Home / My Account / My Orders / Order Details
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold">Order Details</h1>
          <p className="text-sm text-[#806F5B] mt-2">
            Review the products and delivery information for order #{order.id}.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          <div className="lg:col-span-2 space-y-7">
            <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-gray-500">ORDER ID</p>
                  <h2 className="text-2xl font-bold mt-1">#{order.id}</h2>
                  <p className="text-sm text-gray-500 mt-2">
                    Placed on {order.date}
                  </p>
                </div>
                <span className="w-fit bg-green-50 text-green-700 px-4 py-2 rounded-full text-xs font-bold">
                  {order.status}
                </span>
              </div>
            </div>

            <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5 sm:p-7">
              <h2 className="text-xl font-bold mb-6">Ordered Items</h2>
              <div className="space-y-4">
                {order.products.map((product, index) => (
                  <div
                    key={`${product.id}-${index}`}
                    className="flex items-center gap-4 bg-white border border-[#E9EBF1] rounded-xl p-4"
                  >
                    <div className="w-16 h-16 rounded-xl bg-[#F7F4EC] flex items-center justify-center text-4xl">
                      {product.image}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-sm">{product.name}</h3>
                      <p className="text-xs text-gray-500 mt-1">
                        Quantity: {product.quantity}
                      </p>
                    </div>
                    <p className="font-bold text-sm">
                      ₹{product.price * product.quantity}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5 sm:p-7">
              <h2 className="text-xl font-bold mb-5">Delivery Information</h2>
              <div className="bg-white border border-[#E9EBF1] rounded-xl p-4">
                <h3 className="font-bold text-sm">{order.customer}</h3>
                <p className="text-sm text-gray-600 mt-2 leading-6">
                  {order.address}
                </p>
                <p className="text-sm text-gray-600 mt-2">{order.phone}</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5 sm:p-6">
              <h2 className="text-xl font-bold mb-6">Payment Summary</h2>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{order.subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span>
                    {order.deliveryCharge ? `₹${order.deliveryCharge}` : "FREE"}
                  </span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-₹{order.discount}</span>
                </div>
                <div className="border-t border-[#E1E4EC] pt-4 flex justify-between font-bold">
                  <span>Total</span>
                  <span className="text-[#B18A47]">₹{order.total}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => navigate(`/order-tracking/${order.id}`)}
              className="w-full bg-[#202A50] hover:bg-[#B18A47] text-white py-3 rounded-xl text-sm font-semibold transition"
            >
              Track Your Order
            </button>
            <button
              onClick={() => navigate("/orders")}
              className="w-full border border-[#202A50] text-[#202A50] py-3 rounded-xl text-sm font-semibold"
            >
              Back to My Orders
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default OrderDetails;
