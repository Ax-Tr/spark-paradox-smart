import * as Icons from "lucide-react";
import { motion } from "framer-motion";

const defaultCtaLabel = "Download App";

const defaultStoreLinks = [
  {
    id: "appstore",
    label: "App Store",
    sublabel: "Download on the",
    icon: "Apple",
    href: "#",
  },
  {
    id: "playstore",
    label: "Google Play",
    sublabel: "Get it on",
    icon: "Play",
    href: "#",
  },
];

const defaultLegalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" },
];

function Footer({
  cta_label = defaultCtaLabel,
  store_links = defaultStoreLinks,
  legal_links = defaultLegalLinks,
}) {
  const AppleIcon = Icons?.["Apple"] || Icons.HelpCircle;
  const PlayIcon = Icons?.["Play"] || Icons.HelpCircle;
  const SmartphoneIcon = Icons?.["Smartphone"] || Icons.HelpCircle;
  const ZapIcon = Icons?.["Zap"] || Icons.HelpCircle;

  const resolveIcon = (name) => Icons?.[name] || Icons.HelpCircle;

  return (
    <footer className="relative w-full bg-indigo-950 text-white z-10 shadow-[0_-8px_32px_0_rgba(0,0,0,0.18)]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/30 to-transparent" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-indigo-700/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-blue-600/5 blur-2xl" />
      </div>

      <div className="relative max-w-screen-xl mx-auto px-6 md:px-10 py-14 flex flex-col items-center gap-10">

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="flex flex-col items-center gap-2 text-center"
        >
          <span className="text-2xl font-bold tracking-tight text-white font-roboto">
            paywithease
            <span className="text-sky-300"> biz</span>
          </span>
          <p className="text-indigo-300/80 text-xs tracking-wide max-w-xs">
            Smarter payments &amp; business operations for growing SMEs.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        >
          <button
            aria-label={cta_label}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-400 to-blue-500 hover:from-sky-300 hover:to-blue-400 text-white text-sm font-semibold tracking-wide px-8 py-3.5 rounded-full shadow-lg shadow-blue-500/25 transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-indigo-950"
          >
            <SmartphoneIcon size={16} strokeWidth={2} />
            {cta_label}
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="flex flex-wrap justify-center gap-4"
        >
          {store_links.map((store) => {
            const StoreIcon = resolveIcon(store.icon);
            return (
              <a
                key={store.id}
                href={store.href}
                aria-label={`${store.sublabel} ${store.label}`}
                className="group inline-flex items-center gap-3 border border-white/20 hover:border-white/50 bg-white/5 hover:bg-white/10 text-white rounded-2xl px-5 py-3 transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-white/40"
              >
                <StoreIcon size={20} strokeWidth={1.75} className="text-sky-300 group-hover:text-white transition-colors duration-300" />
                <span className="flex flex-col leading-tight">
                  <span className="text-[10px] text-indigo-300/70 tracking-widest uppercase">{store.sublabel}</span>
                  <span className="text-sm font-semibold tracking-tight">{store.label}</span>
                </span>
              </a>
            );
          })}
        </motion.div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-indigo-600/40 to-transparent" />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col items-center gap-5 w-full"
        >
          <nav aria-label="Legal links" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {legal_links.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="text-xs text-indigo-300/60 hover:text-indigo-200 transition-colors duration-200 tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 text-indigo-400/50">
            <ZapIcon size={12} strokeWidth={2} className="text-sky-400/60" />
            <span className="text-[11px] tracking-widest uppercase">
              Powered by{" "}
              <span className="text-sky-400/70 font-medium">Paywithease</span>
              {" "}&mdash; Secure. Fast. Built for Business.
            </span>
          </div>

          <p className="text-[11px] text-indigo-400/40 tracking-wide">
            &copy; {new Date().getFullYear()} Paywithease Biz Group. All rights reserved.
          </p>
        </motion.div>

      </div>
    </footer>
  );
}

export default Footer;
