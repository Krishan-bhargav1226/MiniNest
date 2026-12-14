
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !phone.trim()) {
      alert("Please fill all registration fields.");
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      alert("Please enter a valid 10 digit phone number.");
      return;
    }

    if (password.length < 6 || confirmPassword.length < 6) {
      alert("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (!agreeTerms) {
      alert("Please accept Terms & Conditions");
      return;
    }

    const result = register({ name, email, phone, password });
    if (!result.ok) {
      alert(result.error);
      return;
    }
    alert("Demo account created. You can now log in.");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col text-[#202A50]">

      <div className="bg-[#202A50] text-white text-center py-2 px-3 text-xs sm:text-sm">
        ✨ Little joys, special prices! Enjoy shopping at MiniNest.
      </div>

      

      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:px-6 sm:py-12">

        <div className="w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-xl border border-[#E9EBF1]">

          <div className="grid grid-cols-1 md:grid-cols-2">

            <section className="bg-[#F7F4EC] flex flex-col items-center justify-center text-center px-6 py-10 sm:px-10 md:py-14 relative overflow-hidden">

              <span className="absolute top-8 left-8 text-2xl text-[#B18A47]">
                ✨
              </span>

              <span className="absolute top-20 right-10 text-3xl text-[#B18A47]">
                ♡
              </span>

              <span className="absolute bottom-12 left-10 text-2xl">
                🍃
              </span>

              <span className="absolute bottom-16 right-10 text-xl">
                ✨
              </span>

              <p className="text-xs font-bold tracking-[3px] text-[#B18A47] uppercase">
                Join MiniNest Family
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#202A50] leading-tight mt-4">
                Create Your Account!
              </h2>

              <p className="text-sm sm:text-base text-[#73798B] mt-3 max-w-xs leading-6">
                Sign up today and discover cute keychains,
                beautiful stationery and little joys.
              </p>

              <div className="my-7 sm:my-9">
                <div className="w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-white flex items-center justify-center shadow-inner border border-[#E9EBF1]">
                  <span className="text-[105px] sm:text-[145px]">
                    🐼
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-[#202A50]">
                Start Your Happy Journey!
              </h3>

              <p className="text-sm text-[#858B9D] mt-2">
                Cute collections are waiting for you.
              </p>

              <div className="flex items-center gap-2 mt-6 text-xs text-[#A47C3C] font-semibold">
                <span>✦</span>
                <span>Little Things. Big Happiness.</span>
                <span>✦</span>
              </div>

            </section>

            <section className="px-6 py-9 sm:px-10 sm:py-12 lg:px-14 flex flex-col justify-center">

              <div className="mb-6">

                <p className="text-xs font-bold uppercase tracking-[3px] text-[#B18A47]">
                  Create Account
                </p>

                <h2 className="text-3xl font-bold text-[#202A50] mt-3">
                  Register
                </h2>

                <p className="text-sm text-[#858B9D] mt-2">
                  Fill in your details to create your account.
                </p>

              </div>

              <form onSubmit={handleRegister} className="space-y-4">

                <div>
                  <label className="block text-sm font-semibold text-[#202A50] mb-2">
                    Full Name
                  </label>

                  <div className="flex items-center border border-[#E1E4EC] bg-[#F8F9FC] rounded-xl px-4 focus-within:border-[#B18A47] focus-within:ring-2 focus-within:ring-[#B18A47]/20 transition">

                    <span className="text-lg text-[#B18A47] mr-3">
                      ♙
                    </span>

                    <input
                      type="text"
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full py-3 bg-transparent outline-none text-sm text-[#202A50] placeholder:text-[#A0A5B3]"
                    />

                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#202A50] mb-2">
                    Email Address
                  </label>

                  <div className="flex items-center border border-[#E1E4EC] bg-[#F8F9FC] rounded-xl px-4 focus-within:border-[#B18A47] focus-within:ring-2 focus-within:ring-[#B18A47]/20 transition">

                    <span className="text-lg text-[#B18A47] mr-3">
                      ✉
                    </span>

                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full py-3 bg-transparent outline-none text-sm text-[#202A50] placeholder:text-[#A0A5B3]"
                    />

                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#202A50] mb-2">
                    Phone Number
                  </label>

                  <div className="flex items-center border border-[#E1E4EC] bg-[#F8F9FC] rounded-xl px-4 focus-within:border-[#B18A47] focus-within:ring-2 focus-within:ring-[#B18A47]/20 transition">

                    <span className="text-lg text-[#B18A47] mr-3">
                      ☎
                    </span>

                    <input
                      type="tel"
                      placeholder="Enter your phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      pattern="[0-9]{10}"
                      maxLength="10"
                      className="w-full py-3 bg-transparent outline-none text-sm text-[#202A50] placeholder:text-[#A0A5B3]"
                    />

                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#202A50] mb-2">
                    Password
                  </label>

                  <div className="flex items-center border border-[#E1E4EC] bg-[#F8F9FC] rounded-xl px-4 focus-within:border-[#B18A47] focus-within:ring-2 focus-within:ring-[#B18A47]/20 transition">

                    <span className="text-lg text-[#B18A47] mr-3">
                      🔒
                    </span>

                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength="6"
                      className="w-full py-3 bg-transparent outline-none text-sm text-[#202A50] placeholder:text-[#A0A5B3]"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-sm text-[#B18A47] font-semibold ml-2"
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>

                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#202A50] mb-2">
                    Confirm Password
                  </label>

                  <div className="flex items-center border border-[#E1E4EC] bg-[#F8F9FC] rounded-xl px-4 focus-within:border-[#B18A47] focus-within:ring-2 focus-within:ring-[#B18A47]/20 transition">

                    <span className="text-lg text-[#B18A47] mr-3">
                      🔒
                    </span>

                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      minLength="6"
                      className="w-full py-3 bg-transparent outline-none text-sm text-[#202A50] placeholder:text-[#A0A5B3]"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="text-sm text-[#B18A47] font-semibold ml-2"
                    >
                      {showConfirmPassword ? "Hide" : "Show"}
                    </button>

                  </div>
                </div>

                <div className="flex items-start gap-2 pt-1">

                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="w-4 h-4 mt-1 accent-[#202A50]"
                  />

                  <label className="text-xs sm:text-sm text-[#73798B]">
                    I agree to the{" "}
                    <button
                      type="button"
                      onClick={() => navigate("/terms")}
                      className="text-[#B18A47] font-semibold hover:underline"
                    >
                      Terms & Conditions
                    </button>
                    {" "}and{" "}
                    <button
                      type="button"
                      onClick={() => navigate("/privacy")}
                      className="text-[#B18A47] font-semibold hover:underline"
                    >
                      Privacy Policy
                    </button>
                  </label>

                </div>

                <button
                  type="submit"
                  className="w-full bg-[#202A50] hover:bg-[#303D6B] text-white py-3.5 rounded-xl font-semibold shadow-md transition duration-300"
                >
                  Create Account →
                </button>

              </form>

              <p className="text-center text-sm text-[#73798B] mt-7">

                Already have an account?

                <button
                  type="button"
                  onClick={() => navigate("/login")}
                  className="text-[#B18A47] font-bold ml-1 hover:underline"
                >
                  Login
                </button>

              </p>

            </section>

          </div>

        </div>

      </main>

      

    </div>
  );
}

export default Register;
