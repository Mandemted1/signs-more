import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';

export default function AboutStatement() {
  return (
    <section
      id="about"
      className="w-full px-6 py-24 sm:px-10 md:px-16 md:py-32 lg:px-24 lg:py-36"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Top Editorial Lead Statement with Inline "View more" Pill */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="font-sans text-[26px] font-medium leading-[1.32] tracking-[-0.02em] text-[#F5F5F0] sm:text-[34px] md:text-[40px] lg:text-[44px] lg:leading-[1.26]">
            {/* Inline Pill Button */}
            <motion.a
              href="#work"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="group mr-4 mb-2 inline-flex -translate-y-1.5 items-center gap-2 rounded-full bg-[#ECECE6] px-5 py-2.5 align-middle text-[13.5px] font-medium tracking-normal text-[#25241D] shadow-sm transition-colors hover:bg-white sm:mr-6 sm:px-6 sm:py-3 sm:text-[14px]"
            >
              <span>View more</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </motion.a>
            At Signs &amp; more, we help companies deploy their identity for maximum
            consistency, engagement and impact across physical and digital signage, and
            branded environments.
          </h2>
        </motion.div>

        {/* Bottom Two-Column Promise & Capabilities Grid */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:mt-24 md:grid-cols-12 md:gap-8">
          {/* Left Column: Promise */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5 lg:col-span-4"
          >
            <p className="max-w-[300px] text-[17px] font-normal leading-[1.48] tracking-[-0.01em] text-[#E6E5DF] sm:text-[19px]">
              Promise: our commitment to delivering an unmatched experience to every
              customer, every time.
            </p>
          </motion.div>

          {/* Spacer on large screens to match exact editorial column offset */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Right Column: End-to-End Capabilities */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7 lg:col-span-6"
          >
            <p className="max-w-[540px] text-[15px] font-normal leading-[1.65] text-[#D6D5CE]/90 sm:text-[16.5px]">
              We provide complete, end-to-end solutions.
              <br />
              Design, engineering, manufacturing and installation all backed by Signs &amp;
              more. Every sign, print, uniform and interior tells people who you are. We
              design and produce them so your business is easy to spot, easy to trust and
              hard to forget.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}