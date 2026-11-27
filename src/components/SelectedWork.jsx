import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const FEATURED_ROWS = [
  {
    id: "row-1",
    gridClass: "lg:grid-cols-[1.12fr_0.88fr]",
    items: [
      {
        id: "melcom-mini",
        title: "Illuminated 3D Fascia Signage",
        client: "Melcom Mini",
        industry: "Retail & Supermarkets",
        category: "SIGNAGE",
        filterKey: "Signage",
        image: "/images/work-melcom.jpg",
        aspectClass: "aspect-[4/4.25]",
        summary:
          "High-visibility illuminated 3D channel lettering and backlit pin-drop emblem engineered for crisp daytime legibility and bright nighttime presence.",
      },
      {
        id: "delvano-showroom",
        title: "3D Acrylic & Brushed Metal Wall Branding",
        client: "Delvano / Samsung / LG",
        industry: "Consumer Electronics Showroom",
        category: "INTERIORS",
        filterKey: "Interiors",
        image: "/images/work-delvano.jpg",
        aspectClass: "aspect-[4/3]",
        summary:
          "Warm timber acoustic feature wall paired with precision-cut 3D brushed metallic and illuminated brand emblems for an executive electronics showroom.",
      },
    ],
  },
  {
    id: "row-2",
    gridClass: "lg:grid-cols-[0.76fr_1.24fr]",
    items: [
      {
        id: "wayfinding-washrooms",
        title: "Wayfinding Signage",
        client: "Commercial Complex",
        industry: "Hospitality & Public Spaces",
        category: "SIGNAGE",
        filterKey: "Signage",
        image: "/images/work-washrooms.jpg",
        aspectClass: "aspect-[4/4.3]",
        summary:
          "Ceiling-suspended architectural directional blade signage with high-contrast pictograms for effortless visitor navigation.",
      },
      {
        id: "pizza-inn-fleet",
        title: "Full Commercial Box-Truck Vinyl Wrap",
        client: "Pizza Inn Ghana",
        industry: "Quick Service Restaurant (QSR)",
        category: "SIGNAGE",
        filterKey: "Vehicle Branding",
        image: "/images/work-pizzainn.jpg",
        aspectClass: "aspect-[16/10.5]",
        summary:
          "Weather-resistant full-body commercial fleet vinyl wrap transforming daily delivery routes into high-impact mobile billboards.",
      },
    ],
  },
  {
    id: "row-3",
    gridClass: "lg:grid-cols-[1.22fr_0.78fr]",
    items: [
      {
        id: "acoustic-partitions",
        title: "Bespoke Acoustic Partitions & Cabinetry",
        client: "Corporate Workspace",
        industry: "Commercial Office Interiors",
        category: "INTERIORS",
        filterKey: "Interiors",
        image: "/images/work-office.jpg",
        aspectClass: "aspect-[16/11]",
        summary:
          "Custom-fabricated workstation dividers, integrated planter boxes, and timber storage cabinetry tailored for modern commercial offices.",
      },
      {
        id: "mahmouds-jewellery",
        title: "Double-Sided Exterior Pylon & Lightbox",
        client: "Mahmoud's Jewellery Annex",
        industry: "Luxury Retail & Jewellery",
        category: "SIGNAGE",
        filterKey: "Signage",
        image: "/images/work-jewellery.jpg",
        aspectClass: "aspect-[3/4.1]",
        summary:
          "Freestanding double-sided exterior lightbox pylon combining raised 3D lettering with high-resolution illuminated product showcase panels.",
      },
    ],
  },
];

