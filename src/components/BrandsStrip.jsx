import { motion } from 'framer-motion';

const brands = [
  {
    id: 'compughana',
    name: 'CompuGhana',
    render: () => (
      <div className="flex items-center gap-2.5 select-none">
        <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-current text-xs font-extrabold tracking-tighter">
          CG
        </span>
        <div className="leading-none">
          <div className="text-[15px] font-bold tracking-wider sm:text-[17px]">
            COMPUGHANA
          </div>
          <div className="mt-0.5 text-[6.5px] tracking-[0.18em] text-[#C4C3BC]/80 uppercase">
            Passion for Technology
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'fairway',
    name: 'Fairway',
    render: () => (
      <span className="font-sans text-[21px] font-extrabold tracking-tight lowercase sm:text-[24px]">
        fairway
      </span>
    ),
  },
  {
    id: 'melcom',
    name: 'Melcom',
    render: () => (
      <div className="flex items-center gap-2 select-none">
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full border-[3.5px] border-current">
          <span className="h-2 w-2 rounded-full bg-current" />
        </span>
        <span className="text-[17px] font-extrabold tracking-[0.06em] uppercase sm:text-[19px]">
          MELCOM
        </span>
      </div>
    ),
  },
  {
    id: 'kfc',
    name: 'KFC',
    render: () => (
      <span className="font-sans text-[22px] font-black italic tracking-tighter uppercase sm:text-[25px]">
        KFC
      </span>
    ),
  },
  {
    id: 'nasco',
    name: 'NASCO Electronics',
    render: () => (
      <div className="flex flex-col items-end leading-none select-none">
        <div className="flex items-center gap-1.5">
          <span className="grid grid-cols-2 gap-[2px]">
            <span className="h-1.5 w-1.5 bg-current" />
            <span className="h-1.5 w-1.5 bg-current/60" />
            <span className="h-1.5 w-1.5 bg-current/60" />
            <span className="h-1.5 w-1.5 bg-current" />
          </span>
          <span className="text-[17px] font-extrabold tracking-[0.12em] uppercase sm:text-[19px]">
            NASCO
          </span>
        </div>
        <span className="mt-0.5 text-[7.5px] tracking-[0.16em] text-[#C4C3BC]/80 lowercase">
          electronics
        </span>
      </div>
    ),
  },
];

export default function BrandsStrip() {
  return (
    <section
      aria-label="Brands we have worked with"
      className="w-full px-6 pt-6 pb-20 sm:px-10 md:px-16 lg:px-24"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Crisp Full-Width Top Divider Line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ originX: 0 }}
          className="h-[1px] w-full bg-[#F5F5F0]/55"
        />

        {/* Smooth Editorial Intro Label */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left"
        >
          <p className="text-[12.5px] font-medium uppercase tracking-[0.2em] text-[#C4C3BC]">
            Trusted by leading brands across Ghana
          </p>
          <span className="text-[12.5px] text-[#9E9D95]">
            Retail · Hospitality · Consumer Electronics
          </span>
        </motion.div>

        {/* Logo Row with Centered Dot Separators */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-8 sm:justify-between md:mt-12"
        >
          {brands.map((brand, index) => (
            <div key={brand.id} className="contents">
              <motion.div
                whileHover={{ y: -2, opacity: 1 }}
                className="text-[#F5F5F0]/85 transition-opacity duration-300 hover:text-white"
                title={brand.name}
              >
                {brand.render()}
              </motion.div>

              {index < brands.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden h-1.5 w-1.5 rounded-full bg-[#F5F5F0]/75 lg:inline-block"
                />
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}