'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { RevealOnScroll } from '@/components/effects/RevealOnScroll';
import { MagneticButton } from '@/components/effects/MagneticButton';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Silver',
    price: '$2,499',
    period: '/mo',
    description: 'For emerging brands ready to make their mark',
    features: [
      'Custom brand identity design',
      'Responsive website development',
      'SEO optimization suite',
      'Monthly analytics reports',
      'Email support (48h response)',
      '2 revision rounds',
    ],
    highlighted: false,
  },
  {
    name: 'Gold',
    price: '$4,999',
    period: '/mo',
    description: 'For established enterprises seeking dominance',
    features: [
      'Everything in Silver, plus:',
      'Advanced interaction design',
      'Full-stack web application',
      'Performance optimization',
      'Priority support (12h response)',
      'Unlimited revisions',
      'Quarterly strategy sessions',
      'Custom animation suite',
    ],
    highlighted: true,
  },
  {
    name: 'Platinum',
    price: '$9,999',
    period: '/mo',
    description: 'For industry leaders defining the future',
    features: [
      'Everything in Gold, plus:',
      'Dedicated design team',
      'Custom AI integration',
      'Enterprise infrastructure',
      '24/7 dedicated support line',
      'Executive strategy consulting',
      'White-glove onboarding',
      'Custom API development',
      'Multi-platform deployment',
    ],
    highlighted: false,
  },
];

function PricingCard({
  plan,
  index,
}: {
  plan: (typeof plans)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setRotateX(((y - centerY) / centerY) * -5);
    setRotateY(((x - centerX) / centerX) * 5);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <RevealOnScroll delay={index * 0.15}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX, rotateY }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
        className={`relative overflow-hidden rounded-2xl border p-8 transition-colors duration-500 md:p-10 ${
          plan.highlighted
            ? 'border-gold/40 golden-glow-strong bg-white/[0.06]'
            : 'border-gold/10 bg-white/[0.02] hover:border-gold/20'
        }`}
      >
        {/* Popular badge */}
        {plan.highlighted && (
          <div className="absolute right-6 top-6 rounded-full bg-gold px-4 py-1 text-xs font-bold uppercase tracking-wider text-background">
            Popular
          </div>
        )}

        <div style={{ transform: 'translateZ(20px)' }} className="relative z-10">
          <h3 className="mb-2 font-serif text-2xl font-bold text-foreground">
            {plan.name}
          </h3>
          <p className="mb-6 text-sm text-muted-foreground">{plan.description}</p>

          {/* Price */}
          <div className="mb-8">
            <span className={`font-serif text-4xl font-bold md:text-5xl ${plan.highlighted ? 'gradient-text' : 'text-foreground'}`}>
              {plan.price}
            </span>
            <span className="text-muted-foreground">{plan.period}</span>
          </div>

          {/* Features */}
          <ul className="mb-8 space-y-3">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <Check
                  size={18}
                  className={`mt-0.5 shrink-0 ${
                    plan.highlighted ? 'text-gold' : 'text-gold/60'
                  }`}
                />
                <span className="text-sm text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <MagneticButton className="w-full">
            <button
              className={`w-full cursor-pointer rounded-full px-8 py-4 text-sm font-semibold tracking-wider transition-all ${
                plan.highlighted
                  ? 'bg-gradient-to-r from-gold to-gold-light text-background hover:shadow-lg hover:shadow-gold/25'
                  : 'border border-gold/30 bg-gold/5 text-gold hover:border-gold/60 hover:bg-gold/10'
              }`}
            >
              Get Started
            </button>
          </MagneticButton>
        </div>

        {/* Highlight glow */}
        {plan.highlighted && (
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background:
                'radial-gradient(circle at 50% 0%, rgba(201, 168, 76, 0.1) 0%, transparent 60%)',
            }}
          />
        )}
      </motion.div>
    </RevealOnScroll>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 md:py-32">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 30% at 50% 0%, rgba(201, 168, 76, 0.04) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <RevealOnScroll>
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.3em] text-gold">
              Pricing
            </span>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="font-serif text-3xl font-bold md:text-4xl lg:text-5xl">
              Investment{' '}
              <span className="gradient-text">Tiers</span>
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.2}>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
              Transparent pricing for transformative results. Choose the tier
              that aligns with your vision and ambition.
            </p>
          </RevealOnScroll>
        </div>

        {/* Pricing Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan, i) => (
            <PricingCard key={plan.name} plan={plan} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
