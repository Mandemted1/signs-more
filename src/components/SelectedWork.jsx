import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, X } from 'lucide-react';

const projects = [
  // ROW 1: Wide Left (7 cols) + Compact Right (5 cols)
  {
    id: 'melcom-mini',
    row: 1,
    span: 'md:col-span-7',
    aspect: 'aspect-[4/3]',
    align: 'self-start',
    title: 'Illuminated 3D Fascia Signage',
    client: 'Melcom Mini',
    industry: 'Retail & Supermarkets',
    category: 'Signage',
    image: '/images/work-melcom.jpg',
    fallback: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'delvano-wall',
    row: 1,
    span: 'md:col-span-5 md:pl-8 lg:pl-12',
    aspect: 'aspect-[4/3.6]',
    align: 'self-start',
    title: '3D Acrylic & Brushed Metal Wall Branding',
    client: 'Delvano / Samsung / LG',
    industry: 'Consumer Electronics Showroom',
    category: 'Interiors',
    image: '/images/work-delvano.jpg',
    fallback: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
  },

  // ROW 2: Compact Left (5 cols) + Wide Right (7 cols)
  {
    id: 'washrooms-wayfinding',
    row: 2,
    span: 'md:col-span-5 md:pr-8 lg:pr-12',
    aspect: 'aspect-[4/3.6]',
    align: 'self-start',
    title: 'Suspended LED Wayfinding Signage',
    client: 'Commercial Complex',
    industry: 'Hospitality & Public Spaces',
    category: 'Signage',
    image: '/images/work-washrooms.jpg',
    fallback: 'https://images.unsplash.com/photo-1582653291997-079a1c04e5a1?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'pizza-inn-fleet',
    row: 2,
    span: 'md:col-span-7',
    aspect: 'aspect-[4/3]',
    align: 'self-start',
    showTopPillBar: true,
    pillProgress: 'w-1/2',
    title: 'Full Commercial Box-Truck Vinyl Wrap',
    client: 'Pizza Inn Ghana',
    industry: 'Quick Service Restaurant (QSR)',
    category: 'Signage',
    image: '/images/work-pizzainn.jpg',
    fallback: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1400&q=80',
  },

  // ROW 3: Wide Left (7 cols) + Compact Right (5 cols) + Bottom "View more" Pill
  {
    id: 'corporate-office',
    row: 3,
    span: 'md:col-span-7',
    aspect: 'aspect-[4/3]',
    align: 'self-start',
    title: 'Bespoke Acoustic Partitions & Cabinetry',
    client: 'Corporate Workspace',
    industry: 'Commercial Office Interiors',
    category: 'Interiors',
    image: '/images/work-office.jpg',
    fallback: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'gandour-rush',
    row: 3,
    span: 'md:col-span-5 md:pl-8 lg:pl-12',
    aspect: 'aspect-[4/3.6]',
    align: 'self-start',
    showTopPillBar: true,
    pillProgress: 'w-3/4',
    showBottomCta: true,
    title: 'Custom Screen-Printed Corporate Apparel',
    client: 'Gandour — Rush Collection',
    industry: 'FMCG & Promotional Branding',
    category: 'Interiors',
    image: '/images/work-rush.jpg',
    fallback: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80',
  },

  // ROW 4: Equal 3-Column Strip
  {
    id: 'bosch-showroom',
    row: 4,
    span: 'md:col-span-4',
    aspect: 'aspect-[4/3.6]',
    isThreeCol: true,
    showTopPillBar: true,
    pillProgress: 'w-2/3',
    title: 'Modular Showroom Display Plinths',
    client: 'Bosch Ghana',
    industry: 'Home Appliances & Retail',
    category: 'Interiors',
    image: '/images/work-bosch.jpg',
    fallback: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=80',
  },
  {
    id: 'promotional-mugs',
    row: 4,
    span: 'md:col-span-4',
    aspect: 'aspect-[4/3.6]',
    isThreeCol: true,
    title: 'Sublimation Branded Ceramic Drinkware',
    client: 'Seasonal Corporate Gifting',
    industry: 'Merchandise & Print Production',
    category: 'Interiors',
    image: '/images/work-mugs.jpg',
    fallback: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1100&q=80',
  },
  {
    id: 'mahmouds-jewellery',
    row: 4,
    span: 'md:col-span-4',
    aspect: 'aspect-[4/3.6]',
    isThreeCol: true,
    title: 'Double-Sided Exterior Pylon & Lightbox',
    client: "Mahmoud's Jewellery Annex",
    industry: 'Luxury Retail & Jewellery',
    category: 'Signage',
    image: '/images/work-jewellery.jpg',
    fallback: 'https://images.unsplash.com/photo-1567449303078-57ad995bd329?auto=format&fit=crop&w=1100&q=80',
  },
];

const categories = ['All', 'Signage', 'Interiors'];

