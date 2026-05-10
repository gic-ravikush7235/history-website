'use client';

import { motion } from 'framer-motion';
import { RevealOnScroll } from '@/components/effects/RevealOnScroll';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'Ethereal Brand Suite',
    category: 'Brand Identity',
    image: '/images/showcase-1.jpg',
    size: 'large',
  },
  {
    title: 'Noir Digital Platform',
    category: 'Web Development',
    image: '/images/showcase-2.jpg',
    size: 'small',
  },
  {
    title: 'Crimson E-Commerce',
    category: 'E-Commerce',
    image: '/images/showcase-3.jpg',
    size: 'small',
  },
  {
    title: 'Golden Heritage App',
    category: 'Mobile App',
    image: '/images/showcase-4.jpg',
    size: 'large',
  },
  {
    title: 'Obsidian Dashboard',
    category: 'SaaS Platform',
    image: '/images/showcase-5.jpg',
    size: 'small',
  },
  {
    title: 'Royal Portfolio',
    category: 'Creative Direction',
    image: '/images/showcase-6.jpg',
    size: 'small',
  },
];

export function Showcase() {
  return (
    <section id="showcase" className="relative py-24 md:py-32">
      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <RevealOnScroll>
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.3em] text-gold">
              Portfolio
            </span>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="font-serif text-3xl font-bold md:text-4xl lg:text-5xl">
              Curated{' '}
              <span className="gradient-text">Portfolio</span>
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.2}>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
              A selection of our finest work — each project a testament to our
              commitment to excellence and artistic innovation.
            </p>
          </RevealOnScroll>
        </div>

        {/* Portfolio Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <RevealOnScroll
              key={project.title}
              delay={i * 0.1}
              className={project.size === 'large' ? 'md:row-span-2' : ''}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-gold/10 transition-colors duration-500 hover:border-gold/30"
              >
                <div className={`relative ${project.size === 'large' ? 'h-80 md:h-full' : 'h-80'}`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                    >
                      <span className="mb-2 inline-block text-xs font-medium uppercase tracking-widest text-gold">
                        {project.category}
                      </span>
                      <h3 className="font-serif text-xl font-bold text-foreground md:text-2xl">
                        {project.title}
                      </h3>
                    </motion.div>

                    {/* Arrow */}
                    <div className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold opacity-0 transition-all duration-500 group-hover:opacity-100 md:right-8 md:top-8">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>

                  {/* Golden border accent on hover */}
                  <div className="absolute inset-0 rounded-2xl border border-gold/0 transition-colors duration-500 group-hover:border-gold/20" />
                </div>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
