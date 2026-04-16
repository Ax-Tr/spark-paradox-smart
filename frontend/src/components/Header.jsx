import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const defaultNavLinks = [
  { label: 'Features', route: '#features' },
  { label: 'How it Works', route: '#how' },
  { label: 'Testimonials', route: '#testimonials' },
];

function Header({ logo_src, cta_label = 'Get Started', nav_links = defaultNavLinks }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const MenuIcon = Icons.Menu;
  const XIcon = Icons.X;
  const ZapIcon = Icons.Zap;
  const ArrowRightIcon = Icons.ArrowRight;

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 ${
          scrolled
            ? 'shadow-[0_2px_24px_0_rgba(32,35,100,0.10)] border-b border-slate-100'
            : 'shadow-none border-b border-transparent'
        }`}
        role="banner"
      >
        <div className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-12">
          <div className="flex items-center justify-between h-18 py-4">

            <a
              href="/"
              className="flex items-center gap-2.5 select-none group"
              aria-label="Paywithease Business — Home"
            >
              <span className="flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-br from-[#202364] to-[#0082FF] shadow-[0_4px_14px_0_rgba(0,130,255,0.30)] group-hover:shadow-[0_6px_20px_0_rgba(0,130,255,0.45)] transition-shadow duration-300">
                <ZapIcon className="w-5 h-5 text-white" strokeWidth={2.5} />
              </span>
              <span className="text-[#202364] font-roboto font-bold text-xl tracking-tight leading-none">
                Paywithease
                <span className="text-[#0082FF] font-medium"> Biz</span>
              </span>
            </a>

            <nav
              className="hidden md:flex items-center gap-1"
              aria-label="Primary navigation"
            >
              {nav_links.map((link) => (
                <a
                  key={link.label}
                  href={link.route}
                  onClick={() => setActiveLink(link.label)}
                  className={`relative px-4 py-2 rounded-full font-roboto font-medium text-sm transition-all duration-200 group
                    ${
                      activeLink === link.label
                        ? 'text-[#202364] bg-[#202364]/8'
                        : 'text-slate-500 hover:text-[#202364] hover:bg-[#202364]/6'
                    }`}
                  aria-current={activeLink === link.label ? 'page' : undefined}
                >
                  <span className="relative z-10">{link.label}</span>
                </a>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <a
                href="#login"
                className="px-5 py-2.5 rounded-full font-roboto font-medium text-sm text-[#202364] hover:bg-[#202364]/8 transition-all duration-200"
                aria-label="Log in to your account"
              >
                Log in
              </a>
              <motion.a
                href="#signup"
                whileHover={{ scale: 1.03, boxShadow: '0 8px 28px 0 rgba(0,130,255,0.38)' }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="flex items-center gap-2 px-6 py-2.5 rounded-full font-roboto font-bold text-sm text-white bg-gradient-to-r from-[#202364] to-[#0082FF] shadow-[0_4px_18px_0_rgba(0,130,255,0.28)] hover:from-[#1a1d54] hover:to-[#006fd6] transition-colors duration-200"
                aria-label={cta_label}
              >
                {cta_label}
                <ArrowRightIcon className="w-4 h-4" strokeWidth={2.5} />
              </motion.a>
            </div>

            <button
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-full text-[#202364] hover:bg-[#202364]/8 transition-all duration-200"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <XIcon className="w-5 h-5" strokeWidth={2.5} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <MenuIcon className="w-5 h-5" strokeWidth={2.5} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav"
              key="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden border-t border-slate-100 bg-white"
              role="navigation"
              aria-label="Mobile navigation"
            >
              <div className="px-6 pt-4 pb-6 flex flex-col gap-1">
                {nav_links.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.route}
                    initial={{ x: -16, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.06, duration: 0.22, ease: 'easeOut' }}
                    onClick={() => { setActiveLink(link.label); setMobileOpen(false); }}
                    className="flex items-center px-4 py-3 rounded-2xl font-roboto font-medium text-base text-slate-600 hover:text-[#202364] hover:bg-[#202364]/6 transition-all duration-200"
                    aria-current={activeLink === link.label ? 'page' : undefined}
                  >
                    {link.label}
                  </motion.a>
                ))}
                <div className="mt-4 flex flex-col gap-3">
                  <a
                    href="#login"
                    className="flex items-center justify-center px-5 py-3 rounded-full font-roboto font-medium text-sm text-[#202364] border-2 border-[#202364]/20 hover:border-[#202364]/40 hover:bg-[#202364]/5 transition-all duration-200"
                    onClick={() => setMobileOpen(false)}
                  >
                    Log in
                  </a>
                  <a
                    href="#signup"
                    className="flex items-center justify-center gap-2 px-6 py-3 rounded-full font-roboto font-bold text-sm text-white bg-gradient-to-r from-[#202364] to-[#0082FF] shadow-[0_4px_18px_0_rgba(0,130,255,0.28)] active:scale-95 transition-all duration-200"
                    onClick={() => setMobileOpen(false)}
                    aria-label={cta_label}
                  >
                    {cta_label}
                    <ArrowRightIcon className="w-4 h-4" strokeWidth={2.5} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <div className="h-18" aria-hidden="true" />
    </>
  );
}

export default Header;
