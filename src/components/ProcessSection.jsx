import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const PROCESS_STEPS = [
  {
    id: "consultation-site-survey",
    stepNumber: "01",
    title: "Consultation & Site Survey",
    description:
      "We assess your space, visibility angles, and surfaces so every sign and fit-out fits with precision.",
    detail:
      "From facade measurements and lighting conditions to material recommendations, we establish exact specs before production begins.",
    image: "/images/process-step-1.jpg",
    fallbackImage: "/images/work-office.jpg",
    alt: "On-site architectural and signage measurement survey",
  },
  {
    id: "design-proofing",
    stepNumber: "02",
    title: "Design & 3D Proofing",
    description:
      "See realistic daytime and night-glow mockups of your signage, print, or interior before we fabricate.",
    detail:
      "You review scaled elevations, colour swatches, and illuminated previews so you can sign off with total confidence.",
    image: "/images/process-step-2.jpg",
    fallbackImage: "/images/work-delvano.jpg",
    alt: "3D architectural signage and showroom interior design proof",
  },
  {
    id: "fabrication-joinery",
    stepNumber: "03",
    title: "In-House Fabrication & Joinery",
    description:
      "CNC routing, 3D channel lettering, LED wiring, wide-format print, and custom joinery built under one roof.",
    detail:
      "Keeping fabrication in our Spintex Road workshop gives us tight quality control over finishes, wiring durability, and turnaround timelines.",
    image: "/images/process-step-3.jpg",
    fallbackImage: "/images/work-jewellery.jpg",
    alt: "Custom workshop fabrication and illuminated signage assembly",
  },
  {
    id: "installation-fulfillment",
    stepNumber: "04",
    title: "Installation & Fulfillment",
    description:
      "We will contact you to arrange collection or to schedule a time for our specialists to install your sign.",
    detail:
      "Our on-site installation crew handles structural mounting, electrical LED hookups, vinyl application, and final safety checks across Accra and nationwide.",
    image: "/images/process-step-4.jpg",
    fallbackImage: "/images/work-melcom.jpg",
    alt: "Signage and branding specialist reviewing project fulfillment on a tablet",
  },
];

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export default function ProcessSection() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedDetail, setExpandedDetail] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  // Continuously drives the vertical pill thumb as the user scrolls on mobile & desktop
  const thumbTop = useTransform(smoothProgress, [0, 1], ["0%", "75%"]);

  // Updates active step smoothly based on scroll position
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const stepCount = PROCESS_STEPS.length;
    const nextIndex = Math.min(
      stepCount - 1,
      Math.max(0, Math.floor(latest * stepCount))
    );
    if (nextIndex !== activeIndex) {
      setActiveIndex(nextIndex);
      setExpandedDetail(false);
    }
  });

  // Clicking a step in the vertical gauge scrolls smoothly to that step's scroll position
  const handleStepSelect = (index) => {
    setActiveIndex(index);
    setExpandedDetail(false);

    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollableDistance = el.offsetHeight - window.innerHeight;
    if (scrollableDistance > 0) {
      const targetProgress = (index + 0.15) / PROCESS_STEPS.length;
      window.scrollTo({
        top: sectionTop + scrollableDistance * targetProgress,
        behavior: "smooth",
      });
    }
  };

  const currentStep = PROCESS_STEPS[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="relative h-[320vh] w-full bg-[#222015] text-[#F5F5F0]"
    >
      {/* Sticky Viewport Frame on Mobile & Desktop for Smooth Step-by-Step Scroll */}
      <div className="sticky top-0 flex h-dvh min-h-[620px] w-full items-center overflow-hidden pt-16 pb-6 lg:py-0">
        <div className="mx-auto w-full max-w-[1720px] px-5 md:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            {/* Left / Top Column: Continuous Scroll Pill Gauge + Editorial Content */}
            <div className="flex items-center gap-5 sm:gap-10 md:gap-14">
              {/* Vertical Pill Progress Track */}
              <div
                role="tablist"
                aria-label="Service process steps"
                aria-orientation="vertical"
                className="relative flex h-36 w-[10px] shrink-0 flex-col justify-between rounded-full border border-[#F5F5F0]/55 p-[2px] sm:h-44"
              >
                {/* Smooth Scroll-Linked Pill Thumb */}
                <motion.div
                  aria-hidden="true"
                  style={{ top: thumbTop, height: "25%" }}
                  className="pointer-events-none absolute inset-x-[2px] rounded-full bg-[#F5F5F0]"
                />

                {PROCESS_STEPS.map((step, index) => (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={index === activeIndex}
                    aria-label={`Step ${step.stepNumber}: ${step.title}`}
                    onClick={() => handleStepSelect(index)}
                    className="relative z-10 h-full w-full cursor-pointer focus:outline-none"
                  />
                ))}
              </div>

              {/* Step Copy & Controls */}
              <div className="max-w-lg">
                <span className="inline-flex items-center rounded-full border border-[#F5F5F0]/45 px-4 py-1.5 text-[11px] font-normal tracking-wide text-[#F5F5F0]/90 sm:px-5 sm:py-2 sm:text-[13px]">
                  How our expert service works
                </span>

                <div className="mt-4 min-h-[128px] sm:mt-8 sm:min-h-[168px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={currentStep.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                    >
                      <h2
                        id="process-heading"
                        className="text-2xl font-normal tracking-[-0.02em] text-[#F5F5F0] sm:text-4xl md:text-[40px]"
                      >
                        {currentStep.title}
                      </h2>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#F5F5F0]/85 sm:mt-5 sm:text-[17px]">
                        {currentStep.description}
                      </p>

                      <AnimatePresence initial={false}>
                        {expandedDetail && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                            className="mt-2 overflow-hidden text-xs leading-relaxed text-[#E7E4DA]/70 sm:mt-3 sm:text-[15px]"
                          >
                            {currentStep.detail}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Step Indicators + Off-White "View more ↘" Pill */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 sm:mt-6 sm:gap-4">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    {PROCESS_STEPS.map((step, idx) => (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => handleStepSelect(idx)}
                        className={`px-1.5 py-1 font-mono text-xs transition-colors sm:px-2 ${
                          idx === activeIndex
                            ? "font-semibold text-[#C69749]"
                            : "text-[#F5F5F0]/45 hover:text-[#F5F5F0]/85"
                        }`}
                      >
                        {step.stepNumber}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedDetail((prev) => !prev)}
                    aria-expanded={expandedDetail}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#ECECE6] px-5 py-2 text-xs font-medium text-[#18160D] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white active:translate-y-0 sm:px-6 sm:py-2.5 sm:text-sm"
                  >
                    <span>{expandedDetail ? "Show less" : "View more"}</span>
                    <span
                      aria-hidden="true"
                      className={`inline-block transition-transform duration-300 ${
                        expandedDetail
                          ? "rotate-180"
                          : "group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      }`}
                    >
                      ↘
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right / Bottom Column: Smooth Crossfading Image Frame */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#191810] sm:aspect-[4/3] lg:aspect-[4/4.4]">
              {PROCESS_STEPS.map((step, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <motion.div
                    key={step.id}
                    initial={false}
                    animate={{
                      opacity: isCurrent ? 1 : 0,
                      scale: isCurrent ? 1 : 1.04,
                    }}
                    transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
                    style={{ zIndex: isCurrent ? 2 : 1 }}
                    className="absolute inset-0 h-full w-full"
                  >
                    <img
                      src={step.image}
                      alt={step.alt}
                      loading={idx === 0 ? "eager" : "lazy"}
                      onError={(e) => {
                        if (
                          step.fallbackImage &&
                          e.currentTarget.dataset.fallbackApplied !== "true"
                        ) {
                          e.currentTarget.dataset.fallbackApplied = "true";
                          e.currentTarget.src = step.fallbackImage;
                        }
                      }}
                      className="h-full w-full object-cover object-center"
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}