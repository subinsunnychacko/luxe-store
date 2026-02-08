"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { FiSearch, FiShoppingBag, FiPackage, FiMenu, FiX, FiShield, FiHome } from "react-icons/fi";
import AdminLoginModal from "./AdminLoginModal";

export default function Navbar() {
  const { cartCount } = useStore();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchParams.get("adminLogin") === "true") {
      setAdminModalOpen(true);
      window.history.replaceState({}, "", "/");
    }
  }, [searchParams]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) {
      searchRef.current.focus();
    }
  }, [searchOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || mobileMenuOpen
            ? "glass py-3 shadow-lg shadow-black/20"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* ====== DESKTOP LAYOUT ====== */}
          <div className="hidden md:flex items-center justify-between">
            {/* Left nav links */}
            <div className="flex items-center gap-8 flex-1">
              <Link
                href="/"
                className="text-sm font-medium tracking-wide text-white/60 hover:text-[var(--gold)] transition-colors duration-300 uppercase"
              >
                Home
              </Link>
              <Link
                href="/orders"
                className="text-sm font-medium tracking-wide text-white/60 hover:text-[var(--gold)] transition-colors duration-300 uppercase flex items-center gap-1.5"
              >
                <FiPackage size={14} />
                Orders
              </Link>
            </div>

            {/* Center brand */}
            <Link href="/" className="flex-shrink-0">
              <div className="flex flex-col items-center">
                <span className="font-display text-3xl text-gold-gradient tracking-wide">
                  LUXE
                </span>
                <span className="text-[9px] tracking-[0.4em] text-white/30 uppercase mt-[-2px]">
                  Store
                </span>
              </div>
            </Link>

            {/* Right actions */}
            <div className="flex items-center gap-5 flex-1 justify-end">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="text-white/60 hover:text-[var(--gold)] transition-colors duration-300 p-2"
                aria-label="Search"
              >
                <FiSearch size={18} />
              </button>

              <Link
                href="/cart"
                className="relative text-white/60 hover:text-[var(--gold)] transition-colors duration-300 p-2"
              >
                <FiShoppingBag size={18} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 flex items-center justify-center text-[10px] font-bold bg-[var(--gold)] text-black rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>

              <button
                onClick={() => setAdminModalOpen(true)}
                className="flex items-center gap-1.5 text-sm font-medium tracking-wide text-white/40 hover:text-[var(--gold)] transition-colors duration-300 uppercase p-2"
              >
                <FiShield size={14} />
                Admin
              </button>
            </div>
          </div>

          {/* Desktop Search bar dropdown */}
          <div
            className={`hidden md:block overflow-hidden transition-all duration-300 ease-in-out ${
              searchOpen ? "max-h-20 opacity-100 mt-4" : "max-h-0 opacity-0 mt-0"
            }`}
          >
            <form onSubmit={handleSearch} className="relative max-w-lg mx-auto">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={16} />
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, categories..."
                className="w-full pl-11 pr-4 py-3 text-sm bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-[var(--gold)] focus:outline-none transition-all duration-300"
                style={{ borderRadius: "2px" }}
              />
            </form>
          </div>

          {/* ====== MOBILE LAYOUT ====== */}
          <div className="flex md:hidden items-center justify-between">
            {/* Left: menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white/70 p-2 -ml-2"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>

            {/* Center: brand */}
            <Link href="/" className="flex-shrink-0">
              <div className="flex flex-col items-center">
                <span className="font-display text-2xl text-gold-gradient tracking-wide">
                  LUXE
                </span>
                <span className="text-[8px] tracking-[0.35em] text-white/30 uppercase mt-[-2px]">
                  Store
                </span>
              </div>
            </Link>

            {/* Right: search + cart */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => {
                  setSearchOpen(!searchOpen);
                  setMobileMenuOpen(false);
                }}
                className="text-white/60 p-2"
                aria-label="Search"
              >
                <FiSearch size={18} />
              </button>
              <Link href="/cart" className="relative text-white/60 p-2 -mr-2">
                <FiShoppingBag size={18} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 flex items-center justify-center text-[10px] font-bold bg-[var(--gold)] text-black rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Mobile Search bar */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
              searchOpen ? "max-h-20 opacity-100 mt-3" : "max-h-0 opacity-0 mt-0"
            }`}
          >
            <form onSubmit={handleSearch} className="relative">
              <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" size={15} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, categories..."
                className="w-full pl-10 pr-4 py-3 text-sm bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-[var(--gold)] focus:outline-none"
                style={{ borderRadius: "2px" }}
              />
            </form>
          </div>
        </div>
      </nav>

      {/* ====== MOBILE SLIDE-OUT MENU ====== */}
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Slide-in panel */}
      <div
        className={`fixed top-0 left-0 bottom-0 z-[55] w-[280px] max-w-[80vw] md:hidden transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ background: "#111111" }}
      >
        {/* Panel header */}
        <div className="flex items-center justify-between p-5 border-b border-white/5">
          <div className="flex flex-col">
            <span className="font-display text-xl text-gold-gradient tracking-wide">
              LUXE
            </span>
            <span className="text-[8px] tracking-[0.35em] text-white/30 uppercase mt-[-1px]">
              Store
            </span>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="text-white/40 hover:text-white transition-colors p-1"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Nav links */}
        <div className="p-4 space-y-1">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-4 py-3.5 text-sm font-medium text-white/70 hover:text-[var(--gold)] hover:bg-white/[0.03] transition-all rounded-sm"
          >
            <FiHome size={16} className="text-white/30" />
            Home
          </Link>
          <Link
            href="/cart"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-4 py-3.5 text-sm font-medium text-white/70 hover:text-[var(--gold)] hover:bg-white/[0.03] transition-all rounded-sm"
          >
            <FiShoppingBag size={16} className="text-white/30" />
            Cart
            {cartCount > 0 && (
              <span className="ml-auto text-[10px] font-bold bg-[var(--gold)]/15 text-[var(--gold)] px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
          <Link
            href="/orders"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-4 py-3.5 text-sm font-medium text-white/70 hover:text-[var(--gold)] hover:bg-white/[0.03] transition-all rounded-sm"
          >
            <FiPackage size={16} className="text-white/30" />
            Orders
          </Link>

          <div className="divider-gold my-4" />

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              setAdminModalOpen(true);
            }}
            className="flex items-center gap-3 w-full px-4 py-3.5 text-sm font-medium text-white/40 hover:text-[var(--gold)] hover:bg-white/[0.03] transition-all rounded-sm"
          >
            <FiShield size={16} className="text-white/20" />
            Admin Panel
          </button>
        </div>

        {/* Panel footer */}
        <div className="absolute bottom-0 left-0 right-0 p-5 border-t border-white/5">
          <p className="text-[10px] text-white/20 uppercase tracking-wider">
            Powered by CodSphere
          </p>
        </div>
      </div>

      {/* Admin Login Modal */}
      <AdminLoginModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
      />
    </>
  );
}
