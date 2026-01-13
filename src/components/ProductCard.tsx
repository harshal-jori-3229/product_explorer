"use client";

import { Product } from "@/types/product";
import Link from "next/link";
import FavoriteButton from "./FavoriteButton";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  return (
    <div className="border rounded-xl p-4 shadow-sm hover:shadow-md transition bg-white">
      <Link href={`/products/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="h-40 w-full object-contain mb-3"
        />

        <h2 className="font-semibold line-clamp-2">{product.title}</h2>
        <p className="text-sm text-gray-500">{product.category}</p>
        <p className="font-bold mt-1">₹ {product.price}</p>
      </Link>

      <div className="mt-2">
        <FavoriteButton productId={product.id} />
      </div>
    </div>
  );
}
