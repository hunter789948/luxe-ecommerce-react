import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";

import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";

export default function ShopProductCard({ product }) {
  const {
    addToWishlist,
    removeFromWishlist,
    isWishlisted,
  } = useWishlist();

  const { addToCart } = useCart();

  const wished = isWishlisted(product.id);

  const defaultColor =
    product.colors?.[0] || "Default";

  const defaultSize =
    product.sizes?.[0] || "One Size";

  const handleQuickAdd = () => {
    addToCart(product, 1, defaultSize, defaultColor);
  };

  return (
    <article className="group">

      {/* Image */}
      <div className="relative overflow-hidden rounded-2xl bg-gray-100">

        <Link to={`/products/${product.id}`}>
          <img
            src={product.image1}
            alt={product.name}
            className="
              aspect-[4/5]
              w-full
              object-cover
              transition
              duration-700
              group-hover:scale-110
            "
          />
        </Link>

        {/* Badge */}
        {product.badge && (
          <span
            className="
              absolute
              left-4
              top-4
              rounded-full
              bg-[#006C49]
              px-3
              py-1
              text-xs
              font-semibold
              uppercase
              tracking-wider
              text-white
            "
          >
            {product.badge}
          </span>
        )}

        {/* Wishlist */}
        <button
          onClick={() =>
            wished
              ? removeFromWishlist(product.id)
              : addToWishlist(product)
          }
          className="
            absolute
            right-4
            top-4
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            bg-white
            shadow-lg
            transition
            hover:scale-110
          "
        >
          <Heart
            size={20}
            className={
              wished
                ? "fill-red-500 text-red-500"
                : "text-gray-700"
            }
          />
        </button>

        {/* Quick Add */}
        <div
          className="
            absolute
            bottom-5
            left-5
            right-5
            translate-y-5
            opacity-0
            transition-all
            duration-300
            group-hover:translate-y-0
            group-hover:opacity-100
          "
        >
          <button
            onClick={handleQuickAdd}
            className="
              flex
              w-full
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-white
              py-3
              font-medium
              shadow-xl
              transition
              hover:bg-[#006C49]
              hover:text-white
            "
          >
            <ShoppingBag size={18} />
            Quick Add
          </button>
        </div>

      </div>

      {/* Content */}
      <div className="mt-5">

        <p className="text-xs uppercase tracking-[0.25em] text-gray-400">
          {product.category}
        </p>

        <Link to={`/products/${product.id}`}>
          <h3
            className="
              mt-2
              text-2xl
              font-semibold
              transition
              group-hover:text-[#006C49]
            "
          >
            {product.name}
          </h3>
        </Link>

        <p className="mt-2 text-gray-500">
          {product.subtitle}
        </p>

        <div className="mt-4 flex items-center justify-between">

          <span className="text-3xl font-bold text-[#006C49]">
            ${product.price}
          </span>

          <span className="text-sm text-gray-400">
            Premium
          </span>

        </div>

      </div>

    </article>
  );
}