const EXTRA_ARCHIVE_ITEMS = [
  {
    id: "bosch-branding",
    title: "Authorized Dealer Facade & Brand Identity",
    client: "Bosch Ghana",
    industry: "Industrial & Power Tools",
    category: "SIGNAGE",
    filterKey: "Signage",
    image: "/images/work-bosch.jpg",
    aspectClass: "aspect-[4/3]",
    summary:
      "Exterior architectural fascia and showroom branding built to international corporate brand standards.",
  },
  {
    id: "branded-merchandise",
    title: "Custom Corporate Drinkware & Promotional Print",
    client: "Corporate Clients",
    industry: "Branding & Promotional",
    category: "PRINT & PROMO",
    filterKey: "Print & Promo",
    image: "/images/work-mugs.jpg",
    aspectClass: "aspect-[4/3]",
    summary:
      "High-durability branded ceramic mugs, gift sets, and everyday promotional collateral crafted for lasting brand recall.",
  },
  {
    id: "rush-branding",
    title: "Retail & Commercial Visual Branding",
    client: "Rush",
    industry: "Consumer & Retail",
    category: "SIGNAGE",
    filterKey: "Signage",
    image: "/images/work-rush.jpg",
    aspectClass: "aspect-[4/3]",
    summary:
      "Bold retail signage and custom display graphics engineered to capture foot traffic.",
  },
];

const FILTER_TABS = [
  "All",
  "Signage",
  "Interiors",
  "Vehicle Branding",
  "Print & Promo",
];

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

function ScrollProgressPill({ containerRef }) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 30%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const widthPercent = useTransform(smoothProgress, [0, 1], ["18%", "100%"]);

  return (
    <div className="my-12 flex justify-end md:my-16">
      <div
        aria-hidden="true"
        className="relative h-[9px] w-48 overflow-hidden rounded-full border border-[#F5F5F0]/45 p-[2px] sm:w-64"
      >
        <motion.div
          style={{ width: widthPercent }}
          className="h-full rounded-full bg-[#F5F5F0]"
        />
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpenProject, priority = false }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
      className="group flex flex-col"
    >
      <button
        type="button"
        onClick={() => onOpenProject(project)}
        className="block w-full text-left focus:outline-none"
      >
        <div
          className={`relative w-full overflow-hidden bg-[#262419] ${project.aspectClass}`}
        >
          <img
            src={project.image}
            alt={`${project.title} — ${project.client}`}
            loading={priority ? "eager" : "lazy"}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
          <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/15" />
          <span className="pointer-events-none absolute bottom-4 right-4 translate-y-2 rounded-full bg-[#1C1A10]/85 px-4 py-1.5 text-xs font-medium tracking-wide text-[#F5F5F0] opacity-0 backdrop-blur-xs transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            View project ↗
          </span>
        </div>

        {/* Editorial Caption & Bottom Hairline */}
        <div className="mt-4 border-b border-[#F5F5F0]/18 pb-4 transition-colors duration-300 group-hover:border-[#C69749]/60">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-[#F5F5F0] transition-colors group-hover:text-white sm:text-base">
              {project.title}
            </h3>
            <span className="shrink-0 text-[11px] font-medium uppercase tracking-[0.12em] text-[#F5F5F0]/75">
              {project.category}
            </span>
          </div>
          <p className="mt-1 text-[13px] text-[#F5F5F0]/65 sm:text-sm">
            {project.client} &bull; {project.industry}
          </p>
        </div>
      </button>
    </motion.article>
  );
}

function StaggeredRow({ row, rowIndex, onOpenProject }) {
  const rowRef = useRef(null);

  return (
    <div ref={rowRef}>
      <div
        className={`grid grid-cols-1 items-start gap-10 md:gap-12 lg:gap-16 ${row.gridClass}`}
      >
        {row.items.map((project, itemIdx) => (
          <ProjectCard
            key={project.id}
            project={project}
            onOpenProject={onOpenProject}
            priority={rowIndex === 0 && itemIdx < 2}
          />
        ))}
      </div>

      {rowIndex < FEATURED_ROWS.length - 1 && (
        <ScrollProgressPill containerRef={rowRef} />
      )}
    </div>
  );
}

