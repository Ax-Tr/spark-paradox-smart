import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import * as Icons from 'lucide-react';

const AVATAR_PLACEHOLDER = 'https://placehold.co/56x56/e2e8f0/64748b?text=U';

const defaultTestimonials = [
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

function StarRating({ count }) {
  const StarIcon = Icons?.Star || Icons.HelpCircle;
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon
          key={i}
          size={15}
          className={i < count ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial, index }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-60px' });

  const slideVariants = {
    hidden: {
      opacity: 0,
      x: index % 2 === 0 ? -48 : 48,
      y: 24,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 18,
        delay: index * 0.1,
      },
    },
  };

  const QuoteIcon = Icons?.Quote || Icons.HelpCircle;

  return (
    <motion.div
      ref={cardRef}
      variants={slideVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
      className="flex-shrink-0 w-[340px] md:w-[380px] bg-white rounded-3xl px-8 py-10 shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col gap-6 border border-slate-100/80 cursor-default select-none"
      role="article"
      aria-label={`Testimonial from ${testimonial.name}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <img
            src={testimonial.avatar}
            alt={`Portrait of ${testimonial.name}`}
            width={56}
            height={56}
            className="w-14 h-14 rounded-full object-cover ring-2 ring-indigo-100 flex-shrink-0"
            onError={(e) => { e.currentTarget.src = AVATAR_PLACEHOLDER; }}
          />
          <div className="flex flex-col gap-0.5">
            <span className="text-[15px] font-semibold text-[#202364] leading-tight font-roboto tracking-tight">
              {testimonial.name}
            </span>
            <span className="text-[12px] text-slate-400 font-roboto tracking-wide uppercase leading-tight">
              {testimonial.business}
            </span>
          </div>
        </div>
        <QuoteIcon
          size={28}
          className="text-[#99E0FF] flex-shrink-0 mt-0.5"
          aria-hidden="true"
        />
      </div>

      <p className="text-[14.5px] italic text-slate-600 leading-relaxed font-roboto flex-1">
        &ldquo;{testimonial.body}&rdquo;
      </p>

      <div className="flex items-center justify-between pt-1 border-t border-slate-100">
        <StarRating count={testimonial.rating} />
        <span className="text-[11px] text-slate-300 font-roboto tracking-wide">Verified user</span>
      </div>
    </motion.div>
  );
}

function TestimonialsSection({ testimonials_data }) {
  const testimonials = Array.isArray(testimonials_data) && testimonials_data.length > 0
    ? testimonials_data
    : defaultTestimonials;

  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const sectionRef = useRef(null);
  const headerInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const ChevronLeftIcon = Icons?.ChevronLeft || Icons.HelpCircle;
  const ChevronRightIcon = Icons?.ChevronRight || Icons.HelpCircle;

  function updateScrollState() {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener('scroll', updateScrollState, { passive: true });
    return () => el.removeEventListener('scroll', updateScrollState);
  }, []);

  function scrollBy(direction) {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction === 'right' ? 400 : -400, behavior: 'smooth' });
  }

  const headerVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 70, damping: 16 },
    },
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="w-full py-24 md:py-32 overflow-hidden relative"
      aria-labelledby="testimonials-heading"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#f0f4ff] via-white to-[#e8f8ff] -z-10" aria-hidden="true" />
      <div
        className="absolute top-0 right-0 w-[480px] h-[480px] rounded-full opacity-20 -z-10 blur-3xl"
        style={{}}
        aria-hidden="true"
      />

      <div className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate={headerInView ? 'visible' : 'hidden'}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14"
        >
          <div className="flex flex-col gap-3 max-w-xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-[#0082FF] font-roboto">
              <span className="w-6 h-px bg-[#0082FF] inline-block" aria-hidden="true" />
              Customer Stories
            </span>
            <h2
              id="testimonials-heading"
              className="text-3xl md:text-4xl lg:text-[2.6rem] font-bold text-[#202364] leading-tight tracking-tight font-roboto"
            >
              Trusted by SMEs<br className="hidden sm:block" /> across every industry
            </h2>
            <p className="text-[15px] text-slate-500 font-roboto leading-relaxed max-w-md">
              Real business owners. Real results. See why growing teams choose Paywithease to run their financial operations.
            </p>
          </div>

          <div className="flex items-center gap-3" aria-label="Scroll testimonials">
            <button
              onClick={() => scrollBy('left')}
              disabled={!canScrollLeft}
              aria-label="Scroll left"
              className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#202364] shadow-sm hover:bg-[#202364] hover:text-white hover:border-[#202364] transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeftIcon size={20} aria-hidden="true" />
            </button>
            <button
              onClick={() => scrollBy('right')}
              disabled={!canScrollRight}
              aria-label="Scroll right"
              className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#202364] shadow-sm hover:bg-[#202364] hover:text-white hover:border-[#202364] transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRightIcon size={20} aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scroll-smooth px-6 md:px-10 lg:px-16 pb-6 snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        role="list"
        aria-label="Testimonials scroll area"
      >
        <div className="flex gap-6 max-w-screen-xl mx-auto" style={{ minWidth: 'max-content' }}>
          {testimonials.map((t, i) => (
            <div key={t.id ?? i} className="snap-start" role="listitem">
              <TestimonialCard testimonial={t} index={i} />
            </div>
          ))}
          <div className="w-6 md:w-10 flex-shrink-0" aria-hidden="true" />
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16 mt-10">
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate={headerInView ? 'visible' : 'hidden'}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap items-center gap-8 justify-center md:justify-start"
        >
          {[
            { label: '4.9/5 average rating', icon: 'Star' },
            { label: '2,400+ verified reviews', icon: 'CheckCircle' },
            { label: 'Used in 38+ countries', icon: 'Globe' },
          ].map(({ label, icon }) => {
            const IconComp = Icons?.[icon] || Icons.HelpCircle;
            return (
              <div key={label} className="flex items-center gap-2 text-[13px] text-slate-500 font-roboto">
                <IconComp size={15} className="text-[#0082FF]" aria-hidden="true" />
                <span>{label}</span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