function WorkCard({ project, onSelect }) {
  const [imgSrc, setImgSrc] = useState(project.image);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex flex-col ${project.span} ${project.align || ''}`}
    >
      {/* Decorative Pill Indicator Bar matching design screenshots */}
      {project.showTopPillBar && (
        <div className="mb-8 hidden h-[9px] w-full max-w-[270px] overflow-hidden rounded-full border border-[#F5F5F0]/45 p-[2px] md:block">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0 }}
            className={`h-full rounded-full bg-[#ECECE6]/85 ${project.pillProgress || 'w-1/2'}`}
          />
        </div>
      )}

      {/* Image Container with Smooth Zoom & Subtle Hover Sheen */}
      <div
        onClick={() => onSelect(project)}
        className={`relative w-full cursor-pointer overflow-hidden bg-[#1A1914] ${project.aspect}`}
      >
        <img
          src={imgSrc}
          onError={() => setImgSrc(project.fallback)}
          alt={`${project.title} — ${project.client}`}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />

        {/* Subtle Dark Gradient & Floating Inspect Icon on Hover */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14130F]/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="pointer-events-none absolute top-4 right-4 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-[#ECECE6]/95 text-[#25241D] opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </div>

      {/* Smooth Under-Image Editorial Caption (Service Title + Client & Industry) */}
      <div className="mt-3.5 flex items-baseline justify-between gap-4 border-b border-[#F5F5F0]/10 pb-3 transition-colors duration-300 group-hover:border-[#F5F5F0]/30">
        <div>
          <h3 className="text-[14.5px] font-medium tracking-[-0.01em] text-[#F5F5F0]/90 transition-colors group-hover:text-white">
            {project.title}
          </h3>
          <p className="mt-0.5 text-[12.5px] text-[#A8A79F]">
            {project.client} <span className="mx-1.5 text-[#F5F5F0]/25">•</span> {project.industry}
          </p>
        </div>

        <span className="shrink-0 text-[11px] uppercase tracking-widest text-[#9E9D95] transition-colors group-hover:text-[#F5F5F0]">
          {project.category}
        </span>
      </div>

      {/* Bottom Right "View more" Pill under Gandour / Row 3 Right Card */}
      {project.showBottomCta && (
        <div className="mt-12 flex justify-center md:mt-16">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="group/btn inline-flex items-center gap-2 rounded-full bg-[#ECECE6] px-6 py-3 text-[13.5px] font-medium text-[#25241D] shadow-sm transition-colors hover:bg-white"
          >
            <span>View more</span>
            <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:translate-y-0.5" />
          </motion.a>
        </div>
      )}
    </motion.article>
  );
}

export default function SelectedWork() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const asymmetricProjects = filteredProjects.filter((p) => !p.isThreeCol);
  const threeColProjects = filteredProjects.filter((p) => p.isThreeCol);

  return (
    <section
      id="work"
      className="w-full px-6 pt-8 pb-28 sm:px-10 md:px-16 lg:px-24"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Header + Interactive Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-center md:mb-16"
        >
          <h2 className="font-sans text-3xl font-medium tracking-[-0.02em] text-[#F5F5F0] sm:text-4xl lg:text-[42px]">
            Selected work
          </h2>

          <div className="flex flex-wrap items-center gap-3">
            {categories.map((category) => {
              const isActive = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  className={`relative cursor-pointer rounded-full px-6 py-2.5 text-[13.5px] font-medium transition-colors duration-300 ${
                    isActive
                      ? 'text-[#25241D]'
                      : 'border border-[#F5F5F0]/45 text-[#E6E5DF] hover:border-[#F5F5F0]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="workFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#ECECE6]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Rows 1–3: Alternating Asymmetric Editorial Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-y-16 md:grid-cols-12 md:gap-x-8 md:gap-y-24 lg:gap-x-12"
        >
          <AnimatePresence mode="popLayout">
            {asymmetricProjects.map((project) => (
              <WorkCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Row 4: 3-Column Showcase Strip */}
        {threeColProjects.length > 0 && (
          <motion.div
            layout
            className="mt-20 grid grid-cols-1 gap-10 sm:grid-cols-2 md:mt-28 md:grid-cols-12 md:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {threeColProjects.map((project, idx) => (
                <div
                  key={project.id}
                  className={`md:col-span-4 ${idx > 0 ? 'md:pt-[41px]' : ''}`}
                >
                  <WorkCard
                    project={{ ...project, span: 'w-full' }}
                    onSelect={setSelectedProject}
                  />
                </div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Smooth Lightbox Preview Modal when clicking any project image */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#14130F]/85 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden border border-[#F5F5F0]/15 bg-[#1E1D17] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#25241D]/80 text-[#F5F5F0] backdrop-blur-md transition-colors hover:bg-[#ECECE6] hover:text-[#25241D]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="max-h-[70vh] w-full overflow-hidden bg-[#14130F]">
                <img
                  src={selectedProject.image}
                  onError={(e) => {
                    e.currentTarget.src = selectedProject.fallback;
                  }}
                  alt={selectedProject.title}
                  className="h-full max-h-[70vh] w-full object-contain"
                />
              </div>

              <div className="flex flex-col justify-between gap-3 px-6 py-5 sm:flex-row sm:items-center">
                <div>
                  <span className="text-[11px] uppercase tracking-widest text-[#A8A79F]">
                    {selectedProject.category} · {selectedProject.industry}
                  </span>
                  <h3 className="mt-1 text-lg font-medium text-[#F5F5F0]">
                    {selectedProject.title} — {selectedProject.client}
                  </h3>
                </div>
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center justify-center rounded-full bg-[#ECECE6] px-5 py-2.5 text-xs font-medium text-[#25241D] transition-colors hover:bg-white"
                >
                  Request Similar Project
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}