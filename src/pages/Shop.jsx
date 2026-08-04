import { useMemo, useState } from "react";
import shopProducts from "../data/shopProducts";

import ShopHeader from "../components/shop/ShopHeader";
import FilterSidebar from "../components/common/FilterSidebar";
import MobileFilterDrawer from "../components/shop/MobileFilterDrawer";
import ActiveFilters from "../components/shop/ActiveFilters";
import ProductGrid from "../components/shop/ProductGrid";
import Pagination from "../components/shop/Pagination";

// Filter Data
const categories = [
  "Apparel",
  "Accessories",
  "Shoes",
  "Bags",
];

const colors = [
  "#000000",
  "#FFFFFF",
  "#E5DACE",
  "#2D453E",
  "#1A2E44",
];

const sizes = ["XS", "S", "M", "L", "XL"];

export default function Shop() {
  const [sortBy, setSortBy] = useState("newest");

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);

  const [price, setPrice] = useState(5000);

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let filtered = [...shopProducts];

    if (selectedCategories.length) {
      filtered = filtered.filter((product) =>
        selectedCategories.includes(product.category)
      );
    }

    if (selectedColors.length) {
      filtered = filtered.filter((product) =>
        product.colors?.some((color) =>
          selectedColors.includes(color)
        )
      );
    }

    if (selectedSizes.length) {
      filtered = filtered.filter((product) =>
        product.sizes?.some((size) =>
          selectedSizes.includes(size)
        )
      );
    }

    filtered = filtered.filter(
      (product) => product.price <= price
    );

    switch (sortBy) {
      case "priceLow":
        filtered.sort((a, b) => a.price - b.price);
        break;

      case "priceHigh":
        filtered.sort((a, b) => b.price - a.price);
        break;

      case "az":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;

      case "za":
        filtered.sort((a, b) => b.name.localeCompare(a.name));
        break;

      default:
        break;
    }

    return filtered;
  }, [
    sortBy,
    selectedCategories,
    selectedColors,
    selectedSizes,
    price,
  ]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <ShopHeader
        totalProducts={filteredProducts.length}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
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
        </aside>

        {/* Products */}
        <div className="lg:col-span-9">
          {/* Mobile Filter Button */}
          <div className="mb-6 flex lg:hidden">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="rounded-xl border border-gray-300 px-5 py-3 font-medium transition hover:border-[#006C49] hover:text-[#006C49]"
            >
              Filters
            </button>
          </div>

          <ActiveFilters
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
            selectedColors={selectedColors}
            setSelectedColors={setSelectedColors}
            selectedSizes={selectedSizes}
            setSelectedSizes={setSelectedSizes}
            price={price}
            setPrice={setPrice}
          />

          <ProductGrid products={filteredProducts} />

          <div className="mt-16">
            <Pagination />
          </div>
        </div>
      </div>

      <MobileFilterDrawer
        open={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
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
    </section>
  );
}