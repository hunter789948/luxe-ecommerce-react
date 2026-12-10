import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  Search,
  Heart,
  ShoppingBag,
  User,
  X,
} from "lucide-react";

import SearchBar from "./SearchBar";
import MobileMenu from "./MobileMenu";

import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const { wishlist } = useWishlist();
  const { totalItems } = useCart();

  const navLinkClass = ({ isActive }) =>
    `transition-colors duration-200 ${
      isActive
        ? "text-[#006C49] font-semibold border-b-2 border-[#006C49] pb-1"
        : "text-gray-700 hover:text-[#006C49]"
    }`;

  return (
    <>
      {/* Navbar */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* LEFT */}
          <div className="flex items-center gap-8">

            {/* Mobile Menu */}
            <button
              onClick={() => setIsMenuOpen(true)}
              className="rounded-full p-2 transition hover:bg-gray-100 lg:hidden"
            >
              <Menu size={24} />
            </button>

            {/* Logo */}
            <Link
              to="/"
              className="text-4xl font-bold tracking-[0.35em] text-black"
            >
              LUXE
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8 text-sm">
              <NavLink to="/shop" className={navLinkClass}>
                Shop
              </NavLink>

              <NavLink to="/" className={navLinkClass}>
                Collections
              </NavLink>

              <NavLink
                to="/sustainability"
                className={navLinkClass}
              >
                Sustainability
              </NavLink>

              <NavLink
                to="/journal"
                className={navLinkClass}
              >
                Journal
              </NavLink>
            </nav>

          </div>

          {/* Desktop Search */}
          <div className="hidden md:block flex-1 max-w-sm mx-8">
            <SearchBar />
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-1 sm:gap-2">

            {/* Mobile Search */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="rounded-full p-2 transition hover:bg-gray-100 md:hidden"
            >
              <Search
                size={20}
                className="text-[#006C49]"
              />
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative rounded-full p-2 transition hover:bg-gray-100"
            >
              <Heart
                size={20}
                className="text-[#006C49]"
              />

              {wishlist.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#006C49] text-xs font-semibold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative rounded-full p-2 transition hover:bg-gray-100"
            >
              <ShoppingBag
                size={20}
                className="text-[#006C49]"
              />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#006C49] text-[11px] font-semibold text-white">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Profile */}
            <Link
              to="/profile"
              className="rounded-full p-2 transition hover:bg-gray-100"
            >
              <User
                size={20}
                className="text-[#006C49]"
              />
            </Link>

          </div>
        </div>
      </header>

      {/* Mobile Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[60] bg-white">

          <div className="flex h-20 items-center gap-3 border-b px-4">

            <button
              onClick={() => setIsSearchOpen(false)}
              className="rounded-full p-2 transition hover:bg-gray-100"
            >
              <X size={22} />
            </button>

            <div className="flex-1">
              <SearchBar
                onResultClick={() => setIsSearchOpen(false)}
              />
            </div>

          </div>

        </div>
      )}

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />
    </>
  );
}