export default function SelectedWork() {
  const [showArchive, setShowArchive] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const allProjects = [
    ...FEATURED_ROWS.flatMap((row) => row.items),
    ...EXTRA_ARCHIVE_ITEMS,
  ];

  const filteredProjects =
    activeFilter === "All"
      ? allProjects
      : allProjects.filter((item) => item.filterKey === activeFilter);

  const handleRequestSimilar = (project) => {
    setSelectedProject(null);
    window.dispatchEvent(
      new CustomEvent("sm:select-quote-service", {
        detail: {
          category: project.filterKey,
          item: project.title,
        },
      })
    );

    const quoteEl = document.getElementById("quote");
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.hash = "#quote";
    }
  };

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="w-full bg-[#222015] py-20 text-[#F5F5F0] md:py-28"
    >
      <div className="mx-auto w-full max-w-[1720px] px-5 md:px-8 lg:px-10">
        {/* Top Header Row */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 md:mb-16">
          <motion.h2
            id="selected-work-heading"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
            className="text-4xl font-semibold leading-tight tracking-[-0.025em] text-[#F5F5F0] sm:text-5xl md:text-[56px]"
          >
            Selected work
          </motion.h2>

          <button
            type="button"
            onClick={() => {
              setShowArchive((prev) => !prev);
              setActiveFilter("All");
            }}
            aria-expanded={showArchive}
            className="group inline-flex items-center gap-2 rounded-full border border-[#F5F5F0]/45 px-6 py-2.5 text-sm font-normal text-[#F5F5F0] transition-all duration-300 hover:border-[#F5F5F0] hover:bg-[#F5F5F0] hover:text-[#1C1A10]"
          >
            <span>{showArchive ? "Featured view" : "View all"}</span>
            <span
              aria-hidden="true"
              className={`inline-block transition-transform duration-300 ${
                showArchive
                  ? "rotate-180"
                  : "group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              }`}
            >
              ↘
            </span>
          </button>
        </div>

        {/* Category Filter Strip when "View all" is toggled */}
        <AnimatePresence initial={false}>
          {showArchive && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
              className="overflow-hidden"
            >
              <div className="mb-10 flex flex-wrap items-center gap-2.5 border-b border-[#F5F5F0]/15 pb-6">
                {FILTER_TABS.map((tab) => {
                  const isActive = activeFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveFilter(tab)}
                      className={`rounded-full px-5 py-2 text-xs font-medium tracking-wide transition-all duration-200 sm:text-sm ${
                        isActive
                          ? "bg-[#C69749] text-[#18160D]"
                          : "border border-[#F5F5F0]/25 text-[#F5F5F0]/80 hover:border-[#F5F5F0]/60 hover:text-white"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Either Asymmetric Editorial Stagger (Default) or Filtered Archive Grid */}
        {!showArchive ? (
          <div>
            {FEATURED_ROWS.map((row, rowIndex) => (
              <StaggeredRow
                key={row.id}
                row={row}
                rowIndex={rowIndex}
                onOpenProject={setSelectedProject}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenProject={setSelectedProject}
              />
            ))}
          </div>
        )}
      </div>

      {/* Project Detail Quick-View Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
              className="relative z-10 grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-2xl border border-[#F5F5F0]/15 bg-[#1C1A10] text-[#F5F5F0] shadow-2xl md:grid-cols-[1.2fr_1fr]"
            >
              <div className="max-h-[65vh] bg-[#14130C]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C69749]">
                      {selectedProject.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      aria-label="Close project preview"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F5F5F0]/25 text-sm text-[#F5F5F0]/80 transition-colors hover:border-white hover:text-white"
                    >
                      ✕
                    </button>
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold leading-snug text-white">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#F5F5F0]/70">
                    {selectedProject.client} &bull; {selectedProject.industry}
                  </p>

                  <p className="mt-5 text-sm leading-relaxed text-[#E7E4DA]/85">
                    {selectedProject.summary}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#F5F5F0]/12 pt-5">
                  <button
                    type="button"
                    onClick={() => handleRequestSimilar(selectedProject)}
                    className="inline-flex items-center justify-center rounded-full bg-[#C69749] px-6 py-3 text-sm font-medium text-[#18160D] transition-colors hover:bg-[#d4a556]"
                  >
                    Request similar project
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}