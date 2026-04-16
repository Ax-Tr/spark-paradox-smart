import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

function HeroSection({
  app_name = 'Paywithease Business',
  tagline = 'The all-in-one payment and operations platform built for growing SMEs.',
  primary_cta_label = 'Try for Free',
  secondary_cta_label = 'Download App',
  app_mockup_img = 'https://images.pexels.com/photos/5437587/pexels-photo-5437587.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
}) {
  const fadeInUp = {
    hidden: { opacity: 0, y: 32 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.12,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  const SmartphoneIcon = Icons?.Smartphone || Icons.HelpCircle;
  const PlayIcon = Icons?.Play || Icons.HelpCircle;
  const ZapIcon = Icons?.Zap || Icons.HelpCircle;

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#f0f4ff] via-[#e8f0fe] to-[#dbeafe] px-4 py-20 md:py-28">

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-[#202364]/8 blur-3xl" />
        <div className="absolute top-1/3 -right-24 w-[360px] h-[360px] rounded-full bg-[#0082FF]/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] rounded-full bg-[#99E0FF]/20 blur-2xl" />
      </div>

      <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center">

        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="mb-8 flex items-center justify-center w-16 h-16 rounded-[24px] bg-[#202364] shadow-lg shadow-[#202364]/30"
        >
          <ZapIcon className="w-8 h-8 text-[#99E0FF]" strokeWidth={2.5} />
        </motion.div>

        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="w-full bg-white/70 backdrop-blur-[8px] rounded-3xl px-8 py-10 md:px-12 md:py-12 shadow-xl shadow-[#202364]/10 border border-white/60 flex flex-col items-center gap-6"
        >
          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#202364]/8 border border-[#202364]/12"
          >
            <span className="w-2 h-2 rounded-full bg-[#0082FF] animate-pulse" />
            <span className="text-xs font-medium tracking-widest uppercase text-[#202364]/70 font-roboto">
              Now available for SMEs
            </span>
          </motion.div>

          <motion.h1
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-5xl md:text-6xl font-extrabold text-center leading-tight tracking-tight text-[#202364] font-roboto"
          >
            {app_name}
          </motion.h1>

          <motion.p
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-xl font-medium text-center text-[#202364]/65 leading-relaxed max-w-md font-roboto"
          >
            {tagline}
          </motion.p>

          <motion.div
            custom={5}
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-2"
          >
            <button
              className="group relative w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#202364] text-white text-base font-semibold font-roboto tracking-wide shadow-lg shadow-[#202364]/30 hover:bg-[#0082FF] hover:shadow-[#0082FF]/30 transition-all duration-300 active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#0082FF]/30"
              aria-label={primary_cta_label}
            >
              <ZapIcon className="w-4 h-4 text-[#99E0FF] group-hover:text-white transition-colors duration-200" strokeWidth={2.5} />
              {primary_cta_label}
            </button>

            <button
              className="group w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white text-[#202364] text-base font-semibold font-roboto tracking-wide border-2 border-[#202364]/15 shadow-md hover:border-[#0082FF] hover:text-[#0082FF] hover:shadow-lg hover:shadow-[#0082FF]/10 transition-all duration-300 active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#0082FF]/20"
              aria-label={secondary_cta_label}
            >
              <SmartphoneIcon className="w-4 h-4 text-[#202364]/50 group-hover:text-[#0082FF] transition-colors duration-200" strokeWidth={2} />
              {secondary_cta_label}
            </button>
          </motion.div>

          <motion.div
            custom={6}
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="flex items-center gap-6 pt-1"
          >
            {[
              { icon: 'ShieldCheck', label: 'Bank-grade security' },
              { icon: 'Star', label: '4.9 rated' },
              { icon: 'Users', label: '10k+ businesses' },
            ].map(({ icon, label }) => {
              const TrustIcon = Icons?.[icon] || Icons.HelpCircle;
              return (
                <div key={label} className="flex items-center gap-1.5">
                  <TrustIcon className="w-3.5 h-3.5 text-[#0082FF]" strokeWidth={2} />
                  <span className="text-xs font-medium text-[#202364]/55 font-roboto whitespace-nowrap">{label}</span>
                </div>
              );
            })}
          </motion.div>
        </motion.div>

        <motion.div
          custom={7}
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="mt-10 w-full flex justify-center"
        >
          <div className="relative w-full max-w-xs">
            <div className="absolute inset-0 rounded-[32px] bg-gradient-to-b from-[#0082FF]/20 to-[#202364]/20 blur-2xl scale-95 translate-y-4" />
            <motion.img
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              src={app_mockup_img}
              alt="Paywithease Business mobile app mockup showing payment dashboard"
              className="relative z-10 w-full min-h-72 object-contain drop-shadow-2xl rounded-[32px]"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = 'https://placehold.co/320x480/e8f0fe/202364?text=App+Mockup';
              }}
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default HeroSection;
