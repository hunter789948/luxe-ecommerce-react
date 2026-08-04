import { useState } from "react";

export default function CouponForm() {
  const [coupon, setCoupon] = useState("");

  const applyCoupon = () => {
    if (!coupon.trim()) return;

    alert(`Coupon "${coupon}" applied!`);
    setCoupon("");
  };

  return (
    <div className="mb-8">
      <label className="mb-3 block text-sm font-semibold text-gray-600">
        Promotional Code
      </label>

      <div className="flex flex-col gap-3 sm:flex-row">

        <input
          type="text"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
          placeholder="Enter code"
          className="
            w-full
            rounded-xl
            border
            border-gray-300
            px-4
            py-3
            outline-none
            transition
            focus:border-[#006C49]
            sm:flex-1
          "
        />

        <button
          onClick={applyCoupon}
          className="
            w-full
            rounded-xl
            bg-black
            px-6
            py-3
            font-medium
            text-white
            transition
            hover:bg-gray-800
            sm:w-auto
          "
        >
          Apply
        </button>

      </div>
    </div>
  );
}