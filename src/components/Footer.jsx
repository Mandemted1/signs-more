import { motion } from 'framer-motion';

const MAP_LOCATION_QUERY =
  'Signs & More Ghana Limited, Behind DBS Industries, Spintex Rd, Accra';

export default function Footer() {
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    MAP_LOCATION_QUERY
  )}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  const externalMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    MAP_LOCATION_QUERY
  )}`;

  return (
    <footer className="w-full px-6 pt-16 pb-10 sm:px-10 md:px-16 md:pt-24 lg:px-24">
      <div className="mx-auto max-w-[1280px]">
        {/* Top Row: Bold Display Headline + Interactive Location Map */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <h2 className="font-sans text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#F5F5F0] sm:text-5xl lg:text-[62px]">
              Let&apos;s build
              <br />
              something
              <br />
              people notice.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[16/10.5] w-full overflow-hidden border border-[#F5F5F0]/15 bg-[#1A1914] shadow-xl">
              <iframe
                title={`Map showing ${MAP_LOCATION_QUERY}`}
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale contrast-[1.02] invert-[0.82] hue-rotate-180 brightness-[0.95]"
              />

              {/* Subtle link pill to open full Google Maps */}
              <a
                href={externalMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute right-3 bottom-3 rounded-full border border-[#F5F5F0]/25 bg-[#25241D]/90 px-3.5 py-1.5 text-[11.5px] font-medium text-[#F5F5F0] backdrop-blur-md transition-colors hover:bg-[#ECECE6] hover:text-[#25241D]"
              >
                Open in Google Maps
              </a>
            </div>
          </motion.div>
        </div>

        {/* Middle Contact Details Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3 md:mt-20"
        >
          <div>
            <p className="text-[13px] font-semibold tracking-tight text-[#F5F5F0]">
              Visit
            </p>
            <p className="mt-2 max-w-[260px] text-[14px] leading-relaxed text-[#C4C3BC]">
              Behind DBS Industries, Spintex Rd, Accra, Ghana
            </p>
          </div>

          <div>
            <p className="text-[13px] font-semibold tracking-tight text-[#F5F5F0]">
              Call or WhatsApp
            </p>
            <a
              href="tel:+233502022239"
              className="mt-2 inline-block text-[14px] text-[#C4C3BC] transition-colors hover:text-[#F5F5F0]"
            >
              +233 50 202 2239
            </a>
          </div>

          <div>
            <p className="text-[13px] font-semibold tracking-tight text-[#F5F5F0]">
              Email
            </p>
            <a
              href="mailto:hello@signsandmoreghana.com"
              className="mt-2 inline-block text-[14px] text-[#C4C3BC] transition-colors hover:text-[#F5F5F0]"
            >
              hello@signsandmoreghana.com
            </a>
          </div>
        </motion.div>

        {/* Bottom Divider & Copyright Bar */}
        <div className="mt-12 border-t border-[#F5F5F0]/15 pt-6">
          <p className="text-[12.5px] font-normal text-[#A8A79F]">
            &copy; {new Date().getFullYear()} Signs &amp; More Ghana Limited. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}