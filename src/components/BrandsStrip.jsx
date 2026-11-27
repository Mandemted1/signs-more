import React, { useState } from "react";
import { motion } from "framer-motion";

const BRAND_LOGOS = [
  {
    id: "compughana",
    name: "CompuGhana",
    render: () => (
      <span className="inline-flex items-center gap-2.5 text-[#F5F5F0] select-none">
        <span className="flex h-9 w-9 items-center justify-center rounded-full border-[2.5px] border-[#F5F5F0] font-serif text-lg font-bold leading-none">
          G
        </span>
        <span className="flex flex-col leading-none">
          <span className="text-lg font-extrabold tracking-[0.06em] sm:text-xl">
            COMPU<span className="font-semibold">GHANA</span>
          </span>
          <span className="mt-1 text-[8px] font-medium uppercase tracking-[0.14em] text-[#F5F5F0]/75">
            PASSION FOR TECHNOLOGY
          </span>
        </span>
      </span>
    ),
  },
  {
    id: "fairway",
    name: "Fairway",
    render: () => (
      <span className="inline-flex items-baseline font-sans text-2xl font-black lowercase tracking-[-0.04em] text-[#F5F5F0] select-none sm:text-[26px]">
        fairway
      </span>
    ),
  },
  {
    id: "melcom",
    name: "Melcom",
    render: () => (
      <span className="inline-flex items-center gap-2 text-[#F5F5F0] select-none">
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#F5F5F0]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#F5F5F0]" />
        </span>
        <span className="text-xl font-black uppercase tracking-[0.06em] sm:text-2xl">
          MELCOM
        </span>
      </span>
    ),
  },
  {
    id: "kfc",
    name: "KFC",
    render: () => (
      <span className="inline-flex items-center font-serif text-2xl font-black italic tracking-[-0.03em] text-[#F5F5F0] select-none sm:text-[28px]">
        KFC<sup className="ml-0.5 text-[10px] not-italic font-semibold">®</sup>
      </span>
    ),
  },
  {
    id: "nasco",
    name: "Nasco Electronics",
    render: () => (
      <span className="inline-flex items-center gap-2 text-[#F5F5F0] select-none">
        <span className="grid h-7 w-7 grid-cols-2 gap-0.5 rounded-[3px] border border-[#F5F5F0]/75 p-1">
          <span className="rounded-[1px] bg-[#F5F5F0]" />
          <span className="rounded-[1px] bg-[#F5F5F0]/60" />
          <span className="rounded-[1px] bg-[#F5F5F0]/60" />
          <span className="rounded-[1px] bg-[#F5F5F0]" />
        </span>
        <span className="flex flex-col leading-none">
          <span className="text-lg font-extrabold tracking-[0.14em] sm:text-xl">
            NASCO
          </span>
          <span className="mt-1 text-right text-[9px] font-normal tracking-wide text-[#F5F5F0]/75">
            electronics
          </span>
        </span>
      </span>
    ),
  },
];

export default function BrandsStrip() {
  const [isPaused, setIsPaused] = useState(false);

  const renderTrackItems = (copyKey) =>
    BRAND_LOGOS.map((brand) => (
      <div
        key={`${copyKey}-${brand.id}`}
        className="flex shrink-0 items-center"
      >
        <div
          aria-label={brand.name}
          className="px-8 opacity-90 transition-opacity duration-300 hover:opacity-100 sm:px-12 md:px-14"
        >
          {brand.render()}
        </div>
        <span
          aria-hidden="true"
          className="h-2 w-2 shrink-0 rounded-full bg-[#F5F5F0]/85"
        />
      </div>
    ));

  return (
    <section
      aria-label="Trusted brands"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="w-full overflow-hidden border-y border-[#F5F5F0]/65 bg-[#222015] py-8 md:py-10"
    >
      <div className="relative flex w-full overflow-hidden">
        <motion.div
          className="flex w-max shrink-0 items-center will-change-transform"
          animate={isPaused ? undefined : { x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 28,
            ease: "linear",
          }}
        >
          <div className="flex shrink-0 items-center">
            {renderTrackItems("track-a")}
          </div>
          <div className="flex shrink-0 items-center" aria-hidden="true">
            {renderTrackItems("track-b")}
          </div>
        </motion.div>
      </div>
    </section>
  );
}