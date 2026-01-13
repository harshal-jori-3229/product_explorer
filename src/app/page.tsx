"use client";

import { useEffect, useState } from "react";
import { getAllProducts } from "@/lib/api";
import { Product } from "@/types/product";
import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import { getFavorites } from "@/lib/favorites";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [showFav, setShowFav] = useState(false);

  useEffect(() => {
    getAllProducts()
      .then(setProducts)
      .catch(() => setError("Something went wrong"))
      .finally(() => setLoading(false));
  }, []);

  const categories = Array.from(new Set(products.map((p) => p.category)));
  const favorites = getFavorites();

  const filtered = products.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category ? p.category === category : true;
    const matchFav = showFav ? favorites.includes(p.id) : true;

    return matchSearch && matchCategory && matchFav;
  });

  if (loading) return <p className="p-6">Loading products...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <main className="p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">🛒 Product Explorer</h1>

      <div className="flex flex-wrap gap-3 mb-6 items-center">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter categories={categories} selected={category} onChange={setCategory} />

        <button
          onClick={() => setShowFav(!showFav)}
          className="border px-3 py-2 rounded"
        >
          {showFav ? "Show All" : "Show Favorites"}
        </button>
      </div>

      {filtered.length === 0 && <p>No products found.</p>}

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </main>
  );
}
