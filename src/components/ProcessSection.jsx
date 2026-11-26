import { useState, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';

const processSteps = [
  {
    id: 'consultation',
    eyebrow: 'How our expert service works',
    title: 'Consultation',
    description:
      "We take the time to understand your business before creating the right sign for your space. We're happy to meet you on site or at our showroom.",
    ctaLabel: 'View more',
    ctaHref: '#contact',
    image: '/images/service-consultation.jpg',
    fallback:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=85',
    alt: 'Consultation specialist reviewing signage options on a tablet',
  },
  {
    id: 'design-production',
    eyebrow: 'How our expert service works',
    title: 'Design & Production',
    description:
      'Each sign is designed and crafted at your local location by our graphic designers and expert production team.',
    ctaLabel: 'View more',
    ctaHref: '#contact',
    image: '/images/service-design.jpg',
    fallback:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=85',
    alt: 'Graphic designers and production specialists crafting custom signage',
  },
  {
    id: 'project-management',
    eyebrow: 'How our expert service works',
    title: 'Project Management',
    description:
      'A dedicated account manager keeps you informed every step of the way, providing personal service and ensuring a hassle-free process.',
    ctaLabel: 'View more',
    ctaHref: '#contact',
    image: '/images/service-management.jpg',
    fallback:
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=85',
    alt: 'Dedicated project manager coordinating signage timelines',
  },
  {
    id: 'installation-fulfillment',
    eyebrow: 'How our expert service works',
    title: 'Installation & Fulfillment',
    description:
      'We will contact you to arrange collection or to schedule a time for our specialists to install your sign.',
    ctaLabel: 'View more',
    ctaHref: '#contact',
    image: '/images/service-installation.jpg',
    fallback:
      'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=85',
    alt: 'Installation specialists mounting custom commercial signage on site',
  },
];

function StepImage({ step }) {
  const [imgSrc, setImgSrc] = useState(step.image);

  return (
    <motion.img
      key={step.id}
      src={imgSrc}
      onError={() => setImgSrc(step.fallback)}
      alt={step.alt}
      initial={{ opacity: 0, scale: 1.05 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0 h-full w-full object-cover object-top"
    />
  );
}

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);

  // Tracks scroll progress across the 360vh pinned scroll runway
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Smoothly maps scroll progress (0 -> 1) to the vertical pill bar fill (25% -> 100%)
  const pillFillHeight = useTransform(scrollYProgress, [0, 1], ['25%', '100%']);

  // Switches active step cleanly as the user scrolls through each quarter of the runway
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const total = processSteps.length;
    const nextIndex = Math.min(total - 1, Math.floor(latest * total));
    if (nextIndex !== activeIndex) {
      setActiveIndex(nextIndex);
    }
  });

  const currentStep = processSteps[activeIndex];

  // Allows users to also click the vertical pill track to jump to a step
  const handleStepClick = (index) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollableDistance = rect.height - window.innerHeight;
    const targetScroll =
      sectionTop + (scrollableDistance * (index + 0.15)) / processSteps.length;

    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  return (
    <section
      ref={trackRef}
      id="process"
      className="relative h-[240vh] w-full md:h-[340vh]"
    >
      {/* Sticky Viewport Container: Stays pinned while scrolling through all 4 stages */}
      <div className="sticky top-0 flex min-h-[100dvh] w-full items-center overflow-hidden px-5 py-16 sm:px-10 md:px-16 md:py-20 lg:px-24">
        {/* Far-Left Interactive Vertical Pill Track */}
        <div
          aria-label="Service process progress"
          className="absolute top-1/2 left-4 z-20 hidden h-48 w-[13px] -translate-y-1/2 flex-col justify-between rounded-full border border-[#F5F5F0]/45 p-[2.5px] sm:left-6 md:flex"
        >
          {/* Smoothly Filling Inner Bar */}
          <motion.div
            style={{ height: pillFillHeight }}
            className="w-full rounded-full bg-[#ECECE6]/90"
          />

          {/* Invisible Clickable Segments for Quick Jumping */}
          <div className="absolute inset-0 flex flex-col">
            {processSteps.map((step, idx) => (
              <button
                key={step.id}
                type="button"
                onClick={() => handleStepClick(idx)}
                title={step.title}
                aria-label={`Jump to ${step.title}`}
                className="flex-1 cursor-pointer bg-transparent"
              />
            ))}
          </div>
        </div>

        <div className="mx-auto w-full max-w-[1280px]">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-10 lg:gap-16">
            {/* Left Column: Animated Stage Content */}
            <div className="md:col-span-6 lg:col-span-5">
              {/* Outlined Pill Eyebrow */}
              <div className="flex items-center gap-3">
                <span className="inline-block rounded-full border border-[#F5F5F0]/45 px-5 py-2 text-[12.5px] font-normal tracking-wide text-[#E6E5DF]">
                  {currentStep.eyebrow}
                </span>
                <span className="text-xs font-medium tracking-widest text-[#9E9D95]">
                  0{activeIndex + 1} / 0{processSteps.length}
                </span>
              </div>

              {/* Cross-fading Title & Description */}
              <div className="mt-7 min-h-[175px] sm:min-h-[165px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep.id}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -18 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h2 className="font-sans text-3xl font-medium tracking-[-0.02em] text-[#F5F5F0] sm:text-4xl lg:text-[40px]">
                      {currentStep.title}
                    </h2>

                    <p className="mt-5 max-w-[400px] text-[15px] font-normal leading-[1.6] text-[#D6D5CE]/90 sm:text-[16px]">
                      {currentStep.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Indented "View more" Pill Button */}
              <div className="mt-6 sm:pl-28 lg:pl-36">
                <motion.a
                  href={currentStep.ctaHref}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#ECECE6] px-6 py-3 text-[13.5px] font-medium text-[#25241D] shadow-sm transition-colors hover:bg-white"
                >
                  <span>{currentStep.ctaLabel}</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </motion.a>
              </div>

              {/* Mobile Step Dots (for easy navigation on small screens) */}
              <div className="mt-8 flex items-center gap-2 md:hidden">
                {processSteps.map((step, idx) => (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => handleStepClick(idx)}
                    aria-label={step.title}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-8 bg-[#ECECE6]'
                        : 'w-2 bg-[#F5F5F0]/30'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right Column: Tall Framed Portrait with Smooth Image Cross-Fade */}
            <div className="md:col-span-6 lg:col-span-6 lg:col-start-7">
              <div className="relative aspect-[4/4.6] max-h-[72vh] w-full overflow-hidden bg-[#1A1914] shadow-xl">
                <AnimatePresence mode="wait">
                  <StepImage key={currentStep.id} step={currentStep} />
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}