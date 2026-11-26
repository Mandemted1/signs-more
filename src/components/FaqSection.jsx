import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

const faqs = [
  {
    id: 'turnaround',
    question: 'How long does a sign take?',
    answer:
      'Timelines depend on complexity and scale. Standard printed signage or interior decals can turn around in just a few business days, while custom 3D illuminated fascias, pylons, or full fleet wraps typically take 1 to 3 weeks from design approval.',
  },
  {
    id: 'permits',
    question: 'Do you handle permits?',
    answer:
      'We guide you through local municipal and outdoor advertising requirements in Accra and across Ghana, and we can supply structural drawings, elevations, and site specifications needed for permit approvals.',
  },
  {
    id: 'brand-guidelines',
    question: 'Can you match our brand guidelines?',
    answer:
      'Yes. We work directly from your brand book, Pantone/CMYK/HEX color specs, typography, and logo vectors—or test physical material samples and lighting swatches so your signage stays faithful across every location.',
  },
  {
    id: 'outside-accra',
    question: 'Do you work outside Accra?',
    answer:
      'Yes. While our workshop and showroom serve Accra, we manufacture, ship, and coordinate installation projects across Kumasi, Takoradi, Tema, and other regions nationwide.',
  },
];

export default function FaqSection() {
  const [openId, setOpenId] = useState(null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="w-full px-6 pt-12 pb-28 sm:px-10 md:px-16 md:pt-16 md:pb-36 lg:px-24"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <h2 className="font-sans text-4xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#F5F5F0] sm:text-5xl lg:text-[52px]">
              Common questions
            </h2>
          </motion.div>

          {/* Right Column: Minimalist Accordion List */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="border-t border-[#F5F5F0]/20">
              {faqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="border-b border-[#F5F5F0]/20 transition-colors duration-300 hover:border-[#F5F5F0]/40"
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-6 py-7 text-left transition-colors"
                    >
                      <span className="text-[17px] font-medium tracking-[-0.01em] text-[#F5F5F0] sm:text-[18.5px]">
                        {faq.question}
                      </span>

                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="flex h-7 w-7 shrink-0 items-center justify-center text-[#F5F5F0]/90"
                      >
                        <Plus className="h-4 w-4 stroke-[1.75]" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-[600px] pb-7 pr-8 text-[14.5px] leading-[1.65] text-[#C4C3BC] sm:text-[15.5px]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}