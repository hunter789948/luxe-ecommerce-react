import { useState } from "react";

export default function ProductGallery({ product }) {
  const images = [
    product.image1,
    product.image2,
    product.image3 || product.image1,
    product.image4 || product.image2,
  ];

  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className="flex flex-col-reverse gap-5 lg:flex-row items-start">

      {/* Thumbnails */}
      <div className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(image)}
            className={`flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-300 ${
              selectedImage === image
                ? "border-[#006C49]"
                : "border-gray-200 hover:border-gray-400"
            }`}
          >
            <img
              src={image}
              alt={`${product.name}-${index}`}
              className="h-16 w-16 object-cover sm:h-20 sm:w-20"
            />
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div className="group relative flex-1 overflow-hidden rounded-3xl bg-gray-100">

        <img
          src={selectedImage}
          alt={product.name}
          className="
            aspect-[4/5]
            w-full
            object-cover
            transition
            duration-500
            group-hover:scale-105
          "
        />

        {product.badge && (
          <span
            className="
              absolute
              left-4
              top-4
              rounded-full
              bg-[#006C49]
              px-3
              py-2
              text-[10px]
              font-semibold
              uppercase
              tracking-wider
              text-white
              shadow-lg
              sm:left-5
              sm:top-5
              sm:px-4
              sm:text-xs
            "
          >
            {product.badge}
          </span>
        )}
      </div>

    </div>
  );
}