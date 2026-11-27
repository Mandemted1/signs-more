import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const WHATSAPP_NUMBER = "233240000000";
const SERVICE_MODES = ["Signage and branding", "Interior fit-out"];
const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export default function QuoteSection() {
  const [selectedService, setSelectedService] = useState("Signage and branding");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
    dimensions: "",
    notes: "",
  });
  const [highlightedNote, setHighlightedNote] = useState(false);

  // Sync when a user clicks a capability tag in ServicesAccordion or a project in SelectedWork
  useEffect(() => {
    const handleServiceSelect = (event) => {
      const detail = event?.detail;
      if (!detail) return;

      const combined = `${detail.category || ""} ${detail.item || ""}`.toLowerCase();
      const isInterior =
        combined.includes("interior") ||
        combined.includes("fit-out") ||
        combined.includes("fit out") ||
        combined.includes("joinery") ||
        combined.includes("reception desk") ||
        combined.includes("shop display") ||
        combined.includes("partition") ||
        combined.includes("cabinetry");

      setSelectedService(isInterior ? "Interior fit-out" : "Signage and branding");

      if (detail.item) {
        setFormData((prev) => {
          const alreadyIncluded = prev.notes
            .toLowerCase()
            .includes(String(detail.item).toLowerCase());
          if (alreadyIncluded) return prev;
          const nextNotes = prev.notes
            ? `${detail.item} — ${prev.notes}`
            : `${detail.item}`;
          return { ...prev, notes: nextNotes };
        });
        setHighlightedNote(true);
        window.setTimeout(() => setHighlightedNote(false), 1600);
      }
    };

    window.addEventListener("sm:select-quote-service", handleServiceSelect);
    return () => {
      window.removeEventListener("sm:select-quote-service", handleServiceSelect);
    };
  }, []);

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSendWhatsApp = (e) => {
    e.preventDefault();

    const lines = [
      "Hello Signs & More team, I would like a quote:",
      `• Service: ${selectedService}`,
      formData.name.trim() ? `• Name: ${formData.name.trim()}` : null,
      formData.phone.trim() ? `• Phone: ${formData.phone.trim()}` : null,
      formData.location.trim()
        ? `• Project location: ${formData.location.trim()}`
        : null,
      formData.dimensions.trim()
        ? `• Sizes or dimensions: ${formData.dimensions.trim()}`
        : null,
      formData.notes.trim() ? `• Details: ${formData.notes.trim()}` : null,
    ].filter(Boolean);

    const encodedMessage = encodeURIComponent(lines.join("\n"));
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="quote"
      aria-labelledby="quote-heading"
      className="w-full border-t border-[#F5F5F0]/12 bg-[#222015] py-20 text-[#F5F5F0] md:py-28"
    >
      <div className="mx-auto w-full max-w-[1720px] px-5 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          {/* Left Column: Headline & Sales Desk Instructions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
            className="max-w-md"
          >
            <h2
              id="quote-heading"
              className="text-4xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#F5F5F0] sm:text-5xl md:text-[54px]"
            >
              Tell us what you need built.
            </h2>

            <p className="mt-6 text-sm leading-relaxed text-[#E7E4DA]/75 sm:text-base">
              Choose a service, add the location and size, and send it to our
              sales desk on WhatsApp. Attach artwork or floor plans in the chat.
              We reply with a site visit date or a priced quote.
            </p>
          </motion.div>

          {/* Right Column: Service Pill Toggles + Underlined Quote Form */}
          <motion.form
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_EDITORIAL }}
            onSubmit={handleSendWhatsApp}
            className="w-full max-w-2xl"
          >
            {/* Service Type Pills */}
            <div
              role="group"
              aria-label="Select service type"
              className="flex flex-wrap gap-3.5"
            >
              {SERVICE_MODES.map((mode) => {
                const isActive = selectedService === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedService(mode)}
                    className={`rounded-full px-7 py-2.5 text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? "bg-[#D9A754] text-[#18160D] shadow-sm"
                        : "border border-[#F5F5F0]/45 bg-transparent text-[#F5F5F0] hover:border-[#D9A754] hover:text-white"
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>

            {/* 2x2 Underlined Inputs */}
            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="quote-name"
                  className="block text-xs font-medium text-[#F5F5F0]/80"
                >
                  Your name
                </label>
                <input
                  id="quote-name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange("name")}
                  placeholder=""
                  className="mt-2.5 w-full border-b border-[#F5F5F0]/28 bg-transparent pb-2.5 text-sm text-white placeholder-[#F5F5F0]/35 transition-colors focus:border-[#D9A754] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="quote-phone"
                  className="block text-xs font-medium text-[#F5F5F0]/80"
                >
                  Phone number
                </label>
                <input
                  id="quote-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange("phone")}
                  placeholder=""
                  className="mt-2.5 w-full border-b border-[#F5F5F0]/28 bg-transparent pb-2.5 text-sm text-white placeholder-[#F5F5F0]/35 transition-colors focus:border-[#D9A754] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="quote-location"
                  className="block text-xs font-medium text-[#F5F5F0]/80"
                >
                  Project location
                </label>
                <input
                  id="quote-location"
                  type="text"
                  value={formData.location}
                  onChange={handleChange("location")}
                  placeholder=""
                  className="mt-2.5 w-full border-b border-[#F5F5F0]/28 bg-transparent pb-2.5 text-sm text-white placeholder-[#F5F5F0]/35 transition-colors focus:border-[#D9A754] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="quote-dimensions"
                  className="block text-xs font-medium text-[#F5F5F0]/80"
                >
                  Sizes or dimensions
                </label>
                <input
                  id="quote-dimensions"
                  type="text"
                  value={formData.dimensions}
                  onChange={handleChange("dimensions")}
                  placeholder=""
                  className="mt-2.5 w-full border-b border-[#F5F5F0]/28 bg-transparent pb-2.5 text-sm text-white placeholder-[#F5F5F0]/35 transition-colors focus:border-[#D9A754] focus:outline-none"
                />
              </div>
            </div>

            {/* Full-Width Notes Field */}
            <div className="mt-8">
              <label
                htmlFor="quote-notes"
                className="block text-xs font-medium text-[#F5F5F0]/80"
              >
                Anything we should know
              </label>
              <input
                id="quote-notes"
                type="text"
                value={formData.notes}
                onChange={handleChange("notes")}
                placeholder=""
                className={`mt-2.5 w-full border-b bg-transparent pb-2.5 text-sm text-white placeholder-[#F5F5F0]/35 transition-colors focus:border-[#D9A754] focus:outline-none ${
                  highlightedNote
                    ? "border-[#D9A754]"
                    : "border-[#F5F5F0]/28"
                }`}
              />
            </div>

            {/* Submit Button */}
            <div className="mt-8">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-[4px] bg-[#D9A754] px-6 py-3 text-xs font-semibold tracking-wide text-[#18160D] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e3b464] active:translate-y-0 sm:text-sm"
              >
                Send on whatsapp
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}