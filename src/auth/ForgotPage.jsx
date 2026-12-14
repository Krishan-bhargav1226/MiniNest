
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      alert("Please enter your email address");
      return;
    }

    alert("Demo recovery only. No email has been sent.");
    navigate("/verify-otp", {
      state: { email: email.trim() },
    });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col text-[#202A50]">

      <div className="bg-[#202A50] text-white text-center py-1.5 px-3 text-xs">
        ✨ Little joys, special prices! Enjoy shopping at MiniNest.
      </div>

      

      <main className="flex-1 flex items-center justify-center px-4 py-6 lg:py-3">

        <div className="w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-lg border border-[#E9EBF1]">

          <div className="grid grid-cols-1 md:grid-cols-2">

            <section className="hidden md:flex bg-[#F7F4EC] flex-col items-center justify-center text-center px-6 py-8 relative overflow-hidden">

              <span className="absolute top-8 left-8 text-2xl text-[#B18A47]">
                ✨
              </span>

              <span className="absolute top-12 right-8 text-2xl text-[#B18A47]">
                ♡
              </span>

              <span className="absolute bottom-8 left-8 text-xl">
                🍃
              </span>

              <span className="absolute bottom-8 right-8 text-xl">
                ✨
              </span>

              <p className="text-[10px] font-bold tracking-[3px] text-[#B18A47] uppercase">
                Don't Worry
              </p>

              <h2 className="text-3xl font-bold text-[#202A50] mt-3">
                Forgot Password?
              </h2>

              <p className="text-sm text-[#73798B] mt-3 max-w-xs leading-6">
                No worries! It happens. We will help you
                get back into your MiniNest account.
              </p>

              <div className="my-6">
                <div className="w-40 h-40 rounded-full bg-white flex items-center justify-center shadow-inner border border-[#E9EBF1]">
                  <span className="text-[105px]">
                    🐼
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-[#202A50]">
                We Are Here to Help!
              </h3>

              <p className="text-xs text-[#858B9D] mt-2">
                Your little joys are just one step away.
              </p>

              <div className="flex items-center gap-2 mt-5 text-[10px] text-[#A47C3C] font-semibold">
                <span>✦</span>
                <span>Little Things. Big Happiness.</span>
                <span>✦</span>
              </div>

            </section>

            <section className="px-6 py-10 sm:px-10 sm:py-12 lg:px-10 lg:py-8 flex flex-col justify-center">

              <div className="mb-6">

                <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#B18A47]">
                  Account Recovery
                </p>

                <h2 className="text-3xl font-bold text-[#202A50] mt-2">
                  Forgot Password
                </h2>

                <p className="text-sm text-[#858B9D] mt-3 leading-6">
                  Enter your registered email address.
                  We will send you a password reset link.
                </p>

              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                <div>

                  <label className="block text-sm font-semibold mb-2">
                    Email Address
                  </label>

                  <div className="flex items-center border border-[#E1E4EC] bg-[#F8F9FC] rounded-xl px-4 focus-within:border-[#B18A47] focus-within:ring-2 focus-within:ring-[#B18A47]/20 transition">

                    <span className="text-lg text-[#B18A47] mr-3">
                      ✉
                    </span>

                    <input
                      type="email"
                      placeholder="Enter your registered email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full py-3.5 bg-transparent outline-none text-sm text-[#202A50] placeholder:text-[#A0A5B3]"
                    />

                  </div>

                </div>

                <button
                  type="submit"
                  className="w-full bg-[#202A50] hover:bg-[#303D6B] text-white py-3.5 rounded-xl font-semibold shadow-md transition duration-300"
                >
                  Send Reset Link →
                </button>

              </form>

              <button
                type="button"
                onClick={() => navigate("/login")}
                className="mt-6 flex items-center justify-center gap-2 text-sm text-[#B18A47] font-semibold hover:underline"
              >
                ← Back to Login
              </button>

              <p className="text-center text-xs text-[#858B9D] mt-5">
                Don't have an account?

                <button
                  type="button"
                  onClick={() => navigate("/register")}
                  className="text-[#B18A47] font-bold ml-1 hover:underline"
                >
                  Sign Up
                </button>
              </p>

            </section>

          </div>
        </div>
      </main>

      

    </div>
  );
}

export default ForgotPassword;
