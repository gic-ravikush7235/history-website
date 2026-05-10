'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RevealOnScroll } from '@/components/effects/RevealOnScroll';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    quote:
      'AUREUM transformed our digital presence into something truly extraordinary. Their meticulous attention to detail and unwavering commitment to excellence resulted in a platform that not only looks stunning but performs flawlessly.',
    name: 'Alexander Whitfield',
    title: 'CEO, Meridian Corp',
    initials: 'AW',
    color: 'from-gold/30 to-crimson/30',
    rating: 5,
  },
  {
    quote:
      'Working with AUREUM was a revelation. They didn\'t just build us a website — they crafted an experience that embodies the very essence of our brand. The level of sophistication and artistry is simply unmatched in the industry.',
    name: 'Sofia Delacroix',
    title: 'Creative Director, Maison Luxe',
    initials: 'SD',
    color: 'from-crimson/30 to-gold/30',
    rating: 5,
  },
  {
    quote:
      'The team at AUREUM operates at a level of excellence I\'ve never encountered before. Their strategic thinking combined with technical mastery delivered results that exceeded our most ambitious expectations. Truly world-class.',
    name: 'James Harrington',
    title: 'Founder, Atlas Ventures',
    initials: 'JH',
    color: 'from-gold/30 to-gold-light/30',
    rating: 5,
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const goNext = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const goPrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
    }),
  };

  return (
    <section id="testimonials" className="relative py-24 md:py-32">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 50% 40% at 50% 50%, rgba(201, 168, 76, 0.03) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <RevealOnScroll>
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.3em] text-gold">
              Testimonials
            </span>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="font-serif text-3xl font-bold md:text-4xl lg:text-5xl">
              Client{' '}
              <span className="gradient-text">Voices</span>
            </h2>
          </RevealOnScroll>
        </div>

        {/* Testimonial Carousel */}
        <RevealOnScroll delay={0.2}>
          <div className="relative mx-auto max-w-4xl">
            <div className="overflow-hidden rounded-2xl border border-gold/10 bg-white/[0.02] p-8 md:p-12">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    type: 'spring',
                    stiffness: 100,
                    damping: 20,
                  }}
                >
                  {/* Stars */}
                  <div className="mb-6 flex gap-1">
                    {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className="fill-gold text-gold"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="mb-8 font-serif text-xl italic leading-relaxed text-foreground/90 md:text-2xl">
                    &ldquo;{testimonials[current].quote}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${testimonials[current].color} text-sm font-bold text-foreground`}
                    >
                      {testimonials[current].initials}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        {testimonials[current].name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {testimonials[current].title}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={goPrev}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gold/20 text-gold/60 transition-colors hover:border-gold/50 hover:text-gold"
              >
                <ChevronLeft size={18} />
              </motion.button>

              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                      i === current
                        ? 'w-8 bg-gold'
                        : 'w-2 bg-gold/30 hover:bg-gold/50'
                    }`}
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={goNext}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gold/20 text-gold/60 transition-colors hover:border-gold/50 hover:text-gold"
              >
                <ChevronRight size={18} />
              </motion.button>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
