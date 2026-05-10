'use client';

import { motion } from 'framer-motion';
import { RevealOnScroll } from '@/components/effects/RevealOnScroll';
import { MagneticButton } from '@/components/effects/MagneticButton';
import { MapPin, Mail, Phone, Send } from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    label: 'Visit Us',
    value: '88 Regent Street, Mayfair\nLondon, W1B 3HH',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'hello@aureum.studio\npress@aureum.studio',
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: '+44 (0) 20 7946 0958\n+1 (212) 555 0199',
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 50% 50% at 0% 100%, rgba(139, 0, 0, 0.04) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <RevealOnScroll>
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.3em] text-gold">
              Contact
            </span>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="font-serif text-3xl font-bold md:text-4xl lg:text-5xl">
              Begin Your{' '}
              <span className="gradient-text">Journey</span>
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.2}>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
              Every extraordinary project begins with a conversation. Reach out,
              and let us transform your vision into reality.
            </p>
          </RevealOnScroll>
        </div>

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Left - Contact Info */}
          <div className="lg:col-span-2">
            <div className="space-y-8">
              {contactInfo.map((info, i) => (
                <RevealOnScroll key={info.label} delay={i * 0.1} direction="left">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold">
                      <info.icon size={20} />
                    </div>
                    <div>
                      <p className="mb-1 text-sm font-semibold text-foreground">
                        {info.label}
                      </p>
                      <p className="whitespace-pre-line text-sm text-muted-foreground">
                        {info.value}
                      </p>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>

            {/* Decorative golden gradient accent */}
            <RevealOnScroll delay={0.4} direction="left">
              <div className="mt-12 hidden h-1 w-32 rounded-full bg-gradient-to-r from-gold to-transparent lg:block" />
            </RevealOnScroll>

            <RevealOnScroll delay={0.5} direction="left">
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Our team is available Monday through Friday, 9:00 AM to 6:00 PM GMT.
                For urgent inquiries, please call our direct line.
              </p>
            </RevealOnScroll>
          </div>

          {/* Right - Contact Form */}
          <RevealOnScroll delay={0.2} direction="right" className="lg:col-span-3">
            <div className="rounded-2xl border border-gold/10 bg-white/[0.02] p-8 md:p-10">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                }}
                className="space-y-6"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground/80">
                      Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your full name"
                      className="w-full rounded-lg border border-gold/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/30"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-foreground/80">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full rounded-lg border border-gold/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/30"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground/80">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="How can we help?"
                    className="w-full rounded-lg border border-gold/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/30"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground/80">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Tell us about your project, vision, and goals..."
                    className="w-full resize-none rounded-lg border border-gold/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/30"
                  />
                </div>

                <MagneticButton className="w-full">
                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-gradient-to-r from-gold to-gold-light px-8 py-4 text-sm font-semibold tracking-wider text-background transition-all hover:shadow-lg hover:shadow-gold/25"
                  >
                    <Send size={18} />
                    Send Message
                  </button>
                </MagneticButton>
              </form>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
