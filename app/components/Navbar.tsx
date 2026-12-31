"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";

const productCategories = [
  {
    id: "all-products",
    title: "All Products",
    tagline: "Explore our complete wholesale range",
    image: "/images/hero-fish.webp",
    desc: "Browse every Rose Brand collection—whole fish, block fish, frozen vegetables, and snacks.",
    subcategories: [],
  },
  {
    id: "whole-fish",
    title: "Whole Fish",
    tagline: "Wild caught & river sourced freshness",
    image: "/images/hero-fish.webp",
    desc: "Authentic whole freshwater catches—Hilsha (Ilish), Boal, Ayre, Rohu, and Katla.",
    subcategories: [],
  },
  {
    id: "block-fish",
    title: "Block Fish",
    tagline: "Blast-frozen cuts locked in freshness",
    image: "/images/offer-frozen-fish.jpg",
    desc: "Convenient hygienically packed frozen fish blocks in 250g, 500g, and vacuum packs.",
    subcategories: ["Block 250 grams", "Block fish 500 grams", "Vacuum pack"],
  },
  {
    id: "frozen-vegetables",
    title: "Frozen Vegetables",
    tagline: "Farm fresh flash-frozen vegetables",
    image: "/images/offer-frozen-vegetables.jpg",
    desc: "Pointed Gourd (Potol), Snake Gourd (Chichinga), Green Jackfruit, and Taro Root.",
    subcategories: [],
  },
  {
    id: "snacks",
    title: "Snacks",
    tagline: "Traditional flatbreads & savouries",
    image: "/images/offer-snacks.jpg",
    desc: "Multi-layered Porotas, Aloo Porota, Dal Puri, and crisp authentic Singaras.",
    subcategories: [],
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<number>(0);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openProductsMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setProductsOpen(true);
  };

  const scheduleCloseProductsMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      setProductsOpen(false);
    }, 220);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 120);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 w-full max-w-[100vw] z-50 transition-all duration-500 ease-in-out ${
          scrolled
            ? "bg-[#eef5e6]/95 backdrop-blur-md shadow-[0_4px_25px_rgba(0,0,0,0.12)] py-2 sm:py-2.5 border-b border-[#dbe8d2]"
            : "bg-[#b5e253] text-[#6a9415] py-3 sm:py-3.5 shadow-md border-b border-[#9ecb3c]"
        }`}
      >
        <div className="w-full max-w-full px-4 sm:px-8 lg:px-12 flex items-center justify-between transition-all duration-500">
          <Link
            href="/"
            className={`shrink-0 inline-flex items-center justify-center transition-all duration-500 hover:scale-105 ${
              scrolled
                ? "bg-transparent p-0"
                : "bg-white rounded-full px-4 py-1.5 shadow-sm"
            }`}
          >
            <img
              src="/images/rose-brand-logo-only.png"
              alt="The Rose Brand"
              className={`w-auto object-contain transition-all duration-500 ${
                scrolled ? "h-9 sm:h-10" : "h-7 sm:h-8"
              }`}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 sm:gap-7 lg:gap-8 text-[12px] lg:text-[13px] font-semibold uppercase tracking-wider transition-colors duration-500">
            {/* Home Link */}
            <Link
              href="/"
              className={`py-1 transition-colors duration-300 ${
                scrolled
                  ? "text-[#1e4620] hover:text-[#0f2810]"
                  : "text-[#6a9415]/90 hover:text-[#6a9415]"
              }`}
            >
              HOME
            </Link>

            {/* About Direct Link (no dropdown) */}
            <Link
              href="/about"
              className={`py-1 transition-colors duration-300 ${
                scrolled
                  ? "text-[#1e4620] hover:text-[#0f2810]"
                  : "text-[#6a9415]/90 hover:text-[#6a9415]"
              }`}
            >
              ABOUT
            </Link>

            {/* Products Mega-Menu Dropdown */}
            <div
              className="py-1"
              onMouseEnter={openProductsMenu}
              onMouseLeave={scheduleCloseProductsMenu}
            >
              <button
                type="button"
                onClick={() => (productsOpen ? setProductsOpen(false) : openProductsMenu())}
                className={`flex items-center gap-1 cursor-pointer py-1 font-semibold uppercase tracking-wider text-[12px] lg:text-[13px] transition-colors duration-300 ${
                  scrolled
                    ? "text-[#1e4620] hover:text-[#0f2810]"
                    : "text-[#6a9415]/90 hover:text-[#6a9415]"
                }`}
              >
                <span>PRODUCTS</span>
                <svg
                  className={`w-3.5 h-3.5 opacity-80 transition-transform duration-200 ${
                    productsOpen ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              <div
                className={`fixed left-0 right-0 top-[54px] sm:top-[60px] z-50 bg-[#faf8f4] text-[#222222] shadow-[0_25px_45px_rgba(0,0,0,0.22)] border-t border-[#e2dcd2] transition-all duration-300 ${
                  productsOpen
                    ? "opacity-100 pointer-events-auto translate-y-0"
                    : "opacity-0 pointer-events-none -translate-y-2"
                }`}
                onMouseEnter={openProductsMenu}
                onMouseLeave={scheduleCloseProductsMenu}
              >
                <div className="w-full max-w-[1360px] mx-auto px-6 sm:px-12 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-6 flex flex-col space-y-3">
                    <span className="text-[11px] font-bold tracking-[0.25em] text-[#7fae1c] uppercase mb-1">
                      OUR SPECIALTY COLLECTIONS
                    </span>

                    {productCategories.map((cat, idx) => {
                      const isActive = activeCategory === idx;
                      return (
                        <Link
                          key={cat.id}
                          href="/products"
                          onMouseEnter={() => setActiveCategory(idx)}
                          onClick={() => setProductsOpen(false)}
                          className={`group flex items-center justify-between p-4 rounded-2xl transition-all duration-300 cursor-pointer border ${
                            isActive
                              ? "bg-white shadow-md border-[#cfdeca] text-[#7fae1c] translate-x-2"
                              : "bg-transparent border-transparent hover:bg-white/60 text-[#444444]"
                          }`}
                        >
                          <div>
                            <h3
                              className={`font-display text-[17px] sm:text-[19px] font-extrabold uppercase tracking-wide transition-colors ${
                                isActive
                                  ? "text-[#7fae1c]"
                                  : "text-[#333333] group-hover:text-[#7fae1c]"
                              }`}
                            >
                              {cat.title}
                            </h3>
                            <p className="text-[13px] text-[#666666] mt-0.5 font-normal">
                              {cat.tagline}
                            </p>
                            {cat.subcategories.length > 0 && (
                              <div className="mt-2.5 flex flex-wrap gap-1.5">
                                {cat.subcategories.map((sub) => (
                                  <span
                                    key={sub}
                                    className="text-[12px] font-medium text-[#555555] bg-[#f1f6eb] border border-[#dce8cd] px-2.5 py-0.5 rounded-full"
                                  >
                                    {sub}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                          <span
                            className={`material-symbols-outlined text-[20px] transition-all duration-300 ${
                              isActive
                                ? "text-[#7fae1c] translate-x-1"
                                : "text-[#aaaaaa] group-hover:text-[#7fae1c] group-hover:translate-x-1"
                            }`}
                          >
                            arrow_forward
                          </span>
                        </Link>
                      );
                    })}
                  </div>

                  <div className="lg:col-span-6 w-full">
                    <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-3xl overflow-hidden shadow-lg border border-[#e2dcce] bg-white group">
                      <img
                        src={productCategories[activeCategory].image}
                        alt={productCategories[activeCategory].title}
                        className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
                      <div className="absolute bottom-5 left-6 right-6 text-white">
                        <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-[#6a9415] bg-[#b5e253] font-bold px-2.5 py-0.5 rounded-full mb-1.5 border border-white/20">
                          {productCategories[activeCategory].title}
                        </span>
                        <p className="text-[14px] sm:text-[15px] font-medium text-white/95 leading-snug">
                          {productCategories[activeCategory].desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Service Direct Link (no dropdown) */}
            <Link
              href="/#pillars"
              className={`hidden sm:inline-block py-1 transition-colors duration-300 ${
                scrolled
                  ? "text-[#1e4620] hover:text-[#0f2810]"
                  : "text-[#6a9415]/90 hover:text-[#6a9415]"
              }`}
            >
              SERVICES
            </Link>

            {/* Contact Direct Button (no dropdown) */}
            <Link
              href="/#wholesale-inquiry"
              className={`inline-flex items-center font-bold transition-all duration-300 ${
                scrolled
                  ? "border border-[#1e4620]/30 px-4 py-1.5 rounded-full text-[#1e4620] hover:bg-[#1e4620] hover:text-white"
                  : "border border-[#142d12]/30 px-4 py-1.5 rounded-full text-[#6a9415] hover:bg-[#142d12] hover:text-white"
              }`}
            >
              CONTACT
            </Link>
          </nav>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`lg:hidden shrink-0 flex items-center justify-center w-10 h-10 rounded-full transition-colors cursor-pointer ${
              scrolled
                ? "text-[#1e4620] hover:bg-[#1e4620]/10"
                : "text-[#1e4620] bg-white/90 hover:bg-white shadow-sm"
            }`}
          >
            {mobileMenuOpen ? (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#faf8f4] border-t border-[#dce4d3] shadow-xl px-6 py-5 flex flex-col gap-3 text-[14px] font-bold uppercase tracking-wider text-[#1e4620]">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-[#e8ede2] hover:text-[#6a9415] transition-colors"
            >
              HOME
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-[#e8ede2] hover:text-[#6a9415] transition-colors"
            >
              ABOUT
            </Link>
            <Link
              href="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-[#e8ede2] hover:text-[#6a9415] transition-colors"
            >
              PRODUCTS
            </Link>
            <Link
              href="/#pillars"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 border-b border-[#e8ede2] hover:text-[#6a9415] transition-colors"
            >
              SERVICES
            </Link>
            <Link
              href="/#wholesale-inquiry"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[#b5e253] text-[#1e4620] py-2.5 px-5 hover:bg-[#1e4620] hover:text-white transition-colors"
            >
              CONTACT
            </Link>
          </div>
        )}
      </header>

      {/* Spacer so content is not obscured by the fixed top navbar */}
      <div className="w-full h-14 md:h-16 bg-[#b5e253]" />
    </>
  );
}
