import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const PRIMARY_LINKS = [
  { label: "Home", href: "#" },
  { label: "Selected Work", href: "#work" },
  { label: "Signage & Lighting", href: "#work" },
  { label: "Branding & Print", href: "#work" },
  { label: "Fit-Out & Joinery", href: "#work" },
  { label: "Interior Design", href: "#work" },
];

const SECONDARY_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Get a Quote", href: "#quote" },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "WhatsApp", href: "https://wa.me/233240000000" },
];

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -12, opacity: 1 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[#161513]/88 py-4 shadow-lg shadow-black/15 backdrop-blur-md"
            : "bg-transparent py-6 md:py-7"
        }`}
      >
        <div className="mx-auto flex max-w-[1720px] items-center justify-between px-5 md:px-8 lg:px-10">
          {/* Top-Left SM Logo Mark Only */}
          <a
            href="#"
            aria-label="Signs & More Home"
            className="group inline-flex items-center focus:outline-none"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ECECE6] p-1 shadow-sm transition-transform duration-300 group-hover:scale-105">
              <img
                src="/images/sm-logo.jpg"
                alt="Signs & More SM logo"
                className="h-full w-full object-contain"
              />
            </span>
          </a>

          {/* Top-Right Phone, Quote Link & Menu Pill */}
          <div className="flex items-center gap-5 sm:gap-7">
            <a
              href="tel:+233240000000"
              className="hidden text-[14px] font-normal tracking-wide text-[#F5F5F0]/90 transition-colors duration-200 hover:text-white md:inline-block"
            >
              +233 24 000 0000
            </a>

            <a
              href="#quote"
              className="hidden text-[14px] font-normal tracking-wide text-[#F5F5F0]/90 transition-colors duration-200 hover:text-white sm:inline-block"
            >
              Get a quote
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="site-navigation-drawer"
              className="inline-flex items-center justify-center rounded-full border border-[#F5F5F0]/55 bg-black/15 px-6 py-2 text-[14px] font-normal tracking-wide text-[#F5F5F0] backdrop-blur-xs transition-all duration-300 hover:border-white hover:bg-white hover:text-[#161513]"
            >
              Menu
            </button>
          </div>
        </div>
      </motion.header>

      {/* Strakk-Inspired Split-Screen Editorial Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <div
            id="site-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-50 flex justify-end"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
              className="relative z-10 flex h-full w-full flex-col justify-between overflow-y-auto bg-[#F5F0E6] px-7 py-7 text-[#1A1917] shadow-2xl sm:px-12 sm:py-9 md:w-[58%] lg:w-[52%] lg:max-w-[740px] lg:px-16"
            >
              <div className="flex items-center justify-between md:justify-end">
                <a
                  href="#"
                  onClick={() => setMenuOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1A1917] p-1 md:hidden"
                >
                  <img
                    src="/images/sm-logo.jpg"
                    alt="Signs & More"
                    className="h-full w-full object-contain"
                  />
                </a>

                <div className="flex items-center gap-5">
                  <a
                    href="#quote"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center justify-center rounded-full bg-[#1A1917] px-6 py-2.5 text-[13px] font-medium tracking-wide text-[#F5F0E6] transition-transform duration-300 hover:scale-[1.03] hover:bg-[#2E2C28]"
                  >
                    Get a quote
                  </a>

                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    className="group inline-flex items-center gap-2 py-1 text-[14px] font-normal text-[#1A1917]/85 transition-colors hover:text-[#1A1917]"
                  >
                    <span>Close</span>
                    <span className="inline-block text-lg leading-none transition-transform duration-300 group-hover:rotate-90">
                      ✕
                    </span>
                  </button>
                </div>
              </div>

              <div className="my-10 grid grid-cols-1 gap-10 sm:grid-cols-[1.35fr_0.85fr] sm:gap-8">
                <nav aria-label="Primary sections">
                  <ul className="space-y-2.5 sm:space-y-3">
                    {PRIMARY_LINKS.map((item, idx) => (
                      <motion.li
                        key={item.label}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.1 + idx * 0.045,
                          ease: EASE_EDITORIAL,
                        }}
                      >
                        <a
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className="group inline-flex items-center gap-3 font-serif text-3xl font-normal leading-tight tracking-tight text-[#1A1917] transition-all duration-300 hover:translate-x-2 hover:text-[#1A1917]/65 sm:text-[38px]"
                        >
                          <span>{item.label}</span>
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                <nav aria-label="Company links" className="sm:pt-2">
                  <ul className="space-y-2.5">
                    {SECONDARY_LINKS.map((item, idx) => (
                      <motion.li
                        key={item.label}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.18 + idx * 0.05,
                          ease: EASE_EDITORIAL,
                        }}
                      >
                        <a
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className="inline-block text-[15px] font-normal text-[#1A1917]/80 transition-all duration-200 hover:translate-x-1 hover:text-[#1A1917]"
                        >
                          {item.label}
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </nav>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.3, ease: EASE_EDITORIAL }}
                className="grid grid-cols-1 gap-8 border-t border-[#1A1917]/12 pt-7 text-[13px] leading-relaxed text-[#1A1917]/80 sm:grid-cols-[1.35fr_0.85fr]"
              >
                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A1917]/45">
                    Workshop &amp; Studio
                  </p>
                  <p>Spintex Road, Accra</p>
                  <p>Greater Accra, Ghana</p>
                  <div className="mt-2 flex flex-col gap-0.5">
                    <a
                      href="tel:+233240000000"
                      className="w-fit underline decoration-[#1A1917]/30 underline-offset-4 transition-colors hover:text-[#1A1917] hover:decoration-[#1A1917]"
                    >
                      +233 24 000 0000
                    </a>
                    <a
                      href="mailto:hello@signsandmore.com"
                      className="w-fit underline decoration-[#1A1917]/30 underline-offset-4 transition-colors hover:text-[#1A1917] hover:decoration-[#1A1917]"
                    >
                      hello@signsandmore.com
                    </a>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A1917]/45">
                    Socials
                  </p>
                  <ul className="space-y-1">
                    {SOCIAL_LINKS.map((social) => (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                          className="transition-colors hover:text-[#1A1917]"
                        >
                          {social.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}