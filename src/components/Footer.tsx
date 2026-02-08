"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <span className="font-display text-3xl text-gold-gradient">LUXE</span>
            <p className="text-white/40 text-sm mt-3 max-w-sm leading-relaxed">
              Premium products curated for those who appreciate quality,
              craftsmanship, and timeless design.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60 mb-4">
              Navigation
            </h4>
            <div className="space-y-3">
              <Link href="/" className="block text-sm text-white/40 hover:text-[var(--gold)] transition-colors">
                Home
              </Link>
              <Link href="/cart" className="block text-sm text-white/40 hover:text-[var(--gold)] transition-colors">
                Cart
              </Link>
              <Link href="/orders" className="block text-sm text-white/40 hover:text-[var(--gold)] transition-colors">
                Orders
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60 mb-4">
              Contact
            </h4>
            <div className="space-y-3 text-sm text-white/40">
              <p>hello@luxestore.com</p>
              <p>+1 (555) 000-0000</p>
              <p>Vancouver, BC, Canada</p>
            </div>
          </div>
        </div>

        <div className="divider-gold mt-12 mb-6" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} LUXE Store. All rights reserved.
          </p>
          <p className="text-white/20 text-xs">
            Built with Next.js • Powered by CodSphere
          </p>
        </div>
      </div>
    </footer>
  );
}
