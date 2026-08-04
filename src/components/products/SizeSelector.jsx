export default function SizeSelector({
  sizes = [],
  unavailable = [],
  selectedSize,
  setSelectedSize,
}) {
  const handleSelect = (size) => {
    if (unavailable.includes(size)) return;

    setSelectedSize(size);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          Size
        </h3>

        <button className="text-sm text-gray-500 transition hover:text-black">
          Size Guide
        </button>
      </div>

      {/* Selected Size */}
      <p className="text-sm text-gray-500">
        Selected:
        <span className="ml-2 font-semibold text-black">
          {selectedSize || "None"}
        </span>
      </p>

      {/* Sizes */}
      <div className="grid grid-cols-5 gap-3">
        {sizes.map((size) => {
          const disabled = unavailable.includes(size);

          return (
            <button
              key={size}
              type="button"
              disabled={disabled}
              onClick={() => handleSelect(size)}
              className={`
                h-12 rounded-xl border text-sm font-semibold transition-all duration-200

                ${
                  selectedSize === size
                    ? "border-black bg-black text-white"
                    : "border-gray-300 bg-white hover:border-black"
                }

                ${
                  disabled
                    ? "cursor-not-allowed opacity-40 line-through"
                    : "cursor-pointer"
                }
              `}
            >
              {size}
            </button>
          );
        })}
      </div>
    </div>
  );
}