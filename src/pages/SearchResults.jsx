import { useMemo } from "react";
import { useLocation } from "react-router-dom";

import products from "../data/products";
import ProductCard from "../components/products/ProductCard";

export default function SearchResults() {
  const { search } = useLocation();

  const query = new URLSearchParams(search).get("q") || "";

  const filteredProducts = useMemo(() => {
    if (!query.trim()) return [];

    const keyword = query.toLowerCase();

    return products.filter((product) => {
      return (
        product.name.toLowerCase().includes(keyword) ||
        product.subtitle.toLowerCase().includes(keyword) ||
        product.category.toLowerCase().includes(keyword)
      );
    });
  }, [query]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="text-4xl font-bold">
          Search Results
        </h1>

        <p className="mt-2 text-gray-500">
          {filteredProducts.length} result
          {filteredProducts.length !== 1 && "s"} found for
          <span className="ml-2 font-semibold text-[#006C49]">
            "{query}"
          </span>
        </p>
      </div>

      {filteredProducts.length ? (
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      ) : (
        <div className="flex h-72 items-center justify-center rounded-3xl border border-dashed border-gray-300">
          <div className="text-center">
            <h2 className="text-2xl font-semibold">
              No products found
            </h2>

            <p className="mt-2 text-gray-500">
              Try searching with another keyword.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}