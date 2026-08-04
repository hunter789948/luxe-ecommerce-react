import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Eye } from "lucide-react";

import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";

export default function WishlistCard({ product }) {
  const { removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToBag = () => {
    addToCart(product);
    removeFromWishlist(product.id);
  };

  return (
    <div className="group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300">

      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">

        <img
          src={product.image1}
          alt={product.name}
          className="absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:opacity-0 group-hover:scale-105"
        />

        <img
          src={product.image2}
          alt={product.name}
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105"
        />

        {/* Remove */}
        <button
          onClick={() => removeFromWishlist(product.id)}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow transition hover:scale-110"
        >
          <Heart
            size={18}
            className="fill-red-500 text-red-500"
          />
        </button>

        {/* Quick View */}
        <Link
          to={`/products/${product.id}`}
          className="
            absolute
            left-1/2
            bottom-6
            -translate-x-1/2
            translate-y-10
            opacity-0
            rounded-full
            bg-white
            px-5
            py-3
            shadow-lg
            transition-all
            duration-300
            group-hover:translate-y-0
            group-hover:opacity-100
            flex
            items-center
            gap-2
          "
        >
          <Eye size={18} />
          Quick View
        </Link>

      </div>

      {/* Content */}
      <div className="p-5">

        <div className="flex justify-between items-start">

          <div>
            <h3 className="font-semibold text-gray-900">
              {product.name}
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              {product.subtitle}
            </p>
          </div>

          <span className="text-lg font-bold text-[#006C49]">
            ${product.price}
          </span>

        </div>

        <button
          onClick={handleAddToBag}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-black py-3 text-white transition hover:bg-[#006C49]"
        >
          <ShoppingBag size={18} />
          Add to Bag
        </button>

      </div>

    </div>
  );
}