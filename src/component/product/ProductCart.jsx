import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../hook/useCart';

const FALLBACK_IMAGE =
  "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Crect%20fill%3D%22%23f3f4f6%22%20width%3D%22400%22%20height%3D%22400%22%2F%3E%3Ctext%20fill%3D%22%239ca3af%22%20font-family%3D%22sans-serif%22%20font-size%3D%2220%22%20font-weight%3D%22bold%22%20x%3D%2250%25%22%20y%3D%2250%25%22%20text-anchor%3D%22middle%22%20dy%3D%22.3em%22%3ENo%20Image%20Available%3C%2Ftext%3E%3C%2Fsvg%3E";

function ProductCart({ product }) {
  const { addItem } = useCart();
  const [isLiked, setIsLiked] = useState(false);

  // 1. Calculate values safely
  const productId = product.id || product._id;
  const initialImage = product.img || product.image || FALLBACK_IMAGE;

  const [imageSrc, setImageSrc] = useState(initialImage);
  useEffect(() => {
    setImageSrc(initialImage);
  }, [product]);

  const price = product.price || 0;
  const originalPrice =
    product.originalPrice ||
    product.oldPrice ||
    (product.discount ? Math.round(price * 1.25) : null);
  const discountPercent = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : null;

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked((prev) => !prev);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (addItem) addItem(product);
  };

  return (

    <Link
      to={`/product/${productId}`}
      className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-1 "
    >
      <div className="relative aspect-square w-full overflow-hidden bg-gray-100/80">
        <img
          src={imageSrc}
          alt={product.title || product.name || "Product image"}
          loading="lazy"
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {(product.isFeatured || product.onSale) && (
            <span className="px-2.5 py-1 bg-amber-900/90 text-amber-200 backdrop-blur-md font-bold text-[10px] uppercase rounded-lg shadow-sm tracking-wider">
              Featured
            </span>
          )}
          {discountPercent && discountPercent > 0 && (
            <span className="px-2.5 py-1 bg-rose-600 text-white font-extrabold text-[10px] rounded-lg shadow-sm">
              -{discountPercent}%
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={handleLike}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 backdrop-blur-md text-gray-600 hover:text-rose-500 hover:bg-white shadow-md transition"
        >
          <svg
            className={`w-4 h-4 ${isLiked ? "fill-rose-500 text-rose-500" : "fill-none"}`}
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>


        <div className="absolute inset-x-0 bottom-3 px-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <button
            onClick={handleAddToCart}
            className="w-full py-2.5 bg-amber-900/90 hover:bg-amber-950 text-white font-bold text-xs rounded-xl backdrop-blur-md shadow-lg transition flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            Quick Add
          </button>
        </div>
      </div>


      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center gap-1 text-amber-500 text-xs font-semibold mb-1">
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span>{product.rating || "4.8"}</span>
            <span className="text-gray-400 font-normal">
              ({product.reviewsCount || "24"})
            </span>
          </div>

          <h3 className="font-bold text-gray-900 text-sm sm:text-base line-clamp-1 group-hover:text-amber-900 transition-colors">
            {product.title || product.name || "Untitled Product"}
          </h3>

          <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">
            {product.category || "General"}
          </p>
        </div>

        <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base sm:text-lg font-black text-gray-900">
              ${price.toFixed(2)}
            </span>
            {originalPrice && (
              <span className="text-xs text-gray-400 line-through">
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className="p-2 rounded-xl bg-amber-50 text-amber-900 hover:bg-amber-900 hover:text-white transition-colors duration-200"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
    </Link>
  );
}

export default ProductCart;