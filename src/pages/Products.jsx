import { ChevronRight } from "lucide-react";

import ProductGrid from "../components/products/ProductGrid";
import FilterSidebar from "../components/common/FilterSidebar";

export default function Products() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

      {/* Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-500">
        <span>Home</span>

        <ChevronRight size={16} />

        <span>Women</span>

        <ChevronRight size={16} />

        <span className="font-semibold text-black">
          Essential Collections
        </span>
      </div>

      {/* Hero */}
      <div className="max-w-3xl">

        <h1 className="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
          Essential Collections
        </h1>

        <p className="mt-5 text-base leading-8 text-gray-600 sm:text-lg">
          Explore our curated selection of timeless pieces designed for
          the modern wardrobe. Quality materials meet effortless
          silhouettes.
        </p>

      </div>

      {/* Products Header */}
      <div className="mt-12 flex flex-col gap-4 border-b border-gray-200 pb-6 sm:flex-row sm:items-center sm:justify-between">

        <h2 className="text-lg font-semibold">
          24 Products Found
        </h2>

        <div className="flex items-center gap-3">
          <span className="text-sm uppercase tracking-wider text-gray-500">
            Sort By:
          </span>

          <select className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm outline-none focus:border-[#006C49]">
            <option>Newest Arrivals</option>
            <option>Price Low → High</option>
            <option>Price High → Low</option>
            <option>Best Selling</option>
          </select>
        </div>

      </div>

      {/* Layout */}
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[280px_1fr]">

        {/* Desktop Filter */}
        <aside className="hidden lg:block">
          <FilterSidebar />
        </aside>

        {/* Products */}
        <ProductGrid />

      </div>

    </section>
  );
}