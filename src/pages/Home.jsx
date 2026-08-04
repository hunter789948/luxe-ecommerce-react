import { useMemo, useState } from "react";

import FilterSidebar from "../components/common/FilterSidebar";
import ProductGrid from "../components/products/ProductGrid";

import products from "../data/products";

const categories = [
  "Dresses",
  "Outerwear",
  "Footwear",
  "Shirts",
  "Jewelry",
  "Bags",
];

const colors = [
  "Emerald",
  "Obsidian",
  "Camel",
  "Sand",
  "Forest",
  "Moss",
  "Pure White",
  "Bone",
  "24k Gold",
];

const sizes = ["XS", "S", "M", "L", "XL"];

export default function Home() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);

  const [price, setPrice] = useState(1000);

  const [sortBy, setSortBy] = useState("Newest Arrivals");

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Category
    if (selectedCategories.length) {
      filtered = filtered.filter((product) =>
        selectedCategories.includes(product.category)
      );
    }

    // Color
    if (selectedColors.length) {
      filtered = filtered.filter((product) =>
        product.colors?.some((color) =>
          selectedColors.includes(color)
        )
      );
    }

    // Size
    if (selectedSizes.length) {
      filtered = filtered.filter((product) =>
        product.sizes?.some((size) =>
          selectedSizes.includes(size)
        )
      );
    }

    // Price
    filtered = filtered.filter(
      (product) => product.price <= price
    );

    // Sorting
    switch (sortBy) {
      case "Price: Low to High":
        filtered.sort((a, b) => a.price - b.price);
        break;

      case "Price: High to Low":
        filtered.sort((a, b) => b.price - a.price);
        break;

      case "Most Popular":
        filtered.sort((a, b) => b.rating - a.rating);
        break;

      default:
        break;
    }

    return filtered;
  }, [
    selectedCategories,
    selectedColors,
    selectedSizes,
    price,
    sortBy,
  ]);

  return (
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Breadcrumb */}
      <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-gray-500 sm:text-sm">
        <span className="cursor-pointer transition-colors hover:text-[#006C49]">
          Home
        </span>

        <span>›</span>

        <span className="cursor-pointer transition-colors hover:text-[#006C49]">
          Women
        </span>

        <span>›</span>

        <span className="font-semibold text-gray-900">
          Essential Collections
        </span>
      </div>

      {/* Heading */}
      <div className="mb-10 lg:mb-12">
        <h1 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
          Essential Collections
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-7 text-gray-500 sm:text-lg sm:leading-8">
          Explore our curated selection of timeless pieces designed for the
          modern wardrobe. Quality materials meet effortless silhouettes.
        </p>
      </div>

      {/* Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">

        {/* Sidebar */}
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
        <section className="lg:col-span-9">

          {/* Toolbar */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <p className="text-sm text-gray-500 sm:text-base">
              <span className="font-bold text-black">
                {filteredProducts.length}
              </span>{" "}
              Products found
            </p>

            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider text-gray-500 sm:text-sm">
                Sort By:
              </span>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none"
              >
                <option>Newest Arrivals</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Most Popular</option>
              </select>
            </div>

          </div>

          <ProductGrid products={filteredProducts} />

          {/* Pagination */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">

            <button className="h-10 w-10 rounded-xl border border-gray-300 transition hover:border-[#006C49]">
              ←
            </button>

            <button className="h-10 w-10 rounded-xl bg-[#006C49] font-semibold text-white">
              1
            </button>

            <button className="h-10 w-10 rounded-xl border border-gray-300 transition hover:border-[#006C49]">
              2
            </button>

            <button className="h-10 w-10 rounded-xl border border-gray-300 transition hover:border-[#006C49]">
              3
            </button>

            <span className="px-2 text-gray-400">...</span>

            <button className="h-10 w-10 rounded-xl border border-gray-300 transition hover:border-[#006C49]">
              12
            </button>

            <button className="h-10 w-10 rounded-xl border border-gray-300 transition hover:border-[#006C49]">
              →
            </button>

          </div>

        </section>

      </div>

    </div>
  );
}