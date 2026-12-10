import { Search, X, Clock, ArrowRight } from "lucide-react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Link, useNavigate } from "react-router-dom";

import products from "../../data/products";
import shopProducts from "../../data/shopProducts";

export default function SearchBar({ onResultClick }) {
  const navigate = useNavigate();
  const inputRef = useRef(null);

  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const [recentSearches, setRecentSearches] = useState(() => {
    const saved = localStorage.getItem("recentSearches");
    return saved ? JSON.parse(saved) : [];
  });

  const filteredProducts = useMemo(() => {
    if (!query.trim()) return [];

    const search = query.toLowerCase();

    return [...products, ...shopProducts].filter((product) => {
      return (
        product.name.toLowerCase().includes(search) ||
        product.subtitle.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search)
      );
    });
  }, [query]);

  useEffect(() => {
    setSelectedIndex(-1);
  }, [query]);

  const saveRecentSearch = (text) => {
    if (!text.trim()) return;

    const updated = [
      text,
      ...recentSearches.filter(
        (item) => item.toLowerCase() !== text.toLowerCase()
      ),
    ].slice(0, 6);

    setRecentSearches(updated);

    localStorage.setItem(
      "recentSearches",
      JSON.stringify(updated)
    );
  };

  const clearRecentSearches = () => {
    localStorage.removeItem("recentSearches");
    setRecentSearches([]);
  };

  const handleResultClick = () => {
    saveRecentSearch(query);

    setQuery("");
    setFocused(false);
    setSelectedIndex(-1);

    if (onResultClick) {
      onResultClick();
    }
  };

  const handleKeyDown = (e) => {
    switch (e.key) {
      case "ArrowDown":
        if (!filteredProducts.length) return;

        e.preventDefault();

        setSelectedIndex((prev) =>
          prev < Math.min(filteredProducts.length, 5) - 1
            ? prev + 1
            : 0
        );
        break;

      case "ArrowUp":
        if (!filteredProducts.length) return;

        e.preventDefault();

        setSelectedIndex((prev) =>
          prev > 0
            ? prev - 1
            : Math.min(filteredProducts.length, 5) - 1
        );
        break;

      case "Enter":
        e.preventDefault();

        if (!query.trim()) return;

        saveRecentSearch(query);

        if (
          selectedIndex >= 0 &&
          filteredProducts[selectedIndex]
        ) {
          navigate(
            `/products/${filteredProducts[selectedIndex].id}`
          );
        } else {
          navigate(
            `/search?q=${encodeURIComponent(query)}`
          );
        }

        if (onResultClick) {
          onResultClick();
        }

        setFocused(false);
        setQuery("");
        setSelectedIndex(-1);
        break;

      case "Escape":
        setFocused(false);
        setSelectedIndex(-1);
        break;

      default:
        break;
    }
  };

  const highlightText = (text) => {
    if (!query.trim()) return text;

    const escaped = query.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    const regex = new RegExp(`(${escaped})`, "gi");

    return text.split(regex).map((part, index) =>
      regex.test(part) ? (
        <mark
          key={index}
          className="rounded bg-[#006C49]/15 px-1 text-[#006C49]"
        >
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
  <div className="relative w-full max-w-xs lg:max-w-sm">
    {/* Search Icon */}
    <Search
      size={18}
      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
    />

    {/* Input */}
    <input
      ref={inputRef}
      type="text"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      onFocus={() => {
        setFocused(true);
        setSelectedIndex(-1);
      }}
      onBlur={() => setTimeout(() => setFocused(false), 200)}
      onKeyDown={handleKeyDown}
      placeholder="Search collections..."
      className="
        w-full
        rounded-full
        border
        border-transparent
        bg-gray-100
        py-2.5
        pl-11
        pr-11
        text-sm
        outline-none
        transition
        focus:border-[#006C49]
        focus:bg-white
        focus:ring-4
        focus:ring-[#006C49]/10
      "
    />

    {/* Clear Button */}
    {query && (
      <button
        onClick={() => setQuery("")}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 hover:bg-gray-200"
      >
        <X size={16} />
      </button>
    )}

    {/* Dropdown */}
    {focused && (
      <div className="absolute left-0 right-0 top-[110%] z-50 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">

        {/* Recent Searches */}
        {!query && recentSearches.length > 0 && (
          <>
            <div className="flex items-center justify-between border-b px-4 py-3">
              <span className="text-sm font-semibold">
                Recent Searches
              </span>

              <button
                onClick={clearRecentSearches}
                className="text-xs font-medium text-[#006C49] hover:underline"
              >
                Clear
              </button>
            </div>

            {recentSearches.map((item, index) => (
              <button
                key={index}
                onClick={() => {
                  setQuery(item);
                  inputRef.current?.focus();
                }}
                className="flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-gray-50"
              >
                <Clock
                  size={16}
                  className="text-gray-400"
                />

                <span>{item}</span>
              </button>
            ))}
          </>
        )}

        {/* Results */}
        {query && (
          <>
            {filteredProducts.length > 0 ? (
              <>
                {filteredProducts
                  .slice(0, 5)
                  .map((product, index) => (
                    <Link
                      key={product.id}
                      to={`/products/${product.id}`}
                      onClick={handleResultClick}
                      onMouseEnter={() =>
                        setSelectedIndex(index)
                      }
                      className={`flex items-center gap-4 border-b p-4 transition ${
                        selectedIndex === index
                          ? "bg-[#006C49]/10"
                          : "hover:bg-gray-50"
                      }`}
                    >
                      <img
                        src={product.image1}
                        alt={product.name}
                        className="h-16 w-16 rounded-xl object-cover"
                      />

                      <div className="flex-1">
                        <h3 className="font-semibold">
                          {highlightText(product.name)}
                        </h3>

                        <p className="text-sm text-gray-500">
                          {highlightText(product.category)}
                        </p>
                      </div>

                      <span className="font-bold text-[#006C49]">
                        ${product.price}
                      </span>
                    </Link>
                  ))}

                {/* View All Results */}
                <button
                  onClick={() => {
                    saveRecentSearch(query);

                    navigate(
                      `/search?q=${encodeURIComponent(query)}`
                    );

                    setFocused(false);

                    if (onResultClick) {
                      onResultClick();
                    }
                  }}
                  className="flex w-full items-center justify-between bg-gray-50 px-5 py-4 font-semibold text-[#006C49] transition hover:bg-gray-100"
                >
                  <span>
                    View all {filteredProducts.length} result
                    {filteredProducts.length !== 1 && "s"}
                  </span>

                  <ArrowRight size={18} />
                </button>
              </>
            ) : (
              <div className="p-6 text-center text-gray-500">
                No products found.
              </div>
            )}
          </>
        )}
      </div>
    )}
  </div>
);
}