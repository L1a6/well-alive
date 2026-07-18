"use client";

import { useEffect, useState } from "react";
import {
  Search,
  ShoppingBag,
  CornerUpLeft,
  Menu,
  X,
  ArrowUpRight,
  FlaskConical,
  Leaf,
  Droplets,
  Sun,
} from "lucide-react";

const NAV_LINKS = ["About", "Products", "Promotions", "Contact"];

const BG_IMAGE =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260624_110248_b62f758d-f68c-4045-a7b4-91771d6d0a0f.png&w=1280&q=85";

const AVATAR_IMAGE =
  "https://polo-pecan-73837341.figma.site/_assets/v11/ca8093996e970200cbcf8bde8744175e52da5a79.png";

const CAPSULE_INLINE_IMAGE =
  "https://polo-pecan-73837341.figma.site/_assets/v11/6a7de4fbe9c9e2315040607320a9ff5e93117bf4.png";

const PRODUCT_IMAGE =
  "https://polo-pecan-73837341.figma.site/_assets/v11/50ad042b3cd48a2e120ea3ba17c8cfeaf3cc334c.png";

const PANEL1_DECOR_IMAGE =
  "https://polo-pecan-73837341.figma.site/_assets/v11/6736cbe6e26afa2cd7c04a91892a79f7640785b5.png";

const PANEL3_PRODUCT_IMAGE =
  "https://polo-pecan-73837341.figma.site/_assets/v11/30e8f38d1f993c357a3be2721557fc899d5640fc.png";

type Word = {
  text: string;
  dim?: boolean;
  delay: string;
};

const LINE_1: Word[] = [
  { text: "The", delay: "delay-300" },
  { text: "Power", delay: "delay-400" },
  { text: "of", dim: true, delay: "delay-500" },
];

const LINE_2: Word[] = [
  { text: "Nature", dim: true, delay: "delay-600" },
  { text: "in", dim: true, delay: "delay-700" },
  { text: "Every", delay: "delay-800" },
];

function RevealWord({ word }: { word: Word }) {
  return (
    <span className="inline-block overflow-hidden align-bottom mr-[0.25em] last:mr-0">
      <span
        className={`animate-word-reveal ${word.dim ? "text-white/45" : "text-white"}`}
      >
        <span className={word.delay}>{word.text}</span>
      </span>
    </span>
  );
}

