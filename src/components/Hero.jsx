import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin, Check } from 'lucide-react';

export default function Hero() {
  const [imgSrc, setImgSrc] = useState('/images/hero-signage.jpg');
  const [copied, setCopied] = useState(false);
  const containerRef = useRef(null);

  // Subtle parallax depth on scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.08]);

  const handlePhoneClick = (e) => {
    // Copies number on desktop while still allowing tel: on mobile
    if (navigator.clipboard) {
      navigator.clipboard.writeText('+233 50 202 2239');
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      ref={containerRef}
      className="w-full px-4 pb-10 pt-1 sm:px-8 md:px-12 lg:px-16"
    >
      {/* Framed Hero Showcase Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto h-[74vh] min-h-[520px] max-h-[820px] w-full max-w-[1440px] overflow-hidden bg-[#14130F] shadow-2xl"
      >
        {/* Background Signage Image with Parallax & Smooth Zoom */}
        <motion.img
          src={imgSrc}
          onError={() =>
            // Fallback placeholder until you drop hero-signage.jpg into public/images/
            setImgSrc(
              'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=2000&q=85'
            )
          }
          alt="Illuminated custom commercial signage by Signs & More in Ghana"
          style={{ y: imageY, scale: imageScale }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover object-center"
        />

        {/* Editorial Left-to-Right & Bottom Vignette for Crisp Typography Contrast */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(15,14,11,0.72) 0%, rgba(15,14,11,0.38) 45%, rgba(15,14,11,0.12) 100%), linear-gradient(0deg, rgba(15,14,11,0.55) 0%, rgba(15,14,11,0) 32%)',
          }}
        />

        {/* Left-Aligned Hero Headline & Subtitle */}
        <div className="absolute inset-0 flex flex-col justify-center px-7 sm:px-12 md:px-16 lg:px-24">
          <div className="max-w-md">
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-5xl font-normal tracking-tight text-[#F5F5F0] sm:text-6xl lg:text-[68px] lg:leading-[1.08]"
              >
                Be Seen
              </motion.h1>
            </div>

            <motion.p
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3.5 max-w-[300px] font-serif text-lg font-normal leading-[1.45] text-[#E6E5DF] sm:max-w-[340px] sm:text-[21px]"
            >
              Custom Signage, Printing &amp; Branding across Ghana.
            </motion.p>
          </div>
        </div>

        {/* Bottom-Center Glassmorphism Contact Pill */}
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 sm:bottom-8"
        >
          <a
            href="tel:+233502022239"
            onClick={handlePhoneClick}
            className="group relative flex items-center gap-3 rounded-full border border-[#F5F5F0]/25 bg-[#3A3832]/55 px-4 py-2 text-[#F5F5F0] shadow-lg backdrop-blur-md transition-all duration-300 hover:border-[#F5F5F0]/50 hover:bg-[#3A3832]/75"
          >
            {/* Dotted Circular Pin Badge */}
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-dashed border-[#F5F5F0]/60 transition-transform duration-500 group-hover:rotate-45">
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-300" />
              ) : (
                <MapPin className="h-3.5 w-3.5 text-[#F5F5F0]/90" />
              )}
            </span>

            {/* Phone Number */}
            <span className="pr-1.5 text-[13.5px] font-normal tracking-wider text-[#F5F5F0]/95">
              {copied ? 'Number Copied!' : '+233 50 202 2239'}
            </span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}