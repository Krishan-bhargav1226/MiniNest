
import { useNavigate } from "react-router-dom";

function PrivacyPolicy() {
  const navigate = useNavigate();

  const privacyCards = [
    {
      icon: "fa-user-shield",
      title: "Your Privacy",
      description: "We respect your personal information and privacy.",
    },
    {
      icon: "fa-lock",
      title: "Data Security",
      description: "We use appropriate measures to protect your information.",
    },
    {
      icon: "fa-handshake",
      title: "Transparency",
      description: "We explain how your information may be collected and used.",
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
            <i className="fa-solid fa-shield-halved"></i>
          </div>

          <p className="text-[#B18A47] font-semibold text-sm tracking-widest mt-6">
            YOUR PRIVACY MATTERS
          </p>

          <h1 className="text-3xl sm:text-5xl font-bold mt-3">
            Privacy Policy
          </h1>

          <p className="text-[#777F96] mt-4 text-sm sm:text-base max-w-2xl mx-auto leading-7">
            At MiniNest, we value your trust. Learn how we collect,
            use, store and protect your personal information when
            you visit or shop with us.
          </p>

          <p className="text-xs text-[#8A90A2] mt-5">
            Last Updated: December 2026
          </p>

        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-14">

          {privacyCards.map((item, index) => (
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
                1. Introduction
              </h2>

              <p className="text-sm text-[#777F96] leading-7">
                Welcome to MiniNest. This Privacy Policy explains how
                information may be collected, used and protected when
                you visit our website, create an account or purchase
                products from our store. By using our website, you
                acknowledge this policy.
              </p>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                2. Information We Collect
              </h2>

              <p className="text-sm text-[#777F96] leading-7 mb-4">
                Depending on how you use our website, we may collect
                the following types of information:
              </p>

              <div className="space-y-4">

                <div className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-[#F7F4EC] rounded-lg flex items-center justify-center text-[#B18A47]">
                    <i className="fa-regular fa-user"></i>
                  </div>

                  <div>
                    <h3 className="font-semibold text-sm">Personal Details</h3>
                    <p className="text-sm text-[#777F96] mt-1 leading-6">
                      Name, email address, phone number and account details.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-[#F7F4EC] rounded-lg flex items-center justify-center text-[#B18A47]">
                    <i className="fa-solid fa-location-dot"></i>
                  </div>

                  <div>
                    <h3 className="font-semibold text-sm">Delivery Information</h3>
                    <p className="text-sm text-[#777F96] mt-1 leading-6">
                      Shipping address, city, state and pincode.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-[#F7F4EC] rounded-lg flex items-center justify-center text-[#B18A47]">
                    <i className="fa-solid fa-bag-shopping"></i>
                  </div>

                  <div>
                    <h3 className="font-semibold text-sm">Order Information</h3>
                    <p className="text-sm text-[#777F96] mt-1 leading-6">
                      Products purchased, order history and transaction status.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 bg-[#F7F4EC] rounded-lg flex items-center justify-center text-[#B18A47]">
                    <i className="fa-solid fa-globe"></i>
                  </div>

                  <div>
                    <h3 className="font-semibold text-sm">Technical Information</h3>
                    <p className="text-sm text-[#777F96] mt-1 leading-6">
                      Device, browser and website usage information, where collected.
                    </p>
                  </div>
                </div>

              </div>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                3. How We Use Your Information
              </h2>

              <p className="text-sm text-[#777F96] leading-7 mb-4">
                We may use the information collected for purposes such as:
              </p>

              <ul className="space-y-3 text-sm text-[#777F96]">

                <li className="flex gap-3">
                  <i className="fa-solid fa-check text-[#B18A47] mt-1"></i>
                  Processing and delivering your orders.
                </li>

                <li className="flex gap-3">
                  <i className="fa-solid fa-check text-[#B18A47] mt-1"></i>
                  Managing your account and saved addresses.
                </li>

                <li className="flex gap-3">
                  <i className="fa-solid fa-check text-[#B18A47] mt-1"></i>
                  Responding to customer support requests.
                </li>

                <li className="flex gap-3">
                  <i className="fa-solid fa-check text-[#B18A47] mt-1"></i>
                  Improving our products, services and website experience.
                </li>

                <li className="flex gap-3">
                  <i className="fa-solid fa-check text-[#B18A47] mt-1"></i>
                  Sending important order and account notifications.
                </li>

              </ul>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                4. Payment Information
              </h2>

              <p className="text-sm text-[#777F96] leading-7">
                Online payments may be handled by third-party payment
                service providers. Payment information is processed
                according to the provider's security practices. MiniNest
                should not store sensitive card details such as full
                card numbers, CVV or UPI PINs on its own website servers.
              </p>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                5. Cookies and Website Usage
              </h2>

              <p className="text-sm text-[#777F96] leading-7">
                Our website may use cookies or similar technologies
                to remember preferences, maintain sessions and understand
                website usage. You can manage cookies through your browser
                settings. Some website features may not work properly
                if certain cookies are disabled.
              </p>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                6. Sharing of Information
              </h2>

              <p className="text-sm text-[#777F96] leading-7">
                We may share relevant information with trusted service
                providers when needed to operate our store. These may
                include delivery partners, payment providers, hosting
                services and customer support providers. We do not
                sell your personal information as a business practice.
              </p>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                7. Data Security
              </h2>

              <p className="text-sm text-[#777F96] leading-7">
                We aim to use reasonable technical and organisational
                safeguards to protect personal information against
                unauthorised access, loss, misuse or disclosure.
                However, no online system can guarantee absolute security.
              </p>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                8. Your Privacy Rights
              </h2>

              <p className="text-sm text-[#777F96] leading-7 mb-4">
                Subject to applicable law, you may have rights to:
              </p>

              <ul className="space-y-3 text-sm text-[#777F96]">

                <li className="flex gap-3">
                  <i className="fa-regular fa-circle-check text-[#B18A47] mt-1"></i>
                  Request access to your personal information.
                </li>

                <li className="flex gap-3">
                  <i className="fa-regular fa-circle-check text-[#B18A47] mt-1"></i>
                  Request correction of inaccurate information.
                </li>

                <li className="flex gap-3">
                  <i className="fa-regular fa-circle-check text-[#B18A47] mt-1"></i>
                  Request deletion of eligible personal information.
                </li>

                <li className="flex gap-3">
                  <i className="fa-regular fa-circle-check text-[#B18A47] mt-1"></i>
                  Withdraw consent where processing relies on consent.
                </li>

              </ul>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                9. Third-Party Links
              </h2>

              <p className="text-sm text-[#777F96] leading-7">
                Our website may contain links to third-party websites
                or services. Those websites have their own privacy
                policies and practices. We encourage you to review
                their policies before sharing personal information.
              </p>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                10. Changes to This Policy
              </h2>

              <p className="text-sm text-[#777F96] leading-7">
                We may update this Privacy Policy from time to time
                to reflect changes in our services or legal requirements.
                Any updated version will be published on this page
                along with its revised date.
              </p>
            </section>

            <section className="border-t border-[#E9EBF1] pt-7">
              <h2 className="text-2xl font-bold mb-4">
                11. Contact Us
              </h2>

              <p className="text-sm text-[#777F96] leading-7">
                If you have questions, concerns or requests regarding
                your personal information, please contact our support
                team through the Contact Us page.
              </p>

              <button
                onClick={() => navigate("/contact")}
                className="mt-5 bg-[#202A50] hover:bg-[#303D6B] text-white px-6 py-3 rounded-xl text-sm font-semibold transition"
              >
                Contact Us
                <i className="fa-solid fa-arrow-right ml-2"></i>
              </button>
            </section>

          </div>

          <div className="space-y-6">

            <div className="bg-[#F7F4EC] rounded-2xl p-6">

              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#B18A47] text-xl">
                <i className="fa-solid fa-shield-halved"></i>
              </div>

              <h3 className="font-bold text-xl mt-5">
                Your Data, Your Choice
              </h3>

              <p className="text-sm text-[#777F96] leading-6 mt-3">
                We believe you should understand how your information
                is used and have appropriate control over it.
              </p>

            </div>

            <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-6">

              <i className="fa-solid fa-circle-info text-2xl text-[#B18A47]"></i>

              <h3 className="font-bold text-lg mt-4">
                Need Help?
              </h3>

              <p className="text-sm text-[#777F96] leading-6 mt-2">
                Have questions about your personal information?
                Get in touch with our team.
              </p>

              <button
                onClick={() => navigate("/contact")}
                className="w-full mt-5 bg-[#202A50] text-white py-3 rounded-xl text-sm font-semibold hover:bg-[#303D6B] transition"
              >
                Contact Support
              </button>

            </div>

            <div className="bg-white border border-[#E9EBF1] rounded-2xl p-6">

              <h3 className="font-bold text-lg">
                Useful Links
              </h3>

              <div className="mt-4 space-y-4 text-sm font-medium">

                <button
                  onClick={() => navigate("/faq")}
                  className="w-full flex justify-between text-[#777F96] hover:text-[#B18A47]"
                >
                  FAQs
                  <i className="fa-solid fa-arrow-right text-xs"></i>
                </button>

                <button
                  onClick={() => navigate("/terms")}
                  className="w-full flex justify-between text-[#777F96] hover:text-[#B18A47]"
                >
                  Terms & Conditions
                  <i className="fa-solid fa-arrow-right text-xs"></i>
                </button>

                <button
                  onClick={() => navigate("/returns")}
                  className="w-full flex justify-between text-[#777F96] hover:text-[#B18A47]"
                >
                  Return Policy
                  <i className="fa-solid fa-arrow-right text-xs"></i>
                </button>

              </div>

            </div>

          </div>

        </div>

        <section className="mt-14 bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-7 sm:p-10 text-center">

          <div className="w-14 h-14 rounded-full bg-[#F7F4EC] flex items-center justify-center mx-auto text-[#B18A47] text-xl">
            <i className="fa-solid fa-heart"></i>
          </div>

          <h2 className="text-2xl font-bold mt-5">
            Thank You for Trusting MiniNest!
          </h2>

          <p className="text-sm text-[#777F96] mt-3 max-w-xl mx-auto leading-6">
            Your trust is important to us. We are committed to
            handling your information responsibly.
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-6 bg-[#202A50] text-white px-8 py-3 rounded-xl text-sm font-semibold hover:bg-[#303D6B] transition"
          >
            Back to Home
          </button>

        </section>

      </main>

      

      

    </div>
  );
}

export default PrivacyPolicy;
