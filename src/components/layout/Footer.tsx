'use client';

import { motion } from 'framer-motion';
import { Instagram, Twitter, Linkedin, Youtube, ArrowRight } from 'lucide-react';
import { MagneticButton } from '@/components/effects/MagneticButton';

const footerLinks = {
  Company: ['About Us', 'Careers', 'Press Kit', 'Blog'],
  Services: ['Brand Strategy', 'Digital Architecture', 'Visual Identity', 'Growth Engineering'],
  Resources: ['Case Studies', 'Documentation', 'Support', 'Partners'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'],
};

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/10 bg-gradient-to-b from-background to-[#050505]">
      {/* Golden accent line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-6">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            >
              <span className="gradient-text font-serif text-3xl font-bold tracking-wider">
                AUREUM
              </span>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Where vision meets excellence. We craft premium digital experiences
                that transcend the ordinary, delivering unparalleled sophistication
                for brands that dare to be extraordinary.
              </p>

              {/* Newsletter */}
              <div className="mt-8">
                <p className="mb-3 text-sm font-medium text-foreground/80">
                  Stay in the loop
                </p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="flex-1 rounded-lg border border-gold/20 bg-white/5 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
                  />
                  <MagneticButton>
                    <button className="cursor-pointer rounded-lg bg-gold px-4 py-2.5 text-sm font-medium text-background transition-colors hover:bg-gold-light">
                      <ArrowRight size={18} />
                    </button>
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links], catIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                type: 'spring',
                stiffness: 100,
                damping: 20,
                delay: catIdx * 0.1,
              }}
            >
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-gold/10 pt-8 md:flex-row">
          <p className="text-xs text-muted-foreground/60">
            &copy; {new Date().getFullYear()} AUREUM. All rights reserved. Crafted with precision.
          </p>

          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/20 text-muted-foreground transition-colors hover:border-gold/50 hover:text-gold"
                aria-label={social.label}
              >
                <social.icon size={16} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
