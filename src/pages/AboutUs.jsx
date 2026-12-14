
import { useNavigate } from "react-router-dom";

function About() {
  const navigate = useNavigate();

  const features = [
    {
      icon: "💖",
      title: "Cute Collections",
      desc: "Unique and adorable products for everyone.",
    },
    {
      icon: "⭐",
      title: "Quality Products",
      desc: "Carefully selected products you will love.",
    },
    {
      icon: "🚚",
      title: "Fast Delivery",
      desc: "Get your favorite products delivered to you.",
    },
    {
      icon: "🎁",
      title: "Perfect Gifts",
      desc: "Beautiful little gifts for special moments.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#202A50] pb-20 md:pb-0">

      <div className="bg-[#202A50] text-white text-center py-2 px-3 text-xs sm:text-sm">
        ✨ Little joys, special prices! Enjoy shopping at MiniNest.
      </div>

      

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

          <div>

            <span className="inline-block bg-[#F7F4EC] text-[#A47C3C] px-4 py-2 rounded-full text-sm font-semibold">
              ✨ Our Story
            </span>

            <h1 className="text-4xl sm:text-5xl font-bold leading-tight mt-6">
              About
              <span className="text-[#B18A47]"> MiniNest</span>
            </h1>

            <p className="text-[#73798B] leading-7 mt-5 text-sm sm:text-base">
              Welcome to MiniNest, your little world of cute and
              creative things! We believe that small things can
              bring big happiness. From adorable keychains to
              beautiful stationery, we bring you products that
              make your everyday life more special.
            </p>

            <p className="text-[#73798B] leading-7 mt-4 text-sm sm:text-base">
              Our goal is to make every moment a little more
              colorful, joyful and creative with products that
              you will absolutely love.
            </p>

            <button
              onClick={() => navigate("/shop")}
              className="inline-block mt-7 bg-[#202A50] text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-[#303D6B] transition shadow-md"
            >
              Explore Our Collection →
            </button>

            <div className="flex flex-wrap gap-6 mt-8">
              <div>
                <h3 className="text-2xl font-bold text-[#202A50]">100+</h3>
                <p className="text-xs text-[#858B9D] mt-1">Cute Products</p>
              </div>

              <div className="w-px bg-[#E9EBF1]"></div>

              <div>
                <h3 className="text-2xl font-bold text-[#202A50]">500+</h3>
                <p className="text-xs text-[#858B9D] mt-1">Happy Customers</p>
              </div>

              <div className="w-px bg-[#E9EBF1]"></div>

              <div>
                <h3 className="text-2xl font-bold text-[#B18A47]">100%</h3>
                <p className="text-xs text-[#858B9D] mt-1">Love & Care</p>
              </div>
            </div>

          </div>

          <div className="relative">

            <div className="bg-[#F7F4EC] rounded-3xl p-3 sm:p-4">
              <img
                src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=900"
                alt="MiniNest creative workspace"
                className="w-full h-[300px] sm:h-[400px] object-cover rounded-2xl"
              />
            </div>

            <div className="absolute -bottom-5 left-3 sm:-left-5 bg-white shadow-lg border border-[#E9EBF1] rounded-2xl p-4">
              <p className="text-2xl">💝</p>
              <p className="font-bold text-sm mt-1 text-[#202A50]">
                Made with Love
              </p>
              <p className="text-xs text-[#858B9D]">
                Happiness in every little thing
              </p>
            </div>

          </div>

        </div>
      </section>

      <section className="bg-[#F8F9FC] py-14 md:py-20 px-4 sm:px-6">

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

          <div className="order-2 md:order-1">
            <div className="rounded-3xl overflow-hidden border border-[#E9EBF1] shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=900"
                alt="Creative stationery collection"
                className="w-full h-[280px] sm:h-[370px] object-cover"
              />
            </div>
          </div>

          <div className="order-1 md:order-2">

            <span className="text-[#B18A47] font-bold text-xs tracking-[3px]">
              OUR JOURNEY
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold mt-3 leading-tight">
              A Little Shop with a Big Dream
            </h2>

            <p className="text-[#73798B] leading-7 mt-5 text-sm sm:text-base">
              MiniNest started with a simple idea — to bring
              happiness through small and beautiful things.
              We wanted to create a place where everyone
              could find something special for themselves
              and their loved ones.
            </p>

            <p className="text-[#73798B] leading-7 mt-4 text-sm sm:text-base">
              Today, we bring together cute accessories,
              colorful stationery and thoughtful little gifts
              to make your everyday moments memorable.
            </p>

            <div className="mt-7 flex gap-10">

              <div>
                <h3 className="text-3xl font-bold text-[#202A50]">100+</h3>
                <p className="text-sm text-[#858B9D] mt-1">
                  Cute Products
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-[#B18A47]">500+</h3>
                <p className="text-sm text-[#858B9D] mt-1">
                  Happy Customers
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20">

        <div className="text-center mb-10">

          <span className="text-[#B18A47] font-bold text-xs tracking-[3px]">
            WHAT WE BELIEVE
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold mt-3">
            Our Mission & Vision
          </h2>

          <p className="text-[#858B9D] mt-3 text-sm">
            Making everyday life a little more beautiful.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="bg-[#F8F9FC] border border-[#E9EBF1] p-8 sm:p-10 rounded-2xl text-center hover:shadow-lg transition">

            <div className="w-16 h-16 bg-[#F7F4EC] rounded-2xl flex items-center justify-center text-4xl mx-auto mb-5">
              🎯
            </div>

            <h3 className="text-xl font-bold text-[#202A50]">
              Our Mission
            </h3>

            <p className="text-[#73798B] leading-7 mt-4 text-sm">
              To offer adorable, affordable and quality
              products that bring smiles and happiness
              to our customers every day.
            </p>

          </div>

          <div className="bg-[#F8F9FC] border border-[#E9EBF1] p-8 sm:p-10 rounded-2xl text-center hover:shadow-lg transition">

            <div className="w-16 h-16 bg-[#F7F4EC] rounded-2xl flex items-center justify-center text-4xl mx-auto mb-5">
              🌈
            </div>

            <h3 className="text-xl font-bold text-[#202A50]">
              Our Vision
            </h3>

            <p className="text-[#73798B] leading-7 mt-4 text-sm">
              To become everyone's favorite destination
              for cute accessories, creative stationery
              and thoughtful gifts.
            </p>

          </div>

        </div>
      </section>

      <section className="bg-[#F8F9FC] px-4 sm:px-6 py-16 md:py-20">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-10">

            <span className="text-[#B18A47] font-bold text-xs tracking-[3px]">
              WHY MININEST
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold mt-3">
              Why Choose MiniNest?
            </h2>

            <p className="text-[#858B9D] mt-3 text-sm">
              Little reasons to love shopping with us.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {features.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-[#E9EBF1] p-7 rounded-2xl text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
              >

                <div className="w-16 h-16 bg-[#F7F4EC] rounded-2xl flex items-center justify-center text-4xl mx-auto mb-4">
                  {item.icon}
                </div>

                <h3 className="font-bold text-lg text-[#202A50]">
                  {item.title}
                </h3>

                <p className="text-[#858B9D] text-sm leading-6 mt-3">
                  {item.desc}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">

        <div className="bg-[#202A50] rounded-3xl p-8 sm:p-12 md:p-16 text-center text-white relative overflow-hidden">

          <span className="absolute top-5 left-8 text-3xl text-[#D9B979]">
            ✨
          </span>

          <span className="absolute bottom-5 right-8 text-3xl text-[#D9B979]">
            ♡
          </span>

          <div className="text-5xl mb-5">
            🐼 💝
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold">
            Make Your Everyday a Little Happier!
          </h2>

          <p className="text-gray-300 mt-4 max-w-xl mx-auto leading-7 text-sm sm:text-base">
            Discover our collection of cute keychains,
            lovely stationery and special little gifts.
          </p>

          <button
            onClick={() => navigate("/shop")}
            className="inline-block mt-7 bg-[#D9B979] text-[#202A50] px-8 py-3.5 rounded-xl font-bold hover:bg-[#E8CC91] transition"
          >
            Shop Now →
          </button>

        </div>
      </section>

      

    </div>
  );
}

export default About;
