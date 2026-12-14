
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function FAQ() {
  const navigate = useNavigate();

  const [activeCategory, setActiveCategory] = useState("All");
  const [openFAQ, setOpenFAQ] = useState(0);
  const [search, setSearch] = useState("");

  const categories = [
    "All",
    "Orders",
    "Shipping",
    "Payment",
    "Returns",
    "Account",
  ];

  const faqs = [
    {
      category: "Orders",
      question: "How can I place an order?",
      answer:
        "Select your favourite products, add them to your cart, and proceed to checkout. Enter your delivery details and select a payment method to place your order.",
    },
    {
      category: "Orders",
      question: "How can I track my order?",
      answer:
        "You can track your order by visiting the My Orders section in your account. Select your order and click on Track Order to view its latest status.",
    },
    {
      category: "Orders",
      question: "Can I cancel my order?",
      answer:
        "You can request cancellation before your order is shipped. Once the order has been shipped, cancellation may not be available.",
    },
    {
      category: "Shipping",
      question: "How long does delivery take?",
      answer:
        "Standard delivery usually takes 5–7 business days. Delivery time may vary depending on your location.",
    },
    {
      category: "Shipping",
      question: "Do you offer free shipping?",
      answer:
        "Yes! MiniNest offers free shipping on orders above ₹499. Shipping charges may apply to smaller orders.",
    },
    {
      category: "Shipping",
      question: "Can I change my delivery address?",
      answer:
        "You can update your delivery address before your order is processed. Contact our support team as soon as possible for assistance.",
    },
    {
      category: "Payment",
      question: "Which payment methods are accepted?",
      answer:
        "We support available payment options such as UPI, credit cards, debit cards and Cash on Delivery, depending on your location and order.",
    },
    {
      category: "Payment",
      question: "Is online payment safe?",
      answer:
        "Online payments should be processed through a secure payment gateway. Never share your UPI PIN, OTP or banking password with anyone.",
    },
    {
      category: "Payment",
      question: "What if my payment fails?",
      answer:
        "If your payment fails, check your bank or payment app for the transaction status. If money was deducted but your order was not confirmed, contact our support team.",
    },
    {
      category: "Returns",
      question: "Can I return a product?",
      answer:
        "Eligible products can be returned within the return window mentioned in our return policy. Products should generally be unused and in their original packaging.",
    },
    {
      category: "Returns",
      question: "How long does a refund take?",
      answer:
        "After a return or refund request is approved, the refund is processed according to the payment provider's timeline. The exact time may vary.",
    },
    {
      category: "Returns",
      question: "What should I do if I receive a damaged product?",
      answer:
        "Please contact our customer support team with your order number and clear pictures of the damaged product so we can help you.",
    },
    {
      category: "Account",
      question: "How can I create a MiniNest account?",
      answer:
        "Click on the Register option, enter your details and create your account. You can then log in to manage your orders and profile.",
    },
    {
      category: "Account",
      question: "How can I reset my password?",
      answer:
        "Go to the Login page, click on Forgot Password and follow the instructions to reset your password.",
    },
    {
      category: "Account",
      question: "How can I update my profile?",
      answer:
        "Log in to your MiniNest account, open My Profile and update the details you want to change.",
    },
  ];

  const filteredFAQs = faqs.filter((faq) => {
    const matchesCategory =
      activeCategory === "All" || faq.category === activeCategory;

    const matchesSearch =
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white text-[#202A50] pb-20 md:pb-0">

      <div className="bg-[#202A50] text-white text-center py-2 text-xs sm:text-sm tracking-wide">
        Free Shipping on Orders Above ₹499 | LITTLE JOYS STORE
      </div>

      

      <section className="bg-[#F7F4EC] py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">

          <span className="text-[#B18A47] font-semibold text-sm tracking-widest">
            HELP & SUPPORT
          </span>

          <h1 className="text-3xl sm:text-5xl font-bold mt-4">
            Frequently Asked Questions
          </h1>

          <p className="text-[#777F96] mt-4 text-sm sm:text-base max-w-2xl mx-auto">
            Find answers to your questions about orders, delivery,
            payments and more. We're here to help!
          </p>

          <div className="max-w-xl mx-auto mt-8 relative">
            <i className="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-[#8A90A2]"></i>

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setOpenFAQ(0);
              }}
              placeholder="Search your question..."
              className="w-full bg-white border border-[#E9EBF1] rounded-2xl py-4 pl-12 pr-5 outline-none focus:border-[#B18A47] shadow-sm text-sm"
            />
          </div>

        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-14">

        <div className="flex flex-wrap justify-center gap-3 mb-10">

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setOpenFAQ(0);
              }}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition ${
                activeCategory === category
                  ? "bg-[#202A50] text-white shadow-md"
                  : "bg-[#F8F9FC] border border-[#E9EBF1] text-[#626B83] hover:border-[#B18A47]"
              }`}
            >
              {category}
            </button>
          ))}

        </div>

        <div className="space-y-4">

          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((faq, index) => (
              <div
                key={faq.question}
                className="border border-[#E9EBF1] rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition"
              >

                <button
                  onClick={() =>
                    setOpenFAQ(openFAQ === index ? -1 : index)
                  }
                  className="w-full flex items-center justify-between gap-4 text-left px-5 sm:px-7 py-5"
                >

                  <div className="flex items-start gap-4">

                    <span className="w-8 h-8 shrink-0 rounded-lg bg-[#F7F4EC] text-[#B18A47] flex items-center justify-center font-bold text-sm">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <h3 className="font-semibold text-sm sm:text-base text-[#202A50]">
                        {faq.question}
                      </h3>

                      <span className="text-xs text-[#B18A47] mt-1 inline-block">
                        {faq.category}
                      </span>
                    </div>

                  </div>

                  <i
                    className={`fa-solid fa-chevron-down text-sm text-[#B18A47] transition-transform duration-300 ${
                      openFAQ === index ? "rotate-180" : ""
                    }`}
                  ></i>

                </button>

                {openFAQ === index && (
                  <div className="px-5 sm:px-7 pb-6 pl-16 sm:pl-[76px]">
                    <p className="text-sm text-[#777F96] leading-7 border-t border-[#E9EBF1] pt-4">
                      {faq.answer}
                    </p>
                  </div>
                )}

              </div>
            ))
          ) : (
            <div className="text-center bg-[#F8F9FC] rounded-2xl py-14 px-5">
              <i className="fa-regular fa-face-frown text-4xl text-[#B18A47]"></i>

              <h3 className="text-xl font-bold mt-4">
                No Questions Found
              </h3>

              <p className="text-sm text-[#8A90A2] mt-2">
                Try another keyword or select a different category.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                  setOpenFAQ(0);
                }}
                className="mt-5 text-[#B18A47] font-semibold text-sm"
              >
                Clear Filters
              </button>
            </div>
          )}

        </div>

        <section className="mt-16 bg-[#F7F4EC] rounded-3xl p-7 sm:p-12 text-center">

          <div className="w-16 h-16 bg-white rounded-2xl mx-auto flex items-center justify-center text-2xl text-[#B18A47] shadow-sm">
            <i className="fa-regular fa-comments"></i>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold mt-5">
            Still Have Questions?
          </h2>

          <p className="text-sm text-[#777F96] mt-3 max-w-lg mx-auto leading-6">
            Can't find the answer you're looking for?
            Our support team is ready to help you.
          </p>

          <button
            onClick={() => navigate("/contact")}
            className="mt-7 bg-[#202A50] hover:bg-[#303D6B] text-white px-8 py-3.5 rounded-xl text-sm font-semibold transition"
          >
            Contact Us
            <i className="fa-solid fa-arrow-right ml-2"></i>
          </button>

        </section>

      </main>

      

      

    </div>
  );
}

export default FAQ;
