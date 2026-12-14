
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function Wishlist() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const {
    wishlistItems: wishlist,
    removeFromWishlist,
  } = useWishlist();

  const handleAddToCart = (product) => {
    addToCart(product);
    alert("Product added to cart!");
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

      

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

       
<section className="pt-5 sm:pt-9 pb-6">

  <div className="bg-[#F7F4EC] rounded-2xl sm:rounded-3xl p-5 sm:p-9 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5">

    <div className="w-full sm:w-auto">

      <div className="flex items-center gap-2 text-[#B18A47] text-[10px] sm:text-xs font-bold tracking-[2px]">
        <span>YOUR PERSONAL COLLECTION</span>
        <span>✦</span>
      </div>

      <h2 className="text-2xl sm:text-4xl font-extrabold mt-2 sm:mt-3">
        My Wishlist <span className="text-[#B18A47]">♡</span>
      </h2>

      <p className="text-xs sm:text-sm text-[#73798B] mt-2 sm:mt-3">
        All your favourite products, saved in one place.
      </p>

    </div>

    <div className="bg-white rounded-xl sm:rounded-2xl px-5 py-3 sm:px-7 sm:py-5 shadow-sm border border-[#E9E3D7] w-full sm:w-auto flex sm:block items-center justify-between">

      <p className="text-xs sm:text-xs text-[#858B9B] font-medium">
        Saved Products
      </p>

      <h3 className="text-2xl sm:text-3xl font-extrabold text-[#202A50] flex justify-center items-center gap-1">
        {wishlist.length}
      </h3>

    </div>

  </div>

</section>


        <section className="pb-12">

          <div className="flex flex-wrap justify-between items-center gap-3 mb-6">

            <div>
              <h3 className="text-xl font-extrabold">
                Saved Items
              </h3>
              <p className="text-xs text-[#858B9B] mt-1">
                Products you love and want to keep.
              </p>
            </div>

            <button
              onClick={() => navigate("/shop")}
              className="text-sm font-bold text-[#B18A47] hover:text-[#202A50] transition"
            >
              Continue Shopping →
            </button>

          </div>

          {wishlist.length > 0 ? (

            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">

              {wishlist.map((product) => (

                <div
                  key={product.id}
                  className="group bg-white border border-[#E9EBF1] rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-[#202A50]/5 transition duration-300"
                >

                  <div className="relative h-40 sm:h-56 bg-[#F8F9FC] overflow-hidden">

                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />

                    <span className="absolute top-3 left-3 bg-white text-[#B18A47] text-[9px] font-bold tracking-wider px-3 py-1.5 rounded-full shadow-sm">
                      SAVED ITEM
                    </span>

                    <button
                      onClick={() => removeFromWishlist(product.id)}
                      className="absolute top-3 right-3 bg-white w-9 h-9 rounded-full shadow-md flex items-center justify-center text-red-500 text-lg hover:bg-red-50 transition"
                      title="Remove from Wishlist"
                    >
                      ♥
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
                        Customer Rating
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mt-3">
                      <span className="font-extrabold text-[#202A50]">
                        ₹{product.price}
                      </span>

                      <span className="text-xs text-[#A0A4B0] line-through">
                        ₹{product.oldPrice}
                      </span>
                    </div>

                    <button
                      onClick={() => handleAddToCart(product)}
                      className="w-full mt-4 bg-[#202A50] text-white py-2.5 rounded-xl text-xs font-semibold hover:bg-[#303C68] transition"
                    >
                      + Add To Cart
                    </button>

                  </div>

                </div>

              ))}

            </div>

          ) : (

            <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-3xl py-16 px-5 text-center">

              <div className="w-24 h-24 bg-[#F7F4EC] rounded-full flex items-center justify-center text-5xl mx-auto">
                ♡
              </div>

              <h3 className="text-2xl font-extrabold mt-6">
                Your Wishlist is Empty!
              </h3>

              <p className="text-sm text-[#858B9B] mt-3">
                You haven't saved any products yet.
                Start exploring and save your favourites.
              </p>

              <button
                onClick={() => navigate("/shop")}
                className="mt-7 bg-[#202A50] text-white px-8 py-3 rounded-xl text-sm font-semibold hover:bg-[#303C68] transition"
              >
                Explore Products →
              </button>

            </div>

          )}

        </section>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">

          {[
            {
              icon: "🚚",
              title: "Free Shipping",
              desc: "On orders above ₹499",
            },
            {
              icon: "🔒",
              title: "Secure Payment",
              desc: "100% secure checkout",
            },
            {
              icon: "💝",
              title: "Easy Returns",
              desc: "Hassle-free returns",
            },
          ].map((item, index) => (

            <div
              key={index}
              className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-2xl p-5 flex items-center gap-4 hover:shadow-md transition"
            >
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-2xl">
                {item.icon}
              </div>

              <div>
                <h3 className="text-sm font-bold">
                  {item.title}
                </h3>
                <p className="text-xs text-[#858B9B] mt-1">
                  {item.desc}
                </p>
              </div>

            </div>

          ))}

        </section>

      </main>

      



      

    </div>
  );
}

export default Wishlist;
