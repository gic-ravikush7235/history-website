'use client';

import { motion } from 'framer-motion';
import { RevealOnScroll } from '@/components/effects/RevealOnScroll';
import { ArrowUpRight } from 'lucide-react';

const services = [
  {
    number: '01',
    title: 'Brand Strategy',
    description:
      'Crafting compelling brand narratives that resonate with your audience and establish an unshakeable market position. We delve deep into your DNA to uncover the story that sets you apart.',
  },
  {
    number: '02',
    title: 'Digital Architecture',
    description:
      'Building scalable digital platforms that form the backbone of your online presence. Our architectures are engineered for performance, security, and seamless evolution.',
  },
  {
    number: '03',
    title: 'Visual Identity',
    description:
      'Designing unforgettable visual systems that capture the essence of your brand. From typography to color theory, every element is orchestrated to create lasting impressions.',
  },
  {
    number: '04',
    title: 'Growth Engineering',
    description:
      'Accelerating business expansion through data-driven strategies and innovative marketing frameworks. We turn insights into action and potential into performance.',
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      {/* Background accent */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 40% 40% at 80% 50%, rgba(139, 0, 0, 0.04) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-16">
          <RevealOnScroll>
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.3em] text-gold">
              Services
            </span>
          </RevealOnScroll>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <RevealOnScroll delay={0.1}>
              <h2 className="font-serif text-3xl font-bold md:text-4xl lg:text-5xl">
                What We{' '}
                <span className="gradient-text">Deliver</span>
              </h2>
            </RevealOnScroll>
            <RevealOnScroll delay={0.2}>
              <p className="max-w-md text-muted-foreground md:text-right">
                Comprehensive solutions designed to elevate every facet of your
                digital presence and drive measurable results.
              </p>
            </RevealOnScroll>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service, i) => (
            <RevealOnScroll key={service.number} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group relative overflow-hidden rounded-2xl border border-gold/10 bg-white/[0.02] p-8 transition-all duration-500 hover:border-gold/30 hover:bg-white/[0.05] md:p-10"
              >
                {/* Background number */}
                <span
                  className="absolute -right-4 -top-4 font-serif text-[120px] font-bold leading-none text-gold/[0.04] transition-colors duration-500 group-hover:text-gold/[0.08] md:text-[160px]"
                >
                  {service.number}
                </span>

                <div className="relative z-10">
                  <span className="mb-4 inline-block font-mono text-sm font-medium text-gold/60">
                    {service.number}
                  </span>

                  <h3 className="mb-4 font-serif text-2xl font-bold text-foreground md:text-3xl">
                    {service.title}
                  </h3>

                  {/* Golden divider */}
                  <div className="mb-4 h-px w-16 bg-gradient-to-r from-gold/50 to-transparent transition-all duration-500 group-hover:w-24 group-hover:from-gold" />

                  <p className="mb-6 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {service.description}
                  </p>

                  <motion.button
                    whileHover={{ x: 4 }}
                    className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-gold/70 transition-colors hover:text-gold"
                  >
                    Learn More
                    <ArrowUpRight size={16} />
                  </motion.button>
                </div>

                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 100%, rgba(201, 168, 76, 0.06) 0%, transparent 60%)',
                  }}
                />
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
