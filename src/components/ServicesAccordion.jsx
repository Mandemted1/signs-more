import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SERVICES = [
  {
    number: "01",
    id: "building-outdoor-signs",
    title: "Building and outdoor signs",
    lead: "Be found from the road.",
    description:
      "Shopfront and fascia signs, 3D logos and lettering, pylons, monument signs, billboards, banners and flags.",
    tags: [
      "Shopfront signs",
      "Fascia signs",
      "3D lettering",
      "Pylons",
      "Monument signs",
      "Billboards",
      "Banners and flags",
    ],
  },
  {
    number: "02",
    id: "illuminated-signs",
    title: "Illuminated signs",
    lead: "Stay visible after dark.",
    description:
      "Signs that work as hard at night as they do by day, built with efficient LED lighting.",
    tags: [
      "Lightboxes",
      "LED backlit signs",
      "3D illuminated letters",
      "Neon signs",
      "Moving LED signs",
    ],
  },
  {
    number: "03",
    id: "indoor-signs-wayfinding",
    title: "Indoor signs and wayfinding",
    lead: "Guide people through your space.",
    description:
      "Clear, good-looking signs that help visitors find their way and make your interior feel finished.",
    tags: [
      "Reception signs",
      "Room and door signs",
      "Directional signs",
      "Safety signs",
      "Window graphics",
      "Wall graphics",
    ],
  },
  {
    number: "04",
    id: "vehicle-branding",
    title: "Vehicle branding",
    lead: "Turn every trip into advertising.",
    description:
      "Wraps and lettering that keep your fleet looking sharp and your brand in front of thousands.",
    tags: [
      "Car and van wraps",
      "Truck and bus graphics",
      "Fleet branding",
      "Vehicle lettering",
    ],
  },
  {
    number: "05",
    id: "printing-promotional",
    title: "Printing and promotional",
    lead: "Put your brand in people’s hands.",
    description:
      "From everyday print to branded items your customers and team actually use.",
    tags: [
      "Flyers and brochures",
      "Business cards",
      "Posters and banners",
      "Branded clothing",
      "Cups and mugs",
      "Corporate gifts",
      "Stickers and decals",
    ],
  },
  {
    number: "06",
    id: "interiors-fit-out",
    title: "Interiors and fit-out",
    lead: "Make the inside match the outside.",
    description:
      "Custom furniture and fit-outs, finished to match your signage and branding.",
    tags: [
      "Reception desks",
      "Shop displays",
      "Office fit-out",
      "Wall panelling",
      "Shelving",
      "Custom joinery",
    ],
  },
];

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export default function ServicesAccordion({ onSelectServiceItem }) {
  // 01 starts open on initial render; clicking another closes the previous one
  const [openIndex, setOpenIndex] = useState(0);
  const [selectedTag, setSelectedTag] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const handleTagClick = (service, tag, e) => {
    e.stopPropagation();
    setSelectedTag(tag);

    if (typeof onSelectServiceItem === "function") {
      onSelectServiceItem({ category: service.title, item: tag });
    }

    window.dispatchEvent(
      new CustomEvent("sm:select-quote-service", {
        detail: { category: service.title, item: tag },
      })
    );

    const quoteEl = document.getElementById("quote");
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.hash = "#quote";
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="w-full bg-[#1C1A10] py-20 text-[#F5F5F0] md:py-28"
    >
      <div className="mx-auto w-full max-w-[1720px] px-5 md:px-8 lg:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          className="mb-12 md:mb-16"
        >
          <h2
            id="services-heading"
            className="max-w-2xl text-4xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#F5F5F0] sm:text-5xl md:text-[56px]"
          >
            Everything your brand{" "}
            <span className="block">
              needs to be <strong className="font-bold text-white">seen.</strong>
            </span>
          </h2>
        </motion.div>

        {/* Accordion List */}
        <div className="border-t border-[#C69749]/25">
          {SERVICES.map((service, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={service.id}
                className="border-b border-[#C69749]/25 transition-colors duration-300"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${service.id}`}
                  onClick={() => handleToggle(index)}
                  className="group flex w-full items-center justify-between gap-6 py-7 text-left transition-colors duration-300 hover:bg-white/[0.015] md:py-8"
                >
                  <div className="flex items-baseline gap-6 sm:gap-10 md:gap-14">
                    <span className="w-6 shrink-0 font-mono text-sm font-medium tracking-wider text-[#C69749] md:text-base">
                      {service.number}
                    </span>
                    <span className="text-2xl font-medium tracking-[-0.02em] text-[#F5F5F0] transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl md:text-[34px]">
                      {service.title}
                    </span>
                  </div>

                  {/* Smooth Rotating + / × Indicator */}
                  <span
                    aria-hidden="true"
                    className={`relative flex h-7 w-7 shrink-0 items-center justify-center text-2xl font-light text-[#C69749] transition-transform duration-300 ease-out ${
                      isOpen ? "rotate-45 text-[#E5B55B]" : "rotate-0 group-hover:scale-110"
                    }`}
                  >
                    +
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`panel-${service.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pl-12 pr-4 sm:pl-16 md:pb-10 md:pl-[122px] md:pr-12">
                        <p className="text-base font-semibold text-[#F5F5F0] md:text-[17px]">
                          {service.lead}
                        </p>
                        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#E7E4DA]/80 sm:text-base md:text-[17px]">
                          {service.description}
                        </p>

                        {/* Capability Pills */}
                        <div className="mt-6 flex flex-wrap gap-2.5">
                          {service.tags.map((tag) => {
                            const isTagSelected = selectedTag === tag;
                            return (
                              <button
                                key={tag}
                                type="button"
                                onClick={(e) => handleTagClick(service, tag, e)}
                                className={`rounded-full border px-4 py-2 text-xs font-normal tracking-wide transition-all duration-200 sm:text-[13px] ${
                                  isTagSelected
                                    ? "border-[#C69749] bg-[#C69749]/20 text-white"
                                    : "border-[#C69749]/35 bg-transparent text-[#ECE9DF]/85 hover:border-[#C69749] hover:bg-[#C69749]/10 hover:text-white"
                                }`}
                              >
                                {tag}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom-Left Gold CTA Button */}
        <div className="mt-10 md:mt-12">
          <a
            href="#quote"
            className="inline-flex items-center justify-center rounded-full bg-[#C69749] px-7 py-3.5 text-sm font-medium text-[#18160D] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d4a556] active:translate-y-0"
          >
            Tell us what you need
          </a>
        </div>
      </div>
    </section>
  );
}