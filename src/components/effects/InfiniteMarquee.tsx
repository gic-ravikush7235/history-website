'use client';

import { type ReactNode } from 'react';

interface InfiniteMarqueeProps {
  children?: ReactNode;
  text?: string;
  speed?: number;
}

export function InfiniteMarquee({ children, text, speed = 30 }: InfiniteMarqueeProps) {
  const content = text || children || '';

  return (
    <div className="relative overflow-hidden py-6">
      <div className="animate-marquee flex whitespace-nowrap">
        {Array.from({ length: 8 }).map((_, i) => (
          <span
            key={i}
            className="mx-8 text-4xl font-bold uppercase tracking-widest md:text-6xl"
            style={{
              background: 'linear-gradient(135deg, #C9A84C, #F5D061, #D4AF37)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animationDuration: `${speed}s`,
            }}
          >
            {content}
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent" />
    </div>
  );
}
