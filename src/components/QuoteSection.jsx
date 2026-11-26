import { useState } from 'react';
import { motion } from 'framer-motion';

const serviceOptions = ['Signage and branding', 'Interior fit-out'];

export default function QuoteSection() {
  const [selectedService, setSelectedService] = useState('Signage and branding');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    dimensions: '',
    notes: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();

    const messageLines = [
      `Hello Signs & More! I'd like to request a quote / site visit.`,
      ``,
      `*Service:* ${selectedService}`,
      formData.name ? `*Name:* ${formData.name}` : null,
      formData.phone ? `*Phone:* ${formData.phone}` : null,
      formData.location ? `*Project Location:* ${formData.location}` : null,
      formData.dimensions ? `*Sizes / Dimensions:* ${formData.dimensions}` : null,
      formData.notes ? `*Details:* ${formData.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const encodedMessage = encodeURIComponent(messageLines);
    window.open(`https://wa.me/233502022239?text=${encodedMessage}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="w-full px-6 py-24 sm:px-10 md:px-16 md:py-32 lg:px-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Bold Headline & WhatsApp Instructions */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <h2 className="font-sans text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F5F5F0] sm:text-5xl lg:text-[54px]">
              Tell us what you
              <br />
              need built.
            </h2>

            <p className="mt-6 max-w-[400px] text-[15px] font-normal leading-[1.6] text-[#D6D5CE]/90 sm:text-[16px]">
              Choose a service, add the location and size, and send it to our sales
              desk on WhatsApp. Attach artwork or floor plans in the chat. We reply
              with a site visit date or a priced quote.
            </p>
          </motion.div>

          {/* Right Column: Service Toggle Pills & Minimalist Underline Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:col-start-7"
          >
            <form onSubmit={handleWhatsAppSubmit}>
              {/* Two Service Selector Pills */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                {serviceOptions.map((service) => {
                  const isActive = selectedService === service;
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className={`relative cursor-pointer rounded-full px-6 py-3.5 text-center text-[13.5px] font-medium transition-colors duration-300 ${
                        isActive
                          ? 'text-[#25241D]'
                          : 'border border-[#F5F5F0]/45 text-[#E6E5DF] hover:border-[#F5F5F0]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="quoteServicePill"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-[#ECECE6]"
                        />
                      )}
                      <span className="relative z-10">{service}</span>
                    </button>
                  );
                })}
              </div>

              {/* Row 1: Your name & Phone number */}
              <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6">
                <div className="group">
                  <label
                    htmlFor="quote-name"
                    className="block text-[12px] font-normal text-[#D6D5CE]/80 transition-colors group-focus-within:text-[#F5F5F0]"
                  >
                    Your name
                  </label>
                  <input
                    id="quote-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="mt-3 w-full border-b border-[#F5F5F0]/35 bg-transparent pb-2.5 text-[15px] text-[#F5F5F0] outline-none transition-colors duration-300 focus:border-[#F5F5F0]"
                  />
                </div>

                <div className="group">
                  <label
                    htmlFor="quote-phone"
                    className="block text-[12px] font-normal text-[#D6D5CE]/80 transition-colors group-focus-within:text-[#F5F5F0]"
                  >
                    Phone number
                  </label>
                 <input
                    id="quote-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="mt-3 w-full border-b border-[#F5F5F0]/35 bg-transparent pb-2.5 text-[16px] text-[#F5F5F0] outline-none transition-colors duration-300 focus:border-[#F5F5F0] sm:text-[15px]"
                  />
                </div>
              </div>

              {/* Row 2: Project location & Sizes or dimensions */}
              <div className="mt-9 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6">
                <div className="group">
                  <label
                    htmlFor="quote-location"
                    className="block text-[12px] font-normal text-[#D6D5CE]/80 transition-colors group-focus-within:text-[#F5F5F0]"
                  >
                    Project location
                  </label>
                  <input
                    id="quote-location"
                    name="location"
                    type="text"
                    value={formData.location}
                    onChange={handleChange}
                    className="mt-3 w-full border-b border-[#F5F5F0]/35 bg-transparent pb-2.5 text-[15px] text-[#F5F5F0] outline-none transition-colors duration-300 focus:border-[#F5F5F0]"
                  />
                </div>

                <div className="group">
                  <label
                    htmlFor="quote-dimensions"
                    className="block text-[12px] font-normal text-[#D6D5CE]/80 transition-colors group-focus-within:text-[#F5F5F0]"
                  >
                    Sizes or dimensions
                  </label>
                  <input
                    id="quote-dimensions"
                    name="dimensions"
                    type="text"
                    value={formData.dimensions}
                    onChange={handleChange}
                    className="mt-3 w-full border-b border-[#F5F5F0]/35 bg-transparent pb-2.5 text-[15px] text-[#F5F5F0] outline-none transition-colors duration-300 focus:border-[#F5F5F0]"
                  />
                </div>
              </div>

              {/* Row 3: Full-width Anything we should know */}
              <div className="group mt-9">
                <label
                  htmlFor="quote-notes"
                  className="block text-[12px] font-normal text-[#D6D5CE]/80 transition-colors group-focus-within:text-[#F5F5F0]"
                >
                  Anything we should know
                </label>
                <input
                  id="quote-notes"
                  name="notes"
                  type="text"
                  value={formData.notes}
                  onChange={handleChange}
                  className="mt-3 w-full border-b border-[#F5F5F0]/35 bg-transparent pb-2.5 text-[15px] text-[#F5F5F0] outline-none transition-colors duration-300 focus:border-[#F5F5F0]"
                />
              </div>

             {/* Sharp Rectangular Off-White "Send on whatsapp" Button */}
              <div className="mt-10">
                <motion.button
                  whileHover={{ scale: 1.02, backgroundColor: '#FFFFFF' }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full cursor-pointer bg-[#ECECE6] px-8 py-4 text-[14px] font-medium text-[#25241D] shadow-sm transition-colors sm:w-auto sm:text-[13.5px]"
                >
                  Send on whatsapp
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}