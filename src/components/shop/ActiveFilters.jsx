import { X } from "lucide-react";

export default function ActiveFilters({
  selectedCategories,
  setSelectedCategories,

  selectedColors,
  setSelectedColors,

  selectedSizes,
  setSelectedSizes,

  price,
  setPrice,
}) {
  const hasFilters =
    selectedCategories.length ||
    selectedColors.length ||
    selectedSizes.length ||
    price < 5000;

  if (!hasFilters) return null;

  return (
    <div className="mb-8 flex flex-wrap items-center gap-3">

      {/* Categories */}
      {selectedCategories.map((category) => (
        <button
          key={category}
          onClick={() =>
            setSelectedCategories((prev) =>
              prev.filter((item) => item !== category)
            )
          }
          className="flex items-center gap-2 rounded-full bg-[#006C49]/10 px-4 py-2 text-sm font-medium text-[#006C49] transition hover:bg-[#006C49] hover:text-white"
        >
          {category}
          <X size={15} />
        </button>
      ))}

      {/* Colors */}
      {selectedColors.map((color) => (
        <button
          key={color}
          onClick={() =>
            setSelectedColors((prev) =>
              prev.filter((item) => item !== color)
            )
          }
          className="flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm transition hover:border-[#006C49]"
        >
          <span
            className="h-4 w-4 rounded-full border"
            style={{ backgroundColor: color }}
          />
          <X size={15} />
        </button>
      ))}

      {/* Sizes */}
      {selectedSizes.map((size) => (
        <button
          key={size}
          onClick={() =>
            setSelectedSizes((prev) =>
              prev.filter((item) => item !== size)
            )
          }
          className="flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2 text-sm font-medium transition hover:bg-gray-200"
        >
          {size}
          <X size={15} />
        </button>
      ))}

      {/* Price */}
      {price < 5000 && (
        <button
          onClick={() => setPrice(5000)}
          className="flex items-center gap-2 rounded-full bg-yellow-100 px-4 py-2 text-sm font-medium text-yellow-700 transition hover:bg-yellow-200"
        >
          Under ${price}
          <X size={15} />
        </button>
      )}

      {/* Clear All */}
      <button
        onClick={() => {
          setSelectedCategories([]);
          setSelectedColors([]);
          setSelectedSizes([]);
          setPrice(5000);
        }}
        className="ml-2 text-sm font-semibold text-red-500 transition hover:text-red-600"
      >
        Clear All
      </button>

    </div>
  );
}