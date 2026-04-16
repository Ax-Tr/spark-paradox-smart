import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';

const defaultFeatures = [
  {
    id: 'receive-payments',
    title: 'Receive Payments',
    description: 'Accept payments from customers instantly via bank transfer, card, QR code, or payment link. Funds settle directly to your business wallet.',
    icon: 'Wallet',
    accent: '#0082FF',
    accentBg: '#EBF5FF',
    illustration: 'ArrowDownCircle',
  },
  {
    id: 'pay-employees-vendors',
    title: 'Pay Employees & Vendors',
    description: 'Run payroll and settle vendor invoices in bulk with a single approval. Schedule recurring disbursements with zero transfer fees.',
    icon: 'Users',
    accent: '#0B7A6E',
    accentBg: '#E6F7F5',
    illustration: 'Banknote',
  },
  {
    id: 'installment-engine',
    title: 'Installment Engine',
    description: 'Offer your customers flexible buy-now-pay-later plans. Configure terms, collect repayments automatically, and track outstanding balances live.',
    icon: 'CalendarDays',
    accent: '#202364',
    accentBg: '#EEEEF9',
    illustration: 'RefreshCw',
  },
  {
    id: 'analytics-dashboard',
    title: 'Analytics Dashboard',
    description: 'Visualise revenue trends, payment success rates, and cash-flow forecasts. Export reports for your accountant in one tap.',
    icon: 'BarChart3',
    accent: '#C5720A',
    accentBg: '#FEF3E2',
    illustration: 'TrendingUp',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function FeatureCard({ feature, index }) {
  const [hovered, setHovered] = useState(false);

  const IconComponent = Icons[feature.icon] || Icons.HelpCircle;
  const IllustrationComponent = Icons[feature.illustration] || Icons.Package;

  return (
    <motion.div
      variants={cardVariants}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex flex-col bg-white rounded-3xl shadow-md hover:shadow-xl transition-all duration-500 cursor-default overflow-hidden group"
      style={{ minHeight: '320px' }}
      aria-label={`Feature: ${feature.title}`}
    >
      <motion.div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        animate={{
          opacity: hovered ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        style={{
          background: `radial-gradient(ellipse at 60% 0%, ${feature.accent}0D 0%, transparent 70%)`,
        }}
      />

      <div className="flex flex-col flex-1 p-8 gap-5 relative z-10">

        <div className="flex items-start justify-between">
          <div
            className="flex items-center justify-center w-12 h-12 rounded-2xl transition-transform duration-300 group-hover:scale-110"
            style={{ backgroundColor: feature.accentBg }}
          >
            <IconComponent
              size={22}
              strokeWidth={2}
              style={{ color: feature.accent }}
            />
          </div>

          <div
            className="flex items-center justify-center w-10 h-10 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-400"
            style={{ backgroundColor: feature.accentBg }}
          >
            <IllustrationComponent
              size={20}
              strokeWidth={1.5}
              style={{ color: feature.accent }}
            />
          </div>
        </div>

        <div className="flex flex-col gap-3 flex-1">
          <h3 className="text-lg font-semibold text-[#202364] leading-snug tracking-tight font-roboto">
            {feature.title}
          </h3>
          <p className="text-sm leading-relaxed text-slate-500 font-roboto font-normal flex-1">
            {feature.description}
          </p>
        </div>

        <div className="pt-2">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-medium rounded-full px-3 py-1.5 transition-all duration-300 group-hover:gap-2.5"
            style={{
              backgroundColor: feature.accentBg,
              color: feature.accent,
            }}
          >
            Learn more
            <Icons.ArrowRight size={12} strokeWidth={2.5} />
          </span>
        </div>
      </div>

      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1 rounded-b-3xl"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        style={{
          backgroundColor: feature.accent,
          transformOrigin: 'left',
        }}
      />
    </motion.div>
  );
}

function FeaturesSection({ features_data }) {
  const features = Array.isArray(features_data) && features_data.length > 0
    ? features_data
    : defaultFeatures;

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      ref={sectionRef}
      id="features"
      className="relative w-full py-24 md:py-32 overflow-hidden bg-[#F7F9FC]"
      aria-labelledby="features-heading"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#EBF5FF]/60 via-[#F7F9FC] to-[#EEEEF9]/40" />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#99E0FF]/20 blur-3xl" />
        <div className="absolute bottom-0 -left-16 w-80 h-80 rounded-full bg-[#202364]/5 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">

        <motion.div
          className="flex flex-col items-center text-center mb-16 md:mb-20 gap-4"
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase rounded-full px-4 py-2 bg-[#EBF5FF] text-[#0082FF] font-roboto">
            <Icons.Sparkles size={13} strokeWidth={2.5} />
            Everything your business needs
          </span>

          <h2
            id="features-heading"
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#202364] leading-tight tracking-tight max-w-2xl font-roboto"
          >
            Powerful tools,
            <span className="text-[#0082FF]"> one platform</span>
          </h2>

          <p className="text-base md:text-lg text-slate-500 max-w-xl leading-relaxed font-roboto font-normal">
            Paywithease Business consolidates payments, payroll, credit, and analytics so you can focus on growing — not juggling apps.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {features.map((feature, index) => (
            <FeatureCard key={feature.id || index} feature={feature} index={index} />
          ))}
        </motion.div>

        <motion.div
          className="flex justify-center mt-14"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.55, delay: 0.72, ease: 'easeOut' }}
        >
          <button
            className="inline-flex items-center gap-2 rounded-full bg-[#202364] text-white font-semibold text-sm px-8 py-4 font-roboto tracking-wide shadow-lg hover:bg-[#0082FF] hover:shadow-xl transition-all duration-300 active:scale-95"
            aria-label="Explore all features of Paywithease Business"
          >
            Explore all features
            <Icons.ArrowRight size={16} strokeWidth={2.5} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default FeaturesSection;
