
import { useNavigate } from "react-router-dom";

function ReturnPolicy() {
  const navigate = useNavigate();

  const returnSteps = [
    {
      number: "01",
      icon: "fa-box",
      title: "Request a Return",
      description:
        "Visit My Orders and select the eligible product you want to return.",
    },
    {
      number: "02",
      icon: "fa-camera",
      title: "Share Product Details",
      description:
        "Provide the reason for return and upload product pictures if required.",
    },
    {
      number: "03",
      icon: "fa-truck-fast",
      title: "Product Pickup",
      description:
        "After approval, our team will arrange the next steps for returning the product.",
    },
    {
      number: "04",
      icon: "fa-wallet",
      title: "Refund or Replacement",
      description:
        "Once the returned product is checked, the eligible refund or replacement will be processed.",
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
            <i className="fa-solid fa-arrow-rotate-left"></i>
          </div>

          <p className="text-[#B18A47] font-semibold text-sm tracking-widest mt-6">
            CUSTOMER INFORMATION
          </p>

          <h1 className="text-3xl sm:text-5xl font-bold mt-3">
            Return & Refund Policy
          </h1>

          <p className="text-[#777F96] mt-4 text-sm sm:text-base max-w-2xl mx-auto leading-7">
            Your satisfaction matters to us. Read our return, replacement
            and refund guidelines before requesting a return.
          </p>

        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-14">

          <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-6">
            <div className="w-12 h-12 bg-[#F7F4EC] rounded-xl flex items-center justify-center text-[#B18A47] text-xl">
              <i className="fa-regular fa-calendar"></i>
            </div>
            <h3 className="font-bold text-lg mt-5">Return Window</h3>
            <p className="text-sm text-[#777F96] mt-2 leading-6">
              Sample policy: Return requests within 7 days of delivery for eligible products.
            </p>
          </div>

          <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-6">
            <div className="w-12 h-12 bg-[#F7F4EC] rounded-xl flex items-center justify-center text-[#B18A47] text-xl">
              <i className="fa-solid fa-wallet"></i>
            </div>
            <h3 className="font-bold text-lg mt-5">Refund Process</h3>
            <p className="text-sm text-[#777F96] mt-2 leading-6">
              Eligible refunds are processed after the returned product is checked and approved.
            </p>
          </div>

          <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-6">
            <div className="w-12 h-12 bg-[#F7F4EC] rounded-xl flex items-center justify-center text-[#B18A47] text-xl">
              <i className="fa-solid fa-arrows-rotate"></i>
            </div>
            <h3 className="font-bold text-lg mt-5">Replacement</h3>
            <p className="text-sm text-[#777F96] mt-2 leading-6">
              Replacement may be offered for eligible damaged, defective or incorrect products.
            </p>
          </div>

        </div>

        <section className="mb-14">

          <div className="text-center mb-9">
            <p className="text-[#B18A47] text-xs font-bold tracking-widest">
              SIMPLE & EASY
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold mt-2">
              How to Return a Product?
            </h2>
            <p className="text-sm text-[#777F96] mt-3">
              Follow these simple steps to request a return.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {returnSteps.map((step) => (
              <div
                key={step.number}
                className="border border-[#E9EBF1] rounded-2xl p-6 hover:shadow-md transition"
              >
                <div className="flex justify-between items-center">
                  <div className="w-12 h-12 rounded-xl bg-[#F7F4EC] flex items-center justify-center text-[#B18A47] text-xl">
                    <i className={`fa-solid ${step.icon}`}></i>
                  </div>

                  <span className="text-3xl font-bold text-[#E9EBF1]">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-bold text-lg mt-5">
                  {step.title}
                </h3>

                <p className="text-sm text-[#777F96] leading-6 mt-2">
                  {step.description}
                </p>
              </div>
            ))}

          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 space-y-8">

            <section>
              <h2 className="text-2xl font-bold mb-4">
                1. Return Eligibility
              </h2>

              <p className="text-sm text-[#777F96] leading-7">
                Products may be eligible for return within the return
                window specified on the product page or at the time of
                purchase. Products should generally be unused, undamaged
                and returned with their original packaging and accessories.
              </p>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                2. Non-Returnable Products
              </h2>

              <p className="text-sm text-[#777F96] leading-7 mb-4">
                Certain products may not be eligible for return due to
                their nature or condition. Examples may include:
              </p>

              <ul className="space-y-3 text-sm text-[#777F96]">
                <li className="flex gap-3">
                  <i className="fa-solid fa-circle-xmark text-[#B18A47] mt-1"></i>
                  Products damaged due to improper use after delivery.
                </li>
                <li className="flex gap-3">
                  <i className="fa-solid fa-circle-xmark text-[#B18A47] mt-1"></i>
                  Products returned without required original packaging.
                </li>
                <li className="flex gap-3">
                  <i className="fa-solid fa-circle-xmark text-[#B18A47] mt-1"></i>
                  Products marked as non-returnable on their product page.
                </li>
              </ul>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                3. Damaged or Incorrect Products
              </h2>

              <p className="text-sm text-[#777F96] leading-7">
                If you receive a damaged, defective or incorrect product,
                contact us as soon as possible. Share your order number,
                a description of the issue and clear photographs of the
                product. Our support team will review your request and
                guide you through the available resolution.
              </p>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                4. Refund Policy
              </h2>

              <p className="text-sm text-[#777F96] leading-7">
                Refunds are issued only for eligible and approved
                requests. After the returned product has been received
                and inspected, the refund will be processed through the
                applicable payment method or another agreed method.
                Processing time depends on the payment provider.
              </p>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                5. Order Cancellation
              </h2>

              <p className="text-sm text-[#777F96] leading-7">
                Cancellation requests may be accepted before an order is
                shipped. Once an order has been dispatched, cancellation
                may no longer be possible. Please contact our support
                team quickly if you need to cancel an order.
              </p>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                6. Replacement Policy
              </h2>

              <p className="text-sm text-[#777F96] leading-7">
                If a product is found to be damaged, defective or
                incorrectly delivered, a replacement may be offered
                depending on product availability and request approval.
              </p>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                7. How to Contact Us?
              </h2>

              <p className="text-sm text-[#777F96] leading-7">
                For return, refund or replacement assistance, contact
                our support team through the Contact Us page. Please
                keep your order number ready so we can help you faster.
              </p>

              <button
                onClick={() => navigate("/contact")}
                className="mt-5 bg-[#202A50] hover:bg-[#303D6B] text-white px-6 py-3 rounded-xl text-sm font-semibold transition"
              >
                Contact Support
                <i className="fa-solid fa-arrow-right ml-2"></i>
              </button>
            </section>

          </div>

          <div className="space-y-6">

            <div className="bg-[#F7F4EC] rounded-2xl p-6">

              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#B18A47] text-xl">
                <i className="fa-solid fa-clipboard-check"></i>
              </div>

              <h3 className="font-bold text-xl mt-5">
                Return Checklist
              </h3>

              <div className="mt-5 space-y-4 text-sm text-[#777F96]">

                <p className="flex gap-3">
                  <i className="fa-solid fa-check text-green-600 mt-1"></i>
                  Keep your order number ready.
                </p>

                <p className="flex gap-3">
                  <i className="fa-solid fa-check text-green-600 mt-1"></i>
                  Keep the original packaging.
                </p>

                <p className="flex gap-3">
                  <i className="fa-solid fa-check text-green-600 mt-1"></i>
                  Take clear pictures if the item is damaged.
                </p>

                <p className="flex gap-3">
                  <i className="fa-solid fa-check text-green-600 mt-1"></i>
                  Submit your request within the applicable return window.
                </p>

              </div>

            </div>

            <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-6">

              <i className="fa-solid fa-headset text-2xl text-[#B18A47]"></i>

              <h3 className="font-bold text-lg mt-4">
                Need Assistance?
              </h3>

              <p className="text-sm text-[#777F96] leading-6 mt-2">
                Our customer support team can help with return and refund
                related questions.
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
                  onClick={() => navigate("/shipping-policy")}
                  className="w-full flex justify-between text-[#777F96] hover:text-[#B18A47]"
                >
                  Shipping Policy
                  <i className="fa-solid fa-arrow-right text-xs"></i>
                </button>

                <button
                  onClick={() => navigate("/faq")}
                  className="w-full flex justify-between text-[#777F96] hover:text-[#B18A47]"
                >
                  FAQs
                  <i className="fa-solid fa-arrow-right text-xs"></i>
                </button>

                <button
                  onClick={() => navigate("/orders")}
                  className="w-full flex justify-between text-[#777F96] hover:text-[#B18A47]"
                >
                  My Orders
                  <i className="fa-solid fa-arrow-right text-xs"></i>
                </button>

              </div>

            </div>

          </div>

        </div>

        <section className="mt-14 bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-7 sm:p-10 text-center">

          <div className="w-14 h-14 rounded-full bg-[#F7F4EC] flex items-center justify-center mx-auto text-[#B18A47] text-xl">
            <i className="fa-regular fa-heart"></i>
          </div>

          <h2 className="text-2xl font-bold mt-5">
            Your Happiness Matters!
          </h2>

          <p className="text-sm text-[#777F96] mt-3 max-w-xl mx-auto leading-6">
            We want every MiniNest purchase to bring a little happiness
            to your day. Thank you for shopping with us.
          </p>

          <button
            onClick={() => navigate("/shop")}
            className="mt-6 bg-[#202A50] text-white px-8 py-3 rounded-xl text-sm font-semibold hover:bg-[#303D6B] transition"
          >
            Continue Shopping
          </button>

        </section>

      </main>

      

      

    </div>
  );
}

export default ReturnPolicy;
