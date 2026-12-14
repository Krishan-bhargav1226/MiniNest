
import { useNavigate } from "react-router-dom";

function ShippingPolicy() {
  const navigate = useNavigate();

  const shippingInfo = [
    {
      icon: "fa-box",
      title: "Order Processing",
      description:
        "Orders are generally processed within 1–2 business days after successful confirmation.",
    },
    {
      icon: "fa-truck-fast",
      title: "Standard Delivery",
      description:
        "Standard delivery usually takes 5–7 business days, depending on your delivery location.",
    },
    {
      icon: "fa-gift",
      title: "Free Shipping",
      description:
        "Enjoy free shipping on orders above ₹499. Shipping charges may apply to orders below this amount.",
    },
    {
      icon: "fa-location-dot",
      title: "Order Tracking",
      description:
        "Once your order is shipped, you can visit the My Orders section to check its delivery status.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#202A50] pb-20 md:pb-0">

      <div className="bg-[#202A50] text-white text-center py-2 text-xs sm:text-sm tracking-wide">
        Free Shipping on Orders Above ₹499 | LITTLE JOYS STORE
      </div>

      

      <section className="bg-[#F7F4EC] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto text-2xl text-[#B18A47] shadow-sm">
            <i className="fa-solid fa-truck-fast"></i>
          </div>

          <p className="text-[#B18A47] font-semibold text-sm tracking-widest mt-6">
            CUSTOMER INFORMATION
          </p>

          <h1 className="text-3xl sm:text-5xl font-bold mt-3">
            Shipping Policy
          </h1>

          <p className="text-[#777F96] mt-4 text-sm sm:text-base max-w-2xl mx-auto leading-7">
            We want your favourite MiniNest products to reach you safely
            and on time. Here's everything you need to know about delivery.
          </p>

        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">

          {shippingInfo.map((item, index) => (
            <div
              key={index}
              className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-6 hover:shadow-md transition"
            >
              <div className="w-12 h-12 bg-[#F7F4EC] rounded-xl flex items-center justify-center text-[#B18A47] text-xl">
                <i className={`fa-solid ${item.icon}`}></i>
              </div>

              <h3 className="font-bold text-lg mt-5">
                {item.title}
              </h3>

              <p className="text-sm text-[#777F96] leading-6 mt-2">
                {item.description}
              </p>
            </div>
          ))}

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 space-y-8">

            <section>
              <h2 className="text-2xl font-bold mb-4">
                1. Order Processing Time
              </h2>

              <p className="text-sm text-[#777F96] leading-7">
                After you place an order on MiniNest, our team starts
                preparing your products for dispatch. Orders are generally
                processed within 1–2 business days. Orders placed on
                holidays or weekends may take additional time to process.
              </p>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                2. Shipping Charges
              </h2>

              <p className="text-sm text-[#777F96] leading-7 mb-5">
                Shipping charges are calculated according to your order
                value and displayed during checkout before payment.
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-[#E9EBF1] rounded-xl overflow-hidden">
                  <thead className="bg-[#F7F4EC]">
                    <tr>
                      <th className="text-left p-4 font-bold">Order Value</th>
                      <th className="text-left p-4 font-bold">Shipping Charges</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr className="border-t border-[#E9EBF1]">
                      <td className="p-4 text-[#777F96]">Below ₹499</td>
                      <td className="p-4 font-semibold">₹49</td>
                    </tr>

                    <tr className="border-t border-[#E9EBF1]">
                      <td className="p-4 text-[#777F96]">₹499 and above</td>
                      <td className="p-4 font-semibold text-green-600">FREE</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                3. Estimated Delivery Time
              </h2>

              <p className="text-sm text-[#777F96] leading-7">
                Standard delivery usually takes 5–7 business days after
                dispatch. Delivery timelines may vary based on your
                location, courier availability, weather conditions and
                other unexpected circumstances.
              </p>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                4. Order Tracking
              </h2>

              <p className="text-sm text-[#777F96] leading-7">
                Once your order has been dispatched, you can track its
                progress through the My Orders section of your account.
                Tracking details will be available when provided by the
                courier partner.
              </p>

              <button
                onClick={() => navigate("/orders")}
                className="mt-5 bg-[#202A50] hover:bg-[#303D6B] text-white px-6 py-3 rounded-xl text-sm font-semibold transition"
              >
                Track My Order
                <i className="fa-solid fa-arrow-right ml-2"></i>
              </button>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                5. Incorrect Delivery Address
              </h2>

              <p className="text-sm text-[#777F96] leading-7">
                Please check your delivery address and contact details
                carefully before placing an order. If you need to correct
                an address after placing an order, contact our support
                team as soon as possible. Changes may not be possible
                after dispatch.
              </p>

              <button
                onClick={() => navigate("/my-address")}
                className="mt-5 border border-[#B18A47] text-[#B18A47] hover:bg-[#F7F4EC] px-6 py-3 rounded-xl text-sm font-semibold transition"
              >
                Manage Addresses
              </button>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                6. Delayed or Missing Orders
              </h2>

              <p className="text-sm text-[#777F96] leading-7">
                If your order is delayed beyond the estimated delivery
                window or the tracking information is not updating,
                please contact our customer support team with your order
                number. We will help you check the delivery status.
              </p>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                7. Damaged or Wrong Products
              </h2>

              <p className="text-sm text-[#777F96] leading-7">
                If you receive a damaged, defective or incorrect product,
                please contact us with your order number and clear
                photographs of the product. Our support team will guide
                you through the next steps.
              </p>

              <button
                onClick={() => navigate("/contact")}
                className="mt-5 text-[#B18A47] font-semibold text-sm hover:underline"
              >
                Contact Customer Support
                <i className="fa-solid fa-arrow-right ml-2"></i>
              </button>
            </section>

          </div>

          <div className="space-y-6">

            <div className="bg-[#F7F4EC] rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[#B18A47] text-xl">
                <i className="fa-solid fa-truck"></i>
              </div>

              <h3 className="font-bold text-xl mt-5">
                Delivery Overview
              </h3>

              <div className="mt-5 space-y-4 text-sm">

                <div className="flex justify-between gap-3 border-b border-[#DDD5C5] pb-3">
                  <span className="text-[#777F96]">Processing</span>
                  <span className="font-semibold">1–2 Days</span>
                </div>

                <div className="flex justify-between gap-3 border-b border-[#DDD5C5] pb-3">
                  <span className="text-[#777F96]">Delivery</span>
                  <span className="font-semibold">5–7 Days</span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#777F96]">Free Shipping</span>
                  <span className="font-semibold text-green-700">₹499+</span>
                </div>

              </div>
            </div>

            <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-6">
              <i className="fa-regular fa-circle-question text-2xl text-[#B18A47]"></i>

              <h3 className="font-bold text-lg mt-4">
                Need Help?
              </h3>

              <p className="text-sm text-[#777F96] leading-6 mt-2">
                Have questions about your delivery? Our support team
                is here to help.
              </p>

              <button
                onClick={() => navigate("/contact")}
                className="w-full mt-5 bg-[#202A50] text-white py-3 rounded-xl text-sm font-semibold hover:bg-[#303D6B] transition"
              >
                Contact Us
              </button>
            </div>

            <div className="bg-white border border-[#E9EBF1] rounded-2xl p-6">
              <h3 className="font-bold text-lg">
                Useful Links
              </h3>

              <div className="mt-4 space-y-4 text-sm font-medium">

                <button
                  onClick={() => navigate("/faq")}
                  className="w-full flex justify-between items-center text-[#777F96] hover:text-[#B18A47]"
                >
                  FAQs
                  <i className="fa-solid fa-arrow-right text-xs"></i>
                </button>

                <button
                  onClick={() => navigate("/orders")}
                  className="w-full flex justify-between items-center text-[#777F96] hover:text-[#B18A47]"
                >
                  My Orders
                  <i className="fa-solid fa-arrow-right text-xs"></i>
                </button>

                <button
                  onClick={() => navigate("/returns")}
                  className="w-full flex justify-between items-center text-[#777F96] hover:text-[#B18A47]"
                >
                  Return Policy
                  <i className="fa-solid fa-arrow-right text-xs"></i>
                </button>

              </div>
            </div>

          </div>

        </div>

        <div className="mt-14 bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-bold">
            Thank You for Shopping with MiniNest!
          </h2>

          <p className="text-sm text-[#777F96] mt-3 leading-6">
            We appreciate your trust. Every little package is prepared
            with care and love.
          </p>

          <button
            onClick={() => navigate("/shop")}
            className="mt-6 bg-[#202A50] text-white px-8 py-3 rounded-xl text-sm font-semibold hover:bg-[#303D6B] transition"
          >
            Continue Shopping
          </button>
        </div>

      </main>

      

      

    </div>
  );
}

export default ShippingPolicy;
