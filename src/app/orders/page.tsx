"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/context/StoreContext";
import { FiPackage, FiArrowLeft, FiCalendar } from "react-icons/fi";

export default function OrdersPage() {
  const { orders } = useStore();

  return (
    <div className="min-h-screen pt-28 pb-16 page-enter">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-3 mb-10">
          <FiPackage className="text-[var(--gold)]" size={20} />
          <h1 className="font-display text-3xl text-white">My Orders</h1>
          <span className="text-white/30 text-sm">({orders.length})</span>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-20">
            <FiPackage className="mx-auto text-white/10 mb-6" size={64} />
            <h2 className="font-display text-2xl text-white mb-3">No Orders Yet</h2>
            <p className="text-white/40 mb-8">Your completed orders will appear here.</p>
            <Link href="/" className="btn-primary inline-flex items-center gap-2">
              <FiArrowLeft size={16} />
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="card p-6 animate-fade-in"
                style={{ borderRadius: "2px" }}
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                  <div>
                    <p className="text-[var(--gold)] font-semibold text-sm tracking-wider">
                      {order.id}
                    </p>
                    <div className="flex items-center gap-2 mt-1 text-white/40 text-xs">
                      <FiCalendar size={12} />
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="badge text-[10px]">
                      {order.status}
                    </span>
                    <span className="font-display text-xl text-[var(--gold)]">
                      ${order.total.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>

                <div className="divider-gold mb-5" />

                {/* Items */}
                <div className="space-y-3">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      <div className="relative w-12 h-12 flex-shrink-0 overflow-hidden bg-dark-700" style={{ borderRadius: "2px" }}>
                        <Image
                          src={item.product?.images?.[0] || "/placeholder.jpg"}
                          alt={item.product?.name || "Product"}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-white/80 truncate">
                          {item.product?.name || "Product"}
                        </p>
                        <p className="text-xs text-white/30 mt-0.5">
                          Qty: {item.quantity} × $
                          {(item.product?.price || 0).toFixed(2)}
                        </p>
                      </div>
                      <span className="text-sm text-white/50">
                        ${((item.product?.price || 0) * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Shipping details */}
                <div className="mt-5 pt-4 border-t border-white/5">
                  <p className="text-xs text-white/30 uppercase tracking-wider mb-2">
                    Ships to
                  </p>
                  <p className="text-sm text-white/60">
                    {order.customer.fullName} — {order.customer.address},{" "}
                    {order.customer.city}, {order.customer.state}{" "}
                    {order.customer.zip}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
