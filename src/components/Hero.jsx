import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const HERO_SLIDES = [
  {
    id: "signage-lighting",
    category: "Signage and lighting",
    headline: "Be seen.",
    subcopy: "Signs that stand out by day and glow at night.",
    image: "/images/hero-slide-1.jpg",
    fallbackImage: "/images/hero-signage.jpg",
    alt: "Illuminated commercial storefront signage glowing at dusk",
  },
  {
    id: "branding-printing",
    category: "Graphic design, branding and printing",
    headline: "Be remembered.",
    subcopy: "Branding, print and merchandise people keep, wear and share.",
    image: "/images/hero-slide-2.jpg",
    fallbackImage: "/images/work-mugs.jpg",
    alt: "Custom brand identity collateral, print pieces, and merchandise",
  },
  {
    id: "fit-out-joinery",
    category: "Fit-out and joinery",
    headline: "Be trusted.",
    subcopy: "Finishing that shows you take your business seriously.",
    image: "/images/hero-slide-3.jpg",
    fallbackImage: "/images/work-office.jpg",
    alt: "Precision commercial fit-out and architectural joinery",
  },
  {
    id: "interior-design",
    category: "Interior design",
    headline: "Be welcomed.",
    subcopy: "Interiors that tell customers they are in the right place.",
    image: "/images/hero-slide-4.jpg",
    fallbackImage: "/images/work-jewellery.jpg",
    alt: "Warm, inviting commercial interior space designed for customer flow",
  },
];

