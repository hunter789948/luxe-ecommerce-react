const colorMap = {
  Emerald: "#10B981",
  Obsidian: "#000000",
  Camel: "#B08968",
  Sand: "#D8C3A5",
  Forest: "#166534",
  Moss: "#6B8E23",
  "Pure White": "#FFFFFF",
  Bone: "#F5F5DC",
  "24k Gold": "#FACC15",
  "Matte Black": "#1F2937",
  Polished: "#9CA3AF",
};

export default function FilterSidebar({
  categories = [],
  colors = [],
  sizes = [],
  selectedCategories = [],
  setSelectedCategories,
  selectedColors = [],
  setSelectedColors,
  selectedSizes = [],
  setSelectedSizes,
  price,
  setPrice,
}) {
  const toggleCategory = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(
        selectedCategories.filter((item) => item !== category)
      );
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const toggleColor = (color) => {
    if (selectedColors.includes(color)) {
      setSelectedColors(
        selectedColors.filter((item) => item !== color)
      );
    } else {
      setSelectedColors([...selectedColors, color]);
    }
  };

  const toggleSize = (size) => {
    if (selectedSizes.includes(size)) {
      setSelectedSizes(
        selectedSizes.filter((item) => item !== size)
      );
    } else {
      setSelectedSizes([...selectedSizes, size]);
    }
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setSelectedColors([]);
    setSelectedSizes([]);
    setPrice(5000);
  };

  return (
    <aside className="sticky top-28 space-y-10">

      {/* Category */}
      <div>
        <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
          Category
        </h3>

        <div className="space-y-4">
          {categories.map((category) => (
            <label
              key={category}
              className="flex cursor-pointer items-center"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => toggleCategory(category)}
                className="h-5 w-5 rounded border-gray-300 text-[#006C49] focus:ring-[#006C49]"
              />

              <span className="ml-3 text-gray-700 hover:text-[#006C49]">
                {category}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
          Price
        </h3>

        <input
          type="range"
          min={0}
          max={5000}
          step={50}
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          className="w-full accent-[#006C49]"
        />

        <div className="mt-4 flex justify-between text-sm">
          <span>$0</span>
          <span className="font-semibold text-[#006C49]">
            ${price}
          </span>
          <span>$5000</span>
        </div>
      </div>

      {/* Colors */}
      <div>
        <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
          Colors
        </h3>

        <div className="flex flex-wrap gap-3">
          {colors.map((color) => (
            <button
              key={color}
              type="button"
              title={color}
              onClick={() => toggleColor(color)}
              className={`h-9 w-9 rounded-full border transition hover:scale-110 ${
                selectedColors.includes(color)
                  ? "ring-2 ring-[#006C49] ring-offset-2"
                  : ""
              }`}
              style={{
                backgroundColor: colorMap[color] || color,
              }}
            />
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div>
        <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
          Sizes
        </h3>

        <div className="grid grid-cols-3 gap-3">
          {sizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => toggleSize(size)}
              className={`rounded-xl border py-2 text-sm font-medium transition ${
                selectedSizes.includes(size)
                  ? "border-[#006C49] bg-[#006C49] text-white"
                  : "border-gray-300 hover:border-[#006C49]"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Reset */}
      <button
        type="button"
        onClick={resetFilters}
        className="w-full rounded-xl border border-[#006C49] py-3 font-semibold text-[#006C49] transition hover:bg-[#006C49] hover:text-white"
      >
        Reset Filters
      </button>

    </aside>
  );
}