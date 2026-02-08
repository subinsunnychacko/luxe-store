"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { useStore } from "@/context/StoreContext";
import { Product } from "@/lib/storage";
import { toast } from "react-toastify";
import {
  FiShoppingBag,
  FiMinus,
  FiPlus,
  FiArrowLeft,
  FiPackage,
  FiTruck,
  FiShield,
  FiRefreshCw,
} from "react-icons/fi";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { getProductById, addToCart, products } = useStore();
  const [product, setProduct] = useState<Product | undefined>();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (products.length > 0) {
      const found = getProductById(params.id as string);
      setProduct(found);
    }
  }, [params.id, products, getProductById]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-[var(--gold)]/20 border-t-[var(--gold)] rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white/40">Loading product...</p>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (product.stock === 0) {
      toast.error("This product is out of stock");
      return;
    }
    addToCart(product.id, quantity);
    toast.success(`${product.name} added to cart!`);
    setQuantity(1);
  };

  return (
    <div className="pt-24 pb-16 page-enter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Back button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-white/40 hover:text-[var(--gold)] transition-colors mb-8 text-sm"
        >
          <FiArrowLeft size={16} />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            {/* Main image */}
            <div className="relative aspect-square overflow-hidden bg-dark-700 mb-4" style={{ borderRadius: "2px" }}>
              <Image
                src={product.images[selectedImage] || "/placeholder.jpg"}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`gallery-thumb ${i === selectedImage ? "active" : ""}`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} ${i + 1}`}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <span className="badge mb-4 self-start">{product.category}</span>
            <h1 className="font-display text-3xl md:text-4xl text-white mb-4 leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <span className="font-display text-3xl text-[var(--gold)]">
                ${product.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </span>
              {product.stock > 0 ? (
                <span className="text-xs uppercase tracking-wider text-emerald-400/70 bg-emerald-400/10 px-3 py-1" style={{ borderRadius: "2px" }}>
                  In Stock ({product.stock})
                </span>
              ) : (
                <span className="text-xs uppercase tracking-wider text-red-400/70 bg-red-400/10 px-3 py-1" style={{ borderRadius: "2px" }}>
                  Out of Stock
                </span>
              )}
            </div>

            <div className="divider-gold mb-6" />

            <p className="text-white/50 leading-relaxed text-[15px] mb-8">
              {product.description}
            </p>

            {/* Quantity selector & Add to Cart */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
              <div className="flex items-center border border-white/10 self-start" style={{ borderRadius: "2px" }}>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 text-white/60 hover:text-white transition-colors"
                >
                  <FiMinus size={14} />
                </button>
                <span className="px-6 py-3 text-sm font-semibold text-white min-w-[50px] text-center border-x border-white/10">
                  {quantity}
                </span>
                <button
                  onClick={() =>
                    setQuantity(Math.min(product.stock, quantity + 1))
                  }
                  className="px-4 py-3 text-white/60 hover:text-white transition-colors"
                >
                  <FiPlus size={14} />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="btn-primary flex items-center justify-center gap-2 flex-1 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <FiShoppingBag size={16} />
                Add to Cart — $
                {(product.price * quantity).toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                })}
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mt-auto">
              {[
                { icon: FiTruck, label: "Free Shipping", sub: "On orders over $100" },
                { icon: FiShield, label: "Secure Checkout", sub: "256-bit SSL encryption" },
                { icon: FiRefreshCw, label: "Easy Returns", sub: "30-day return policy" },
                { icon: FiPackage, label: "Quality Assured", sub: "Handpicked products" },
              ].map((feat) => (
                <div
                  key={feat.label}
                  className="flex items-start gap-3 p-3 bg-white/[0.02] border border-white/[0.04]"
                  style={{ borderRadius: "2px" }}
                >
                  <feat.icon className="text-[var(--gold)] mt-0.5 flex-shrink-0" size={16} />
                  <div>
                    <p className="text-xs font-semibold text-white/70">{feat.label}</p>
                    <p className="text-[11px] text-white/30 mt-0.5">{feat.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
