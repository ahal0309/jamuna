"use client";

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { PRODUCT_CATEGORIES, PRODUCTS } from "../data/products";

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f4] text-[#222222] font-sans">
      <Navbar />

      {/* Compact Hero Section */}
      <section className="relative w-full h-[240px] sm:h-[290px] overflow-hidden flex items-center">
        <img
          src="/images/hero-fish.webp"
          alt="The Rose Brand Products"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1e4620]/85 via-[#1e4620]/65 to-black/35" />
        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
          <h1 className="font-display text-[38px] sm:text-[50px] font-extrabold text-white tracking-tight leading-tight">
            Our Products
          </h1>
          <p className="mt-2 text-[17px] sm:text-[20px] italic text-[#b5e253] font-medium">
            Explore our complete range of authentic Rose Brand collections.
          </p>
        </div>
      </section>

      {/* Main Catalog */}
      <main className="flex-1 w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16">
        {/* Top-Level Category Filter Tabs */}
        {(() => {
          const BLOCK_FISH_IDS = [
            "frozen-fish-500g",
            "frozen-fish-250g",
            "fish-egg-200g",
            "horina-golda",
            "dry-fish-150g",
            "bhorta-200g",
          ];
          const wholeFishCount = PRODUCTS.filter((p) => p.categoryId === "whole-fish").length;
          const blockFishCount = PRODUCTS.filter((p) => BLOCK_FISH_IDS.includes(p.categoryId)).length;
          const specialtyCount = PRODUCTS.filter((p) => p.categoryId === "specialty").length;

          const topTabs = [
            { id: "all", label: "All Products", count: PRODUCTS.length },
            { id: "whole-fish", label: "Whole Fish", count: wholeFishCount },
            { id: "block-fish", label: "Block Fish", count: blockFishCount },
            { id: "specialty", label: "Specialty Products", count: specialtyCount },
          ];

          const visibleCategories =
            selectedCategory === "all"
              ? PRODUCT_CATEGORIES
              : selectedCategory === "block-fish"
              ? PRODUCT_CATEGORIES.filter((c) => BLOCK_FISH_IDS.includes(c.id))
              : PRODUCT_CATEGORIES.filter((c) => c.id === selectedCategory);

          return (
            <>
              <div className="flex flex-nowrap overflow-x-auto gap-2 mb-10 pb-2 -mx-6 px-6 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible sm:mb-12">
                {topTabs.map((tab) => {
                  const isActive = selectedCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSelectedCategory(tab.id)}
                      className={`shrink-0 whitespace-nowrap px-5 py-2 rounded-full text-[12px] font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                        isActive
                          ? "bg-[#1e4620] text-white border-[#1e4620] shadow-sm"
                          : "bg-white text-[#3c5637] border-[#dce4d3] hover:border-[#6a9415] hover:text-[#1e4620]"
                      }`}
                    >
                      {tab.label} ({tab.count})
                    </button>
                  );
                })}
              </div>

              {/* Categorized Compact Product Sections */}
              <div className="space-y-14">
                {visibleCategories.map((cat) => {
                  const items = PRODUCTS.filter((p) => p.categoryId === cat.id);
                  return (
                    <section key={cat.id}>
                      <h2 className="font-display text-[22px] sm:text-[24px] font-bold text-[#1e4620] mb-5">
                        {cat.label}
                      </h2>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {items.map((product) => (
                          <div
                            key={product.image}
                            className="group bg-white rounded-xl border border-[#e6e9e1] hover:border-[#b5e253] shadow-[0_2px_8px_rgba(30,70,32,0.03)] hover:shadow-[0_8px_20px_rgba(30,70,32,0.09)] transition-all duration-200 p-4 flex flex-col items-center text-center"
                          >
                            <div className="w-full h-32 sm:h-36 flex items-center justify-center mb-3 overflow-hidden">
                              <img
                                src={product.image}
                                alt={product.name}
                                loading="lazy"
                                className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-105"
                              />
                            </div>
                            <h3 className="text-[13px] font-medium text-[#1e4620] leading-snug line-clamp-2">
                              {product.name}
                            </h3>
                          </div>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            </>
          );
        })()}
      </main>

      {/* Full Green Footer Matching Home Page */}
      <footer className="relative overflow-hidden w-full bg-[#b5e253] text-white border-t border-[#9ecb3c]">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 bottom-2 text-center font-display font-black uppercase tracking-[0.08em] sm:tracking-[0.12em] leading-none text-[32px] sm:text-[84px] lg:text-[128px] text-[#1e4620]/[0.09] drop-shadow-[0_6px_14px_rgba(30,70,32,0.12)] whitespace-nowrap"
        >
          THE ROSE BRAND
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 pt-16 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 w-fit shadow-sm">
                <img
                  src="/images/rose-brand-logo-only.png"
                  alt="The Rose Brand Logo"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <p className="text-[16px] text-white/95 leading-relaxed font-medium">
                Wholesale food import, commercial supply-chain logistics, and premium ethnic staples distributed with certified quality across North America.
              </p>
              <span className="text-[15px] font-bold text-white drop-shadow-xs">
                Quality You Trust. Products You Love.
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-display font-bold text-[22px] text-white">
                Quick Links
              </span>
              <ul className="flex flex-col gap-2.5 text-[16px]">
                <li><a href="/" className="text-white/90 hover:text-white hover:underline transition-colors">Home</a></li>
                <li><a href="/about" className="text-white/90 hover:text-white hover:underline transition-colors">About Us</a></li>
                <li><a href="/products" className="text-white/90 hover:text-white hover:underline transition-colors">All Products</a></li>
                <li><a href="/#pillars" className="text-white/90 hover:text-white hover:underline transition-colors">Why Partner With Us</a></li>
                <li><a href="/#wholesale-inquiry" className="text-white/90 hover:text-white hover:underline transition-colors">Wholesale Inquiry</a></li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-display font-bold text-[22px] text-white">
                Product Categories
              </span>
              <ul className="flex flex-col gap-2.5 text-[16px]">
                <li><a href="/products" className="text-white/90 hover:text-white hover:underline transition-colors">Frozen Fish 500g</a></li>
                <li><a href="/products" className="text-white/90 hover:text-white hover:underline transition-colors">Frozen Fish 250g</a></li>
                <li><a href="/products" className="text-white/90 hover:text-white hover:underline transition-colors">Fish Egg 200g</a></li>
                <li><a href="/products" className="text-white/90 hover:text-white hover:underline transition-colors">Horina &amp; Golda Shrimp</a></li>
                <li><a href="/products" className="text-white/90 hover:text-white hover:underline transition-colors">Dry Fish 150g</a></li>
                <li><a href="/products" className="text-white/90 hover:text-white hover:underline transition-colors">Bhorta 200g</a></li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-display font-bold text-[22px] text-white">
                Corporate Headquarters
              </span>
              <address className="not-italic text-[16px] text-white/95 flex flex-col gap-2.5 font-medium">
                <p>
                  Unit 42 760 Birchmount Road,
                  <br />
                  Scarborough, ON
                  <br />
                  M1K 5H8
                </p>
                <p>Phone: +1 (416) 418-5957</p>
                <p>Email: info@jamunafoods.com</p>
                <div className="mt-2 inline-flex items-center gap-2 bg-white/20 backdrop-blur-xs px-3.5 py-1.5 rounded-full w-fit border border-white/30">
                  <span className="text-[13px] font-bold text-white">
                    HACCP &amp; Cold Chain Certified
                  </span>
                </div>
              </address>
            </div>
          </div>

          <div className="mt-14 pt-6 border-t border-white/25 flex flex-col sm:flex-row items-center justify-end gap-4 text-white/90 text-[14px] font-medium">
            <div>Strictly Wholesale Inquiries Only. No Retail Ordering.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
