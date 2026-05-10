'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { MagneticButton } from '@/components/effects/MagneticButton';
import { ScrollVideo } from '@/components/effects/ScrollVideo';
import { Play } from 'lucide-react';

const headlineWords1 = ['Crafting', 'Digital'];
const headlineWords2 = ['Luxury', 'Experiences'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.3,
    },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 60, rotateX: -30 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 20,
    },
  },
};

const floatingParticles = [
  { x: '10%', y: '20%', size: 4, delay: 0 },
  { x: '80%', y: '15%', size: 3, delay: 1 },
  { x: '25%', y: '70%', size: 5, delay: 2 },
  { x: '70%', y: '60%', size: 3, delay: 0.5 },
  { x: '50%', y: '30%', size: 4, delay: 1.5 },
  { x: '90%', y: '80%', size: 3, delay: 2.5 },
  { x: '15%', y: '50%', size: 2, delay: 3 },
  { x: '60%', y: '85%', size: 4, delay: 1.8 },
];

export function Hero() {
  const textRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: textScrollProgress } = useScroll({
    target: textRef,
    offset: ['start end', 'start start'],
  });

  const textY = useTransform(textScrollProgress, [0, 1], [100, 0]);
  const textOpacity = useTransform(textScrollProgress, [0, 0.5], [0, 1]);

  return (
    <section id="hero">
      {/* SCROLL-DRIVEN VIDEO SECTION */}
      <ScrollVideo />

      {/* TEXT & CTA SECTION - appears after video */}
      <div
        ref={textRef}
        className="noise-overlay relative flex min-h-screen items-center justify-center overflow-hidden bg-background"
      >
        {/* Animated gradient background */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(201, 168, 76, 0.12) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 50%, rgba(139, 0, 0, 0.08) 0%, transparent 50%), radial-gradient(ellipse 60% 40% at 20% 60%, rgba(42, 21, 3, 0.15) 0%, transparent 50%)',
            }}
          />
          {/* Animated glow orbs */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-1/4 top-1/4 h-[500px] w-[500px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(201, 168, 76, 0.06) 0%, transparent 70%)',
            }}
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute right-1/4 bottom-1/3 h-[600px] w-[600px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(139, 0, 0, 0.06) 0%, transparent 70%)',
            }}
          />
        </div>

        {/* Floating particles */}
        {floatingParticles.map((particle, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: particle.x,
              top: particle.y,
              width: particle.size,
              height: particle.size,
              background: 'rgba(201, 168, 76, 0.4)',
              boxShadow: '0 0 10px rgba(201, 168, 76, 0.3)',
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: particle.delay,
            }}
          />
        ))}

        {/* Decorative golden circles */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="absolute left-8 top-1/4 h-32 w-32 rounded-full border border-gold/10 md:h-48 md:w-48"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
          className="absolute right-12 bottom-1/4 h-24 w-24 rounded-full border border-gold/5 md:h-40 md:w-40"
        />

        {/* Decorative lines */}
        <div className="absolute left-16 top-0 h-full w-px bg-gradient-to-b from-transparent via-gold/10 to-transparent" />
        <div className="absolute right-16 top-0 h-full w-px bg-gradient-to-b from-transparent via-gold/5 to-transparent" />

        {/* Content */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-10 mx-auto max-w-6xl px-6 text-center"
        >
          {/* Headline Line 1 */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="mb-2 flex flex-wrap items-center justify-center gap-x-4 md:gap-x-6"
          >
            {headlineWords1.map((word, i) => (
              <motion.span
                key={i}
                variants={wordVariants}
                className="font-serif text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl xl:text-9xl"
                style={{ perspective: '1000px' }}
              >
                {word === 'Digital' ? (
                  <span className="gradient-text">{word}</span>
                ) : (
                  <span className="text-foreground">{word}</span>
                )}
              </motion.span>
            ))}
          </motion.div>

          {/* Headline Line 2 */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="mb-8 flex flex-wrap items-center justify-center gap-x-4 md:mb-12 md:gap-x-6"
          >
            {headlineWords2.map((word, i) => (
              <motion.span
                key={i}
                variants={wordVariants}
                className="font-serif text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl xl:text-9xl"
                style={{ perspective: '1000px' }}
              >
                {word === 'Luxury' ? (
                  <span className="gradient-text">{word}</span>
                ) : (
                  <span className="text-foreground">{word}</span>
                )}
              </motion.span>
            ))}
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.8, type: 'spring', stiffness: 100, damping: 20 }}
            className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-muted-foreground md:mb-14 md:text-lg"
          >
            We sculpt digital masterpieces that command attention and inspire devotion.
            Every pixel, every interaction, every moment — meticulously crafted for the extraordinary.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 1.1, type: 'spring', stiffness: 100, damping: 20 }}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <MagneticButton>
              <button
                onClick={() => {
                  document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="cursor-pointer rounded-full bg-gradient-to-r from-gold to-gold-light px-8 py-4 text-sm font-semibold tracking-wider text-background transition-all hover:shadow-lg hover:shadow-gold/25 md:px-10 md:py-5 md:text-base"
              >
                Explore Our World
              </button>
            </MagneticButton>

            <MagneticButton>
              <button className="group flex cursor-pointer items-center gap-3 rounded-full border border-gold/30 bg-gold/5 px-8 py-4 text-sm font-semibold tracking-wider text-gold transition-all hover:border-gold/60 hover:bg-gold/10 md:px-10 md:py-5 md:text-base">
                <Play size={18} className="transition-transform group-hover:scale-110" />
                Watch Showreel
              </button>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Bottom gradient overlay */}
        <div className="absolute bottom-0 left-0 h-40 w-full bg-gradient-to-t from-background to-transparent" />
      </div>
    </section>
  );
}
