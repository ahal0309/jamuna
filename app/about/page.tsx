import Navbar from "../components/Navbar";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f4] text-[#222222] font-sans">
      <Navbar />

      {/* Compact Hero Section with Background Image */}
      <section className="relative w-full h-[260px] sm:h-[320px] overflow-hidden flex items-center">
        <img
          src="/images/hero-fish.webp"
          alt="The Rose Brand"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1e4620]/85 via-[#1e4620]/65 to-black/35" />
        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14">
          <h1 className="font-display text-[40px] sm:text-[52px] font-extrabold text-white tracking-tight leading-tight">
            About Us
          </h1>
          <p className="mt-2 text-[18px] sm:text-[22px] italic text-[#b5e253] font-medium">
            Born from tradition. Built on quality.
          </p>
        </div>
      </section>

      {/* Main Story Content — Centered Editorial Typography */}
      <main className="flex-1 w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 py-20 sm:py-24 flex justify-center">
        <section className="max-w-[820px] w-full text-center">
          <h2 className="font-display text-[36px] sm:text-[44px] font-extrabold text-[#6a9415] tracking-tight mb-8">
            Our Story
          </h2>

          <div
            className="space-y-7 text-[19px] sm:text-[21px] leading-[1.9] text-[#2f452b] font-normal"
            style={{ fontFamily: "Georgia, Cambria, 'Times New Roman', serif" }}
          >
            <p>
              Rose began in the early 2000s with a simple idea: everyone should be able to enjoy the foods they grew up with, wherever they live. For many families who made Canada their home, the familiar flavours of their childhood kitchens were hard to find. Rose set out to close that gap.
            </p>
            <p>
              From the start, we focused on carefully selecting and supplying frozen fish, vegetables, snacks, and authentic specialty foods to grocers and households across Canada. We built our name slowly and honestly, one product and one customer at a time, earning the trust of families who count on us for quality and consistency.
            </p>
            <p>
              Our roots are in South Asian food traditions. These are the flavours of home cooking, family gatherings, festivals, and the everyday meals that bring people together around the table. As the years went on, Rose was also embraced by communities from around the world who share our love of good, authentic food. Today, our customers come from many cultures and backgrounds, and that diversity inspires us to keep growing.
            </p>
            <p>
              What started as a small selection has become a familiar name on store shelves. We’re proud of how far we’ve come, and we’re even more excited about where we’re going.
            </p>
          </div>
        </section>
      </main>

      {/* Footer — Same Full Green Footer as Home Page */}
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
                <li><a href="/" className="text-white/90 hover:text-white hover:underline transition-colors">Home</a></li>
                <li><a href="/about" className="text-white/90 hover:text-white hover:underline transition-colors">About Us</a></li>
                <li><a href="/#what-we-offer" className="text-white/90 hover:text-white hover:underline transition-colors">What We Offer</a></li>
                <li><a href="/#pillars" className="text-white/90 hover:text-white hover:underline transition-colors">Why Partner With Us</a></li>
                <li><a href="/#wholesale-inquiry" className="text-white/90 hover:text-white hover:underline transition-colors">Wholesale Inquiry</a></li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-display font-bold text-[22px] text-white">
                Product Categories
              </span>
              <ul className="flex flex-col gap-2.5 text-[16px]">
                <li><a href="/#what-we-offer" className="text-white/90 hover:text-white hover:underline transition-colors">Whole Fish</a></li>
                <li><a href="/#what-we-offer" className="text-white/90 hover:text-white hover:underline transition-colors">Block Fish</a></li>
                <li><a href="/#what-we-offer" className="text-white/90 hover:text-white hover:underline transition-colors">Frozen Vegetables</a></li>
                <li><a href="/#what-we-offer" className="text-white/90 hover:text-white hover:underline transition-colors">Snacks</a></li>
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
