import ShopProductCard from "./ShopProductCard";

export default function ProductGrid({ products }) {
  if (!products.length) {
    return (
      <div className="flex min-h-[500px] flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-gray-50 px-6 text-center">

        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gray-200">
          <span className="text-3xl">🛍️</span>
        </div>

        <h2 className="text-3xl font-bold text-gray-900">
          No Products Found
        </h2>

        <p className="mt-4 max-w-md text-gray-500">
          We couldn't find any products matching your filters.
        </p>

      </div>
    );
  }

  return (
    <section className="w-full">

      {/* Product Count */}
      <div className="mb-8 flex items-center justify-between">

        <h2 className="text-xl font-semibold tracking-tight">
          Products
        </h2>

        <span className="text-sm text-gray-500">
          {products.length} {products.length === 1 ? "Product" : "Products"}
        </span>

      </div>

      {/* Grid */}
      <div
        className="
          grid
          grid-cols-1
          gap-10
          sm:grid-cols-2
          xl:grid-cols-3
        "
      >
        {products.map((product) => (
          <ShopProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>

    </section>
  );
}