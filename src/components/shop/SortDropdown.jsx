import { ChevronDown } from "lucide-react";

export default function SortDropdown({
  sortBy,
  setSortBy,
}) {
  return (
    <div className="relative w-full sm:w-60">

      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="
          w-full
          appearance-none
          rounded-xl
          border
          border-gray-300
          bg-white
          px-4
          py-3
          pr-10
          text-sm
          font-medium
          text-gray-700
          outline-none
          transition
          focus:border-[#006C49]
          focus:ring-2
          focus:ring-[#006C49]/20
        "
      >
        <option value="newest">Newest First</option>

        <option value="priceLow">
          Price: Low to High
        </option>

        <option value="priceHigh">
          Price: High to Low
        </option>

        <option value="az">
          Name: A to Z
        </option>

        <option value="za">
          Name: Z to A
        </option>
      </select>

      <ChevronDown
        size={18}
        className="
          pointer-events-none
          absolute
          right-4
          top-1/2
          -translate-y-1/2
          text-gray-500
        "
      />

    </div>
  );
}