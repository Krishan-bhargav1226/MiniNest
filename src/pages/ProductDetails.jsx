
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { getProductById, products } from "../data/products";

function ProductDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState("Description");
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="min-h-screen bg-white text-[#202A50] flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-6xl mb-5">🔍</p>
          <h1 className="text-2xl font-bold">Product Not Found</h1>
          <p className="text-sm text-[#858B9D] mt-3">
            This product ID does not exist in the MiniNest collection.
          </p>
          <button
            onClick={() => navigate("/shop")}
            className="mt-6 bg-[#202A50] text-white px-6 py-3 rounded-xl text-sm font-semibold"
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  const productImages = [
    product.image,
    product.homeImage,
    product.image,
    product.homeImage,
  ];
  const relatedProducts = products
    .filter((item) => item.id !== product.id)
    .slice(0, 4);
  const wishlistStatus = isWishlisted(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    alert(`${quantity} ${product.name} added to cart!`);
  };

  const buyNow = () => {
    navigate("/checkout", {
      state: {
        buyNowItem: { ...product, quantity },
      },
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#202A50] pb-20 md:pb-0">

      <div className="bg-[#202A50] text-white text-center py-2 px-3 text-xs sm:text-sm">
        ✨ Little joys, special prices! Enjoy shopping at MiniNest.
      </div>

      

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-7 sm:py-10">

        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#858B9D] mb-7">
          <button onClick={() => navigate("/")}>Home</button>
          <span>/</span>
          <button onClick={() => navigate("/shop")}>Shop</button>
          <span>/</span>
          <span className="text-[#202A50] font-semibold">Product Details</span>
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14">

          <div>
            <div className="relative bg-[#F8F9FC] border border-[#E9EBF1] rounded-3xl h-[310px] sm:h-[430px] lg:h-[500px] flex items-center justify-center overflow-hidden">

              <img
                src={productImages[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />

              <span className="absolute top-5 left-5 bg-[#202A50] text-white text-xs font-semibold px-4 py-2 rounded-full">
                33% OFF
              </span>

              <button
                onClick={() => toggleWishlist(product)}
                className="absolute top-5 right-5 w-11 h-11 bg-white rounded-full shadow-md flex items-center justify-center text-2xl"
                aria-label="Add to wishlist"
              >
                <span className={wishlistStatus ? "text-red-500" : "text-[#202A50]"}>
                  {wishlistStatus ? "♥" : "♡"}
                </span>
              </button>

            </div>

            <div className="grid grid-cols-4 gap-3 mt-4">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`h-20 sm:h-24 rounded-xl bg-[#F8F9FC] flex items-center justify-center text-4xl border-2 transition ${
                    selectedImage === index
                      ? "border-[#B18A47]"
                      : "border-[#E9EBF1] hover:border-[#D9B979]"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center">

            <p className="text-xs font-bold uppercase tracking-[3px] text-[#B18A47]">
              {product.category}
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#202A50] mt-3">
              {product.name}
            </h2>

            <div className="flex flex-wrap items-center gap-2 mt-4">
              <span className="text-[#C49A50] text-lg">★★★★★</span>
              <span className="text-sm font-semibold text-[#202A50]">
                {product.rating}
              </span>
              <span className="text-sm text-[#858B9D]">
                ({product.reviews} Reviews)
              </span>
            </div>

            <div className="flex items-center flex-wrap gap-3 mt-6">
              <span className="text-3xl font-bold text-[#202A50]">
                ₹{product.price}
              </span>

              <span className="text-lg text-[#9298A8] line-through">
                ₹{product.oldPrice}
              </span>

              <span className="text-xs font-bold bg-[#F7F4EC] text-[#A47C3C] px-3 py-1.5 rounded-full">
                Save ₹{product.oldPrice - product.price}
              </span>
            </div>

            <p className="text-sm leading-7 text-[#73798B] mt-6">
              {product.description}
            </p>

            <div className="grid grid-cols-2 gap-3 mt-6">

              <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-xl p-4">
                <span className="text-xl">✨</span>
                <p className="text-xs font-semibold mt-2">Premium Quality</p>
              </div>

              <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-xl p-4">
                <span className="text-xl">🎁</span>
                <p className="text-xs font-semibold mt-2">Perfect for Gifting</p>
              </div>

              <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-xl p-4">
                <span className="text-xl">🚚</span>
                <p className="text-xs font-semibold mt-2">Easy Delivery</p>
              </div>

              <div className="bg-[#F8F9FC] border border-[#E9EBF1] rounded-xl p-4">
                <span className="text-xl">💝</span>
                <p className="text-xs font-semibold mt-2">Cute Collection</p>
              </div>

            </div>

            <div className="mt-7">
              <p className="text-sm font-semibold mb-3">Quantity</p>

              <div className="flex items-center gap-4">
                <div className="flex items-center border border-[#E1E4EC] rounded-xl overflow-hidden bg-white">

                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2.5 hover:bg-[#F8F9FC]"
                  >
                    −
                  </button>

                  <span className="px-4 font-semibold">{quantity}</span>

                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2.5 hover:bg-[#F8F9FC]"
                  >
                    +
                  </button>

                </div>

                <p className="text-xs text-green-600 font-medium">
                  ● In Stock
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-7">

              <button
                onClick={handleAddToCart}
                className="bg-[#202A50] hover:bg-[#303D6B] text-white py-3.5 rounded-xl font-semibold transition shadow-md"
              >
                🛒 Add to Cart
              </button>

              <button
                onClick={buyNow}
                className="border-2 border-[#B18A47] text-[#202A50] hover:bg-[#F7F4EC] py-3.5 rounded-xl font-semibold transition"
              >
                Buy Now →
              </button>

            </div>

            <p className="text-xs text-[#858B9D] text-center mt-4">
              ♡ A little happiness, delivered to your doorstep.
            </p>

          </div>
        </section>

        <section className="mt-14 bg-[#F8F9FC] rounded-2xl border border-[#E9EBF1] p-5 sm:p-8">

          <div className="flex gap-6 border-b border-[#E1E4EC] overflow-x-auto">
            {["Description", "Specifications", "Reviews"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-sm font-semibold whitespace-nowrap border-b-2 transition ${
                  activeTab === tab
                    ? "border-[#B18A47] text-[#202A50]"
                    : "border-transparent text-[#858B9D]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="pt-6 text-sm leading-7 text-[#73798B]">

            {activeTab === "Description" && (
              <div>
                <h3 className="font-bold text-[#202A50] text-lg mb-2">
                  Product Description
                </h3>
                <p>{product.description}</p>
                <p className="mt-3">
                  This cute accessory makes a lovely addition to your
                  keys, handbags, backpacks and gift collections.
                </p>
              </div>
            )}

            {activeTab === "Specifications" && (
              <div className="space-y-3">
                <p><strong className="text-[#202A50]">Product:</strong> {product.name}</p>
                <p><strong className="text-[#202A50]">Category:</strong> {product.category}</p>
                <p><strong className="text-[#202A50]">Color:</strong> As shown</p>
                <p><strong className="text-[#202A50]">Suitable for:</strong> All Ages</p>
                <p><strong className="text-[#202A50]">Price:</strong> ₹{product.price}</p>
              </div>
            )}

            {activeTab === "Reviews" && (
              <div>
                <h3 className="font-bold text-[#202A50] text-lg mb-2">
                  Customer Reviews
                </h3>
                <p className="text-[#C49A50] text-lg">★★★★★</p>
                <p>{product.rating} out of 5 based on {product.reviews} reviews.</p>
                <p className="mt-2">
                  Customer review information will appear here once
                  reviews are connected.
                </p>
              </div>
            )}

          </div>
        </section>

        <section className="mt-14 mb-12">

          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-[#202A50]">
                You May Also Like
              </h2>
              <p className="text-sm text-[#858B9D] mt-1">
                Explore more cute collections
              </p>
            </div>

            <button
              onClick={() => navigate("/shop")}
              className="text-sm font-semibold text-[#B18A47] hover:underline"
            >
              View All →
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">

            {relatedProducts.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden border border-[#E9EBF1] hover:shadow-lg transition"
              >

                <div className="h-32 sm:h-44 bg-[#F8F9FC] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-3 sm:p-4">
                  <h3 className="font-semibold text-sm text-[#202A50] truncate">
                    {item.name}
                  </h3>

                  <p className="font-bold text-[#202A50] mt-2">
                    ₹{item.price}
                  </p>

                  <button
                    onClick={() => navigate(`/product/${item.id}`)}
                    className="block w-full text-center bg-[#202A50] hover:bg-[#303D6B] text-white rounded-lg py-2 mt-3 text-xs font-semibold transition"
                  >
                    View Product
                  </button>
                </div>

              </div>
            ))}

          </div>
        </section>

      </main>

      

      

    </div>
  );
}

export default ProductDetails;
