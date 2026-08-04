export default function ColorSelector({
  colors = [],
  selectedColor,
  setSelectedColor,
}) {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">
        Color
      </h3>

      <div className="flex flex-wrap gap-4">
        {colors.map((color) => (
          <button
            key={color}
            onClick={() => setSelectedColor(color)}
            className={`rounded-xl border px-6 py-3 font-medium transition ${
              selectedColor === color
                ? "bg-black text-white border-black"
                : "border-gray-300 bg-white hover:border-black"
            }`}
          >
            {color}
          </button>
        ))}
      </div>

      <p className="text-sm text-gray-500">
        Selected:{" "}
        <span className="font-semibold text-black">
          {selectedColor}
        </span>
      </p>
    </div>
  );
}