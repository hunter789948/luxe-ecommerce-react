import {
  ArrowLeft,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";

import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";
import EmptyCart from "../components/cart/EmptyCart";

export default function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  if (cartItems.length === 0) {
    return <EmptyCart />;
  }

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <section className="bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}

        <Link
          to="/shop"
          className="mb-8 inline-flex items-center gap-2 text-gray-600 hover:text-black transition"
        >
          <ArrowLeft size={18} />
          Continue Shopping
        </Link>

        <h1 className="mb-10 text-4xl font-bold">
          Shopping Bag
        </h1>

        <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">

          {/* Left */}

          <div className="space-y-6">

            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                removeFromCart={removeFromCart}
              />
            ))}

          </div>

          {/* Right */}

          <CartSummary subtotal={subtotal} />

        </div>

      </div>
    </section>
  );
}