const CAROUSEL_CARDS = [
  {
    icon: FlaskConical,
    ring: "bg-black",
    text: "Experience our newly enhanced natural formula",
  },
  {
    icon: Leaf,
    ring: "bg-emerald-800",
    text: "Pure organic ingredients sourced sustainably",
  },
  {
    icon: Droplets,
    ring: "bg-cyan-800",
    text: "Advanced bioavailability for maximum absorption",
  },
  {
    icon: Sun,
    ring: "bg-amber-700",
    text: "Clinically tested for daily energy & vitality",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % CAROUSEL_CARDS.length);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col relative overflow-hidden"
      style={{
        backgroundImage: `url(${BG_IMAGE})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Navbar */}
      <nav className="animate-fade-in relative z-40 flex items-center justify-between px-5 sm:px-8 lg:px-10 py-4 lg:py-5">
        <div
          className="animate-slide-left delay-200 font-[family-name:var(--font-dm-sans)] font-medium text-white text-[30px]"
          style={{ letterSpacing: "-0.05em" }}
        >
          TerraElix
        </div>

        <div className="animate-fade-in delay-400 hidden md:flex items-center gap-10 font-[family-name:var(--font-dm-sans)] font-medium text-[18px] text-white/90">
          {NAV_LINKS.map((link) => (
            <a key={link} href="#" className="hover:text-white transition-colors">
              {link}
            </a>
          ))}
        </div>

        <div className="animate-slide-right delay-300 flex items-center gap-4 lg:gap-5">
          <button aria-label="Search" className="text-white hover:opacity-70 transition-opacity">
            <Search size={20} strokeWidth={1.5} />
          </button>
          <button aria-label="Bag" className="text-white hover:opacity-70 transition-opacity hidden sm:inline-flex">
            <ShoppingBag size={20} strokeWidth={1.5} />
          </button>
          <button aria-label="Return" className="text-white hover:opacity-70 transition-opacity hidden sm:inline-flex">
            <CornerUpLeft size={20} strokeWidth={1.5} />
          </button>
          <img
            src={AVATAR_IMAGE}
            alt="Account avatar"
            className="w-8 h-8 lg:w-10 lg:h-10 rounded-full object-cover"
          />
          <button
            aria-label="Toggle menu"
            className="md:hidden text-white"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay menu */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black/90 z-30 flex flex-col items-center justify-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className="text-2xl text-white font-[family-name:var(--font-dm-sans)] font-medium"
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>
      )}

      {/* Hero content */}
      <section className="relative z-10 flex-1 flex flex-col justify-center px-5 sm:px-8 lg:px-10">
        <h1
          className="font-[family-name:var(--font-dm-sans)] font-normal text-[48px] leading-[50px] sm:text-[80px] sm:leading-[72px] md:text-[110px] md:leading-[95px] lg:text-[130px] lg:leading-[110px] xl:text-[155px] xl:leading-[125px]"
          style={{ letterSpacing: "-0.05em" }}
        >
          <span className="block">
            {LINE_1.map((w) => (
              <RevealWord key={w.text} word={w} />
            ))}
          </span>
          <span className="block">
            {LINE_2.map((w) => (
              <RevealWord key={w.text} word={w} />
            ))}
          </span>
          <span className="block">
            <RevealWord word={{ text: "Capsule", delay: "delay-900" }} />
            <img
              src={CAPSULE_INLINE_IMAGE}
              alt=""
              className="animate-scale-in delay-1000 hidden sm:inline-block align-middle ml-2 lg:ml-4 w-auto"
              style={{ height: "clamp(60px, 10vw, 160px)" }}
            />
          </span>
        </h1>

        {/* CTA */}
        <div className="animate-fade-up delay-600 mt-8 sm:mt-12 lg:mt-[75px] flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8 lg:gap-[50px]">
          <button
            className="w-full sm:w-[240px] md:w-[280px] lg:w-[310px] h-14 sm:h-16 lg:h-[72px] bg-black text-white rounded-md flex items-center justify-center gap-2 font-[family-name:var(--font-inter)] font-medium text-base sm:text-lg md:text-xl lg:text-2xl hover:opacity-90 transition-opacity"
            style={{ letterSpacing: "-0.03em" }}
          >
            Explore Now
            <ArrowUpRight size={22} />
          </button>
          <p
            className="text-white max-w-[310px] font-[family-name:var(--font-inter)] font-normal text-sm sm:text-base lg:text-lg"
            style={{ lineHeight: 1.45, letterSpacing: "-0.03em" }}
          >
            Discover our new plant-based supplements for daily balance and
            clean energy.
          </p>
        </div>
      </section>

      {/* Mobile / tablet product image */}
      <div className="lg:hidden relative z-10 mb-[-180px] sm:mb-[-220px]">
        <img
          src={PRODUCT_IMAGE}
          alt="TerraElix product"
          className="animate-scale-in delay-800 w-[180%] sm:w-[151%] max-w-[1296px] object-contain mx-auto drop-shadow-2xl"
        />
      </div>

      {/* Bottom 3-panel grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-[2fr_1fr_2fr]">
        {/* Panel 1 */}
        <div className="animate-fade-up delay-900 relative bg-[#ECEDEC] px-6 sm:px-10 py-10 sm:py-12 overflow-hidden min-h-[260px]">
          <div className="relative z-10">
            <p
              className="font-[family-name:var(--font-dm-sans)] font-normal text-2xl sm:text-[28px] lg:text-[35px] leading-[1.1] max-w-[350px] text-black"
              style={{ letterSpacing: "-0.05em" }}
            >
              Start your personalized path to natural balance
            </p>
            <a
              href="#"
              className="inline-block mt-6 underline text-black font-[family-name:var(--font-inter)] font-normal text-base lg:text-lg"
              style={{ letterSpacing: "-0.03em" }}
            >
              Personal Assessment
            </a>
          </div>
          <img
            src={PANEL1_DECOR_IMAGE}
            alt=""
            className="absolute right-0 bottom-0 h-full object-contain mix-blend-multiply pointer-events-none"
          />
        </div>

        {/* Panel 2 */}
        <div className="animate-fade-up delay-1000 bg-[#FEFDF9] px-6 sm:px-8 py-10 sm:py-12 flex flex-col justify-between min-h-[260px]">
          <div className="relative flex-1">
            {CAROUSEL_CARDS.map((card, i) => {
              const Icon = card.icon;
              const isActive = i === activeCard;
              return (
                <div
                  key={card.text}
                  className={`flex items-center gap-4 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive
                      ? "opacity-100 translate-y-0 relative"
                      : "opacity-0 translate-y-4 absolute inset-0"
                  }`}
                >
                  <div
                    className={`shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center ${card.ring}`}
                  >
                    <Icon size={20} className="text-white" strokeWidth={1.5} />
                  </div>
                  <p
                    className="font-[family-name:var(--font-inter)] font-normal text-sm sm:text-base lg:text-lg text-black/80"
                    style={{ lineHeight: 1.2, letterSpacing: "-0.03em" }}
                  >
                    {card.text}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="flex gap-2 mt-8">
            {CAROUSEL_CARDS.map((card, i) => (
              <div
                key={card.text}
                className={`h-0.5 flex-1 rounded-full transition-colors duration-500 ${
                  i === activeCard ? "bg-black" : "bg-black/20"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Panel 3 */}
        <div className="animate-fade-up delay-1100 bg-black px-6 sm:px-10 py-10 sm:py-12 flex items-center gap-6 lg:gap-10 min-h-[260px]">
          <img
            src={PANEL3_PRODUCT_IMAGE}
            alt="TerraElix bottle"
            className="w-[120px] h-[82px] sm:w-[160px] sm:h-[110px] lg:w-[208px] lg:h-[142px] object-contain shrink-0"
          />
          <div>
            <p
              className="text-white font-[family-name:var(--font-inter)] font-normal text-2xl sm:text-3xl lg:text-[35px]"
              style={{ letterSpacing: "-0.05em" }}
            >
              +14K
            </p>
            <p
              className="text-white/60 font-[family-name:var(--font-inter)] font-normal text-sm sm:text-base lg:text-lg"
              style={{ lineHeight: 1.2 }}
            >
              People have already optimized their wellness
            </p>
          </div>
        </div>
      </div>

      {/* Desktop floating product image */}
      <img
        src={PRODUCT_IMAGE}
        alt="TerraElix product"
        className="animate-scale-in delay-700 hidden lg:block absolute z-0 object-contain"
        style={{
          width: "clamp(600px, 80vw, 1412px)",
          height: "auto",
          bottom: "-10%",
          right: "clamp(-400px, -20vw, -100px)",
        }}
      />
    </div>
  );
}
