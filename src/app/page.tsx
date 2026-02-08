"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import Carousel from "@/components/Carousel";
import ProductCard from "@/components/ProductCard";
import { getCategories } from "@/lib/storage";
import { FiGrid, FiPackage } from "react-icons/fi";

function HomeContent() {
  const { products, search, filterByCategory } = useStore();
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const categories = ["All", ...getCategories()];

  const filteredProducts = useMemo(() => {
    if (searchQuery) {
      return search(searchQuery);
    }
    if (selectedCategory !== "All") {
      return filterByCategory(selectedCategory);
    }
    return products;
  }, [products, searchQuery, selectedCategory, search, filterByCategory]);

  return (
    <div className="page-enter">
      {/* Hero Carousel */}
      {!searchQuery && <Carousel />}

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Search results header */}
        {searchQuery && (
          <div className="pt-28 pb-6">
            <p className="text-white/40 text-sm">Search results for</p>
            <h2 className="font-display text-3xl text-white mt-1">
              &ldquo;{searchQuery}&rdquo;
            </h2>
            <p className="text-white/40 text-sm mt-2">
              {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} found
            </p>
          </div>
        )}

        {/* Browse by Category */}
        <section className={searchQuery ? "pt-4" : "pt-16"} id="products">
          <div className="flex items-center gap-3 mb-8">
            <FiGrid className="text-[var(--gold)]" size={18} />
            <h2 className="font-display text-2xl text-white">Browse by Category</h2>
          </div>

          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`category-pill ${selectedCategory === cat ? "active" : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Products Grid */}
        <section className="pb-16">
          <div className="flex items-center gap-3 mb-8">
            <FiPackage className="text-[var(--gold)]" size={18} />
            <h2 className="font-display text-2xl text-white">
              {selectedCategory === "All" ? "All Products" : selectedCategory}
            </h2>
            <span className="text-white/30 text-sm ml-2">({filteredProducts.length})</span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-white/20 text-6xl mb-4">∅</div>
              <p className="text-white/40 text-lg">No products found</p>
              <p className="text-white/25 text-sm mt-2">
                Try adjusting your search or category filter
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <HomeContent />
    </Suspense>
  );
}
