import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const defaultSteps = [
  {
    number: 1,
    title: 'Sign up & set up business',
    description: 'Create your account and configure your business profile in minutes.',
    icon: 'Building2',
  },
  {
    number: 2,
    title: 'Start collecting & paying',
    description: 'Send invoices, collect payments, and pay vendors seamlessly.',
    icon: 'CreditCard',
  },
  {
    number: 3,
    title: 'Track growth & insights',
    description: 'Monitor revenue, expenses, and key business metrics in real time.',
    icon: 'TrendingUp',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function StepCard({ step, index }) {
  const IconComponent = Icons[step.icon] || Icons.HelpCircle;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
      className="relative flex flex-col items-start bg-white rounded-[24px] p-10 shadow-[0_2px_16px_0_rgba(32,35,100,0.08),0_1px_4px_0_rgba(32,35,100,0.05)] border border-slate-100 group cursor-default"
    >
      <div className="flex items-center gap-4 mb-7">
        <span className="flex items-center justify-center w-11 h-11 rounded-full bg-[#202364] text-white text-base font-bold font-roboto select-none shadow-[0_4px_14px_0_rgba(32,35,100,0.28)] flex-shrink-0">
          {step.number}
        </span>
        <div className="flex items-center justify-center w-11 h-11 rounded-full bg-[#EEF6FF] flex-shrink-0 group-hover:bg-[#99E0FF] transition-colors duration-300">
          <IconComponent
            size={22}
            strokeWidth={1.75}
            className="text-[#0082FF] group-hover:text-[#202364] transition-colors duration-300"
            aria-hidden="true"
          />
        </div>
      </div>

      <h3 className="text-[#202364] font-roboto font-semibold text-[1.1rem] leading-snug mb-3 tracking-tight">
        {step.title}
      </h3>
      <p className="text-slate-500 font-roboto font-normal text-[0.95rem] leading-relaxed">
        {step.description}
      </p>

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-1 rounded-b-[24px] bg-gradient-to-r from-[#202364] via-[#0082FF] to-[#99E0FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />
    </motion.div>
  );
}

function ConnectorDot() {
  return (
    <div className="hidden md:flex items-center justify-center self-center flex-shrink-0" aria-hidden="true">
      <div className="flex items-center gap-1.5">
        <div className="w-1.5 h-1.5 rounded-full bg-[#99E0FF]" />
        <div className="w-8 h-px bg-gradient-to-r from-[#99E0FF] to-[#0082FF]" />
        <div className="w-1.5 h-1.5 rounded-full bg-[#0082FF]" />
      </div>
    </div>
  );
}

function HowItWorksSection({ steps_data }) {
  const steps = Array.isArray(steps_data) && steps_data.length > 0 ? steps_data : defaultSteps;

  return (
    <section
      id="how"
      className="relative w-full py-20 md:py-28 overflow-hidden"
      aria-labelledby="how-it-works-heading"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#F5F7FF] via-white to-[#EEF9FF] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#99E0FF] opacity-[0.13] blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-[#202364] opacity-[0.07] blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10 lg:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={headingVariants}
          className="text-center mb-14 md:mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EEF6FF] border border-[#99E0FF] text-[#0082FF] text-xs font-roboto font-semibold uppercase tracking-widest mb-5 select-none">
            <Icons.Zap size={13} strokeWidth={2.2} aria-hidden="true" />
            Simple onboarding
          </span>
          <h2
            id="how-it-works-heading"
            className="text-[#202364] font-roboto font-bold text-3xl md:text-4xl lg:text-[2.6rem] leading-tight tracking-tight mb-4"
          >
            Get started in three steps
          </h2>
          <p className="text-slate-500 font-roboto font-normal text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Paywithease Business is built for speed. Go from sign-up to your first transaction in under five minutes.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-6 md:gap-0 md:items-stretch"
        >
          {steps.map((step, index) => (
            <>
              <StepCard key={step.number} step={step} index={index} />
              {index < steps.length - 1 && <ConnectorDot key={`connector-${index}`} />}
            </>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-14"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#202364] text-white font-roboto font-semibold text-[0.95rem] shadow-[0_4px_20px_0_rgba(32,35,100,0.3)] hover:bg-[#0082FF] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#0082FF] focus:ring-offset-2"
            aria-label="Create your free Paywithease Business account"
          >
            <Icons.ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
            Create free account
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-transparent border border-slate-200 text-slate-600 font-roboto font-medium text-[0.95rem] hover:border-[#0082FF] hover:text-[#0082FF] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#0082FF] focus:ring-offset-2"
            aria-label="Watch how Paywithease Business works"
          >
            <Icons.Play size={16} strokeWidth={2} aria-hidden="true" />
            Watch demo
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

export default HowItWorksSection;
