import React, { useState } from "react";
import { motion } from "framer-motion";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
const WORKSHOP_ADDRESS =
  "Signs & More Ghana Limited, Behind DBS Industries, Spintex Rd, Accra";
const GOOGLE_MAPS_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  WORKSHOP_ADDRESS
)}&t=m&z=16&ie=UTF8&iwloc=&output=embed`;

export default function Footer() {
  const [mapExpanded, setMapExpanded] = useState(false);

  return (
    <footer
      id="contact"
      aria-labelledby="footer-heading"
      className="w-full border-t border-[#F5F5F0]/12 bg-[#222015] text-[#F5F5F0]"
    >
      <div className="mx-auto w-full max-w-[1720px] px-5 pt-20 pb-14 md:px-8 md:pt-28 lg:px-10">
        {/* Top Split: Editorial Statement + Google Maps Card */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_1.02fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          >
            <h2
              id="footer-heading"
              className="max-w-lg text-4xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#F5F5F0] sm:text-5xl md:text-[54px]"
            >
              Let’s build something people notice.
            </h2>
          </motion.div>

          {/* Right Google Maps Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_EDITORIAL }}
            className="relative w-full max-w-xl justify-self-start overflow-hidden rounded-sm border border-[#F5F5F0]/15 bg-[#191810] lg:justify-self-end"
          >
            <div className="relative aspect-[16/10] w-full">
              <iframe
                title={`Google Maps location for ${WORKSHOP_ADDRESS}`}
                src={GOOGLE_MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />

              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />

              <div className="absolute bottom-3.5 right-3.5 z-10 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMapExpanded((prev) => !prev)}
                  className="rounded-full border border-white/25 bg-[#18160D]/90 px-3.5 py-1.5 text-xs font-medium text-[#F5F5F0] shadow-md backdrop-blur-xs transition-colors hover:border-[#D9A754] hover:text-white"
                >
                  {mapExpanded ? "Hide directions" : "Directions"}
                </button>
              </div>
            </div>

            {mapExpanded && (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F5F5F0]/12 bg-[#1A180E] px-4 py-3 text-xs text-[#E7E4DA]/80">
                <span>{WORKSHOP_ADDRESS}</span>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    WORKSHOP_ADDRESS
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#D9A754] underline underline-offset-4 hover:text-[#e6b96c]"
                >
                  Open in Google Maps ↗
                </a>
              </div>
            )}
          </motion.div>
        </div>

        {/* Contact Details Row */}
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3 md:mt-20 md:gap-12">
          <div>
            <p className="text-sm font-semibold text-[#F5F5F0]">Visit</p>
            <p className="mt-2.5 text-sm text-[#E7E4DA]/75">
              {WORKSHOP_ADDRESS}
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-[#F5F5F0]">
              Call or WhatsApp
            </p>
            <a
              href="tel:+233240000000"
              className="mt-2.5 inline-block text-sm text-[#E7E4DA]/75 transition-colors hover:text-white"
            >
              +233 24 000 0000
            </a>
          </div>

          <div>
            <p className="text-sm font-semibold text-[#F5F5F0]">Email</p>
            <a
              href="mailto:hello@signsandmoreghana.com"
              className="mt-2.5 inline-block text-sm text-[#E7E4DA]/75 transition-colors hover:text-white"
            >
              hello@signsandmoreghana.com
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Disclaimer / Preview Strip */}
      <div className="border-t border-[#F5F5F0]/15">
        <div className="mx-auto w-full max-w-[1720px] px-5 py-6 md:px-8 lg:px-10">
          <p className="text-xs leading-relaxed text-[#E7E4DA]/65 sm:text-[13px]">
            Presentation preview. Client names, locations, years and contact
            details are sample content and will be replaced with verified
            information.
          </p>
        </div>
      </div>
    </footer>
  );
}