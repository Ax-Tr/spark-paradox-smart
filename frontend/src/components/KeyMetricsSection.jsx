import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const defaultMetrics = [
  {
    id: 1,
    value: '₹50Cr+',
    label: 'Payments Processed',
    icon: 'IndianRupee',
    description: 'Total transaction volume across all SME accounts',
  },
  {
    id: 2,
    value: '5,000+',
    label: 'SMEs Onboarded',
    icon: 'Building2',
    description: 'Businesses growing with Paywithease today',
  },
  {
    id: 3,
    value: '99.7%',
    label: 'Platform Uptime',
    icon: 'ShieldCheck',
    description: 'Enterprise-grade reliability you can count on',
  },
  {
    id: 4,
    value: '< 2s',
    label: 'Avg. Settlement',
    icon: 'Zap',
    description: 'Near-instant payment settlements to your account',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const pulseVariants = {
  animate: {
    scale: [1, 1.03, 1],
    transition: {
      duration: 2.8,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

function MetricCard({ metric, index }) {
  const IconComponent = Icons[metric.icon] || Icons.HelpCircle;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        y: -6,
        boxShadow:
          '0 20px 40px -8px rgba(32, 35, 100, 0.14), 0 8px 16px -4px rgba(0, 130, 255, 0.10)',
        transition: { duration: 0.28, ease: 'easeOut' },
      }}
      className="relative flex flex-col items-center text-center bg-indigo-50 rounded-3xl p-10 shadow-md overflow-hidden cursor-default select-none"
    >
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/70 via-indigo-50/40 to-blue-50/60 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-5 w-full">
        <div className="flex items-center justify-center w-14 h-14 rounded-full bg-white shadow-sm border border-indigo-100">
          <IconComponent
            size={26}
            strokeWidth={1.8}
            className="text-[#0082FF]"
            aria-hidden="true"
          />
        </div>

        <motion.span
          variants={pulseVariants}
          animate="animate"
          className="block text-4xl font-extrabold tracking-tight text-[#202364] font-roboto leading-none"
          aria-label={`${metric.value} ${metric.label}`}
        >
          {metric.value}
        </motion.span>

        <div className="flex flex-col items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#0082FF] font-roboto">
            {metric.label}
          </span>
          <span className="text-sm text-slate-500 font-roboto leading-relaxed max-w-[180px]">
            {metric.description}
          </span>
        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent" />
    </motion.div>
  );
}

function KeyMetricsSection({ metrics_data }) {
  const metrics =
    Array.isArray(metrics_data) && metrics_data.length > 0
      ? metrics_data
      : defaultMetrics;

  return (
    <section
      aria-labelledby="metrics-heading"
      className="relative w-full bg-white py-24 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/80 via-white to-white pointer-events-none" />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full opacity-[0.07] pointer-events-none"
        style={{}}
      />

      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent"
      />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center mb-16 md:mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-xs font-semibold uppercase tracking-widest text-[#0082FF] mb-5 font-roboto">
            <Icons.BarChart2 size={13} strokeWidth={2.2} aria-hidden="true" />
            Trusted by Businesses Across India
          </span>

          <h2
            id="metrics-heading"
            className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#202364] tracking-tight leading-tight font-roboto max-w-2xl"
          >
            Numbers That Speak
            <span className="block text-[#0082FF]">For Themselves</span>
          </h2>

          <p className="mt-5 text-base md:text-lg text-slate-500 font-roboto max-w-xl leading-relaxed">
            Paywithease powers thousands of Indian SMEs with fast, reliable, and
            transparent financial operations every single day.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {metrics.map((metric, index) => (
            <MetricCard key={metric.id ?? index} metric={metric} index={index} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="flex items-center justify-center gap-3 mt-14"
        >
          <Icons.ShieldCheck
            size={16}
            strokeWidth={2}
            className="text-teal-500"
            aria-hidden="true"
          />
          <span className="text-sm text-slate-400 font-roboto">
            RBI-compliant infrastructure &middot; ISO 27001 certified &middot; 256-bit encryption
          </span>
        </motion.div>
      </div>

      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent"
      />
    </section>
  );
}

export default KeyMetricsSection;
