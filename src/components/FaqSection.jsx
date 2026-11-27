import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const FAQ_ITEMS = [
  {
    id: "sign-cost",
    question: "How much does a sign cost?",
    answer:
      "It depends on size, materials and lighting. Send us the details and we reply with a clear priced quote. Visiting your site first means no surprises.",
  },
  {
    id: "turnaround-time",
    question: "How long does it take?",
    answer:
      "Printing and simple signs take a few days. Illuminated 3D letters and large fascias usually take two to three weeks, depending on size and approvals.",
  },
  {
    id: "permits-approvals",
    question: "Do you handle permits and approvals?",
    answer:
      "Yes. We prepare the drawings and help with the approvals your assembly requires before installation.",
  },
  {
    id: "brand-guidelines",
    question: "Can you match our brand guidelines?",
    answer:
      "Send your logo files and colours. We proof every item against them before production starts.",
  },
  {
    id: "small-orders",
    question: "Do you take small orders?",
    answer:
      "Yes. We take one-off items like a neon sign or a single banner as well as larger projects such as a full fleet or a full branch fit-out.",
  },
  {
    id: "outside-accra",
    question: "Do you work outside Accra?",
    answer:
      "Yes. Our crews install across Ghana, and travel is quoted with each project.",
  },
];

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full bg-[#222015] py-20 text-[#F5F5F0] md:py-28"
    >
      <div className="mx-auto w-full max-w-[1720px] px-5 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left Column Heading */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          >
            <h2
              id="faq-heading"
              className="text-4xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#F5F5F0] sm:text-5xl md:text-[54px]"
            >
              Common questions
            </h2>
          </motion.div>

          {/* Right Column Accordion */}
          <div className="w-full border-t border-[#C69749]/25">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={item.id}
                  className="border-b border-[#C69749]/25 transition-colors duration-300"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => handleToggle(index)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-300 hover:bg-white/[0.015] md:py-7"
                  >
                    <span className="text-lg font-medium tracking-[-0.01em] text-[#F5F5F0] transition-transform duration-300 group-hover:translate-x-1 sm:text-xl md:text-[22px]">
                      {item.question}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`flex h-6 w-6 shrink-0 items-center justify-center text-xl font-light text-[#C69749] transition-transform duration-300 ${
                        isOpen
                          ? "rotate-45 text-[#E5B55B]"
                          : "rotate-0 group-hover:scale-110"
                      }`}
                    >
                      +
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.38, ease: EASE_EDITORIAL }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-10 text-sm leading-relaxed text-[#E7E4DA]/80 sm:text-base md:pb-7">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}