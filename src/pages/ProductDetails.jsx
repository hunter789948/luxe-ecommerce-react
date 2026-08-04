import { useParams } from "react-router-dom";

import products from "../data/products";
import shopProducts from "../data/shopProducts";

import ProductGallery from "../components/products/ProductGallery";
import ProductInfo from "../components/products/ProductInfo";
import RelatedProducts from "../components/products/RelatedProducts";

export default function ProductDetails() {
  const { id } = useParams();

  const allProducts = [...products, ...shopProducts];

  const product = allProducts.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <h2 className="text-center text-2xl font-bold sm:text-3xl">
          Product Not Found
        </h2>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Product Section */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery product={product} />
        <ProductInfo product={product} />
      </div>

      {/* Related Products */}
      <div className="mt-16 sm:mt-20">
        <RelatedProducts
          currentProduct={product}
          products={allProducts}
        />
      </div>
    </section>
  );
}