
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { getProductById } from "../data/products";

function Home() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const categories = [
    {
      name: "Keychains",
      count: "12+ Products",
      image:
        "https://s.alicdn.com/@sc04/kf/H21acbaba50c64fe394bdf90211c1295bd/Cute-Plush-Animal-Head-Keychain-Custom-Fluffy-Bag-Pendant-for-Backpack-Decor.png",
    },
    {
      name: "Pens",
      count: "18+ Products",
      image:
        "https://image.made-in-china.com/2f0j00iLNejbAsQocR/Fancy-Color-Smooth-Writing-Gift-Medium-Point-Metal-Gifts-Ballpoint-Pen.webp",
    },
    {
      name: "Sharpeners",
      count: "10+ Products",
      image:
        "https://down-ph.img.susercontent.com/file/sg-11134202-22120-98qvj4i37qkv41",
    },
    {
      name: "Erasers",
      count: "15+ Products",
      image:
        "https://s.alicdn.com/@sc04/kf/H68ce6415bacb4d4880b8c483a4a645edT/3d-Erasers-Creative-and-Cute-rainbow-Cloud-Design-Korean-Stationery-Wholesale-School-Kids-Gifts-Pencil-Erasers-in-Bulk.jpg",
    },
    {
      name: "Notebooks",
      count: "20+ Products",
      image:
        "https://coralandink.com/cdn/shop/collections/CoralAndInk-148_jpg.webp?v=1729972356&width=5760",
    },
    {
      name: "Pouches",
      count: "08+ Products",
      image:
        "https://assets-production.mochi.media/products/161514/photos/305123-single-slim-pencil-pocket-v8-be4f6f.jpg",
    },
  ];

  const features = [
    {
      icon: "🚚",
      title: "Free Shipping",
      desc: "On orders above ₹499",
    },
    {
      icon: "🔒",
      title: "Secure Payments",
      desc: "Safe & secure checkout",
    },
    {
      icon: "💬",
      title: "Customer Support",
      desc: "We're here to help you",
    },
  ];

  const tags = ["BEST SELLER", "POPULAR", "TRENDING", "NEW"];

  const products = [1, 2, 3, 4]
    .map((id, index) => {
      const product = getProductById(id);

      if (!product) return null;

      return {
        ...product,
        tag: tags[index],
      };
    })
    .filter(Boolean);

  const getMatchingImage = (product) => {
    const productInfo =
      `${product.name || ""} ${product.category || ""}`.toLowerCase();

    if (
      productInfo.includes("keychain") ||
      productInfo.includes("key chain")
    ) {
      return categories[0].image;
    }

    if (
      productInfo.includes("pen") ||
      productInfo.includes("gel pen")
    ) {
      return categories[1].image;
    }

    if (productInfo.includes("sharpener")) {
      return categories[2].image;
    }

    if (productInfo.includes("eraser")) {
      return categories[3].image;
    }

    if (
      productInfo.includes("notebook") ||
      productInfo.includes("notes")
    ) {
      return categories[4].image;
    }

    if (
      productInfo.includes("pouch") ||
      productInfo.includes("pencil case")
    ) {
      return categories[5].image;
    }

    return product.homeImage || product.image;
  };

  return (
    <div className="min-h-screen bg-white text-[#202A50] pb-20 lg:pb-0">

      {/* Announcement Bar */}
      <div
        className="announcement-bar bg-[#202A50] text-white py-2 px-3 text-xs sm:text-sm"
        role="region"
        aria-label="Special offer"
      >
        <div className="announcement-track">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="announcement-segment"
              aria-hidden={copy === 1}
            >
              <span>
                ✨ Special Offer – Get 20% OFF on your first order!
                <span className="announcement-highlight"> Shop Now</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <main className="max-w-7xl mx-auto">

        {/* Hero Section */}
        <section className="px-4 sm:px-6 lg:px-10 pt-7">
          <div className="relative overflow-hidden rounded-[28px] bg-[#F7F4EC] grid grid-cols-1 md:grid-cols-2 min-h-[380px] lg:min-h-[450px]">

            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14 order-2 md:order-1">

              <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 w-fit mb-5">
                <span className="text-[#B18A47]">✦</span>
                <span className="text-[10px] sm:text-xs font-bold tracking-widest text-[#596078]">
                  WELCOME TO MININEST
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.12] text-[#202A50]">
                Little Things,
                <br />
                <span className="text-[#B18A47]">Big Smiles.</span>
              </h2>

              <p className="text-sm sm:text-base text-[#73798B] leading-7 mt-5 max-w-md">
                Discover adorable keychains and beautiful stationery
                essentials that make your everyday life more special.
              </p>

              <div className="flex flex-wrap items-center gap-4 mt-7">
                <button
                  onClick={() => navigate("/shop")}
                  className="bg-[#202A50] text-white px-7 py-3.5 rounded-xl text-sm font-semibold hover:bg-[#303C68] transition shadow-lg shadow-[#202A50]/15"
                >
                  Explore Collection →
                </button>

                <button
                  onClick={() => navigate("/shop")}
                  className="text-[#202A50] text-sm font-semibold border-b border-[#B18A47] pb-1"
                >
                  Discover More
                </button>
              </div>

              <div className="flex items-center gap-5 mt-8">
                <div>
                  <h3 className="text-xl font-bold">100+</h3>
                  <p className="text-xs text-[#858B9B]">Cute Products</p>
                </div>

                <div className="w-px h-9 bg-[#DDD7C9]"></div>

                <div>
                  <h3 className="text-xl font-bold">4.9/5</h3>
                  <p className="text-xs text-[#858B9B]">Happy Customers</p>
                </div>
              </div>
            </div>

            <div className="relative h-64 md:h-auto order-1 md:order-2">
              <img
                src="https://s.alicdn.com/@sc04/kf/H21acbaba50c64fe394bdf90211c1295bd/Cute-Plush-Animal-Head-Keychain-Custom-Fluffy-Bag-Pendant-for-Backpack-Decor.png"
                alt="Cute plush keychain collection"
                className="w-full h-full object-cover"
              />

              <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                <p className="text-[10px] text-[#B18A47] font-bold tracking-widest">
                  SPECIAL COLLECTION
                </p>
                <h3 className="text-sm font-bold text-[#202A50] mt-1">
                  Made With Love ♡
                </h3>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="px-4 sm:px-6 lg:px-10 mt-7">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {features.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 bg-white border border-[#E9EBF1] rounded-2xl p-5 hover:shadow-md transition"
              >
                <div className="w-12 h-12 rounded-xl bg-[#F7F4EC] flex items-center justify-center text-2xl">
                  {item.icon}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#202A50]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#858B9B] mt-1">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Categories Section */}
        <section className="px-4 sm:px-6 lg:px-10 mt-14">

          <div className="flex justify-between items-end mb-6">
            <div>
              <p className="text-[10px] font-bold tracking-[2px] text-[#B18A47]">
                FIND YOUR FAVOURITES
              </p>

              <h2 className="text-2xl sm:text-3xl font-extrabold mt-2">
                Shop By Category
              </h2>

              <p className="text-sm text-[#858B9B] mt-2">
                Explore our lovely collection
              </p>
            </div>

            <button
              onClick={() => navigate("/shop")}
              className="text-xs sm:text-sm font-bold text-[#B18A47] hover:text-[#202A50]"
            >
              View All →
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">

            {categories.map((category, index) => (
              <div
                key={index}
                onClick={() => navigate("/shop")}
                className="group cursor-pointer bg-[#F8F9FC] border border-[#EEF0F5] rounded-2xl p-3 sm:p-4 text-center hover:bg-[#F7F4EC] hover:border-[#E7DCC5] hover:-translate-y-1 transition duration-300"
              >
                <div className="h-28 sm:h-32 rounded-xl bg-white overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>

                <h3 className="text-sm font-bold mt-4 text-[#202A50]">
                  {category.name}
                </h3>

                <p className="text-[10px] text-[#9298A8] mt-1">
                  {category.count}
                </p>
              </div>
            ))}

          </div>
        </section>

        {/* Trending Products */}
        <section className="px-4 sm:px-6 lg:px-10 mt-14">

          <div className="flex justify-between items-end mb-6">
            <div>
              <p className="text-[10px] font-bold tracking-[2px] text-[#B18A47]">
                HANDPICKED FOR YOU
              </p>

              <h2 className="text-2xl sm:text-3xl font-extrabold mt-2">
                Trending Products
              </h2>

              <p className="text-sm text-[#858B9B] mt-2">
                Our most loved picks this week
              </p>
            </div>

            <button
              onClick={() => navigate("/shop")}
              className="text-xs sm:text-sm font-bold text-[#B18A47]"
            >
              View All →
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">

            {products.map((product) => (
              <div
                key={product.id}
                className="group bg-white border border-[#E9EBF1] rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-[#202A50]/5 transition duration-300"
              >

                <div className="relative h-40 sm:h-56 overflow-hidden bg-[#F8F9FC]">

                  <img
                    src={getMatchingImage(product)}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />

                  <span className="absolute top-3 left-3 bg-white text-[#B18A47] text-[9px] font-bold tracking-wider px-3 py-1.5 rounded-full shadow-sm">
                    {product.tag}
                  </span>

                  <button
                    onClick={() => toggleWishlist(product)}
                    aria-label="Add to wishlist"
                    className="absolute top-3 right-3 bg-white w-9 h-9 rounded-full shadow-md flex items-center justify-center text-lg hover:scale-110 transition"
                  >
                    {isWishlisted(product.id) ? "❤️" : "♡"}
                  </button>

                </div>

                <div className="p-3 sm:p-4">

                  <p className="text-[10px] text-[#B18A47] font-semibold">
                    {product.category}
                  </p>

                  <h3 className="text-sm font-bold text-[#202A50] mt-1 truncate">
                    {product.name}
                  </h3>

                  <div className="flex items-center gap-1 mt-2">
                    <span className="text-[#D4A64C] text-xs">★</span>

                    <span className="text-xs font-semibold">
                      {product.rating}
                    </span>

                    <span className="text-[10px] text-[#9298A8]">
                      (Customer Rating)
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-3">
                    <span className="font-extrabold text-[#202A50]">
                      ₹{product.price}
                    </span>

                    {product.oldPrice && (
                      <span className="text-xs text-[#A0A4B0] line-through">
                        ₹{product.oldPrice}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => addToCart(product)}
                    className="w-full mt-4 bg-[#202A50] text-white py-2.5 rounded-xl text-xs font-semibold hover:bg-[#303C68] transition"
                  >
                    + Add To Cart
                  </button>

                </div>
              </div>
            ))}

          </div>
        </section>

        {/* Promotional Banner */}
        <section className="px-4 sm:px-6 lg:px-10 mt-8 pb-6">

          <div className="relative overflow-hidden rounded-3xl bg-[#202A50] p-7 sm:p-10 lg:p-14">

            <div className="absolute -right-10 -top-20 w-64 h-64 rounded-full border-[35px] border-white/5"></div>

            <div className="absolute right-40 -bottom-32 w-64 h-64 rounded-full border-[35px] border-[#B18A47]/10"></div>

            <div className="relative z-10 max-w-xl">

              <p className="text-xs text-[#D9B979] font-bold tracking-[3px]">
                A LITTLE GIFT FOR YOU
              </p>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 leading-tight">
                Make Every Moment
                <br />
                A Little More Special.
              </h2>

              <p className="text-sm text-white/70 mt-4 leading-6">
                Enjoy exclusive savings on your first purchase.
                Find something cute that makes you smile!
              </p>

              <button
                onClick={() => navigate("/shop")}
                className="mt-7 bg-[#C49A50] text-white px-7 py-3 rounded-xl text-sm font-bold hover:bg-[#B18A47] transition"
              >
                Shop Now →
              </button>

            </div>
          </div>
        </section>

      </main>
    </div>
  );
}

export default Home;
