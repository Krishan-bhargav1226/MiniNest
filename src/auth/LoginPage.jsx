
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      alert("Please enter email and password");
      return;
    }

    const result = login({ email, password, rememberMe });
    if (!result.ok) {
      alert(result.error);
      return;
    }
    navigate(location.state?.from || "/dashboard", { replace: true });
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
                Welcome to MiniNest
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#202A50] leading-tight mt-4">
                Welcome Back!
              </h2>

              <p className="text-sm sm:text-base text-[#73798B] mt-3 max-w-xs leading-6">
                Login to continue your shopping journey and explore
                your favourite collections.
              </p>

              <div className="my-7 sm:my-9">
                <div className="w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-white flex items-center justify-center shadow-inner border border-[#E9EBF1]">
                  <span className="text-[105px] sm:text-[145px]">
                    🐼
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-[#202A50]">
                Shop Smart. Be Happy!
              </h3>

              <p className="text-sm text-[#858B9D] mt-2">
                Discover little things that bring big happiness.
              </p>

              <div className="flex items-center gap-2 mt-6 text-xs text-[#A47C3C] font-semibold">
                <span>✦</span>
                <span>Little Things. Big Happiness.</span>
                <span>✦</span>
              </div>

            </section>

            <section className="px-6 py-9 sm:px-10 sm:py-12 lg:px-14 flex flex-col justify-center">

              <div className="mb-7">

                <p className="text-xs font-bold uppercase tracking-[3px] text-[#B18A47]">
                  Your Account
                </p>

                <h2 className="text-3xl font-bold text-[#202A50] mt-3">
                  Login
                </h2>

                <p className="text-sm text-[#858B9D] mt-2">
                  Enter your details to login to your account.
                </p>

              </div>

              <form onSubmit={handleLogin} className="space-y-5">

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
                      className="w-full py-3.5 bg-transparent outline-none text-sm text-[#202A50] placeholder:text-[#A0A5B3]"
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
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full py-3.5 bg-transparent outline-none text-sm text-[#202A50] placeholder:text-[#A0A5B3]"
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

                <div className="flex flex-wrap justify-between items-center gap-3 text-sm">

                  <label className="flex items-center gap-2 text-[#73798B] cursor-pointer">

                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 accent-[#202A50]"
                    />

                    Remember Me

                  </label>

                  <button
                    type="button"
                    onClick={() => navigate("/forgot-password")}
                    className="text-[#B18A47] font-semibold hover:underline"
                  >
                    Forgot Password?
                  </button>

                </div>

                <button
                  type="submit"
                  className="w-full bg-[#202A50] hover:bg-[#303D6B] text-white py-3.5 rounded-xl font-semibold shadow-md transition duration-300"
                >
                  Login →
                </button>

              </form>

              <div className="flex items-center gap-4 my-7">

                <div className="flex-1 h-px bg-[#E9EBF1]"></div>

                <span className="text-xs text-[#9298A8] whitespace-nowrap">
                  Or continue with
                </span>

                <div className="flex-1 h-px bg-[#E9EBF1]"></div>

              </div>

              <div className="grid grid-cols-2 gap-3">

                <button
                  type="button"
                  className="flex items-center justify-center gap-2 border border-[#E1E4EC] rounded-xl py-3 text-sm font-semibold text-[#202A50] hover:bg-[#F8F9FC] transition"
                >
                  <span className="font-bold text-lg text-blue-600">G</span>
                  Google
                </button>

                <button
                  type="button"
                  className="flex items-center justify-center gap-2 border border-[#E1E4EC] rounded-xl py-3 text-sm font-semibold text-[#202A50] hover:bg-[#F8F9FC] transition"
                >
                  <span className="font-bold text-lg text-blue-700">f</span>
                  Facebook
                </button>

              </div>

              <p className="text-center text-sm text-[#73798B] mt-7">

                Don't have an account?

                <button
                  type="button"
                  onClick={() => navigate("/signup")}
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

export default Login;
