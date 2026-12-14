
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      alert("Please fill all contact fields.");
      return;
    }

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#202A50] pb-20 lg:pb-0">

      <div className="announcement-bar bg-[#202A50] text-white py-2 px-3 text-xs sm:text-sm" role="region" aria-label="Special offer">
        <div className="announcement-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="announcement-segment" aria-hidden={copy === 1}>
              <span>
                ✨ Special Offer – Get 20% OFF on your first order!
                <span className="announcement-highlight"> Shop Now</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-8">
        <div className="bg-[#F7F4EC] rounded-3xl p-7 sm:p-10 text-center">

          <span className="inline-block bg-white text-[#B18A47] px-4 py-2 rounded-full text-xs font-bold tracking-wider">
            ✉ WE'D LOVE TO HEAR FROM YOU
          </span>

          <h1 className="text-3xl sm:text-4xl font-extrabold mt-5">
            Get in <span className="text-[#B18A47]">Touch</span>
          </h1>

          <p className="text-sm text-[#73798B] mt-3 max-w-xl mx-auto leading-6">
            Have a question or need help? We're always here for you.
            Send us a message and our team will get back to you.
          </p>

        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-12">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">

          <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-3xl p-6 sm:p-9">

            <span className="text-xs font-bold tracking-[2px] text-[#B18A47]">
              CONTACT INFORMATION
            </span>

            <h2 className="text-2xl sm:text-3xl font-extrabold mt-3">
              Let's Talk With Us
            </h2>

            <p className="text-sm text-[#73798B] mt-3 leading-7">
              We'd love to hear from you. Whether you have questions
              about our products, orders or anything else, our team
              is ready to help.
            </p>

            <div className="mt-8 space-y-4">

              {[
                {
                  icon: "📍",
                  title: "Our Location",
                  detail: "India",
                },
                {
                  icon: "✉️",
                  title: "Email Address",
                  detail: "hello@mininest.com",
                },
                {
                  icon: "📞",
                  title: "Phone Number",
                  detail: "+91 98765 43210",
                },
                {
                  icon: "🕒",
                  title: "Working Hours",
                  detail: "Monday - Saturday: 9 AM - 6 PM",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-4 bg-white border border-[#E9EBF1] rounded-2xl p-4 hover:shadow-md transition"
                >
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-[#F7F4EC] flex items-center justify-center text-xl">
                    {item.icon}
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-bold">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#858B9B] mt-1 break-words">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}

            </div>

            <div className="mt-8">
              <h3 className="font-bold mb-4">
                Follow Us
              </h3>

              <div className="flex flex-wrap gap-3">
                {["Instagram", "Facebook", "Pinterest"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="bg-white border border-[#E9EBF1] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#596078] hover:bg-[#202A50] hover:text-white hover:border-[#202A50] transition"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 bg-[#F7F4EC] border border-[#E8DFC9] rounded-2xl p-4 sm:p-5 flex items-center gap-4">

              <img
                src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400"
                alt="Creative stationery"
                className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl shrink-0"
              />

              <div>
                <h3 className="font-bold text-sm sm:text-base">
                  We're Here for You! 💝
                </h3>

                <p className="text-xs text-[#73798B] mt-2 leading-5">
                  Your happiness matters to us. Feel free to reach out
                  whenever you need help.
                </p>
              </div>

            </div>

          </div>

          <div className="bg-white border border-[#E9EBF1] rounded-3xl shadow-sm p-6 sm:p-9">

            <span className="text-xs font-bold tracking-[2px] text-[#B18A47]">
              SEND US A MESSAGE
            </span>

            <h2 className="text-2xl sm:text-3xl font-extrabold mt-3">
              We'd Love to Help!
            </h2>

            <p className="text-sm text-[#858B9B] mt-3">
              Fill out the form below and we'll get back to you.
            </p>

            {submitted && (
              <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl mt-6 text-sm">
                ✓ Thank you! Your message has been submitted.
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full bg-[#F8F9FC] border border-[#E9EBF1] rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#B18A47] focus:ring-2 focus:ring-[#B18A47]/10 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Your Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-[#F8F9FC] border border-[#E9EBF1] rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#B18A47] focus:ring-2 focus:ring-[#B18A47]/10 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  required
                  className="w-full bg-[#F8F9FC] border border-[#E9EBF1] rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#B18A47] focus:ring-2 focus:ring-[#B18A47]/10 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Your Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows="5"
                  required
                  className="w-full bg-[#F8F9FC] border border-[#E9EBF1] rounded-xl px-4 py-3.5 text-sm outline-none resize-none focus:border-[#B18A47] focus:ring-2 focus:ring-[#B18A47]/10 transition"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#202A50] text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-[#303C68] transition shadow-md"
              >
                Send Message →
              </button>

              <p className="text-center text-xs text-[#9298A8]">
                🔒 Your information is safe and secure with us.
              </p>

            </form>

          </div>

        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-12">
        <div className="bg-gradient-to-r from-[#F7F4EC] to-[#EEE7D7] border border-[#E8DFC9] rounded-3xl p-7 sm:p-10 text-center">

          <p className="text-xs font-bold tracking-[2px] text-[#B18A47]">
            THANK YOU FOR CHOOSING MININEST
          </p>

          <h2 className="text-2xl sm:text-3xl font-extrabold mt-3">
            Small Things, Big Happiness! 💝
          </h2>

          <p className="text-sm text-[#73798B] mt-3">
            We're happy to be a little part of your world.
          </p>

        </div>
      </section>

      

      

    </div>
  );
}

export default Contact;
