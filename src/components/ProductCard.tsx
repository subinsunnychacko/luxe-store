"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/storage";
import { FiArrowRight } from "react-icons/fi";

interface Props {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: Props) {
  return (
    <Link href={`/product/${product.id}`}>
      <div
        className="card group cursor-pointer overflow-hidden"
        style={{
          animationDelay: `${index * 80}ms`,
          animation: "slide-up 0.5s ease-out backwards",
        }}
      >
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-dark-700">
          <Image
            src={product.images[0] || "/placeholder.jpg"}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Category badge */}
          <div className="absolute top-3 left-3">
            <span className="badge text-[10px]">{product.category}</span>
          </div>

          {/* View button on hover */}
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-400">
            <div className="w-10 h-10 rounded-full bg-[var(--gold)] flex items-center justify-center">
              <FiArrowRight className="text-black" size={16} />
            </div>
          </div>

          {/* Stock indicator */}
          {product.stock <= 5 && product.stock > 0 && (
            <div className="absolute top-3 right-3">
              <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 bg-red-500/20 text-red-400 border border-red-500/20" style={{ borderRadius: "2px" }}>
                Low Stock
              </span>
            </div>
          )}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-sm font-semibold uppercase tracking-wider text-white/80">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="font-medium text-white/90 text-sm leading-snug line-clamp-1 group-hover:text-[var(--gold)] transition-colors duration-300">
            {product.name}
          </h3>
          <p className="text-white/40 text-xs mt-1.5 line-clamp-1">
            {product.description}
          </p>
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
            <span className="font-display text-lg text-[var(--gold)]">
              ${product.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-white/30">
              {product.stock > 0 ? `${product.stock} in stock` : "Sold out"}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
