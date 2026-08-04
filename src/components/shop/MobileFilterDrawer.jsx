import { X } from "lucide-react";
import FilterSidebar from "../shop/FilterSidebar";

export default function MobileFilterDrawer({
  open,
  onClose,

  categories,
  colors,
  sizes,

  selectedCategories,
  setSelectedCategories,

  selectedColors,
  setSelectedColors,

  selectedSizes,
  setSelectedSizes,

  price,
  setPrice,
}) {
  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/40 transition-all duration-300 lg:hidden ${
          open
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-sm bg-white shadow-2xl transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-5">
          <h2 className="text-xl font-bold">
            Filters
          </h2>

          <button
            onClick={onClose}
            className="rounded-full p-2 transition hover:bg-gray-100"
          >
            <X size={22} />
          </button>
        </div>

        {/* Scrollable Filters */}
        <div className="h-[calc(100%-150px)] overflow-y-auto px-6 py-6">
          <FilterSidebar
            categories={categories}
            colors={colors}
            sizes={sizes}

            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}

            selectedColors={selectedColors}
            setSelectedColors={setSelectedColors}

            selectedSizes={selectedSizes}
            setSelectedSizes={setSelectedSizes}

            price={price}
            setPrice={setPrice}
          />
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 border-t bg-white p-5">
          <button
            onClick={onClose}
            className="w-full rounded-xl bg-[#006C49] py-4 font-semibold text-white transition hover:bg-[#00563a]"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </>
  );
}