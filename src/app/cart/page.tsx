"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/context/StoreContext";
import { toast } from "react-toastify";
import {
  FiMinus,
  FiPlus,
  FiTrash2,
  FiShoppingBag,
  FiArrowRight,
  FiArrowLeft,
} from "react-icons/fi";

export default function CartPage() {
  const { cart, products, updateCartQty, removeFromCart } = useStore();

  const cartItems = useMemo(() => {
    return cart
      .map((item) => ({
        ...item,
        product: products.find((p) => p.id === item.productId),
      }))
      .filter((item) => item.product);
  }, [cart, products]);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  );
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.13;
  const total = subtotal + shipping + tax;

  const handleRemove = (productId: string, name: string) => {
    removeFromCart(productId);
    toast.success(`${name} removed from cart`);
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-28 pb-16 page-enter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center py-20">
            <FiShoppingBag className="mx-auto text-white/10 mb-6" size={64} />
            <h2 className="font-display text-3xl text-white mb-3">Your Cart is Empty</h2>
            <p className="text-white/40 mb-8">Looks like you haven&apos;t added anything yet.</p>
            <Link href="/" className="btn-primary inline-flex items-center gap-2">
              <FiArrowLeft size={16} />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-16 page-enter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-3 mb-10">
          <FiShoppingBag className="text-[var(--gold)]" size={20} />
          <h1 className="font-display text-3xl text-white">Shopping Cart</h1>
          <span className="text-white/30 text-sm">({cartItems.length} items)</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.productId}
                className="card p-4 flex gap-4 animate-fade-in"
                style={{ borderRadius: "2px" }}
              >
                {/* Image */}
                <div className="relative w-24 h-24 flex-shrink-0 overflow-hidden bg-dark-700" style={{ borderRadius: "2px" }}>
                  <Image
                    src={item.product?.images[0] || "/placeholder.jpg"}
                    alt={item.product?.name || ""}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <Link href={`/product/${item.productId}`}>
                        <h3 className="font-medium text-white/90 text-sm hover:text-[var(--gold)] transition-colors truncate">
                          {item.product?.name}
                        </h3>
                      </Link>
                      <p className="text-white/30 text-xs mt-1">{item.product?.category}</p>
                    </div>
                    <span className="font-display text-lg text-[var(--gold)] flex-shrink-0">
                      ${((item.product?.price || 0) * item.quantity).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    {/* Quantity controls */}
                    <div className="flex items-center border border-white/10" style={{ borderRadius: "2px" }}>
                      <button
                        onClick={() => updateCartQty(item.productId, item.quantity - 1)}
                        className="px-3 py-1.5 text-white/60 hover:text-white transition-colors"
                      >
                        <FiMinus size={12} />
                      </button>
                      <span className="px-4 py-1.5 text-xs font-semibold text-white border-x border-white/10 min-w-[40px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateCartQty(
                            item.productId,
                            Math.min(item.product?.stock || 99, item.quantity + 1)
                          )
                        }
                        className="px-3 py-1.5 text-white/60 hover:text-white transition-colors"
                      >
                        <FiPlus size={12} />
                      </button>
                    </div>

                    <button
                      onClick={() =>
                        handleRemove(item.productId, item.product?.name || "Product")
                      }
                      className="text-white/30 hover:text-red-400 transition-colors p-1"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div>
            <div className="card p-6 sticky top-28" style={{ borderRadius: "2px" }}>
              <h3 className="font-display text-xl text-white mb-6">Order Summary</h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-white/50">
                  <span>Subtotal</span>
                  <span>${subtotal.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-white/50">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-white/50">
                  <span>Tax (13%)</span>
                  <span>${tax.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
                </div>
              </div>

              <div className="divider-gold my-5" />

              <div className="flex justify-between items-center mb-6">
                <span className="text-sm font-semibold text-white/70 uppercase tracking-wider">
                  Total
                </span>
                <span className="font-display text-2xl text-[var(--gold)]">
                  ${total.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </span>
              </div>

              {shipping === 0 && (
                <p className="text-emerald-400/70 text-xs mb-5 text-center bg-emerald-400/5 py-2 px-3" style={{ borderRadius: "2px" }}>
                  ✓ You qualify for free shipping!
                </p>
              )}

              <Link
                href="/checkout"
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                Proceed to Checkout
                <FiArrowRight size={16} />
              </Link>

              <Link
                href="/"
                className="block text-center text-white/40 hover:text-[var(--gold)] text-sm mt-4 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
