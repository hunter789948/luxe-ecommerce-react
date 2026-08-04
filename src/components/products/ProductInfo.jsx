import { useState } from "react";
import {
  Heart,
  ShoppingCart,
  Truck,
  ShieldCheck,
} from "lucide-react";

import { useCart } from "../../context/CartContext";

import ColorSelector from "./ColorSelector";
import SizeSelector from "./SizeSelector";
import QuantitySelector from "./QuantitySelector";

export default function ProductInfo({ product }) {
  const { addToCart } = useCart();

  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0] || ""
  );

  const [selectedSize, setSelectedSize] = useState(
    product.sizes?.[0] || ""
  );

  const [quantity, setQuantity] = useState(1);

  return (
    <div className="space-y-6 lg:space-y-8">

      {/* Category */}
      <span className="text-xs uppercase tracking-[0.25em] text-gray-500 sm:text-sm">
        {product.category}
      </span>

      {/* Product Name */}
      <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
        {product.name}
      </h1>

      {/* Subtitle */}
      <p className="text-base text-gray-500 sm:text-lg">
        {product.subtitle}
      </p>

      {/* Rating */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <div className="text-lg text-yellow-500 sm:text-xl">
          ★★★★★
        </div>

        <span className="font-semibold">
          {product.rating}
        </span>

        <span className="text-sm text-gray-500 sm:text-base">
          ({product.reviews} Reviews)
        </span>
      </div>

      {/* Price */}
      <div className="flex flex-wrap items-center gap-3 sm:gap-5">
        <h2 className="text-3xl font-bold text-[#006C49] sm:text-4xl">
          ${product.price}
        </h2>

        <span className="rounded-full bg-green-100 px-4 py-1 text-sm font-medium text-green-700">
          In Stock
        </span>
      </div>

      {/* Description */}
      <p className="text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
        {product.description}
      </p>

      <ColorSelector
        colors={product.colors}
        selectedColor={selectedColor}
        setSelectedColor={setSelectedColor}
      />

      <SizeSelector
        sizes={product.sizes}
        selectedSize={selectedSize}
        setSelectedSize={setSelectedSize}
      />

      <QuantitySelector
        quantity={quantity}
        setQuantity={setQuantity}
      />

      {/* Buttons */}
      <div className="flex flex-col gap-3 sm:flex-row">

        <button
          onClick={() =>
            addToCart(
              product,
              quantity,
              selectedSize,
              selectedColor
            )
          }
          className="flex flex-1 items-center justify-center gap-3 rounded-xl bg-black py-4 font-medium text-white transition hover:bg-gray-800"
        >
          <ShoppingCart size={20} />
          Add To Cart
        </button>

        <button className="flex items-center justify-center rounded-xl border p-4 transition hover:bg-gray-100 sm:w-16">
          <Heart />
        </button>

      </div>

      {/* Buy Now */}
      <button className="w-full rounded-xl bg-[#006C49] py-4 text-base font-semibold text-white transition hover:bg-[#00543A] sm:text-lg">
        Buy Now
      </button>

      {/* Product Info */}
      <div className="space-y-4 border-t pt-6 sm:pt-8">

        <div className="flex items-center justify-between">
          <span className="text-gray-500">
            SKU
          </span>

          <span className="font-medium">
            {product.sku}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-gray-500">
            Stock
          </span>

          <span className="font-medium text-green-600">
            {product.stock} Available
          </span>
        </div>

      </div>

      {/* Features */}
      <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2 sm:gap-5">

        <div className="flex items-center gap-3 rounded-xl border p-4">
          <Truck className="text-[#006C49]" />

          <div>
            <h4 className="font-semibold">
              Free Shipping
            </h4>

            <p className="text-sm text-gray-500">
              On all orders
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border p-4">
          <ShieldCheck className="text-[#006C49]" />

          <div>
            <h4 className="font-semibold">
              Secure Payment
            </h4>

            <p className="text-sm text-gray-500">
              100% Protected
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}