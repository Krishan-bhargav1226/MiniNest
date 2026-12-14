
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleResetPassword = (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert("Demo password reset only. No backend account was changed.");
    navigate("/login");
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
              CREATE NEW PASSWORD
            </p>

            <h2 className="text-3xl font-bold mt-3">
              Almost There!
            </h2>

            <p className="text-sm text-[#73798B] mt-3 leading-6 max-w-xs">
              Create a strong new password to keep
              your MiniNest account safe.
            </p>

            <div className="w-40 h-40 rounded-full bg-white flex items-center justify-center my-7 border border-[#E9EBF1] shadow-inner">
              <span className="text-8xl">🔐</span>
            </div>

            <h3 className="text-lg font-bold">
              Secure Your Account!
            </h3>

            <p className="text-xs text-[#858B9D] mt-2">
              A fresh start with a new password.
            </p>

          </section>

          <section className="px-6 py-10 sm:px-10 flex flex-col justify-center">

            <p className="text-[10px] font-bold tracking-[3px] text-[#B18A47]">
              PASSWORD RECOVERY
            </p>

            <h2 className="text-3xl font-bold mt-2">
              Reset Password
            </h2>

            <p className="text-sm text-[#858B9D] mt-2 mb-6 leading-6">
              Create a new password for your account.
              {email && (
                <span className="block mt-1 text-[#202A50] font-semibold">
                  {email}
                </span>
              )}
            </p>

            <form onSubmit={handleResetPassword} className="space-y-4">

              <div>
                <label className="block text-xs font-semibold mb-2">
                  New Password
                </label>

                <div className="flex items-center bg-[#F8F9FC] border border-[#E1E4EC] rounded-lg px-3 focus-within:border-[#B18A47]">
                  <span className="mr-2">🔒</span>

                  <input
                    type={showNew ? "text" : "password"}
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    minLength="6"
                    className="w-full py-3 bg-transparent outline-none text-sm"
                  />

                  <button
                    type="button"
                    onClick={() => setShowNew(!showNew)}
                    className="text-xs text-[#B18A47] font-semibold"
                  >
                    {showNew ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-2">
                  Confirm New Password
                </label>

                <div className="flex items-center bg-[#F8F9FC] border border-[#E1E4EC] rounded-lg px-3 focus-within:border-[#B18A47]">
                  <span className="mr-2">🔒</span>

                  <input
                    type={showConfirm ? "text" : "password"}
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    minLength="6"
                    className="w-full py-3 bg-transparent outline-none text-sm"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="text-xs text-[#B18A47] font-semibold"
                  >
                    {showConfirm ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <p className="text-[11px] text-[#858B9D]">
                Password must contain at least 6 characters.
              </p>

              <button
                type="submit"
                className="w-full bg-[#202A50] hover:bg-[#303D6B] text-white py-3 rounded-lg text-sm font-semibold shadow-md transition"
              >
                Update Password →
              </button>

            </form>

            <button
              onClick={() => navigate("/login")}
              className="text-center text-sm text-[#B18A47] font-semibold mt-5 hover:underline"
            >
              ← Back to Login
            </button>

          </section>
        </div>
      </main>

      

    </div>
  );
}

export default ResetPassword;
