import ProductCard from "./ProductCard";

export default function RelatedProducts({
  currentProduct,
  products,
}) {
  const related = products
    .filter(
      (product) =>
        product.category === currentProduct.category &&
        product.id !== currentProduct.id
    )
    .slice(0, 4);

  if (related.length === 0) return null;

  return (
    <section className="mt-24">
      <h2 className="mb-10 text-3xl font-bold">
        Related Products
      </h2>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}