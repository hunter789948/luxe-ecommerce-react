import { useMemo, useState } from "react";
import { Share2, ChevronDown, ShoppingBag, Heart } from "lucide-react";

import WishlistCard from "../components/products/WishlistCard";

import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

export default function Wishlist() {
  const { wishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();

  const [sortBy, setSortBy] = useState("recent");

  const sortedWishlist = useMemo(() => {
    const items = [...wishlist];

    switch (sortBy) {
      case "low":
        return items.sort((a, b) => a.price - b.price);

      case "high":
        return items.sort((a, b) => b.price - a.price);

      case "name":
        return items.sort((a, b) =>
          a.name.localeCompare(b.name)
        );

      default:
        return items;
    }
  }, [wishlist, sortBy]);

  const handleMoveAll = () => {
    wishlist.forEach((item) => addToCart(item));
    clearWishlist();
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "My LUXE Wishlist",
        text: "Check out my wishlist.",
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
      alert("Wishlist link copied!");
    }
  };

  if (wishlist.length === 0) {
    return (
      <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-100">
          <Heart size={36} className="text-[#006C49]" />
        </div>

        <h2 className="text-4xl font-bold">
          Your wishlist is empty
        </h2>

        <p className="mt-4 max-w-md text-gray-500">
          Save your favorite luxury pieces and they'll appear here.
        </p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-14">

      {/* Header */}
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

        <div>
          <h1 className="text-5xl font-bold">
            My Wishlist
          </h1>

          <p className="mt-3 text-gray-500">
            {wishlist.length} item{wishlist.length !== 1 && "s"} saved for later
          </p>
        </div>

        <div className="flex flex-wrap gap-4">

          {/* Sort */}
          <div className="relative">

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none rounded-xl border border-gray-200 bg-white px-5 py-3 pr-10 shadow-sm"
            >
              <option value="recent">Recently Added</option>
              <option value="low">Price: Low → High</option>
              <option value="high">Price: High → Low</option>
              <option value="name">Name: A → Z</option>
            </select>

            <ChevronDown
              size={18}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
            />

          </div>

          {/* Share */}
          <button
            onClick={handleShare}
            className="flex items-center gap-2 rounded-xl border px-5 py-3 hover:bg-gray-50"
          >
            <Share2 size={18} />
            Share List
          </button>

          {/* Move All */}
          <button
            onClick={handleMoveAll}
            className="flex items-center gap-2 rounded-xl bg-[#006C49] px-6 py-3 font-medium text-white transition hover:bg-[#00543a]"
          >
            <ShoppingBag size={18} />
            Move All to Bag
          </button>

        </div>

      </div>

      {/* Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {sortedWishlist.map((product) => (
          <WishlistCard
            key={product.id}
            product={product}
          />
        ))}
      </div>

    </section>
  );
}