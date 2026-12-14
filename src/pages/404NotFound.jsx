
import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-[#202A50] flex flex-col">

      <div className="bg-[#202A50] text-white text-center py-2 px-4 text-xs sm:text-sm">
        Welcome to MiniNest – Little Things, Big Happiness!
      </div>

      

      <main className="flex-1 flex items-center justify-center px-4 py-16 sm:py-20">

        <div className="max-w-2xl w-full text-center">

          <div className="relative inline-flex items-center justify-center mb-8">

            <div className="w-52 h-52 sm:w-64 sm:h-64 rounded-full bg-[#F7F4EC] flex items-center justify-center">

              <div className="text-center">
                <span className="text-7xl sm:text-8xl">🍂</span>
                <p className="text-6xl sm:text-7xl font-extrabold text-[#202A50] mt-2">
                  404
                </p>
              </div>

            </div>

            <div className="absolute -top-2 -right-5 bg-white shadow-md rounded-full w-14 h-14 flex items-center justify-center text-2xl">
              🔍
            </div>

            <div className="absolute -bottom-2 -left-5 bg-white shadow-md rounded-full w-14 h-14 flex items-center justify-center text-2xl">
              ✨
            </div>

          </div>

          <p className="text-xs sm:text-sm font-bold tracking-[4px] text-[#B18A47] uppercase mb-4">
            Oops! Page Not Found
          </p>

          <h2 className="text-3xl sm:text-5xl font-bold text-[#202A50] mb-5">
            Looks like you're lost!
          </h2>

          <p className="text-sm sm:text-base text-[#707891] leading-7 max-w-lg mx-auto mb-8">
            The page you're looking for doesn't exist or may have been
            moved. Don't worry, let's get you back to something lovely!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

            <button
              onClick={() => navigate("/")}
              className="w-full sm:w-auto bg-[#202A50] text-white px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-[#B18A47] transition shadow-md"
            >
              ← Back to Home
            </button>

            <button
              onClick={() => navigate("/shop")}
              className="w-full sm:w-auto border border-[#202A50] text-[#202A50] px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-[#F7F4EC] transition"
            >
              Explore Shop
            </button>

          </div>

          <div className="mt-12 pt-7 border-t border-[#E9EBF1]">
            <p className="text-sm text-[#707891]">
              Need help finding something?
            </p>

            <button
              onClick={() => navigate("/contact")}
              className="text-sm font-semibold text-[#B18A47] mt-2 hover:underline"
            >
              Contact Our Support Team →
            </button>
          </div>

        </div>
      </main>

      

      

    </div>
  );
}

export default NotFound;
