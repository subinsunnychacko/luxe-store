"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useStore } from "@/context/StoreContext";
import { toast } from "react-toastify";
import OrderConfirmation from "@/components/OrderConfirmation";
import { FiCreditCard, FiArrowLeft } from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";

interface CheckoutForm {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, products, placeOrder } = useStore();
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutForm>();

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

  if (cart.length === 0 && !confirmedOrderId) {
    return (
      <div className="min-h-screen pt-28 pb-16 page-enter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center py-20">
          <h2 className="font-display text-3xl text-white mb-3">Nothing to Checkout</h2>
          <p className="text-white/40 mb-8">Add some items to your cart first.</p>
          <Link href="/" className="btn-primary inline-flex items-center gap-2">
            <FiArrowLeft size={16} />
            Go Shopping
          </Link>
        </div>
      </div>
    );
  }

  const onSubmit = (data: CheckoutForm) => {
    const order = placeOrder(data);
    setConfirmedOrderId(order.id);
    toast.success("Order placed successfully!");
  };

  if (confirmedOrderId) {
    return (
      <OrderConfirmation
        orderId={confirmedOrderId}
        onDone={() => router.push("/")}
      />
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-16 page-enter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Back */}
        <Link
          href="/cart"
          className="flex items-center gap-2 text-white/40 hover:text-[var(--gold)] transition-colors mb-8 text-sm"
        >
          <FiArrowLeft size={16} />
          Back to Cart
        </Link>

        <div className="flex items-center gap-3 mb-10">
          <FiCreditCard className="text-[var(--gold)]" size={20} />
          <h1 className="font-display text-3xl text-white">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="card p-6 space-y-6"
              style={{ borderRadius: "2px" }}
            >
              <h3 className="font-display text-lg text-white mb-2">Shipping Information</h3>

              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                  Full Name *
                </label>
                <input
                  {...register("fullName", { required: "Full name is required" })}
                  className="input-field"
                  placeholder="John Doe"
                />
                {errors.fullName && (
                  <p className="text-red-400 text-xs mt-1">{errors.fullName.message}</p>
                )}
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address",
                      },
                    })}
                    className="input-field"
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    {...register("phone", { required: "Phone is required" })}
                    className="input-field"
                    placeholder="+1 (555) 000-0000"
                  />
                  {errors.phone && (
                    <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>
                  )}
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                  Address *
                </label>
                <input
                  {...register("address", { required: "Address is required" })}
                  className="input-field"
                  placeholder="123 Main Street, Apt 4B"
                />
                {errors.address && (
                  <p className="text-red-400 text-xs mt-1">{errors.address.message}</p>
                )}
              </div>

              {/* City, State, Zip */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                    City *
                  </label>
                  <input
                    {...register("city", { required: "City is required" })}
                    className="input-field"
                    placeholder="Vancouver"
                  />
                  {errors.city && (
                    <p className="text-red-400 text-xs mt-1">{errors.city.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                    State/Province *
                  </label>
                  <input
                    {...register("state", { required: "State is required" })}
                    className="input-field"
                    placeholder="BC"
                  />
                  {errors.state && (
                    <p className="text-red-400 text-xs mt-1">{errors.state.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                    ZIP/Postal Code *
                  </label>
                  <input
                    {...register("zip", { required: "ZIP code is required" })}
                    className="input-field"
                    placeholder="V6B 1A1"
                  />
                  {errors.zip && (
                    <p className="text-red-400 text-xs mt-1">{errors.zip.message}</p>
                  )}
                </div>
              </div>

              <div className="divider-gold" />

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full flex items-center justify-center gap-2 py-4"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                ) : (
                  <>
                    <FiCreditCard size={16} />
                    Place Order — ${total.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div>
            <div className="card p-6 sticky top-28" style={{ borderRadius: "2px" }}>
              <h3 className="font-display text-lg text-white mb-5">Order Summary</h3>

              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2">
                {cartItems.map((item) => (
                  <div key={item.productId} className="flex gap-3">
                    <div className="relative w-14 h-14 flex-shrink-0 overflow-hidden bg-dark-700" style={{ borderRadius: "2px" }}>
                      <Image
                        src={item.product?.images[0] || "/placeholder.jpg"}
                        alt={item.product?.name || ""}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                      <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-[var(--gold)] text-black text-[10px] font-bold rounded-full">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-white/70 truncate">{item.product?.name}</p>
                      <p className="text-xs text-white/30 mt-0.5">
                        ${((item.product?.price || 0) * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="divider-gold mb-4" />

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-white/50">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-white/50">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-white/50">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="divider-gold my-4" />

              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold uppercase tracking-wider text-white/60">
                  Total
                </span>
                <span className="font-display text-xl text-[var(--gold)]">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