const HOLD_DURATION = 4200;
const DELETE_SPEED = 36;
const TYPE_SPEED = 58;
const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayedHeadline, setDisplayedHeadline] = useState(
    HERO_SLIDES[0].headline
  );
  const [phase, setPhase] = useState("holding"); // "holding" | "deleting" | "typing"
  const [targetIndex, setTargetIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    if (isPaused || phase !== "holding") return;

    const holdTimer = window.setTimeout(() => {
      const next = (activeIndex + 1) % HERO_SLIDES.length;
      setTargetIndex(next);
      setPhase("deleting");
    }, HOLD_DURATION);

    return () => window.clearTimeout(holdTimer);
  }, [activeIndex, isPaused, phase]);

  useEffect(() => {
    if (phase === "holding") return;

    if (phase === "deleting") {
      if (displayedHeadline.length > 0) {
        const delTimer = window.setTimeout(() => {
          setDisplayedHeadline((prev) => prev.slice(0, -1));
        }, DELETE_SPEED);
        return () => window.clearTimeout(delTimer);
      } else {
        setActiveIndex(targetIndex);
        setPhase("typing");
      }
    }

    if (phase === "typing") {
      const fullText = HERO_SLIDES[targetIndex].headline;
      if (displayedHeadline.length < fullText.length) {
        const typeTimer = window.setTimeout(() => {
          setDisplayedHeadline(fullText.slice(0, displayedHeadline.length + 1));
        }, TYPE_SPEED);
        return () => window.clearTimeout(typeTimer);
      } else {
        setPhase("holding");
      }
    }
  }, [phase, displayedHeadline, targetIndex]);

  const handleSelectSlide = (index) => {
    const normalized =
      ((index % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length;
    if (normalized === activeIndex && phase === "holding") return;
    setTargetIndex(normalized);
    setPhase("deleting");
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      handleSelectSlide(activeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      handleSelectSlide(activeIndex - 1);
    }
  };

  const totalCycleSeconds =
    (HOLD_DURATION +
      currentSlide.headline.length * DELETE_SPEED +
      HERO_SLIDES[(activeIndex + 1) % HERO_SLIDES.length].headline.length *
        TYPE_SPEED) /
    1000;

  return (
    <section
      id="hero"
      aria-label="Featured capabilities showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative h-screen min-h-[680px] w-full overflow-hidden bg-[#141414] text-[#F5F5F0] focus:outline-none"
    >
      {/* Full-Bleed Photography Stack (Always Immediately Visible on First Paint) */}
      <div className="pointer-events-none absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <motion.div
              key={slide.id}
              initial={false}
              animate={{
                opacity: isCurrent ? 1 : 0,
                scale: isCurrent ? 1 : 1.04,
              }}
              transition={{
                opacity: { duration: 0.85, ease: EASE_EDITORIAL },
                scale: { duration: 5.5, ease: "easeOut" },
              }}
              style={{ zIndex: isCurrent ? 2 : 1 }}
              className="absolute inset-0 h-full w-full"
            >
              <img
                src={slide.image}
                alt={slide.alt}
                loading="eager"
                onError={(e) => {
                  if (
                    slide.fallbackImage &&
                    e.currentTarget.dataset.fallbackApplied !== "true"
                  ) {
                    e.currentTarget.dataset.fallbackApplied = "true";
                    e.currentTarget.src = slide.fallbackImage;
                  }
                }}
                className="h-full w-full object-cover object-center"
              />
            </motion.div>
          );
        })}

        {/* Clean Editorial Scrim Above Photo Stack */}
        <div className="relative z-10 h-full w-full bg-gradient-to-t from-black/75 via-black/25 to-black/30" />
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-black/55 via-black/15 to-transparent" />
      </div>

      {/* Foreground Copy & Bottom Controls */}
      <div className="relative z-20 mx-auto flex h-full w-full max-w-[1720px] flex-col justify-end px-5 pb-9 pt-28 md:px-8 md:pb-12 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          {/* Left Copy Block */}
          <div className="max-w-2xl">
            <div className="mb-3 min-h-[24px]">
              <motion.p
                key={currentSlide.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, ease: EASE_EDITORIAL }}
                className="text-sm font-normal tracking-wide text-[#F5F5F0]/85 md:text-base"
              >
                {currentSlide.category}
              </motion.p>
            </div>

            <h1
              aria-label={currentSlide.headline}
              className="min-h-[1.12em] text-5xl font-bold leading-[1.05] tracking-[-0.03em] text-white sm:text-6xl md:text-7xl lg:text-[78px]"
            >
              <span>{displayedHeadline}</span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-[0.82em] w-[3px] translate-y-[0.06em] animate-pulse bg-[#E5A93C] align-baseline"
              />
            </h1>

            <div className="mt-4 min-h-[52px] sm:min-h-[32px]">
              <motion.p
                key={currentSlide.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.04, ease: EASE_EDITORIAL }}
                className="max-w-xl text-base font-normal leading-relaxed text-[#F5F5F0]/90 sm:text-lg md:text-[19px]"
              >
                {currentSlide.subcopy}
              </motion.p>
            </div>
          </div>

          {/* Right Pill Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            <a
              href="#work"
              className="inline-flex items-center justify-center rounded-full bg-[#E5A93C] px-7 py-3.5 text-sm font-medium text-[#141414] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#eeb64e] active:translate-y-0"
            >
              See our work
            </a>
            <a
              href="#quote"
              className="inline-flex items-center justify-center rounded-full border border-[#F5F5F0]/60 bg-black/20 px-7 py-3.5 text-sm font-medium text-[#F5F5F0] backdrop-blur-xs transition-all duration-300 hover:border-white hover:bg-white/10"
            >
              Get a quote
            </a>
          </div>
        </div>

        {/* Clean 4-Segment Slide Indicator Lines Only */}
        <div
          role="tablist"
          aria-label="Choose hero slide"
          className="mt-8 grid w-full max-w-md grid-cols-4 gap-3"
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${index + 1}. ${slide.category}: ${slide.headline}`}
                onClick={() => handleSelectSlide(index)}
                className="group py-2 text-left focus:outline-none"
              >
                <div className="relative h-[2.5px] w-full overflow-hidden rounded-full bg-white/25 transition-colors group-hover:bg-white/45">
                  {isActive && (
                    <motion.div
                      key={`${slide.id}-${isPaused ? "paused" : "playing"}`}
                      initial={{ scaleX: 0 }}
                      animate={isPaused ? undefined : { scaleX: 1 }}
                      transition={{
                        duration: totalCycleSeconds,
                        ease: "linear",
                      }}
                      style={{ transformOrigin: "left center" }}
                      className="h-full w-full bg-[#E5A93C]"
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}