"use client";

import { useEffect, useState } from "react";
import { isFavorite, toggleFavorite } from "@/lib/favorites";

export default function FavoriteButton({ productId }: { productId: number }) {
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    setFavorite(isFavorite(productId));
  }, [productId]);

  const handleClick = () => {
    toggleFavorite(productId);
    setFavorite(!favorite);
  };

  return (
    <button
      onClick={handleClick}
      className={`px-3 py-1 rounded text-sm ${
        favorite ? "bg-red-500 text-white" : "bg-gray-200"
      }`}
    >
      {favorite ? "❤️ Favorited" : "🤍 Favorite"}
    </button>
  );
}
