'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Shield, Zap, Globe, Palette, Rocket } from 'lucide-react';
import { RevealOnScroll } from '@/components/effects/RevealOnScroll';

const features = [
  {
    icon: Sparkles,
    title: 'Intelligent Design',
    description:
      'AI-powered design systems that adapt and evolve with your brand, ensuring every visual element resonates with precision and purpose.',
  },
  {
    icon: Shield,
    title: 'Fortress Security',
    description:
      'Enterprise-grade protection with military-level encryption and proactive threat detection, safeguarding your digital assets around the clock.',
  },
  {
    icon: Zap,
    title: 'Lightning Performance',
    description:
      'Blazing fast optimization that delivers sub-second load times and silky-smooth interactions, even under the most demanding conditions.',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description:
      'Worldwide infrastructure with edge deployment across six continents, ensuring your experience is flawless regardless of geography.',
  },
  {
    icon: Palette,
    title: 'Bespoke Aesthetics',
    description:
      'Custom visual identity crafted with obsessive attention to detail, creating a distinctive presence that commands attention and inspires loyalty.',
  },
  {
    icon: Rocket,
    title: 'Rapid Deployment',
    description:
      'Swift go-to-market strategies that accelerate your launch without compromising quality, getting you ahead of the competition faster.',
  },
];

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateXVal = ((y - centerY) / centerY) * -8;
    const rotateYVal = ((x - centerX) / centerX) * 8;
    setRotateX(rotateXVal);
    setRotateY(rotateYVal);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  const Icon = feature.icon;

  return (
    <RevealOnScroll delay={index * 0.1}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX,
          rotateY,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
        className={`group relative rounded-2xl border p-6 transition-all duration-500 md:p-8 ${
          isHovered
            ? 'border-gold/40 golden-glow-strong bg-white/[0.06]'
            : 'border-gold/10 bg-white/[0.03]'
        }`}
      >
        <div
          style={{ transform: 'translateZ(30px)' }}
          className="relative z-10"
        >
          <div
            className={`mb-5 inline-flex rounded-xl p-3 transition-colors duration-500 ${
              isHovered
                ? 'bg-gold/20 text-gold-light'
                : 'bg-gold/10 text-gold'
            }`}
          >
            <Icon size={24} />
          </div>

          <h3 className="mb-3 text-lg font-bold text-foreground md:text-xl">
            {feature.title}
          </h3>

          <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
            {feature.description}
          </p>
        </div>

        {/* Hover glow effect */}
        {isHovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 rounded-2xl"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(201, 168, 76, 0.08) 0%, transparent 70%)',
            }}
          />
        )}
      </motion.div>
    </RevealOnScroll>
  );
}

export function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      {/* Background accent */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 50% 30% at 50% 0%, rgba(201, 168, 76, 0.04) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <RevealOnScroll>
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.3em] text-gold">
              Features
            </span>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="font-serif text-3xl font-bold md:text-4xl lg:text-5xl">
              Engineered for{' '}
              <span className="gradient-text">Perfection</span>
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.2}>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
              Every feature is meticulously designed and rigorously tested to deliver
              an experience that transcends the ordinary.
            </p>
          </RevealOnScroll>
        </div>

        {/* Feature Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
