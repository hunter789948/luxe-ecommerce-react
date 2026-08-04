import SortDropdown from "./SortDropdown";

export default function ShopHeader({
  totalProducts,
  sortBy,
  setSortBy,
}) {
  return (
    <header>

      {/* Breadcrumb */}
      <nav className="mb-5 flex items-center gap-2 text-sm text-gray-500">
        <span className="cursor-pointer transition hover:text-[#006C49]">
          Home
        </span>

        <span>/</span>

        <span className="font-medium text-gray-900">
          Shop All
        </span>
      </nav>

      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">

        {/* Left */}
        <div className="max-w-2xl">

          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Shop All
          </h1>

          <p className="mt-4 text-lg leading-8 text-gray-600">
            Discover our curated collection of premium essentials designed
            for longevity, comfort, and timeless luxury.
          </p>

        </div>

        {/* Right */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

          <span className="text-sm text-gray-500">
            Showing {totalProducts} products
          </span>

          <SortDropdown
            sortBy={sortBy}
            setSortBy={setSortBy}
          />

        </div>

      </div>

    </header>
  );
}