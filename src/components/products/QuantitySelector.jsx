export default function QuantitySelector({
  quantity,
  setQuantity,
}) {
  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <h3 className="text-lg font-semibold">
        Quantity
      </h3>

      {/* Quantity Box */}
      <div className="flex w-fit items-center overflow-hidden rounded-xl border border-gray-300">

        <button
          type="button"
          onClick={decreaseQuantity}
          className="px-5 py-3 text-xl font-semibold transition hover:bg-gray-100"
        >
          −
        </button>

        <span className="min-w-14 border-x border-gray-300 px-4 py-3 text-center text-lg font-bold">
          {quantity}
        </span>

        <button
          type="button"
          onClick={increaseQuantity}
          className="px-5 py-3 text-xl font-semibold transition hover:bg-gray-100"
        >
          +
        </button>

      </div>
    </div>
  );
}