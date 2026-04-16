import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import HowItWorksSection from '../components/HowItWorksSection';
import KeyMetricsSection from '../components/KeyMetricsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import Footer from '../components/Footer';

const navLinks = [
  { label: 'Features', route: '#features' },
  { label: 'How it Works', route: '#how' },
  { label: 'Testimonials', route: '#testimonials' },
];

const features = [
  {
    id: 'receive-payments',
    title: 'Receive Payments',
    description:
      'Accept payments from customers instantly via bank transfer, card, QR code, or payment link. Funds settle directly to your business wallet.',
    icon: 'Wallet',
    accent: '#0082FF',
    accentBg: '#EBF5FF',
    illustration: 'ArrowDownCircle',
  },
  {
    id: 'pay-employees-vendors',
    title: 'Pay Employees & Vendors',
    description:
      'Run payroll and settle vendor invoices in bulk with a single approval. Schedule recurring disbursements with zero transfer fees.',
    icon: 'Users',
    accent: '#0B7A6E',
    accentBg: '#E6F7F5',
    illustration: 'Banknote',
  },
  {
    id: 'installment-engine',
    title: 'Installment Engine',
    description:
      'Offer your customers flexible buy-now-pay-later plans. Configure terms, collect repayments automatically, and track outstanding balances live.',
    icon: 'CalendarDays',
    accent: '#202364',
    accentBg: '#EEEEF9',
    illustration: 'RefreshCw',
  },
  {
    id: 'analytics-dashboard',
    title: 'Analytics Dashboard',
    description:
      'Visualise revenue trends, payment success rates, and cash-flow forecasts. Export reports for your accountant in one tap.',
    icon: 'BarChart3',
    accent: '#C5720A',
    accentBg: '#FEF3E2',
    illustration: 'TrendingUp',
  },
];

const steps = [
  {
    number: 1,
    title: 'Sign up & set up business',
    description:
      'Create your account and configure your business profile in minutes.',
    icon: 'Building2',
  },
  {
    number: 2,
    title: 'Start collecting & paying',
    description:
      'Send invoices, collect payments, and pay vendors seamlessly.',
    icon: 'CreditCard',
  },
  {
    number: 3,
    title: 'Track growth & insights',
    description:
      'Monitor revenue, expenses, and key business metrics in real time.',
    icon: 'TrendingUp',
  },
];

const metrics = [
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

const testimonials = [
  {
    id: 1,
    name: 'Amara Osei',
    business: 'Retail Boutique Owner',
    avatar: 'https://placehold.co/56x56/dbeafe/1d4ed8?text=AO',
    body: 'Paywithease completely transformed how I handle invoicing and vendor payments. My cash flow visibility went from chaotic to crystal clear within the first week.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Marcus Delgado',
    business: 'Restaurant & Catering SME',
    avatar: 'https://placehold.co/56x56/d1fae5/065f46?text=MD',
    body: 'The payroll module alone saved me three hours every Friday. My team gets paid on time, every time, and the reconciliation reports are a genuine delight.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Priya Nambiar',
    business: 'Creative Agency Founder',
    avatar: 'https://placehold.co/56x56/fce7f3/9d174d?text=PN',
    body: "I've tried four other platforms. None of them felt built for a business like mine. Paywithease actually speaks the language of small business — it's fast, honest, and reliable.",
    rating: 5,
  },
  {
    id: 4,
    name: 'Tobias Müller',
    business: 'Logistics & Freight SME',
    avatar: 'https://placehold.co/56x56/fef3c7/92400e?text=TM',
    body: 'Collecting payments from 20+ regular clients used to be a nightmare. Now it runs on autopilot. The automated reminders and instant settlement are game-changers.',
    rating: 5,
  },
  {
    id: 5,
    name: 'Lena Bachmann',
    business: 'Health & Wellness Studio',
    avatar: 'https://placehold.co/56x56/ede9fe/5b21b6?text=LB',
    body: 'Our front desk used to dread end-of-month reconciliation. Now it takes twenty minutes. The dashboard is beautiful and the support team is genuinely responsive.',
    rating: 5,
  },
];

const storeLinks = [
  {
    id: 'appstore',
    label: 'App Store',
    sublabel: 'Download on the',
    icon: 'Apple',
    href: '#',
  },
  {
    id: 'playstore',
    label: 'Google Play',
    sublabel: 'Get it on',
    icon: 'Play',
    href: '#',
  },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Cookie Policy', href: '/cookies' },
];

const SectionDivider = () => (
  <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" aria-hidden="true" />
);

function SuspenseFallback() {
  return (
    <div className="w-full flex items-center justify-center py-24">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
        className="w-10 h-10 rounded-full border-4 border-indigo-100 border-t-[#0082FF]"
        aria-label="Loading section"
      />
    </div>
  );
}

function Home() {
  return (
    <div className="min-h-screen w-full bg-white font-roboto overflow-x-hidden">
      <Header
        cta_label="Get Started"
        nav_links={navLinks}
      />

      <main id="main-content" role="main" aria-label="Paywithease Business landing page">
        <section aria-label="Hero">
          <HeroSection
            app_name="Paywithease Business"
            tagline="The all-in-one payment and operations platform built for growing SMEs."
            primary_cta_label="Try for Free"
            secondary_cta_label="Download App"
            app_mockup_img="https://placehold.co/320x480/e8f0fe/202364?text=App+Mockup"
          />
        </section>

        <SectionDivider />

        <Suspense fallback={<SuspenseFallback />}>
          <section aria-label="Features" className="scroll-mt-20">
            <FeaturesSection features_data={features} />
          </section>
        </Suspense>

        <SectionDivider />

        <Suspense fallback={<SuspenseFallback />}>
          <section aria-label="How it works" className="scroll-mt-20">
            <HowItWorksSection steps_data={steps} />
          </section>
        </Suspense>

        <SectionDivider />

        <Suspense fallback={<SuspenseFallback />}>
          <section aria-label="Key metrics">
            <KeyMetricsSection metrics_data={metrics} />
          </section>
        </Suspense>

        <SectionDivider />

        <Suspense fallback={<SuspenseFallback />}>
          <section aria-label="Testimonials" className="scroll-mt-20">
            <TestimonialsSection testimonials_data={testimonials} />
          </section>
        </Suspense>
      </main>

      <Footer
        cta_label="Download App"
        store_links={storeLinks}
        legal_links={legalLinks}
      />
    </div>
  );
}

export default Home;
