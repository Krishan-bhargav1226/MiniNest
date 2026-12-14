
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function VerifyOTP() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";
  const [otp, setOtp] = useState("");

  const handleVerify = (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      alert("Please enter a valid 6-digit OTP");
      return;
    }

    alert("Demo OTP verification only. No real OTP was sent.");
    navigate("/reset-password", {
      state: { email }
    });
  };

  const handleResend = () => {
    alert("Demo only. Connect an email service to resend real OTPs.");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col text-[#202A50]">

      <div className="bg-[#202A50] text-white text-center py-1.5 text-xs">
        ✨ Little joys, special prices! Enjoy shopping at MiniNest.
      </div>

      

      <main className="flex-1 flex items-center justify-center px-4 py-6 lg:py-3">
        <div className="w-full max-w-4xl grid md:grid-cols-2 rounded-2xl overflow-hidden shadow-lg border border-[#E9EBF1]">

          <section className="hidden md:flex bg-[#F7F4EC] flex-col items-center justify-center text-center px-8 py-8">

            <p className="text-[10px] font-bold tracking-[3px] text-[#B18A47]">
              EMAIL VERIFICATION
            </p>

            <h2 className="text-3xl font-bold mt-3">
              Verify Your Email!
            </h2>

            <p className="text-sm text-[#73798B] mt-3 leading-6 max-w-xs">
              One more step to secure your account.
              Enter the OTP sent to your email.
            </p>

            <div className="w-40 h-40 rounded-full bg-white flex items-center justify-center my-7 border border-[#E9EBF1] shadow-inner">
              <span className="text-8xl">📩</span>
            </div>

            <h3 className="text-lg font-bold">Check Your Inbox!</h3>
            <p className="text-xs text-[#858B9D] mt-2">
              Your security is important to us.
            </p>

          </section>

          <section className="px-6 py-10 sm:px-10 flex flex-col justify-center">

            <p className="text-[10px] font-bold tracking-[3px] text-[#B18A47]">
              OTP VERIFICATION
            </p>

            <h2 className="text-3xl font-bold mt-2">
              Verify OTP
            </h2>

            <p className="text-sm text-[#858B9D] mt-3 mb-7 leading-6">
              Enter OTP
              {" "}<span className="font-semibold text-[#202A50]">
                {email || "your registered email"}
              </span>.
            </p>

            <form onSubmit={handleVerify} className="space-y-5">

              <div>
                <label className="block text-xs font-semibold mb-2">
                  Enter OTP
                </label>

                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  maxLength="6"
                  required
                  className="w-full bg-[#F8F9FC] border border-[#E1E4EC] rounded-lg px-4 py-3.5 outline-none focus:border-[#B18A47] text-center text-md font-semibold"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#202A50] hover:bg-[#303D6B] text-white py-3 rounded-lg text-sm font-semibold shadow-md transition"
              >
                Verify OTP →
              </button>

            </form>

            <p className="text-center text-xs text-[#858B9D] mt-6">
              Didn't receive the OTP?
              <button
                onClick={handleResend}
                className="text-[#B18A47] font-bold ml-1 hover:underline"
              >
                Resend OTP
              </button>
            </p>

            <button
              onClick={() => navigate("/forgot-password")}
              className="text-center text-sm text-[#B18A47] font-semibold mt-5 hover:underline"
            >
              ← Change Email Address
            </button>

          </section>
        </div>
      </main>

      

    </div>
  );
}

export default VerifyOTP;
