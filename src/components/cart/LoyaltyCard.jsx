import { Award } from "lucide-react";

export default function LoyaltyCard({ total = 0 }) {
  const points = Math.floor(total);

  return (
    <div className="mt-8 flex items-start gap-4 rounded-2xl border border-green-200 bg-green-50 p-4 sm:p-5">

      {/* Icon */}
      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
        <Award
          size={24}
          className="text-[#006C49]"
        />
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">

        <h3 className="text-base font-semibold text-[#006C49] sm:text-lg">
          VIP Reward
        </h3>

        <p className="mt-1 text-sm leading-6 text-gray-600 sm:text-base">
          You're earning{" "}
          <span className="font-semibold text-[#006C49]">
            {points} LUXE Points
          </span>{" "}
          from this purchase.
        </p>

      </div>

    </div>
  );
}