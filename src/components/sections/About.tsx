'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { RevealOnScroll } from '@/components/effects/RevealOnScroll';

const stats = [
  { value: 15, suffix: '+', label: 'Years of Excellence' },
  { value: 500, suffix: '+', label: 'Projects Delivered' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
  { value: 40, suffix: '+', label: 'Industry Awards' },
];

function CounterAnimation({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 2000;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <div ref={ref}>
      <span className="gradient-text font-serif text-4xl font-bold md:text-5xl">
        {count}
        {suffix}
      </span>
    </div>
  );
}

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section id="about" ref={sectionRef} className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left - Image */}
          <RevealOnScroll direction="left">
            <motion.div style={{ y: imageY }} className="relative">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="/images/showcase-1.jpg"
                  alt="AUREUM craftsmanship"
                  className="h-[500px] w-full object-cover md:h-[600px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              </div>
              {/* Golden border glow */}
              <div className="absolute -inset-1 rounded-2xl border border-gold/20" />
              <div className="absolute -inset-1 rounded-2xl golden-glow" />
              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-4 -bottom-4 glass-strong rounded-xl px-6 py-4 md:-right-8 md:-bottom-8"
              >
                <span className="gradient-text font-serif text-3xl font-bold">15+</span>
                <p className="text-xs text-muted-foreground">Years of Craft</p>
              </motion.div>
            </motion.div>
          </RevealOnScroll>

          {/* Right - Text */}
          <div>
            <RevealOnScroll>
              <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.3em] text-gold">
                About Us
              </span>
            </RevealOnScroll>

            <RevealOnScroll delay={0.1}>
              <h2 className="mb-6 font-serif text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
                Where Vision Meets{' '}
                <span className="gradient-text">Excellence</span>
              </h2>
            </RevealOnScroll>

            <RevealOnScroll delay={0.2}>
              <p className="mb-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                At AUREUM, we believe that digital experiences should be nothing short of
                extraordinary. Founded on the principles of meticulous craftsmanship and
                unwavering attention to detail, we have spent over fifteen years perfecting
                the art of digital luxury.
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={0.3}>
              <p className="mb-8 text-base leading-relaxed text-muted-foreground md:text-lg">
                Our team of world-class designers, engineers, and strategists work in concert
                to deliver solutions that don&apos;t just meet expectations — they redefine them.
                Every project we undertake is a testament to our commitment to excellence
                and our passion for pushing the boundaries of what&apos;s possible.
              </p>
            </RevealOnScroll>

            {/* Golden divider */}
            <RevealOnScroll delay={0.35}>
              <div className="mb-8 h-px w-24 bg-gradient-to-r from-gold to-transparent" />
            </RevealOnScroll>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-8 md:gap-12">
              {stats.map((stat, i) => (
                <RevealOnScroll key={stat.label} delay={0.4 + i * 0.1}>
                  <div>
                    <CounterAnimation value={stat.value} suffix={stat.suffix} />
                    <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
