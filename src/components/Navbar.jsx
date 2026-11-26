import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';

const expertiseItems = [
  { title: '3D & Illuminated Signage', desc: 'Acrylic, LED channel letters & pylons', href: '#expertise-signage' },
  { title: 'Large Format Printing', desc: 'Billboards, banners & wall murals', href: '#expertise-printing' },
  { title: 'Vehicle & Fleet Branding', desc: 'Full vinyl wraps & commercial decals', href: '#expertise-fleet' },
  { title: 'Interior & Wayfinding', desc: 'Corporate office & retail environments', href: '#expertise-wayfinding' },
];

export default function Navbar() {
  const [activeNav, setActiveNav] = useState('Home');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 w-full bg-[#25241D]/90 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 md:px-12 lg:px-16">
        {/* Top-Left Brand Logo Mark + Name */}
        <a
          href="#"
          onClick={() => setActiveNav('Home')}
          className="group flex items-center gap-3 text-[#F5F5F0] transition-opacity hover:opacity-100"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#ECECE6] p-1 shadow-sm transition-transform duration-300 group-hover:scale-105">
            <img
              src="/images/sm-logo.jpg"
              alt="Signs & More SM logo"
              className="h-full w-full object-contain"
            />
          </span>
        </a>
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-9">
          {/* Active Pill Link: Home */}
          <a
            href="#"
            onClick={() => setActiveNav('Home')}
            className={`rounded-full px-6 py-2 text-[14px] font-normal tracking-wide transition-all duration-300 ${
              activeNav === 'Home'
                ? 'border border-[#F5F5F0]/55 text-[#F5F5F0]'
                : 'border border-transparent text-[#D6D5CE] hover:text-[#F5F5F0]'
            }`}
          >
            Home
          </a>

          {/* About Us */}
          <a
            href="#about"
            onClick={() => setActiveNav('About Us')}
            className={`text-[14px] font-normal tracking-wide transition-colors duration-200 ${
              activeNav === 'About Us' ? 'text-[#F5F5F0]' : 'text-[#D6D5CE] hover:text-[#F5F5F0]'
            }`}
          >
            About Us
          </a>

          {/* Expertise Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              className="flex items-center gap-1.5 py-2 text-[14px] font-normal tracking-wide text-[#D6D5CE] transition-colors hover:text-[#F5F5F0]"
            >
              <span>Expertise</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-300 ${
                  dropdownOpen ? 'rotate-180 text-[#F5F5F0]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute right-0 mt-1 w-72 origin-top-right rounded-2xl border border-[#F5F5F0]/15 bg-[#1D1C16]/95 p-2 shadow-2xl backdrop-blur-xl"
                >
                  {expertiseItems.map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      onClick={() => {
                        setActiveNav('Expertise');
                        setDropdownOpen(false);
                      }}
                      className="group flex items-start justify-between rounded-xl p-3 transition-colors hover:bg-[#F5F5F0]/10"
                    >
                      <div>
                        <p className="text-[13.5px] font-medium text-[#F5F5F0]">{item.title}</p>
                        <p className="mt-0.5 text-[12px] text-[#A8A79F]">{item.desc}</p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#A8A79F] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Work */}
          <a
            href="#work"
            onClick={() => setActiveNav('Work')}
            className={`text-[14px] font-normal tracking-wide transition-colors duration-200 ${
              activeNav === 'Work' ? 'text-[#F5F5F0]' : 'text-[#D6D5CE] hover:text-[#F5F5F0]'
            }`}
          >
            Work
          </a>

          {/* Contact Solid Pill Button */}
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="#contact"
            className="ml-1 rounded-full bg-[#ECECE6] px-7 py-2.5 text-[14px] font-medium text-[#25241D] shadow-sm transition-colors hover:bg-white"
          >
            Contact
          </motion.a>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F5F0]/25 text-[#F5F5F0] md:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-[#F5F5F0]/10 bg-[#1E1D17] px-6 md:hidden"
          >
            <div className="flex flex-col gap-4 py-6">
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg text-[#D6D5CE]"
              >
                About Us
              </a>
              <div className="border-y border-[#F5F5F0]/10 py-3">
                <p className="mb-2 text-xs uppercase tracking-widest text-[#9E9D95]">Expertise</p>
                <div className="flex flex-col gap-2.5 pl-2">
                  {expertiseItems.map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-sm text-[#E5E4DE]"
                    >
                      {item.title}
                    </a>
                  ))}
                </div>
              </div>
              <a
                href="#work"
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg text-[#D6D5CE]"
              >
                Work
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-[#ECECE6] py-3 text-center text-sm font-medium text-[#25241D]"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}