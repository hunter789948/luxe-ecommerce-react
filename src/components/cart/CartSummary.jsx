import { ShieldCheck } from "lucide-react";
import CouponForm from "./CouponForm";
import LoyaltyCard from "./LoyaltyCard";

export default function CartSummary({ subtotal = 0 }) {
  const shipping = subtotal > 0 ? 15 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="sticky top-24 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6 lg:p-8">

      {/* Heading */}
      <h2 className="mb-6 text-2xl font-semibold sm:text-3xl">
        Order Summary
      </h2>

      {/* Coupon */}
      <CouponForm />

      {/* Price Breakdown */}
      <div className="mt-6 space-y-4">

        <div className="flex items-center justify-between text-sm text-gray-600 sm:text-base">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-600 sm:text-base">
          <span>Shipping</span>
          <span>${shipping.toFixed(2)}</span>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-600 sm:text-base">
          <span>Estimated Tax</span>
          <span>${tax.toFixed(2)}</span>
        </div>

        <hr className="my-2" />

        <div className="flex items-center justify-between text-2xl font-bold">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>

      </div>

      {/* Checkout Button */}
      <button
        className="
          mt-8
          w-full
          rounded-xl
          bg-black
          py-4
          text-base
          font-semibold
          text-white
          transition
          hover:bg-gray-800
          sm:text-lg
        "
      >
        Proceed to Checkout
      </button>

      {/* Secure Checkout */}
      <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-500 sm:text-sm">
        <ShieldCheck
          size={18}
          className="text-green-600"
        />
        Secure Checkout
      </div>

      {/* Loyalty */}
      <div className="mt-6">
        <LoyaltyCard total={total} />
      </div>

    </div>
  );
}