
import { useNavigate } from "react-router-dom";

function TermsConditions() {
  const navigate = useNavigate();

  const sections = [
    {
      title: "1. Acceptance of Terms",
      content:
        "By accessing or using the MiniNest website, you agree to follow these Terms and Conditions. If you do not agree with any part of these terms, please do not use our website or services.",
    },
    {
      title: "2. Account Registration",
      content:
        "You may need to create an account to access certain features. You are responsible for keeping your login details secure and for all activities performed through your account.",
    },
    {
      title: "3. Products and Information",
      content:
        "We try our best to display accurate product descriptions, images, prices and availability. Slight differences in colour, appearance or packaging may occur.",
    },
    {
      title: "4. Orders and Confirmation",
      content:
        "Placing an order does not automatically guarantee acceptance. MiniNest reserves the right to cancel or refuse an order in case of incorrect pricing, stock unavailability or payment issues.",
    },
    {
      title: "5. Pricing and Payments",
      content:
        "All product prices are displayed in Indian Rupees (₹). Applicable delivery charges and other costs will be shown during checkout.",
    },
    {
      title: "6. Shipping and Delivery",
      content:
        "Orders are processed and delivered according to our shipping policy. Delivery timelines are estimates and may vary due to location, courier delays or other circumstances.",
    },
    {
      title: "7. Returns and Refunds",
      content:
        "Returns, replacements and refunds are handled according to our Return Policy. Please check the return eligibility and time period before requesting a return.",
    },
    {
      title: "8. Cancellation",
      content:
        "Order cancellation requests are subject to order status. Once an order has been shipped, cancellation may not be possible.",
    },
    {
      title: "9. Intellectual Property",
      content:
        "All website content, including logos, images, designs, text and branding, belongs to MiniNest or its respective owners. You may not copy or distribute this content without permission.",
    },
    {
      title: "10. Acceptable Use",
      content:
        "You agree not to misuse our website, attempt unauthorized access, upload harmful content or engage in any activity that may affect the website and its users.",
    },
    {
      title: "11. Limitation of Liability",
      content:
        "MiniNest will make reasonable efforts to provide reliable services. However, we cannot guarantee uninterrupted website access and are not responsible for indirect losses arising from circumstances beyond our reasonable control.",
    },
    {
      title: "12. Changes to Terms",
      content:
        "We may update these Terms and Conditions from time to time. Any changes will be published on this page. Continued use of the website means you accept the updated terms.",
    },
    {
      title: "13. Governing Law",
      content:
        "These terms are intended to be governed by the applicable laws of India. Any disputes will be handled by competent courts having jurisdiction, subject to applicable law.",
    },
  ];

  const goTo = (path) => {
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-white text-[#202A50] pb-20 md:pb-0">

      <div className="bg-[#202A50] text-white text-center py-2 px-4 text-xs sm:text-sm">
        Welcome to MiniNest – Little Things, Big Happiness!
      </div>

      

      <section className="bg-[#F7F4EC] py-14 sm:py-20 px-4 text-center">
        <p className="text-[#B18A47] uppercase tracking-[3px] text-xs font-bold mb-3">
          Important Information
        </p>

        <h2 className="text-3xl sm:text-5xl font-bold text-[#202A50] mb-4">
          Terms & Conditions
        </h2>

        <p className="text-[#707891] max-w-2xl mx-auto text-sm sm:text-base leading-7">
          Please read these terms carefully before using MiniNest.
          They explain the rules and conditions for shopping with us.
        </p>

        <p className="text-xs text-[#8B91A3] mt-5">
          Last Updated: 9 December 2026
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-6 sm:p-8 mb-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#EEE7D7] flex items-center justify-center text-2xl shrink-0">
              📋
            </div>

            <div>
              <h3 className="text-xl font-bold mb-2">
                Welcome to MiniNest
              </h3>
              <p className="text-sm text-[#707891] leading-7">
                These Terms and Conditions apply to your use of the
                MiniNest website and services. By browsing, registering
                or placing an order, you agree to these terms.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          <div className="lg:col-span-8 space-y-5">

            {sections.map((section, index) => (
              <div
                key={index}
                id={`section-${index + 1}`}
                className="bg-white border border-[#E9EBF1] rounded-2xl p-5 sm:p-7 hover:shadow-md transition"
              >
                <h3 className="text-lg sm:text-xl font-bold text-[#202A50] mb-3">
                  {section.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-[#707891] leading-7">
                  {section.content}
                </p>

                {index === 5 && (
                  <button
                    onClick={() => goTo("/shipping-policy")}
                    className="mt-4 text-sm font-semibold text-[#B18A47] hover:underline"
                  >
                    Read Shipping Policy →
                  </button>
                )}

                {index === 6 && (
                  <button
                    onClick={() => goTo("/returns")}
                    className="mt-4 text-sm font-semibold text-[#B18A47] hover:underline"
                  >
                    Read Return Policy →
                  </button>
                )}
              </div>
            ))}

            <div className="bg-[#F7F4EC] rounded-2xl p-6 sm:p-8">
              <h3 className="text-xl font-bold mb-3">
                Have Questions About Our Terms?
              </h3>

              <p className="text-sm text-[#707891] leading-7 mb-5">
                If you have any questions or need clarification,
                please contact our customer support team.
              </p>

              <button
                onClick={() => goTo("/contact")}
                className="bg-[#202A50] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#B18A47] transition"
              >
                Contact Us
              </button>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-6 lg:sticky lg:top-28">

              <h3 className="font-bold text-lg mb-5">
                Important Links
              </h3>

              <div className="flex flex-col items-start gap-4 text-sm text-[#626C88]">
                <button onClick={() => goTo("/privacy")} className="hover:text-[#B18A47]">
                  Privacy Policy →
                </button>

                <button onClick={() => goTo("/shipping-policy")} className="hover:text-[#B18A47]">
                  Shipping Policy →
                </button>

                <button onClick={() => goTo("/returns")} className="hover:text-[#B18A47]">
                  Return & Refund Policy →
                </button>

                <button onClick={() => goTo("/faq")} className="hover:text-[#B18A47]">
                  Frequently Asked Questions →
                </button>

                <button onClick={() => goTo("/contact")} className="hover:text-[#B18A47]">
                  Contact Support →
                </button>
              </div>

              <div className="border-t border-[#E2E5ED] mt-6 pt-6">
                <div className="text-3xl mb-3">💛</div>
                <h4 className="font-bold mb-2">Thank You!</h4>
                <p className="text-xs text-[#7B849D] leading-6">
                  Thank you for choosing MiniNest. We are happy to
                  bring little joys to your everyday life.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      

      

    </div>
  );
}

export default TermsConditions;
