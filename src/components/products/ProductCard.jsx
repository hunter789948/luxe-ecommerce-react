import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { useWishlist } from "../../context/WishlistContext";

export default function ProductCard({ product }) {
  const {
    addToWishlist,
    removeFromWishlist,
    isWishlisted,
  } = useWishlist();

  return (
    <Link
      to={`/products/${product.id}`}
      className="group block cursor-pointer"
    >
      {/* Card */}
      <div className="relative aspect-[4/4] sm:aspect-[4/4.5] lg:aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100">

        {/* Badge */}
        <span className="absolute left-4 top-4 z-20 rounded-full bg-[#006C49] px-3 py-1 text-xs font-semibold text-white shadow">
          {product.badge}
        </span>

        {/* Wishlist */}
        <button
          onClick={(e) => {
            e.preventDefault();

            isWishlisted(product.id)
              ? removeFromWishlist(product.id)
              : addToWishlist(product);
          }}
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-md transition-all hover:scale-110"
        >
          <Heart
            size={18}
            className={`transition-colors ${
              isWishlisted(product.id)
                ? "fill-red-500 text-red-500"
                : "text-gray-700 hover:text-red-500"
            }`}
          />
        </button>

        {/* Primary Image */}
        <img
          src={product.image1}
          alt={product.name}
          className="
            absolute
            inset-0
            h-full
            w-full
            object-cover
            transition-all
            duration-700
            group-hover:opacity-0
            group-hover:scale-105
          "
        />

        {/* Secondary Image */}
        <img
          src={product.image2}
          alt={product.name}
          className="
            absolute
            inset-0
            h-full
            w-full
            object-cover
            opacity-0
            transition-all
            duration-700
            group-hover:opacity-100
            group-hover:scale-105
          "
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/10" />

        {/* Quick Add */}
        <button
          onClick={(e) => e.preventDefault()}
          className="
            absolute
            bottom-5
            left-1/2
            hidden
            -translate-x-1/2
            translate-y-full
            items-center
            gap-2
            rounded-full
            bg-white
            px-5
            py-3
            text-sm
            font-medium
            shadow-xl
            opacity-0
            transition-all
            duration-500
            lg:flex
            lg:group-hover:translate-y-0
            lg:group-hover:opacity-100
          "
        >
          <ShoppingBag size={17} />
          Quick Add
        </button>
      </div>

      {/* Product Info */}
      <div className="mt-5">
        <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
          {product.subtitle}
        </p>

        <h3 className="mt-2 text-xl font-semibold text-gray-900 transition-colors group-hover:text-[#006C49]">
          {product.name}
        </h3>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-3xl font-bold text-[#006C49]">
            ${product.price}
          </span>

          <span className="text-sm text-gray-400">
            Premium
          </span>
        </div>
      </div>
    </Link>
  );
}