import { X } from "lucide-react";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";

export default function MobileMenu({ isOpen, onClose }) {
  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-80 bg-white shadow-2xl transition-transform duration-300 ${
          isOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b px-6 py-5">
          <h2 className="text-2xl font-bold text-[#006C49]">
            LUXE
          </h2>

          <button
            onClick={onClose}
            className="rounded-full p-2 hover:bg-gray-100"
          >
            <X size={22} />
          </button>
        </div>

        <div className="p-6">
          <SearchBar />

          <nav className="mt-8 flex flex-col gap-6 text-lg font-medium">

            <Link
              to="/"
              onClick={onClose}
              className="hover:text-[#006C49]"
            >
              Collections
            </Link>

            <Link
              to="/shop"
              onClick={onClose}
              className="hover:text-[#006C49]"
            >
              Shop
            </Link>

            <Link
              to="/sustainability"
              onClick={onClose}
              className="hover:text-[#006C49]"
            >
              Sustainability
            </Link>

            <Link
              to="/journal"
              onClick={onClose}
              className="hover:text-[#006C49]"
            >
              Journal
            </Link>

            <Link
              to="/wishlist"
              onClick={onClose}
              className="hover:text-[#006C49]"
            >
              Wishlist
            </Link>

            <Link
              to="/cart"
              onClick={onClose}
              className="hover:text-[#006C49]"
            >
              Cart
            </Link>

            <Link
              to="/profile"
              onClick={onClose}
              className="hover:text-[#006C49]"
            >
              My Profile
            </Link>

          </nav>
        </div>
      </aside>
    </>
  );
}