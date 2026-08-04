import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function Pagination({
  currentPage = 1,
  totalPages = 8,
  onPageChange = () => {},
}) {
  if (totalPages <= 1) return null;

  const pages = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <nav className="mt-20 flex items-center justify-center gap-2">

      {/* Previous */}
      <button
        onClick={() =>
          currentPage > 1 &&
          onPageChange(currentPage - 1)
        }
        disabled={currentPage === 1}
        className="
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-xl
          border
          border-gray-300
          transition
          hover:border-[#006C49]
          hover:text-[#006C49]
          disabled:cursor-not-allowed
          disabled:opacity-40
        "
      >
        <ChevronLeft size={18} />
      </button>

      {/* Numbers */}
      <div className="flex items-center gap-2">

        {pages.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`flex h-11 w-11 items-center justify-center rounded-xl border text-sm font-medium transition ${
              currentPage === page
                ? "border-[#006C49] bg-[#006C49] text-white"
                : "border-gray-300 hover:border-[#006C49] hover:text-[#006C49]"
            }`}
          >
            {page}
          </button>
        ))}

      </div>

      {/* Next */}
      <button
        onClick={() =>
          currentPage < totalPages &&
          onPageChange(currentPage + 1)
        }
        disabled={currentPage === totalPages}
        className="
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-xl
          border
          border-gray-300
          transition
          hover:border-[#006C49]
          hover:text-[#006C49]
          disabled:cursor-not-allowed
          disabled:opacity-40
        "
      >
        <ChevronRight size={18} />
      </button>

    </nav>
  );
}