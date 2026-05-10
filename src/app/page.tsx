'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Features } from '@/components/sections/Features';
import { Services } from '@/components/sections/Services';
import { Showcase } from '@/components/sections/Showcase';
import { Testimonials } from '@/components/sections/Testimonials';
import { Pricing } from '@/components/sections/Pricing';
import { FAQ } from '@/components/sections/FAQ';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/layout/Footer';
import { InfiniteMarquee } from '@/components/effects/InfiniteMarquee';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <InfiniteMarquee text="LUXURY ✦ PRECISION ✦ EXCELLENCE ✦ CRAFTSMANSHIP ✦ INNOVATION ✦ SOPHISTICATION" />
      <About />
      <Features />
      <Services />
      <Showcase />
      <InfiniteMarquee text="AUREUM ✦ DIGITAL MASTERY ✦ BESPOKE EXPERIENCES ✦ VISIONARY DESIGN ✦ TIMELESS ELEGANCE" speed={35} />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
