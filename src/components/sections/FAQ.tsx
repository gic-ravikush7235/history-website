'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RevealOnScroll } from '@/components/effects/RevealOnScroll';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'What makes your approach different from other agencies?',
    answer:
      'At AUREUM, we operate at the intersection of art and engineering. Unlike conventional agencies that prioritize speed over substance, we invest deeply in understanding the soul of your brand. Our process combines strategic thinking with meticulous craftsmanship — every pixel is intentional, every interaction is purposeful. We don\'t just build digital products; we sculpt digital experiences that command attention and inspire devotion.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'Timelines vary based on scope and complexity, but we typically allocate 8-12 weeks for brand strategy and identity projects, 12-16 weeks for comprehensive web platforms, and 16-24 weeks for full-scale digital ecosystems. We never rush — excellence requires time, and we believe the investment in careful craftsmanship pays dividends for years to come.',
  },
  {
    question: 'Do you work with startups or only established brands?',
    answer:
      'We work with visionaries at every stage of their journey. Our Silver tier is specifically designed for emerging brands with ambitious goals, while our Gold and Platinum tiers serve established enterprises and industry leaders. What matters most to us is shared commitment to excellence and a willingness to push boundaries.',
  },
  {
    question: 'What technologies do you specialize in?',
    answer:
      'Our technical expertise spans the full spectrum of modern digital development — from cutting-edge front-end frameworks like React and Next.js to robust back-end architectures, cloud infrastructure, AI integration, and custom API development. We select the optimal technology stack for each project based on performance requirements, scalability needs, and long-term maintainability.',
  },
  {
    question: 'How do you handle revisions and feedback?',
    answer:
      'Collaboration is at the heart of our process. We establish clear feedback loops with structured review milestones throughout every project. Our Gold and Platinum tiers include unlimited revisions to ensure the final product perfectly aligns with your vision. We use collaborative tools that make giving feedback seamless and efficient.',
  },
  {
    question: 'What kind of ongoing support do you provide?',
    answer:
      'Every project includes a post-launch support period, and we offer comprehensive maintenance and optimization packages for ongoing partnerships. Our support ranges from 48-hour response times on our Silver tier to 24/7 dedicated support lines for our Platinum clients. We\'re not just a vendor — we\'re your long-term digital partner.',
  },
];

function FAQItem({ faq, index }: { faq: (typeof faqs)[0]; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <RevealOnScroll delay={index * 0.08}>
      <div
        className={`border-b border-gold/10 transition-colors duration-300 ${
          isOpen ? 'bg-white/[0.02]' : ''
        }`}
      >
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full cursor-pointer items-center justify-between py-6 text-left"
        >
          <span
            className={`pr-8 font-serif text-lg font-semibold transition-colors duration-300 md:text-xl ${
              isOpen ? 'text-gold' : 'text-foreground'
            }`}
          >
            {faq.question}
          </span>
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
              isOpen
                ? 'border-gold/40 bg-gold/10 text-gold'
                : 'border-gold/20 text-gold/50'
            }`}
          >
            {isOpen ? <Minus size={16} /> : <Plus size={16} />}
          </div>
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <p className="pb-6 text-sm leading-relaxed text-muted-foreground md:text-base">
                {faq.answer}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </RevealOnScroll>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="relative mx-auto max-w-4xl px-6">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <RevealOnScroll>
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.3em] text-gold">
              FAQ
            </span>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="font-serif text-3xl font-bold md:text-4xl lg:text-5xl">
              Common{' '}
              <span className="gradient-text">Questions</span>
            </h2>
          </RevealOnScroll>
        </div>

        {/* FAQ Items */}
        <div className="rounded-2xl border border-gold/10 bg-white/[0.02] px-6 md:px-8">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
