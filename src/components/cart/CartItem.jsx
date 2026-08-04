import { Minus, Plus, Trash2 } from "lucide-react";

export default function CartItem({
  item,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-6">

      {/* Top */}
      <div className="flex gap-4 sm:gap-6">

        {/* Image */}
        <div className="h-32 w-28 flex-shrink-0 overflow-hidden rounded-xl bg-gray-100 sm:h-40 sm:w-32">
          <img
            src={item.image1}
            alt={item.name}
            className="h-full w-full object-cover transition duration-500 hover:scale-105"
          />
        </div>

        {/* Details */}
        <div className="flex flex-1 flex-col">

          {/* Name + Delete */}
          <div className="flex items-start justify-between gap-3">

            <div>
              <h2 className="text-xl font-semibold sm:text-2xl">
                {item.name}
              </h2>

              <p className="mt-1 text-xs uppercase tracking-[0.25em] text-gray-500 sm:text-sm">
                {item.subtitle}
              </p>

              {item.size && (
                <p className="mt-3 text-sm text-gray-500">
                  Size:
                  <span className="ml-2 font-medium">
                    {item.size}
                  </span>
                </p>
              )}

              {item.color && (
                <p className="text-sm text-gray-500">
                  Color:
                  <span className="ml-2 font-medium">
                    {item.color}
                  </span>
                </p>
              )}

            </div>

            <button
              onClick={() =>
                removeFromCart(
                  item.id,
                  item.size,
                  item.color
                )
              }
              className="text-red-500 transition hover:text-red-700"
            >
              <Trash2 size={20} />
            </button>

          </div>

          {/* Price */}
          <h3 className="mt-4 text-2xl font-bold text-[#006C49] sm:text-3xl">
            ${item.price}
          </h3>

        </div>

      </div>

      {/* Bottom */}
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        {/* Quantity */}
        <div className="flex w-full items-center justify-center overflow-hidden rounded-full border sm:w-auto">

          <button
            onClick={() =>
              decreaseQuantity(
                item.id,
                item.size,
                item.color
              )
            }
            className="px-5 py-3 transition hover:bg-gray-100"
          >
            <Minus size={18} />
          </button>

          <span className="px-6 font-semibold">
            {item.quantity}
          </span>

          <button
            onClick={() =>
              increaseQuantity(
                item.id,
                item.size,
                item.color
              )
            }
            className="px-5 py-3 transition hover:bg-gray-100"
          >
            <Plus size={18} />
          </button>

        </div>

        {/* Total */}
        <h2 className="text-center text-3xl font-bold sm:text-right">
          ${(item.price * item.quantity).toFixed(2)}
        </h2>

      </div>

    </div>
  );
}