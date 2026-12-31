"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "./components/Navbar";

export default function HomePage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<number>(0);
  const [aboutScrollProgress, setAboutScrollProgress] = useState<number>(0);

  const productCategories = [
    {
      id: "fish",
      title: "Fish",
      tagline: "Wild caught & river sourced freshness",
      image: "/images/hero-fish.webp",
      desc: "Authentic Hilsha (Ilish), Boal, Ayre, Rohu, Katla, and freshwater river catches.",
      subcategories: [
        "Block 250 grams",
        "Whole fish",
        "Block fish 500 grams",
        "Vacuum pack",
      ],
    },
    {
      id: "snacks",
      title: "Snacks",
      tagline: "Traditional flatbreads & savouries",
      image: "/images/hero-fish.webp",
      desc: "Multi-layered Porotas, Aloo Porota, Dal Puri, and crisp authentic Singaras.",
      subcategories: [],
    },
    {
      id: "sweet",
      title: "Sweet",
      tagline: "Authentic festive confections",
      image: "/images/hero-fish.webp",
      desc: "Classic Gulab Jamun, spongy Bengali Rasgulla, Chomchom, and Saffron Rasmalai.",
      subcategories: [],
    },
    {
      id: "vegetables",
      title: "Vegetables",
      tagline: "Farm fresh flash-frozen vegetables",
      image: "/images/hero-fish.webp",
      desc: "Pointed Gourd (Potol), Snake Gourd (Chichinga), Green Jackfruit, and Taro Root.",
      subcategories: [],
    },
  ];

  const aboutWords =
    "At Rose, we bring authentic South Asian frozen fish, vegetables, snacks, and specialty foods to families across Canada — honoring tradition with trusted quality since the early 2000s.".split(" ");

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
        // Start revealing as the section enters the bottom of the screen (85% down),
        // and finish completely (100%) when the section top reaches the navbar area (12% down)
        const scrollStart = windowHeight * 0.85;
        const scrollEnd = windowHeight * 0.12;
        const progress = Math.max(
          0,
          Math.min(1, (scrollStart - rect.top) / (scrollStart - scrollEnd))
        );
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
      <Navbar />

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
      {/* SECTION 2: ABOUT ROSE â€” WITH EXTENDED SPLIT BACKGROUND    */}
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
            {/* Left 50% Column: Image (hidden on mobile, visible on tablet/desktop) */}
            <div className="hidden sm:flex w-full justify-center lg:justify-center px-6 sm:px-10 lg:pl-12 lg:pr-10 py-16 lg:py-24">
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
              <div className="flex items-center gap-3 mb-4">
                <span className="h-1 w-10 bg-[#8cbd24] rounded-full" />
                <span className="text-[18px] sm:text-[22px] font-extrabold text-[#6a9415] tracking-widest uppercase">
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
                  Born from tradition.
                </span>{" "}
                <span
                  className="transition-colors duration-300"
                  style={{
                    color: aboutScrollProgress > 0.3 ? "#7fae1c" : "#b0c48e",
                  }}
                >
                  Built on quality.
                </span>
              </h2>

              {/* Word-by-Word Scroll Faded Color Animation (3-line summary) */}
              <p className="text-[17px] sm:text-[19px] leading-[1.8] font-medium select-none line-clamp-3">
                {aboutWords.map((word, index) => {
                  const wordProgressThreshold = index / aboutWords.length;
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

              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#b5e253] hover:bg-[#a3d43d] text-[#1e4620] font-bold text-[14px] uppercase tracking-wider px-6 py-3 shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>About Us</span>
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 2B: WHAT WE OFFER â€” HOVER-REVEAL CARDS            */}
      {/* ========================================================= */}
      <section className="w-full py-20 lg:py-24 bg-[#eef5e6] border-t border-[#dce8d3]" id="what-we-offer">
        <div className="max-w-[1200px] w-full mx-auto px-6 sm:px-10 lg:px-14">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[12px] font-bold text-[#7fae1c] uppercase tracking-widest block mb-1">
              WHO WE ARE
            </span>
            <h2 className="font-display text-[32px] sm:text-[40px] font-extrabold text-[#6a9415] tracking-tight">
              What We Offer
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#3c5637] mt-2 leading-relaxed">
              At Rose, we bring together a range of products that make it easy to cook and enjoy authentic meals at home.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              className="d_card group"
              style={{ ["--card-bg" as string]: "url('/images/offer-frozen-fish.jpg')" }}
            >
              <div className="d_card_content">
                <h3 className="d_card_heading font-display text-[22px] font-extrabold tracking-wide text-white drop-shadow">
                  Frozen Fish
                </h3>
                <p className="text-[15px] italic leading-relaxed text-white/95">
                  Carefully selected and frozen to keep their freshness and flavour, ready for your favourite curries, fries, and traditional recipes.
                </p>
              </div>
            </div>

            <div
              className="d_card group"
              style={{ ["--card-bg" as string]: "url('/images/offer-frozen-vegetables.jpg')" }}
            >
              <div className="d_card_content">
                <h3 className="d_card_heading font-display text-[22px] font-extrabold tracking-wide text-white drop-shadow">
                  Frozen Vegetables
                </h3>
                <p className="text-[15px] italic leading-relaxed text-white/95">
                  Convenient, high-quality vegetables, including varieties that can be hard to find in regular grocery stores.
                </p>
              </div>
            </div>

            <div
              className="d_card group"
              style={{ ["--card-bg" as string]: "url('/images/offer-snacks.jpg')" }}
            >
              <div className="d_card_content">
                <h3 className="d_card_heading font-display text-[22px] font-extrabold tracking-wide text-white drop-shadow">
                  Snacks
                </h3>
                <p className="text-[15px] italic leading-relaxed text-white/95">
                  Familiar treats and savoury bites for tea time, gatherings, and everyday cravings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 3: STICKY STACKING CARDS (VISION, MISSION, VALUES) */}
      {/* ========================================================= */}
      <div className="relative w-full">
        {/* SLIDE 1: OUR VISION */}
        <section
          id="vision"
          className="md:sticky md:top-0 z-10 w-full min-h-[auto] md:min-h-screen py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-[#d62839] via-[#c91f30] to-[#a81827] text-white flex items-center overflow-hidden"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#b5e253]/18 blur-3xl" />
          <div className="relative z-10 max-w-[1360px] w-full mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[44px] sm:text-[56px] lg:text-[68px] font-extrabold tracking-tight leading-[1.05] text-white mb-5">
                Our Vision
              </h2>
              <p className="text-[20px] sm:text-[24px] font-bold text-[#b5e253] leading-snug mb-7">
                To bring the world&apos;s flavours to every Canadian table.
              </p>
              <div className="space-y-5 text-[16px] sm:text-[17.5px] text-white/90 leading-[1.8] max-w-2xl">
                <p>
                  Canada is one of the most diverse countries in the world, home to people from every corner of the globe. We believe every family deserves access to food that feels like home, and every Canadian deserves the chance to discover new flavours from other cultures.
                </p>
                <p>
                  Our vision is to grow Rose into a trusted, diverse food brand that connects communities through authentic products, consistent quality, and respect for the traditions behind every dish. We want Rose to be the name people look for when they want food that&apos;s real, reliable, and full of flavour.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full aspect-[4/3] lg:aspect-[4/5] max-h-[68vh] rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.32)] border border-white/15 group">
                <img
                  src="/images/hero-fish.webp"
                  alt="Our Vision — authentic Rose Brand foods"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </section>

        {/* SLIDE 2: OUR MISSION */}
        <section
          id="mission"
          className="md:sticky md:top-0 z-20 w-full min-h-[auto] md:min-h-screen py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-[#0f6b5c] via-[#135c50] to-[#1e4620] text-white flex items-center overflow-hidden rounded-t-[24px] sm:rounded-t-[36px] shadow-[0_-22px_60px_rgba(0,0,0,0.28)]"
        >
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#b5e253]/15 blur-3xl" />
          <div className="relative z-10 max-w-[1360px] w-full mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[44px] sm:text-[56px] lg:text-[68px] font-extrabold tracking-tight leading-[1.05] text-white mb-5">
                Our Mission
              </h2>
              <p className="text-[20px] sm:text-[24px] font-bold text-[#b5e253] leading-snug mb-4">
                Quality you can taste. Trust you can count on.
              </p>
              <p className="text-[16px] text-white/90 mb-8 leading-relaxed max-w-2xl">
                Our mission guides everything we do, from the suppliers we choose to the products we put on shelves:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-t border-white/20 pt-8">
                <div className="border-l-4 border-[#b5e253] pl-4">
                  <h3 className="font-display text-[18px] font-bold text-white mb-1">Careful sourcing</h3>
                  <p className="text-[14.5px] text-white/85 leading-relaxed">
                    We partner with suppliers who share our commitment to quality, freshness, and authenticity.
                  </p>
                </div>
                <div className="border-l-4 border-[#b5e253] pl-4">
                  <h3 className="font-display text-[18px] font-bold text-white mb-1">Thoughtful selection</h3>
                  <p className="text-[14.5px] text-white/85 leading-relaxed">
                    Every product is chosen to meet the standards our customers have trusted for over two decades.
                  </p>
                </div>
                <div className="border-l-4 border-[#b5e253] pl-4">
                  <h3 className="font-display text-[18px] font-bold text-white mb-1">Reliable distribution</h3>
                  <p className="text-[14.5px] text-white/85 leading-relaxed">
                    We work to make sure Rose products reach stores and kitchens across Canada in excellent condition, ready to enjoy.
                  </p>
                </div>
                <div className="border-l-4 border-[#b5e253] pl-4">
                  <h3 className="font-display text-[18px] font-bold text-white mb-1">Continuous growth</h3>
                  <p className="text-[14.5px] text-white/85 leading-relaxed">
                    We keep expanding our selection so we can bring more of the flavours our customers love.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full aspect-[4/3] lg:aspect-[4/5] max-h-[68vh] rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.32)] border border-white/15 group">
                <img
                  src="/images/offer-frozen-fish.jpg"
                  alt="Our Mission — quality frozen fish sourcing"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </section>

        {/* SLIDE 3: OUR VALUES */}
        <section
          id="values"
          className="md:sticky md:top-0 z-30 w-full min-h-[auto] md:min-h-screen py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-[#c91f30] via-[#d62839] to-[#a81827] text-white flex items-center overflow-hidden rounded-t-[24px] sm:rounded-t-[36px] shadow-[0_-22px_60px_rgba(0,0,0,0.28)]"
        >
          <div className="pointer-events-none absolute -bottom-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#13b095]/22 blur-3xl" />
          <div className="relative z-10 max-w-[1360px] w-full mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[44px] sm:text-[56px] lg:text-[68px] font-extrabold tracking-tight leading-[1.05] text-white mb-10">
                Our Values
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 border-t border-white/20 pt-8">
                <div>
                  <h3 className="font-display text-[20px] font-extrabold text-[#b5e253] mb-1.5">Tradition</h3>
                  <p className="text-[14.5px] text-white/90 leading-relaxed">
                    We honour the recipes, ingredients, and food cultures that have been passed down through generations.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[20px] font-extrabold text-[#b5e253] mb-1.5">Quality</h3>
                  <p className="text-[14.5px] text-white/90 leading-relaxed">
                    We never cut corners. If a product doesn&apos;t meet our standards, it doesn&apos;t carry our name.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[20px] font-extrabold text-[#b5e253] mb-1.5">Trust</h3>
                  <p className="text-[14.5px] text-white/90 leading-relaxed">
                    Our customers rely on us to deliver the same great quality every time, and we take that responsibility seriously.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[20px] font-extrabold text-[#b5e253] mb-1.5">Community</h3>
                  <p className="text-[14.5px] text-white/90 leading-relaxed">
                    Food brings people together. We&apos;re proud to serve communities across Canada and to be part of their celebrations, traditions, and daily lives.
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <h3 className="font-display text-[20px] font-extrabold text-[#b5e253] mb-1.5">Growth</h3>
                  <p className="text-[14.5px] text-white/90 leading-relaxed">
                    We&apos;re always looking for new ways to serve our customers better, with more products, more variety, and more flavours.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full aspect-[4/3] lg:aspect-[4/5] max-h-[68vh] rounded-3xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.32)] border border-white/15 group">
                <img
                  src="/images/offer-snacks.jpg"
                  alt="Our Values — traditional South Asian foods"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </section>
      </div>
      {/* ========================================================= */}
      {/* SECTION 5: WHY PARTNER WITH THE ROSE BRAND                */}
      {/* ========================================================= */}
      <section className="w-full py-24 lg:py-28 bg-[#eff6e6] border-t border-[#dce8d3]" id="pillars">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block text-[11px] font-extrabold text-[#1e4620] bg-[#b5e253] px-4 py-1.5 rounded-full uppercase tracking-[0.22em] shadow-xs mb-4">
              Commercial Excellence
            </span>
            <h2 className="font-display text-[36px] md:text-[46px] font-extrabold text-[#6a9415] tracking-tight leading-tight">
              Why Partner With The Rose Brand
            </h2>
            <p className="text-[16px] sm:text-[17px] text-[#3c5637] mt-3 leading-relaxed">
              From international harvest terminals to supermarket display freezers, we deliver continuity, regulatory certitude, and customer-first support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
            {/* Pillar 1 */}
            <div className="group relative overflow-hidden bg-white p-8 md:p-10 rounded-[28px] shadow-[0_10px_30px_rgba(30,70,32,0.06)] border border-[#dce8d3] flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_50px_rgba(30,70,32,0.14)] hover:border-[#b5e253]">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#b5e253] via-[#7fae1c] to-[#0f6b5c] opacity-80 group-hover:h-2 transition-all duration-300" />
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute top-5 right-6 font-display text-[56px] font-black leading-none text-[#6a9415]/[0.08] group-hover:text-[#6a9415]/[0.14] transition-colors"
              >
                01
              </span>
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#b5e253] to-[#7fae1c] flex items-center justify-center text-[#1e4620] shadow-md mb-6 transition-transform duration-300 group-hover:scale-110">
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07" />
                  </svg>
                </div>
                <h3 className="font-display font-extrabold text-[22px] text-[#1e4620] leading-snug mb-3 group-hover:text-[#6a9415] transition-colors">
                  Direct Import &amp; Cold-Chain Control
                </h3>
                <p className="text-[15px] text-[#3c5637] leading-relaxed">
                  Every shipment is monitored with real-time temperature telematics. We avoid third-party handling risks to guarantee maximum product integrity upon arrival.
                </p>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="group relative overflow-hidden bg-white p-8 md:p-10 rounded-[28px] shadow-[0_10px_30px_rgba(30,70,32,0.06)] border border-[#dce8d3] flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_50px_rgba(214,40,57,0.14)] hover:border-[#d62839]/40">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#d62839] via-[#c91f30] to-[#a81827] opacity-85 group-hover:h-2 transition-all duration-300" />
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute top-5 right-6 font-display text-[56px] font-black leading-none text-[#d62839]/[0.08] group-hover:text-[#d62839]/[0.14] transition-colors"
              >
                02
              </span>
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#d62839] to-[#a81827] flex items-center justify-center text-white shadow-md mb-6 transition-transform duration-300 group-hover:scale-110">
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>
                <h3 className="font-display font-extrabold text-[22px] text-[#1e4620] leading-snug mb-3 group-hover:text-[#c91f30] transition-colors">
                  Canadian Distribution Network
                </h3>
                <p className="text-[15px] text-[#3c5637] leading-relaxed">
                  Centrally hubbed at our Scarborough corporate facility, servicing regional supermarket chains, specialized ethnic grocers, and commercial food groups across Ontario and nationwide.
                </p>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="group relative overflow-hidden bg-white p-8 md:p-10 rounded-[28px] shadow-[0_10px_30px_rgba(30,70,32,0.06)] border border-[#dce8d3] flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_50px_rgba(15,107,92,0.14)] hover:border-[#0f6b5c]/40">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0f6b5c] via-[#135c50] to-[#b5e253] opacity-85 group-hover:h-2 transition-all duration-300" />
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute top-5 right-6 font-display text-[56px] font-black leading-none text-[#0f6b5c]/[0.08] group-hover:text-[#0f6b5c]/[0.14] transition-colors"
              >
                03
              </span>
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0f6b5c] to-[#1e4620] flex items-center justify-center text-[#b5e253] shadow-md mb-6 transition-transform duration-300 group-hover:scale-110">
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                </div>
                <h3 className="font-display font-extrabold text-[22px] text-[#1e4620] leading-snug mb-3 group-hover:text-[#0f6b5c] transition-colors">
                  Reliable Retailer Supply Chain
                </h3>
                <p className="text-[15px] text-[#3c5637] leading-relaxed">
                  Guaranteed replenishment cycles, standardized master carton packaging, UPC coding, and complete institutional traceability for smooth store-level merchandising.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* ========================================================= */}
      {/* SECTION 6: WHOLESALE INQUIRY & CONTACT                    */}
      {/* ========================================================= */}
      <section className="w-full py-20 lg:py-24 bg-[#faf8f4] border-t border-[#e5e2d9]" id="wholesale-inquiry">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="overflow-hidden rounded-[32px] shadow-[0_24px_70px_rgba(30,70,32,0.12)] grid grid-cols-1 lg:grid-cols-12 border border-[#e0e4d8]">
            {/* Left Column: Deep Green Architectural Brand Panel */}
            <div className="relative overflow-hidden lg:col-span-5 bg-gradient-to-br from-[#1e4620] via-[#135c50] to-[#0f6b5c] text-white p-9 sm:p-12 flex flex-col justify-between">
              <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#b5e253]/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-[#d62839]/25 blur-3xl" />

              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#b5e253] mb-5">
                  <span className="w-6 h-0.5 bg-[#b5e253]" />
                  Wholesale &amp; Distribution
                </span>
                <h2 className="font-display text-[36px] sm:text-[42px] font-extrabold tracking-tight leading-[1.08] text-white">
                  Let&apos;s build a lasting{" "}
                  <span className="text-[#b5e253]">supply partnership.</span>
                </h2>
                <p className="text-[15.5px] text-white/80 mt-5 leading-relaxed">
                  Reach our Scarborough sales team directly for container pricing, pallet allocations, delivery schedules, and current availability sheets.
                </p>
              </div>

              <div className="relative z-10 mt-12 space-y-5 border-t border-white/15 pt-8">
                <a href="tel:+14164185957" className="group flex items-center gap-4 hover:translate-x-1 transition-transform">
                  <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[#b5e253] shrink-0 group-hover:bg-[#b5e253] group-hover:text-[#1e4620] transition-colors">
                    <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-white/60 block">Sales Desk</span>
                    <span className="font-display text-[17px] font-bold text-white">+1 (416) 418-5957</span>
                  </div>
                </a>

                <a href="mailto:info@jamunafoods.com" className="group flex items-center gap-4 hover:translate-x-1 transition-transform">
                  <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[#b5e253] shrink-0 group-hover:bg-[#b5e253] group-hover:text-[#1e4620] transition-colors">
                    <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-white/60 block">Email</span>
                    <span className="font-display text-[17px] font-bold text-white">info@jamunafoods.com</span>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[#b5e253] shrink-0">
                    <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-white/60 block">Distribution Center</span>
                    <p className="font-display text-[16px] font-bold text-white leading-snug">
                      Unit 42 760 Birchmount Road,
                      <br />
                      Scarborough, ON
                      <br />
                      M1K 5H8
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Minimalist Architectural Underline Form */}
            <div className="lg:col-span-7 bg-white p-9 sm:p-12">
              <h3 className="font-display text-[26px] font-extrabold text-[#1e4620] tracking-tight">
                Wholesale Inquiry
              </h3>
              <p className="text-[14px] text-[#5c6d59] mt-1 mb-8">
                Strictly wholesale and institutional inquiries. Response within one business day.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[11px] font-bold text-[#6a9415] uppercase tracking-[0.14em] mb-1.5">
                      Company / Store Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Metro Foods"
                      className="w-full py-2.5 bg-transparent border-0 border-b-2 border-[#dce1d5] text-[15px] text-[#1e4620] placeholder:text-[#98a696] focus:outline-none focus:border-[#6a9415] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#6a9415] uppercase tracking-[0.14em] mb-1.5">
                      Address *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Street, City, Province"
                      className="w-full py-2.5 bg-transparent border-0 border-b-2 border-[#dce1d5] text-[15px] text-[#1e4620] placeholder:text-[#98a696] focus:outline-none focus:border-[#6a9415] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[11px] font-bold text-[#6a9415] uppercase tracking-[0.14em] mb-1.5">
                      Contact Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Full Name"
                      className="w-full py-2.5 bg-transparent border-0 border-b-2 border-[#dce1d5] text-[15px] text-[#1e4620] placeholder:text-[#98a696] focus:outline-none focus:border-[#6a9415] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#6a9415] uppercase tracking-[0.14em] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="647-000-0000"
                      className="w-full py-2.5 bg-transparent border-0 border-b-2 border-[#dce1d5] text-[15px] text-[#1e4620] placeholder:text-[#98a696] focus:outline-none focus:border-[#6a9415] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[11px] font-bold text-[#6a9415] uppercase tracking-[0.14em] mb-1.5">
                      Business Email *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="procurement@company.ca"
                      className="w-full py-2.5 bg-transparent border-0 border-b-2 border-[#dce1d5] text-[15px] text-[#1e4620] placeholder:text-[#98a696] focus:outline-none focus:border-[#6a9415] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#6a9415] uppercase tracking-[0.14em] mb-1.5">
                      Product Lines of Interest *
                    </label>
                    <select
                      required
                      className="w-full py-2.5 bg-transparent border-0 border-b-2 border-[#dce1d5] text-[15px] text-[#1e4620] focus:outline-none focus:border-[#6a9415] transition-colors"
                    >
                      <option value="whole-fish">Whole Fish</option>
                      <option value="block-fish">Block Fish (250g / 500g / Vacuum Pack)</option>
                      <option value="frozen-vegetables">Frozen Vegetables</option>
                      <option value="snacks">Snacks</option>
                      <option value="all">All Product Lines</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#6a9415] uppercase tracking-[0.14em] mb-1.5">
                    Message or Volume Specifications
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Approximate pallet volume, delivery frequency, or store locations..."
                    className="w-full py-2.5 bg-transparent border-0 border-b-2 border-[#dce1d5] text-[15px] text-[#1e4620] placeholder:text-[#98a696] focus:outline-none focus:border-[#6a9415] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-10 bg-[#b5e253] hover:bg-[#1e4620] text-[#1e4620] hover:text-white font-extrabold text-[13px] uppercase tracking-[0.16em] py-4 rounded-full transition-all duration-300 flex items-center justify-center gap-2.5 shadow-sm hover:shadow-lg cursor-pointer"
                >
                  <span>Submit Inquiry</span>
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </button>
              </form>

              {formSubmitted && (
                <div className="mt-6 p-4 bg-[#eef5e6] rounded-xl text-[#1e4620] text-[14px] font-medium border border-[#b5e253]">
                  Thank you! Your inquiry has been received by our Scarborough team. We will respond within one business day.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* FOOTER                                                    */}
      {/* ========================================================= */}
      <footer className="relative overflow-hidden w-full bg-[#b5e253] text-white border-t border-[#9ecb3c]">
        {/* Background Watermark: Shadowed Brand Name */}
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
                <li><a href="#" className="text-white/90 hover:text-white hover:underline transition-colors">Home</a></li>
                <li><a href="/about" className="text-white/90 hover:text-white hover:underline transition-colors">About Us</a></li>
                <li><a href="#what-we-offer" className="text-white/90 hover:text-white hover:underline transition-colors">What We Offer</a></li>
                <li><a href="#pillars" className="text-white/90 hover:text-white hover:underline transition-colors">Why Partner With Us</a></li>
                <li><a href="#wholesale-inquiry" className="text-white/90 hover:text-white hover:underline transition-colors">Wholesale Inquiry</a></li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-display font-bold text-[22px] text-white">
                Product Categories
              </span>
              <ul className="flex flex-col gap-2.5 text-[16px]">
                <li><a href="#what-we-offer" className="text-white/90 hover:text-white hover:underline transition-colors">Whole Fish</a></li>
                <li><a href="#what-we-offer" className="text-white/90 hover:text-white hover:underline transition-colors">Block Fish</a></li>
                <li><a href="#what-we-offer" className="text-white/90 hover:text-white hover:underline transition-colors">Frozen Vegetables</a></li>
                <li><a href="#what-we-offer" className="text-white/90 hover:text-white hover:underline transition-colors">Snacks</a></li>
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
