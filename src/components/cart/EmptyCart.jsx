import { ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

export default function EmptyCart() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center sm:px-6">

      {/* Icon */}
      <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-gray-100 sm:h-28 sm:w-28">
        <ShoppingBag
          size={44}
          className="text-gray-500 sm:h-12 sm:w-12"
        />
      </div>

      {/* Heading */}
      <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
        Your Shopping Bag is Empty
      </h1>

      {/* Description */}
      <p className="mt-4 max-w-md text-sm leading-7 text-gray-500 sm:text-base">
        Looks like you haven't added anything yet. Explore our premium
        collection and find something you'll love.
      </p>

      {/* Button */}
      <Link
        to="/"
        className="
          mt-8
          w-full
          max-w-xs
          rounded-xl
          bg-black
          px-8
          py-4
          text-base
          font-semibold
          text-white
          transition
          hover:bg-gray-800
          sm:w-auto
          sm:text-lg
        "
      >
        Continue Shopping
      </Link>

    </div>
  );
}