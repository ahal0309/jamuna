"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function HomePage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<number>(0);
  const [aboutScrollProgress, setAboutScrollProgress] = useState<number>(0);

  const productCategories = [
    {
      id: "fish",
      title: "FISH & SEAFOOD",
      tagline: "Wild caught & river sourced freshness",
      image: "/images/hero-fish.webp",
      desc: "Authentic Hilsha (Ilish), Boal, Ayre, Rohu, Katla, and freshwater river catches.",
    },
    {
      id: "vegetables",
      title: "FROZEN VEGETABLES",
      tagline: "Farm fresh flash-frozen vegetables",
      image: "/images/hero-fish.webp",
      desc: "Pointed Gourd (Potol), Snake Gourd (Chichinga), Green Jackfruit, and Taro Root.",
    },
    {
      id: "snacks",
      title: "SNACKS & BAKERY",
      tagline: "Traditional flatbreads & savouries",
      image: "/images/hero-fish.webp",
      desc: "Multi-layered Porotas, Aloo Porota, Dal Puri, and crisp authentic Singaras.",
    },
    {
      id: "sweets",
      title: "SWEETS & DAIRY",
      tagline: "Authentic festive confections",
      image: "/images/hero-fish.webp",
      desc: "Classic Gulab Jamun, spongy Bengali Rasgulla, Chomchom, and Saffron Rasmalai.",
    },
  ];

  const aboutWords = [
    "At", "Rose,", "our", "customers", "are", "at", "the", "heart", "of", "everything", "we", "do.",
    "Since", "2013,", "we", "have", "been", "importing", "quality", "food", "products", "and",
    "serving", "diverse", "communities", "across", "Canada.", "Our", "portfolio", "includes",
    "freshwater", "fish,", "frozen", "vegetables,", "snacks,", "and", "sweets,", "carefully",
    "selected", "to", "meet", "the", "needs", "and", "preferences", "of", "our", "customers.",
    "As", "we", "continue", "to", "grow,", "we", "look", "forward", "to", "expanding", "our",
    "range", "to", "include", "dry", "goods", "and", "more,", "while", "remaining", "committed",
    "to", "quality,", "consistency,", "and", "trust."
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Trigger floating navbar once scrolled past 120px
      if (window.scrollY > 120) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Compute scroll progress through the About Us section
      const aboutEl = document.getElementById("about");
      if (aboutEl) {
        const rect = aboutEl.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        // Start revealing when the section top reaches 25% down the screen,
        // and complete smoothly as the user scrolls through the section
        const scrollStart = windowHeight * 0.25;
        const scrollDistance = rect.height * 0.75;
        const progress = Math.max(0, Math.min(1, (scrollStart - rect.top) / scrollDistance));
        setAboutScrollProgress(progress);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="bg-[#eef5e6] min-h-screen flex flex-col font-sans text-on-surface antialiased selection:bg-[#204a1c] selection:text-white">
      {/* Single Fixed Responsive Header with Smooth Transition on Scroll */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${scrolled
            ? "bg-[#eef5e6]/95 backdrop-blur-md shadow-[0_4px_25px_rgba(0,0,0,0.12)] py-2 sm:py-2.5 border-b border-[#dbe8d2]"
            : "bg-[#b5e253] text-[#6a9415] py-3 sm:py-3.5 shadow-md border-b border-[#9ecb3c]"
          }`}
      >
        <div className="w-full px-4 sm:px-8 lg:px-12 flex items-center justify-between transition-all duration-500">
          {/* Logo container adapting smoothly between scroll states */}
          <Link
            href="/"
            className={`inline-flex items-center justify-center transition-all duration-500 hover:scale-105 ${scrolled
                ? "bg-transparent p-0"
                : "bg-white rounded-full px-4 py-1.5 shadow-sm"
              }`}
          >
            <img
              src="/images/rose-brand-logo-only.png"
              alt="The Rose Brand"
              className={`w-auto object-contain transition-all duration-500 ${scrolled ? "h-9 sm:h-10" : "h-7 sm:h-8"
                }`}
            />
          </Link>

          {/* Navigation Links with animated color and style transition */}
          <nav className="flex items-center gap-5 sm:gap-7 lg:gap-8 text-[12px] lg:text-[13px] font-semibold uppercase tracking-wider transition-colors duration-500">
            {/* About Dropdown */}
            <div className="relative group">
              <a
                href="#about"
                className={`flex items-center gap-1 py-1 transition-colors duration-300 ${scrolled
                    ? "text-[#1e4620] hover:text-[#0f2810]"
                    : "text-[#6a9415]/90 hover:text-[#6a9415]"
                  }`}
              >
                <span>ABOUT</span>
                <span className="material-symbols-outlined text-[15px] opacity-80 group-hover:rotate-180 transition-transform">
                  keyboard_arrow_down
                </span>
              </a>
              <div className="absolute left-0 top-full hidden group-hover:block pt-1.5 w-48 z-50">
                <div
                  className={`rounded-lg shadow-xl py-2 px-1 flex flex-col border transition-colors ${scrolled
                      ? "bg-white border-[#dbe8d2] text-[#1e4620]"
                      : "bg-[#b5e253] border-[#9ecb3c] text-[#6a9415]"
                    }`}
                >
                  <a
                    href="#about"
                    className="text-[12px] px-3 py-1.5 hover:bg-black/5 dark:hover:bg-white/20 rounded transition-colors"
                  >
                    Our Story
                  </a>
                  <a
                    href="#pillars"
                    className="text-[12px] px-3 py-1.5 hover:bg-black/5 dark:hover:bg-white/20 rounded transition-colors"
                  >
                    Values &amp; Quality
                  </a>
                </div>
              </div>
            </div>

            {/* Products Mega-Menu Dropdown */}
            <div
              className="py-1"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setProductsOpen((prev) => !prev)}
                className={`flex items-center gap-1 cursor-pointer py-1 font-semibold uppercase tracking-wider text-[12px] lg:text-[13px] transition-colors duration-300 ${scrolled
                    ? "text-[#1e4620] hover:text-[#0f2810]"
                    : "text-[#6a9415]/90 hover:text-[#6a9415]"
                  }`}
              >
                <span>PRODUCTS</span>
                <span
                  className={`material-symbols-outlined text-[15px] opacity-80 transition-transform duration-200 ${productsOpen ? "rotate-180" : ""
                    }`}
                >
                  keyboard_arrow_down
                </span>
              </button>

              {/* Full-Width Mega Menu: Category Headings on Left, Image Preview on Right */}
              <div
                className={`fixed left-0 right-0 top-[54px] sm:top-[60px] z-50 bg-[#faf8f4] text-[#222222] shadow-[0_25px_45px_rgba(0,0,0,0.22)] border-t border-[#e2dcd2] transition-all duration-300 ${productsOpen
                    ? "opacity-100 pointer-events-auto translate-y-0"
                    : "opacity-0 pointer-events-none -translate-y-2"
                  }`}
                onMouseEnter={() => setProductsOpen(true)}
                onMouseLeave={() => setProductsOpen(false)}
              >
                <div className="w-full max-w-[1360px] mx-auto px-6 sm:px-12 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left Side: Category Headings (clean, bold list with interactive hover) */}
                  <div className="lg:col-span-6 flex flex-col space-y-3">
                    <span className="text-[11px] font-bold tracking-[0.25em] text-[#7fae1c] uppercase mb-1">
                      OUR SPECIALTY COLLECTIONS
                    </span>

                    {productCategories.map((cat, idx) => {
                      const isActive = activeCategory === idx;
                      return (
                        <a
                          key={cat.id}
                          href="#product-catalog"
                          onMouseEnter={() => setActiveCategory(idx)}
                          onClick={() => setProductsOpen(false)}
                          className={`group flex items-center justify-between p-4 rounded-2xl transition-all duration-300 cursor-pointer border ${isActive
                              ? "bg-white shadow-md border-[#cfdeca] text-[#7fae1c] translate-x-2"
                              : "bg-transparent border-transparent hover:bg-white/60 text-[#444444]"
                            }`}
                        >
                          <div>
                            <h3
                              className={`font-display text-[17px] sm:text-[19px] font-extrabold uppercase tracking-wide transition-colors ${isActive ? "text-[#7fae1c]" : "text-[#333333] group-hover:text-[#7fae1c]"
                                }`}
                            >
                              {cat.title}
                            </h3>
                            <p className="text-[13px] text-[#666666] mt-0.5 font-normal">
                              {cat.tagline}
                            </p>
                          </div>
                          <span
                            className={`material-symbols-outlined text-[20px] transition-all duration-300 ${isActive
                                ? "text-[#7fae1c] translate-x-1"
                                : "text-[#aaaaaa] group-hover:text-[#7fae1c] group-hover:translate-x-1"
                              }`}
                          >
                            arrow_forward
                          </span>
                        </a>
                      );
                    })}
                  </div>

                  {/* Right Side: Image Preview & Description */}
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

            {/* Sustainability Dropdown */}
            <div className="relative group hidden sm:block">
              <a
                href="#pillars"
                className={`flex items-center gap-1 py-1 transition-colors duration-300 ${scrolled
                    ? "text-[#1e4620] hover:text-[#0f2810]"
                    : "text-[#6a9415]/90 hover:text-[#6a9415]"
                  }`}
              >
                <span>SUSTAINABILITY</span>
                <span className="material-symbols-outlined text-[15px] opacity-80 group-hover:rotate-180 transition-transform">
                  keyboard_arrow_down
                </span>
              </a>
              <div className="absolute left-0 top-full hidden group-hover:block pt-1.5 w-48 z-50">
                <div
                  className={`rounded-lg shadow-xl py-2 px-1 flex flex-col border transition-colors ${scrolled
                      ? "bg-white border-[#dbe8d2] text-[#1e4620]"
                      : "bg-[#b5e253] border-[#9ecb3c] text-[#6a9415]"
                    }`}
                >
                  <a
                    href="#pillars"
                    className="text-[12px] px-3 py-1.5 hover:bg-black/5 dark:hover:bg-white/20 rounded transition-colors"
                  >
                    Cold Chain
                  </a>
                  <a
                    href="#pillars"
                    className="text-[12px] px-3 py-1.5 hover:bg-black/5 dark:hover:bg-white/20 rounded transition-colors"
                  >
                    Source Integrity
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Dropdown with arrow matching snapshot */}
            <div className="relative group">
              <a
                href="#wholesale-inquiry"
                className={`flex items-center gap-1 font-bold transition-all duration-300 ${scrolled
                    ? "border border-[#1e4620]/30 px-3.5 py-1 rounded-full text-[#1e4620] hover:bg-[#1e4620] hover:text-white"
                    : "border border-[#142d12]/30 px-3.5 py-1 rounded-full text-[#6a9415] hover:bg-[#142d12] hover:text-white"
                  }`}
              >
                <span>CONTACT</span>
                <span className="material-symbols-outlined text-[15px] opacity-80 group-hover:rotate-180 transition-transform">
                  keyboard_arrow_down
                </span>
              </a>
              <div className="absolute right-0 top-full hidden group-hover:block pt-1.5 w-48 z-50">
                <div
                  className={`rounded-lg shadow-xl py-2 px-1 flex flex-col border transition-colors ${scrolled
                      ? "bg-white border-[#dbe8d2] text-[#1e4620]"
                      : "bg-[#b5e253] border-[#9ecb3c] text-[#6a9415]"
                    }`}
                >
                  <a
                    href="#wholesale-inquiry"
                    className="text-[12px] px-3 py-1.5 hover:bg-black/5 dark:hover:bg-white/20 rounded transition-colors"
                  >
                    Wholesale Inquiry
                  </a>
                  <a
                    href="#wholesale-inquiry"
                    className="text-[12px] px-3 py-1.5 hover:bg-black/5 dark:hover:bg-white/20 rounded transition-colors"
                  >
                    Export Team
                  </a>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* Spacer so hero content is not obscured by the fixed top navbar */}
      <div className="w-full h-14 md:h-16 bg-[#b5e253]" />

      {/* ========================================================= */}
      {/* SECTION 1: HERO SECTION MATCHING REFERENCE DESIGN         */}
      {/* ========================================================= */}
      <section className="relative w-full overflow-hidden m-0 p-0 select-none flex flex-col bg-[#eef5e6]">

        {/* Hero Image Showcase (Lossless High-Quality WebP) */}
        <div className="relative w-full aspect-[16/9] max-h-[82vh] sm:max-h-[86vh] overflow-hidden bg-black/5 flex items-center justify-center">
          <img
            src="/images/hero-fish.webp"
            alt="The Rose Brand Premium Fish & Seafood"
            className="w-full h-full object-cover object-center"
          />

          {/* Aesthetic Overlay: Title & Breadcrumb pill on bottom-left / center */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />

          <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-12 z-20 max-w-xl text-white">
            <h1 className="font-display text-[32px] sm:text-[44px] lg:text-[54px] font-extrabold tracking-tight leading-[1.08] drop-shadow-md">
              Freshness from the Source
            </h1>
          </div>
        </div>

        {/* Reference Bottom Split Bar (Clean Background Bar) */}
        <div className="w-full flex flex-col sm:flex-row items-stretch min-h-[44px] sm:min-h-[50px]">
          <div className="w-full sm:w-1/2 bg-[#b5e253] border-r border-[#9ecb3c]" />
          <div className="w-full sm:w-1/2 bg-[#f4f7f1] border-t sm:border-t-0 border-[#dce8d3]" />
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 2: ABOUT ROSE — WITH EXTENDED SPLIT BACKGROUND    */}
      {/* ========================================================= */}
      <section className="relative w-full overflow-hidden" id="about">
        {/* Full 50/50 Dual-Tone Background covering the whole screen width */}
        <div className="absolute inset-0 w-full h-full flex flex-col sm:flex-row pointer-events-none z-0">
          <div className="w-full sm:w-1/2 bg-[#b5e253]" />
          <div className="w-full sm:w-1/2 bg-[#f4f7f1]" />
        </div>

        {/* 2-Column Grid Aligned Directly with the 50/50 Background Split */}
        <div className="relative z-10 w-full min-h-[90vh] flex items-center">
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 items-center">
            {/* Left 50% Column: Image placed comfortably centered/towards the left inside the light green side */}
            <div className="w-full flex justify-center lg:justify-center px-6 sm:px-10 lg:pl-12 lg:pr-10 py-16 lg:py-24">
              <div className="relative w-full max-w-[460px] aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_25px_50px_rgba(0,0,0,0.15)] border-2 border-white/60 bg-gradient-to-br from-[#c2ea66] to-[#a2d43d] group">
                <img
                  src="/images/hero-fish.webp"
                  alt="The Rose Brand Heritage & Quality"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            {/* Right 50% Column: Text placed safely on the light side with clear left margin */}
            <div className="w-full flex flex-col justify-center px-6 sm:px-12 lg:pl-16 lg:pr-20 py-16 lg:py-24 max-w-[680px]">
              <div className="flex items-center gap-2 mb-4">
                <span className="h-0.5 w-8 bg-[#8cbd24]" />
                <span className="text-[12px] font-bold text-[#6a9415] tracking-widest uppercase">
                  ABOUT ROSE
                </span>
              </div>

              {/* Headline with scroll color reveal */}
              <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[40px] font-bold tracking-tight leading-snug mb-5">
                <span
                  className="transition-colors duration-300"
                  style={{
                    color: aboutScrollProgress > 0.15 ? "#7fae1c" : "#b0c48e",
                  }}
                >
                  Quality You Trust.
                </span>{" "}
                <span
                  className="transition-colors duration-300"
                  style={{
                    color: aboutScrollProgress > 0.3 ? "#7fae1c" : "#b0c48e",
                  }}
                >
                  Products You Love.
                </span>
              </h2>

              {/* Word-by-Word Scroll Faded Color Animation (Medium Size in light green palette) */}
              <p className="text-[17px] sm:text-[19px] leading-[1.8] font-medium select-none">
                {aboutWords.map((word, index) => {
                  // Fraction point where this word activates
                  const wordProgressThreshold = index / aboutWords.length;
                  // If scrolled past threshold, word has rich solid light green color; otherwise it is faded
                  const isColored = aboutScrollProgress >= wordProgressThreshold;

                  return (
                    <span
                      key={index}
                      className="inline-block mr-[0.28em] transition-colors duration-300 ease-out"
                      style={{
                        color: isColored ? "#6a9415" : "#b8cca0",
                        opacity: isColored ? 1 : 0.45,
                      }}
                    >
                      {word}
                    </span>
                  );
                })}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 2B: DEDICATED STATISTICS & METRICS SHOWCASE PAGE  */}
      {/* ========================================================= */}
      <section className="w-full min-h-[70vh] py-20 lg:py-24 bg-[#eef5e6] border-t border-[#dce8d3] flex items-center" id="statistics">
        <div className="max-w-[1360px] w-full mx-auto px-6 sm:px-10 lg:px-14">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[12px] font-bold text-[#7fae1c] uppercase tracking-widest block mb-1">
              PROVEN TRACK RECORD
            </span>
            <h2 className="font-display text-[32px] sm:text-[40px] font-extrabold text-[#6a9415] tracking-tight">
              Our Journey in Numbers
            </h2>
            <p className="text-[15px] text-[#3c5637] mt-2">
              Over a decade of cold-chain excellence, nation-wide distribution, and verified standards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-8 rounded-3xl flex flex-col justify-between shadow-[0_8px_20px_rgba(0,0,0,0.04)] border border-[#e1edd8] hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-[#eff6e6] flex items-center justify-center text-[#7fae1c] mb-6">
                <span className="material-symbols-outlined text-[28px]">history_toggle_off</span>
              </div>
              <div>
                <span className="font-display text-[44px] font-extrabold text-[#6a9415] block leading-none mb-2">
                  2013
                </span>
                <span className="text-[13px] font-bold text-[#7fae1c] uppercase tracking-wider block">
                  Established Since
                </span>
                <p className="text-[13px] text-[#617c5b] mt-1">
                  Over 10+ continuous years supplying premium South Asian food products.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl flex flex-col justify-between shadow-[0_8px_20px_rgba(0,0,0,0.04)] border border-[#e1edd8] hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-[#eff6e6] flex items-center justify-center text-[#7fae1c] mb-6">
                <span className="material-symbols-outlined text-[28px]">public</span>
              </div>
              <div>
                <span className="font-display text-[30px] font-extrabold text-[#6a9415] block leading-tight mb-2">
                  Coast to Coast
                </span>
                <span className="text-[13px] font-bold text-[#7fae1c] uppercase tracking-wider block">
                  Canada Wide
                </span>
                <p className="text-[13px] text-[#617c5b] mt-1">
                  Serving diverse communities and supermarkets across all Canadian provinces.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl flex flex-col justify-between shadow-[0_8px_20px_rgba(0,0,0,0.04)] border border-[#e1edd8] hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-[#eff6e6] flex items-center justify-center text-[#7fae1c] mb-6">
                <span className="material-symbols-outlined text-[28px]">award_star</span>
              </div>
              <div>
                <span className="font-display text-[44px] font-extrabold text-[#6a9415] block leading-none mb-2">
                  100%
                </span>
                <span className="text-[13px] font-bold text-[#7fae1c] uppercase tracking-wider block">
                  Quality Standards
                </span>
                <p className="text-[13px] text-[#617c5b] mt-1">
                  Hygienically blast frozen and rigorously tested for Canadian CFIA conformity.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl flex flex-col justify-between shadow-[0_8px_20px_rgba(0,0,0,0.04)] border border-[#e1edd8] hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-[#eff6e6] flex items-center justify-center text-[#7fae1c] mb-6">
                <span className="material-symbols-outlined text-[28px]">inventory_2</span>
              </div>
              <div>
                <span className="font-display text-[44px] font-extrabold text-[#6a9415] block leading-none mb-2">
                  B2B
                </span>
                <span className="text-[13px] font-bold text-[#7fae1c] uppercase tracking-wider block">
                  Wholesale &amp; Distribution
                </span>
                <p className="text-[13px] text-[#617c5b] mt-1">
                  Dedicated volume supply, pallet orders, and direct store delivery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 3: VISION & MISSION                               */}
      {/* ========================================================= */}
      <section className="w-full py-20 bg-[#eff6e6]">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[12px] font-bold text-[#7fae1c] uppercase tracking-widest">
              Corporate Principles
            </span>
            <h2 className="font-display text-[34px] font-bold text-[#6a9415] mt-1">
              Our Core Commitment
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision Card */}
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm flex flex-col justify-between border border-[#d9e7d3]">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#e9f0e1] flex items-center justify-center text-[#7fae1c] mb-4">
                  <span
                    className="material-symbols-outlined text-[28px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    visibility
                  </span>
                </div>
                <span className="text-[12px] font-bold text-[#446744] uppercase tracking-wider">
                  Strategic Outlook
                </span>
                <h3 className="font-display text-[24px] font-bold text-[#6a9415] mt-1 mb-3">
                  OUR VISION
                </h3>
                <p className="text-[17px] text-[#3c5637] italic leading-relaxed">
                  “To be a trusted name in food distribution, recognized for quality, variety, and reliability.”
                </p>
              </div>
              <div className="mt-8 pt-4 flex items-center gap-2 text-[#446744] text-[13px] font-semibold border-t border-[#edf4e8]">
                <span className="material-symbols-outlined text-[18px]">verified</span>
                <span>Uncompromising Institutional Quality</span>
              </div>
            </div>

            {/* Mission Card */}
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm flex flex-col justify-between border border-[#d9e7d3]">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#e9f0e1] flex items-center justify-center text-[#7fae1c] mb-4">
                  <span
                    className="material-symbols-outlined text-[28px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    flag
                  </span>
                </div>
                <span className="text-[12px] font-bold text-[#446744] uppercase tracking-wider">
                  Our Daily Mandate
                </span>
                <h3 className="font-display text-[24px] font-bold text-[#6a9415] mt-1 mb-3">
                  OUR MISSION
                </h3>
                <p className="text-[17px] text-[#3c5637] italic leading-relaxed">
                  “To deliver quality products, expand consumer choice, and build lasting relationships with our customers and partners.”
                </p>
              </div>
              <div className="mt-8 pt-4 flex items-center gap-2 text-[#446744] text-[13px] font-semibold border-t border-[#edf4e8]">
                <span className="material-symbols-outlined text-[18px]">handshake</span>
                <span>Cultivating Enduring Commercial Partnerships</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 4: PRODUCT CATEGORIES                             */}
      {/* ========================================================= */}
      <section className="w-full py-24 bg-[#f4fcec]" id="product-catalog">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div>
              <span className="text-[12px] font-bold text-[#7fae1c] uppercase tracking-widest">
                Wholesale Catalog
              </span>
              <h2 className="font-display text-[34px] md:text-[40px] font-bold text-[#6a9415] mt-1">
                Featured Product Categories
              </h2>
              <p className="text-[16px] text-[#3c5637] mt-2 max-w-2xl leading-relaxed">
                Sourced responsibly and distributed with cold-chain precision to commercial supermarkets, ethnic grocers, and institutional food service providers.
              </p>
            </div>
            <div className="inline-flex bg-[#e9f0e1] p-1 rounded-xl w-fit">
              <span className="text-[12px] font-semibold px-4 py-1.5 rounded-lg bg-white text-[#6a9415] shadow-sm">
                Standard Wholesale Matrix
              </span>
            </div>
          </div>

          <div className="space-y-12">
            {/* Category 1: Freshwater Fish */}
            <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-[#e1edd8] flex flex-col lg:flex-row items-center gap-8">
              <div className="lg:w-5/12 flex flex-col space-y-3">
                <div className="inline-flex items-center gap-2 bg-[#e3ebdb] text-[#446744] px-3 py-1 rounded-full w-fit">
                  <span className="material-symbols-outlined text-[16px]">set_meal</span>
                  <span className="text-[12px] font-bold uppercase">Category 01 • Cold-Chain</span>
                </div>
                <h3 className="font-display text-[28px] font-bold text-[#6a9415]">Freshwater Fish</h3>
                <p className="text-[15px] text-[#3c5637] leading-relaxed">
                  Finest collection of freshwater fish sourced exclusively from Bangladesh and Myanmar. Includes Ayer, Ayre, Boal, Bata, Batashi, and whole fish selections flash-frozen for peak ocean freshness.
                </p>
                <div className="py-2 flex flex-wrap gap-2">
                  <span className="bg-[#e9f0e1] text-[#6a9415] text-[12px] font-semibold px-2.5 py-1 rounded-md">IQF Grade A</span>
                  <span className="bg-[#e9f0e1] text-[#6a9415] text-[12px] font-semibold px-2.5 py-1 rounded-md">10kg Master Carton</span>
                  <span className="bg-[#e9f0e1] text-[#6a9415] text-[12px] font-semibold px-2.5 py-1 rounded-md">Sub-Zero Storage</span>
                </div>
                <div className="pt-2">
                  <a
                    className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#7fae1c] hover:text-[#183915] transition-colors"
                    href="#wholesale-inquiry"
                  >
                    View Full Fish Specifications • Wholesale Request
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </a>
                </div>
              </div>
              <div className="lg:w-7/12 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
                <div className="flex flex-col items-center bg-[#eff6e6] p-4 rounded-2xl text-center border border-[#e1edd8]">
                  <div className="w-32 h-32 rounded-full overflow-hidden shadow-sm mb-3 bg-[#e9f0e1]">
                    <img
                      className="w-full h-full object-cover"
                      alt="Ayer & Ayre"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAb7GnAacFznllYV6UJtrQpi-fmLmwNf194UpGPSgdCVRmWwz-_sc9R6-BraZg-mf9TRTD5LEsrINTKn4mGw-SI3YbMRkreeXXst7cK18AEWTX0KV-hAxSuuxnMBQyy_MOdN6fL3RdvdbFLFKg-Q1M4kZttEyDxE7R4dF0XJh7GFLVw2fA5ElITh02vw2DvNJ3bHcJmrqTJAVzE63NR-BbPE1--gd0d3mhbFpTSObkj"
                    />
                  </div>
                  <span className="font-display font-semibold text-[17px] text-[#6a9415]">Ayer &amp; Ayre</span>
                  <span className="text-[13px] text-[#4e6749]">Whole &amp; Steak Cut</span>
                </div>
                <div className="flex flex-col items-center bg-[#eff6e6] p-4 rounded-2xl text-center border border-[#e1edd8]">
                  <div className="w-32 h-32 rounded-full overflow-hidden shadow-sm mb-3 bg-[#e9f0e1]">
                    <img
                      className="w-full h-full object-cover"
                      alt="Boal Fish"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBh63dc96u-ln-JpIlL1eF8rFVmDWKP3QLfgdSSRfzHDb8jfdyNfdiCWEb7fcOI0j9wtew0Mz0_K1N5Fb9JtKdzT3IqfWoD-2iTPLANw_Dfadh1JnHIpajlFAZwpUwbfC7Qq24Uef9JVlnOLK8oej7vBGMPGHincDneVqwVRDZkhjl4QpE2xkVQaDJmgrHHVqYeRhM_YxHHZ0jGg9t9RPQNAkdKWtwnepXmQbPBuGuC"
                    />
                  </div>
                  <span className="font-display font-semibold text-[17px] text-[#6a9415]">Boal Fish</span>
                  <span className="text-[13px] text-[#4e6749]">Block &amp; Individually Packed</span>
                </div>
                <div className="flex flex-col items-center bg-[#eff6e6] p-4 rounded-2xl text-center border border-[#e1edd8]">
                  <div className="w-32 h-32 rounded-full overflow-hidden shadow-sm mb-3 bg-[#e9f0e1]">
                    <img
                      className="w-full h-full object-cover"
                      alt="Bata & Batashi"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDY64TcvcqxZUsnqXTAPnVSuBmfP5TWPvScbKKbIXefO6FTMkkPaX3K8FXK9g4dLjPkTaRb5njY01a6bORpGdnp6mKjC-SzE9JXi0tZqL8gxhoiYWKiogPQ5MXkDjQZ08hSrbBVaIOvRvJz3mm9emXr6fEW3r_U4_dWW0Gh7IJpL_k7H129J3mYGkmnLqD1qcoYtaXB8IeUYo2sxFn9qTIb65KeY1-opWBsBEwn03cC"
                    />
                  </div>
                  <span className="font-display font-semibold text-[17px] text-[#6a9415]">Bata &amp; Batashi</span>
                  <span className="text-[13px] text-[#4e6749]">IQF Cleaned Packs</span>
                </div>
              </div>
            </div>

            {/* Category 2: Frozen Vegetables & Produce */}
            <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-[#e1edd8] flex flex-col lg:flex-row items-center gap-8">
              <div className="lg:w-5/12 flex flex-col space-y-3">
                <div className="inline-flex items-center gap-2 bg-[#e3ebdb] text-[#446744] px-3 py-1 rounded-full w-fit">
                  <span className="material-symbols-outlined text-[16px]">eco</span>
                  <span className="text-[12px] font-bold uppercase">Category 02 • Farm Fresh</span>
                </div>
                <h3 className="font-display text-[28px] font-bold text-[#6a9415]">Frozen Vegetables &amp; Produce</h3>
                <p className="text-[15px] text-[#3c5637] leading-relaxed">
                  Farm-fresh, pesticide-free vegetables harvested at peak ripeness and immediately flash-frozen. Featuring indigenous staples like Amra, Pui Shak, Potol, sliced green jackfruit, and edamame-style beans.
                </p>
                <div className="py-2 flex flex-wrap gap-2">
                  <span className="bg-[#e9f0e1] text-[#6a9415] text-[12px] font-semibold px-2.5 py-1 rounded-md">Pesticide Free</span>
                  <span className="bg-[#e9f0e1] text-[#6a9415] text-[12px] font-semibold px-2.5 py-1 rounded-md">Retains Cellular Crispness</span>
                  <span className="bg-[#e9f0e1] text-[#6a9415] text-[12px] font-semibold px-2.5 py-1 rounded-md">Food Service Bulk Packs</span>
                </div>
                <div className="pt-2">
                  <a
                    className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#7fae1c] hover:text-[#183915] transition-colors"
                    href="#wholesale-inquiry"
                  >
                    View Produce Specifications • Inquire Availability
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </a>
                </div>
              </div>
              <div className="lg:w-7/12 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
                <div className="overflow-hidden rounded-2xl bg-[#eff6e6] flex flex-col shadow-sm border border-[#e1edd8]">
                  <img
                    className="w-full h-36 object-cover"
                    alt="Amra & Roots"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDez6F0CVL_2_4kBD5MiaasDS62v70vP8fyM_c6BHJxj4M6wRVGCphLtqUkgKh0pqEvo-jl94I8MNxsGqjrNOMylI_HrJg-tUgTHRIJ9qh2tVNzyGqbex2SvQXYI9YsGFDsbei5f1MF1SdiCzGmGp6oM0SLEArd4xkPr2a2q5EthH4I0srtF16VbJ4qZqI6QtTevFkwGJvHpUyIP887SwNa5HjiP8aiURZit8oUUFE"
                  />
                  <div className="p-3 text-center">
                    <span className="font-display font-semibold text-[17px] text-[#6a9415]">Amra &amp; Roots</span>
                    <span className="block text-[13px] text-[#4e6749]">Natural Vitamin Rich</span>
                  </div>
                </div>
                <div className="overflow-hidden rounded-2xl bg-[#eff6e6] flex flex-col shadow-sm border border-[#e1edd8]">
                  <img
                    className="w-full h-36 object-cover"
                    alt="Pui Shak Greens"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB38hixOT4OdDoU-PXXBuuO2yolUrztnZ8RqwMLJWfcWQCfL4xblgD04C-gV_oDDTXJrzUPU-bZqMyP7F9jOlNE4zgz52x46jaBs4VnrmWhLRs4hgq6zbfv9M29Ak8jFih2oY0MZhyHItusrdpm2Fe-bmk1RV_uudtz7DyXUPvhIxD4-empudbAOiYXY6Bh2fVjrZqtQISybV70fSBckeJHrwnNo5Ds9TcHZoREwfAp"
                  />
                  <div className="p-3 text-center">
                    <span className="font-display font-semibold text-[17px] text-[#6a9415]">Pui Shak Greens</span>
                    <span className="block text-[13px] text-[#4e6749]">Flash-Frozen Bunches</span>
                  </div>
                </div>
                <div className="overflow-hidden rounded-2xl bg-[#eff6e6] flex flex-col shadow-sm border border-[#e1edd8]">
                  <img
                    className="w-full h-36 object-cover"
                    alt="Potol & Gourds"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaBR0OlLHEnmRPhfI0lPy9pCu_C9l1y17tAO4P7sX-UYBqCHzxGiMJt5ZgzBBYO8BKXBaO7bWeHVCAHMs9ba73-w_G0xg2vDXiOYYCwnae-xn8VV3H1183fpoekBaF4ggcF9cfUdUYgjxXeaUVEBhjcBhpSW4yn4tJqjr31AhHH2Fg7rK_BhpPl2nK4-gyw82q37fftam8fLWMsager4sTEX-G1n_sSZyplt7tchUF"
                  />
                  <div className="p-3 text-center">
                    <span className="font-display font-semibold text-[17px] text-[#6a9415]">Potol &amp; Gourds</span>
                    <span className="block text-[13px] text-[#4e6749]">Pesticide-Free Certified</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Category 3: Authentic Snacks & Bakery */}
            <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-[#e1edd8] flex flex-col lg:flex-row items-center gap-8">
              <div className="lg:w-5/12 flex flex-col space-y-3">
                <div className="inline-flex items-center gap-2 bg-[#e3ebdb] text-[#446744] px-3 py-1 rounded-full w-fit">
                  <span className="material-symbols-outlined text-[16px]">bakery_dining</span>
                  <span className="text-[12px] font-bold uppercase">Category 03 • Heritage Prep</span>
                </div>
                <h3 className="font-display text-[28px] font-bold text-[#6a9415]">Authentic Snacks &amp; Bakery</h3>
                <p className="text-[15px] text-[#3c5637] leading-relaxed">
                  Handcrafted frozen snack lines embodying traditional culinary heritage. Featuring multi-layered porota, crisp singaras, spiced aloo puri, and authentic vegetable samosas ready for deep fry or commercial convection ovens.
                </p>
                <div className="py-2 flex flex-wrap gap-2">
                  <span className="bg-[#e9f0e1] text-[#6a9415] text-[12px] font-semibold px-2.5 py-1 rounded-md">Crispy Paratha Layers</span>
                  <span className="bg-[#e9f0e1] text-[#6a9415] text-[12px] font-semibold px-2.5 py-1 rounded-md">Traditional Spices</span>
                  <span className="bg-[#e9f0e1] text-[#6a9415] text-[12px] font-semibold px-2.5 py-1 rounded-md">High Retail Turnover</span>
                </div>
                <div className="pt-2">
                  <a
                    className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#7fae1c] hover:text-[#183915] transition-colors"
                    href="#wholesale-inquiry"
                  >
                    View Snacks Catalog • Wholesale Packs
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </a>
                </div>
              </div>
              <div className="lg:w-7/12 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
                <div className="overflow-hidden rounded-2xl bg-[#eff6e6] flex flex-col shadow-sm border border-[#e1edd8]">
                  <img
                    className="w-full h-36 object-cover"
                    alt="Handcrafted Porota"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxrid4Ha8FvSZmWah7LmXFZaFpzhVfIu6GKNps_nR3bFbhnYPB1KDsBAOSmpS9LhYGNGb-SdpzbVggSGs5ZqmUyz0HEgHN2p94UJnlfdK137JvarX5NEYu4ezu57ZMi9zj4KAidEXR69wtk4MKu32o387zaAFgQjCDh1f8PGFDjg4lELAPlleNU4RXv6lPu6GQySSHz6LORvREb_spIUfWlpuhcuNm6_rnkrY5mRFi"
                  />
                  <div className="p-3 text-center">
                    <span className="font-display font-semibold text-[17px] text-[#6a9415]">Handcrafted Porota</span>
                    <span className="block text-[13px] text-[#4e6749]">Layered Flaky Flatbread</span>
                  </div>
                </div>
                <div className="overflow-hidden rounded-2xl bg-[#eff6e6] flex flex-col shadow-sm border border-[#e1edd8]">
                  <img
                    className="w-full h-36 object-cover"
                    alt="Crispy Singaras"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoNJiJiA7D3IEkQ6wVWhi4kBQ81pdNpex4n5bYxDcu2GECJqijrJMEu3nbazWIJSK-BWoJ0pVHJT_dNnc9HOH9fFZBwaarcCjpixxEwbD0sABos5paxJMqmnJZM2HTtyh_MFqPGObT7x6iMwdlqPJgvCE0TeymVA7HqF5qxxixLDRa_ySSa79WL4MiH6P5KH3GQRKYHCOnAj10uVRa8zs91HfcVTL9XYIj2ElO5bcd"
                  />
                  <div className="p-3 text-center">
                    <span className="font-display font-semibold text-[17px] text-[#6a9415]">Crispy Singaras</span>
                    <span className="block text-[13px] text-[#4e6749]">Authentic Potato Filling</span>
                  </div>
                </div>
                <div className="overflow-hidden rounded-2xl bg-[#eff6e6] flex flex-col shadow-sm border border-[#e1edd8]">
                  <img
                    className="w-full h-36 object-cover"
                    alt="Aloo Puri & Rolls"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNUbZza1EL60nx9TwruSX2Fm7nNSuyHYUPtgtnM_JCLuhF8iDkL4PYVJ_fDmLCk77ihsNV--lOJRSJFxsjAJZrS4Q1y6V4Dj7KfoSNLmHJedptEP-xZ6oJACMVcr271ISpzMcQPl9J2bCHPNhZkH8lPf98PT4IFgOY-aXDR34kuAVjo7CgaUs4dlA09kJWm7HvN4BjaAFznwkbmxMoKeXZKQnVhENJUb5o660vmMew"
                  />
                  <div className="p-3 text-center">
                    <span className="font-display font-semibold text-[17px] text-[#6a9415]">Aloo Puri &amp; Rolls</span>
                    <span className="block text-[13px] text-[#4e6749]">Ready to Fry Bulk</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 2-Column Split: Sweets & Grains */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Category 4: Traditional Sweets */}
              <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-[#e1edd8] flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 bg-[#e3ebdb] text-[#446744] px-3 py-1 rounded-full w-fit mb-3">
                    <span className="material-symbols-outlined text-[16px]">icecream</span>
                    <span className="text-[12px] font-bold uppercase">Category 04 • Sweets</span>
                  </div>
                  <h3 className="font-display text-[26px] font-bold text-[#6a9415]">Traditional Sweets &amp; Dairy</h3>
                  <p className="text-[15px] text-[#3c5637] mt-2 leading-relaxed">
                    Authentic celebratory sweets, rich curd, traditional mishti doi, and festive dairy delights crafted with pure ingredients and heritage craftsmanship.
                  </p>
                  <div className="mt-4 overflow-hidden rounded-2xl bg-[#eff6e6]">
                    <img
                      className="w-full h-44 object-cover"
                      alt="Traditional Sweets Mishti Doi"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5ssgkTOhfZQ31mhwk38RWCFNNsnVzLA5sP9-302nL710t3yEQZxfkcn4auSidNDtxWz3DcUv3cOmFtXPAdUhcA7cfA8aBxaCoGXwCq1_m2WlTnlC3PztV43p8OlkK6tNTnUkn0PGasugvzYuLmhZnrFDb2sbxdWIVeJkzat_ZrzUlf1mWst9kzMCneMHk2PN630zaCgK7LTuU0MQ_c4wbI64Ewi8Acv-M5FBBwxro"
                    />
                  </div>
                </div>
                <div className="pt-4 flex items-center justify-between border-t border-[#edf4e8] mt-4">
                  <span className="text-[12px] text-[#4e6749] font-semibold">Frozen &amp; Chilled Logistics</span>
                  <a
                    className="inline-flex items-center gap-1 text-[14px] font-bold text-[#7fae1c] hover:text-[#183915]"
                    href="#wholesale-inquiry"
                  >
                    Inquire Sweets Catalog
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </a>
                </div>
              </div>

              {/* Category 5: Grains & Dry Foods */}
              <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-[#e1edd8] flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 bg-[#e3ebdb] text-[#446744] px-3 py-1 rounded-full w-fit mb-3">
                    <span className="material-symbols-outlined text-[16px]">grain</span>
                    <span className="text-[12px] font-bold uppercase">Category 05 • Staples</span>
                  </div>
                  <h3 className="font-display text-[26px] font-bold text-[#6a9415]">Grains &amp; Dry Foods</h3>
                  <p className="text-[15px] text-[#3c5637] mt-2 leading-relaxed">
                    Nutritious staple grains sourced direct: aromatic Kalijira aromatic rice, whole and split hearty lentils, authentic bakery toasts, and specialty dry spice mixes.
                  </p>
                  <div className="mt-4 overflow-hidden rounded-2xl bg-[#eff6e6]">
                    <img
                      className="w-full h-44 object-cover"
                      alt="Grains & Dry Foods"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuD16TKJagZDmHJyFZZVi5Vn0z2nnDV3zGaGKi5No-By5To-XTKIn1RibRnLuzrGchYqmSMcq2jvbSVyEyWN_xY0kaOrvjuA91jtCG5nyl72E7GTYVwUbIgZYMHZsTFQRRe7beyY_pZHHz1idTGjV7dCT7Qmmet8tqKsW-KhEU01Uq2NVYTkhQPLHeKobtZgN7AMxJME1JUULqL-1mlo3cVAaalm4QDET58nWZakUX5Y"
                    />
                  </div>
                </div>
                <div className="pt-4 flex items-center justify-between border-t border-[#edf4e8] mt-4">
                  <span className="text-[12px] text-[#4e6749] font-semibold">Bulk Sacks &amp; Consumer Packs</span>
                  <a
                    className="inline-flex items-center gap-1 text-[14px] font-bold text-[#7fae1c] hover:text-[#183915]"
                    href="#wholesale-inquiry"
                  >
                    Inquire Grain Specs
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 5: WHY PARTNER WITH THE ROSE BRAND                */}
      {/* ========================================================= */}
      <section className="w-full py-24 bg-[#eff6e6]" id="pillars">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-[12px] font-bold text-[#7fae1c] uppercase tracking-widest">
              Commercial Excellence
            </span>
            <h2 className="font-display text-[34px] md:text-[40px] font-bold text-[#6a9415] mt-1">
              Why Partner With The Rose Brand
            </h2>
            <p className="text-[17px] text-[#3c5637] mt-2 leading-relaxed">
              From international harvest terminals to supermarket display freezers, we deliver continuity, regulatory certitude, and customer-first support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pillar 1 */}
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm flex flex-col justify-between border border-[#d9e7d3]">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#eff6e6] flex items-center justify-center text-[#7fae1c] mb-5">
                  <span className="material-symbols-outlined text-[32px]">severe_cold</span>
                </div>
                <h3 className="font-display font-bold text-[20px] text-[#6a9415] mb-3">
                  Direct Import &amp; Cold-Chain Control
                </h3>
                <p className="text-[15px] text-[#3c5637] leading-relaxed">
                  Every shipment is monitored with real-time temperature telematics. We avoid third-party handling risks to guarantee maximum product integrity upon arrival.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#edf4e8]">
                <span className="inline-block bg-[#e3ebdb] px-3.5 py-1.5 rounded-full text-[#7fae1c] text-[12px] font-bold">
                  HACCP Compliant Protocol
                </span>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm flex flex-col justify-between border border-[#d9e7d3]">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#eff6e6] flex items-center justify-center text-[#7fae1c] mb-5">
                  <span className="material-symbols-outlined text-[32px]">hub</span>
                </div>
                <h3 className="font-display font-bold text-[20px] text-[#6a9415] mb-3">
                  Canadian Distribution Network
                </h3>
                <p className="text-[15px] text-[#3c5637] leading-relaxed">
                  Centrally hubbed at our Scarborough corporate facility, servicing regional supermarket chains, specialized ethnic grocers, and commercial food groups across Ontario and nationwide.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#edf4e8]">
                <span className="inline-block bg-[#e3ebdb] px-3.5 py-1.5 rounded-full text-[#7fae1c] text-[12px] font-bold">
                  Fleet Delivery &amp; LTL Freight
                </span>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm flex flex-col justify-between border border-[#d9e7d3]">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#eff6e6] flex items-center justify-center text-[#7fae1c] mb-5">
                  <span className="material-symbols-outlined text-[32px]">storefront</span>
                </div>
                <h3 className="font-display font-bold text-[20px] text-[#6a9415] mb-3">
                  Reliable Retailer Supply Chain
                </h3>
                <p className="text-[15px] text-[#3c5637] leading-relaxed">
                  Guaranteed replenishment cycles, standardized master carton packaging, UPC coding, and complete institutional traceability for smooth store-level merchandising.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-[#edf4e8]">
                <span className="inline-block bg-[#e3ebdb] px-3.5 py-1.5 rounded-full text-[#7fae1c] text-[12px] font-bold">
                  High Stock Availability
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 6: WHOLESALE INQUIRY & CONTACT                    */}
      {/* ========================================================= */}
      <section className="w-full py-24 bg-[#f4fcec]" id="wholesale-inquiry">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="bg-[#e9f0e1] rounded-3xl p-8 md:p-14 shadow-md border border-[#dce6d3]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Left Column Details */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 bg-[#e3ebdb] text-[#446744] px-3.5 py-1.5 rounded-full w-fit mb-4">
                    <span className="material-symbols-outlined text-[16px]">business_center</span>
                    <span className="text-[12px] font-bold uppercase">Direct Institutional Sales</span>
                  </div>
                  <h2 className="font-display text-[30px] md:text-[38px] font-bold text-[#6a9415] tracking-tight leading-snug">
                    Partner with Rose for Trusted Food Distribution across Canada
                  </h2>
                  <p className="text-[17px] text-[#3c5637] mt-3 leading-relaxed">
                    Connect directly with our Scarborough commercial sales team for container pricing, pallet allocations, delivery schedules, and current product availability sheets.
                  </p>
                </div>

                <div className="space-y-3.5 pt-2">
                  <div className="flex items-center gap-4 bg-white p-4.5 rounded-2xl shadow-sm border border-[#e1edd8]">
                    <div className="w-11 h-11 rounded-xl bg-[#eff6e6] flex items-center justify-center text-[#7fae1c]">
                      <span className="material-symbols-outlined text-[22px]">call</span>
                    </div>
                    <div>
                      <span className="text-[12px] font-semibold text-[#4e6749] uppercase block">Sales Desk Hotline</span>
                      <a
                        className="font-display text-[18px] font-bold text-[#6a9415] hover:text-[#7fae1c] transition-colors"
                        href="tel:6477782595"
                      >
                        647-778-2595
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-white p-4.5 rounded-2xl shadow-sm border border-[#e1edd8]">
                    <div className="w-11 h-11 rounded-xl bg-[#eff6e6] flex items-center justify-center text-[#7fae1c]">
                      <span className="material-symbols-outlined text-[22px]">mail</span>
                    </div>
                    <div>
                      <span className="text-[12px] font-semibold text-[#4e6749] uppercase block">Commercial Inquiries</span>
                      <a
                        className="font-display text-[18px] font-bold text-[#6a9415] hover:text-[#7fae1c] transition-colors"
                        href="mailto:info@jamunafoods.com"
                      >
                        info@jamunafoods.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-white p-4.5 rounded-2xl shadow-sm border border-[#e1edd8]">
                    <div className="w-11 h-11 rounded-xl bg-[#eff6e6] flex items-center justify-center text-[#7fae1c]">
                      <span className="material-symbols-outlined text-[22px]">location_on</span>
                    </div>
                    <div>
                      <span className="text-[12px] font-semibold text-[#4e6749] uppercase block">Distribution Center</span>
                      <span className="text-[15px] font-semibold text-[#6a9415]">
                        760 Birchmount Rd # 42, Scarborough, ON
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="lg:col-span-6 bg-white p-8 md:p-10 rounded-3xl shadow-sm flex flex-col justify-between border border-[#dce6d3]">
                <div>
                  <h3 className="font-display text-[22px] font-bold text-[#6a9415] mb-1.5">
                    Request Wholesale Catalog &amp; Rate Sheet
                  </h3>
                  <p className="text-[14px] text-[#4e6749] mb-6">
                    Institutional &amp; reseller verification required. We do not service individual retail orders.
                  </p>

                  <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[12px] font-semibold text-[#3c5637] block mb-1">
                          Company / Store Name *
                        </label>
                        <input
                          className="w-full bg-[#eff6e6] text-[#6a9415] px-4 py-2.5 rounded-xl text-[14px] border border-[#dbe6d1] focus:outline-none focus:ring-2 focus:ring-[#2d5c27]"
                          placeholder="e.g. Metro Halal Foods"
                          required
                          type="text"
                        />
                      </div>
                      <div>
                        <label className="text-[12px] font-semibold text-[#3c5637] block mb-1">
                          Business Number / Reseller ID
                        </label>
                        <input
                          className="w-full bg-[#eff6e6] text-[#6a9415] px-4 py-2.5 rounded-xl text-[14px] border border-[#dbe6d1] focus:outline-none focus:ring-2 focus:ring-[#2d5c27]"
                          placeholder="CRA # or Reseller Lic."
                          type="text"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[12px] font-semibold text-[#3c5637] block mb-1">
                          Contact Name *
                        </label>
                        <input
                          className="w-full bg-[#eff6e6] text-[#6a9415] px-4 py-2.5 rounded-xl text-[14px] border border-[#dbe6d1] focus:outline-none focus:ring-2 focus:ring-[#2d5c27]"
                          placeholder="Full Name"
                          required
                          type="text"
                        />
                      </div>
                      <div>
                        <label className="text-[12px] font-semibold text-[#3c5637] block mb-1">
                          Phone Number *
                        </label>
                        <input
                          className="w-full bg-[#eff6e6] text-[#6a9415] px-4 py-2.5 rounded-xl text-[14px] border border-[#dbe6d1] focus:outline-none focus:ring-2 focus:ring-[#2d5c27]"
                          placeholder="647-000-0000"
                          required
                          type="tel"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[12px] font-semibold text-[#3c5637] block mb-1">
                        Business Email *
                      </label>
                      <input
                        className="w-full bg-[#eff6e6] text-[#6a9415] px-4 py-2.5 rounded-xl text-[14px] border border-[#dbe6d1] focus:outline-none focus:ring-2 focus:ring-[#2d5c27]"
                        placeholder="procurement@company.ca"
                        required
                        type="email"
                      />
                    </div>

                    <div>
                      <label className="text-[12px] font-semibold text-[#3c5637] block mb-1">
                        Product Lines of Interest *
                      </label>
                      <select className="w-full bg-[#eff6e6] text-[#6a9415] px-4 py-2.5 rounded-xl text-[14px] border border-[#dbe6d1] focus:outline-none focus:ring-2 focus:ring-[#2d5c27]">
                        <option>Freshwater Fish (IQF Ayer, Boal, Bata)</option>
                        <option>Frozen Vegetables &amp; Produce</option>
                        <option>Authentic Snacks &amp; Porota</option>
                        <option>Traditional Sweets &amp; Dairy</option>
                        <option>Grains, Lentils &amp; Dry Foods</option>
                        <option>Full Multi-Category Institutional Order</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[12px] font-semibold text-[#3c5637] block mb-1">
                        Message or Volume Specifications
                      </label>
                      <textarea
                        className="w-full bg-[#eff6e6] text-[#6a9415] px-4 py-2.5 rounded-xl text-[14px] border border-[#dbe6d1] focus:outline-none focus:ring-2 focus:ring-[#2d5c27]"
                        placeholder="Approximate pallet volume, weekly or monthly requirements, store locations..."
                        rows={3}
                      />
                    </div>

                    <button
                      className="w-full bg-[#204b1d] hover:bg-[#163714] text-white text-[14px] font-semibold py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                      type="submit"
                    >
                      <span>Submit Wholesale Catalog Request</span>
                      <span className="material-symbols-outlined text-[18px]">send</span>
                    </button>
                  </form>

                  {formSubmitted && (
                    <div className="mt-4 p-4 bg-[#c3eabe] rounded-xl text-[#1b3e17] text-[14px] font-medium text-center border border-[#aad1a6]">
                      Thank you! Your institutional inquiry has been forwarded to our Scarborough distribution team. We will review your account credentials and respond within 1 business day.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* FOOTER                                                    */}
      {/* ========================================================= */}
      <footer className="w-full bg-[#e3ebdb] text-[#6a9415] border-t border-[#d5e0cb]">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <img
                  src="/images/rose-brand-logo-only.png"
                  alt="The Rose Brand Logo"
                  className="h-12 w-auto object-contain"
                />
              </div>
              <p className="text-[14px] text-[#3c5637] leading-relaxed">
                Wholesale food import, commercial supply-chain logistics, and premium ethnic staples distributed with certified quality across North America.
              </p>
              <span className="text-[12px] font-bold text-[#7fae1c]">
                Quality You Trust. Products You Love.
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-display font-semibold text-[17px] text-[#6a9415]">
                Quick Links
              </span>
              <ul className="flex flex-col gap-2 text-[14px]">
                <li><a href="#" className="text-[#3c5637] hover:text-[#6a9415] transition-colors">Home</a></li>
                <li><a href="#about" className="text-[#3c5637] hover:text-[#6a9415] transition-colors">About Us</a></li>
                <li><a href="#product-catalog" className="text-[#3c5637] hover:text-[#6a9415] transition-colors">All Product Categories</a></li>
                <li><a href="#pillars" className="text-[#3c5637] hover:text-[#6a9415] transition-colors">Why Partner With Us</a></li>
                <li><a href="#wholesale-inquiry" className="text-[#3c5637] hover:text-[#6a9415] transition-colors">Wholesale Inquiry</a></li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-display font-semibold text-[17px] text-[#6a9415]">
                Product Categories
              </span>
              <ul className="flex flex-col gap-2 text-[14px] text-[#3c5637]">
                <li><a href="#product-catalog" className="hover:text-[#6a9415] transition-colors">Cold-Chain Fish &amp; Seafood</a></li>
                <li><a href="#product-catalog" className="hover:text-[#6a9415] transition-colors">Ethnic Snacks &amp; Confectionery</a></li>
                <li><a href="#product-catalog" className="hover:text-[#6a9415] transition-colors">Packaged Dry Foods &amp; Spices</a></li>
                <li><a href="#product-catalog" className="hover:text-[#6a9415] transition-colors">Wholesale Grain &amp; Rice</a></li>
                <li><a href="#product-catalog" className="hover:text-[#6a9415] transition-colors">Fresh &amp; Frozen Vegetables</a></li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-display font-semibold text-[17px] text-[#6a9415]">
                Corporate Headquarters
              </span>
              <address className="not-italic text-[14px] text-[#3c5637] flex flex-col gap-2">
                <p>
                  760 Birchmount Rd # 42,
                  <br />
                  Scarborough, ON, Canada
                </p>
                <p>Phone: 647-778-2595</p>
                <p>Email: info@jamunafoods.com</p>
                <div className="mt-2 inline-flex items-center gap-2 bg-[#d6e3cd] px-3.5 py-1.5 rounded-full w-fit">
                  <span className="text-[12px] font-bold text-[#7fae1c]">
                    HACCP &amp; Cold Chain Certified
                  </span>
                </div>
              </address>
            </div>
          </div>

          <div className="mt-14 pt-6 border-t border-[#d0dec4] flex flex-col sm:flex-row items-center justify-between gap-4 text-[#4e6749] text-[12px] font-medium">
            <div>© 2024 The Rose Brand. All Rights Reserved. Institutional B2B Distribution.</div>
            <div>Strictly Wholesale Inquiries Only. No Retail Ordering.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
