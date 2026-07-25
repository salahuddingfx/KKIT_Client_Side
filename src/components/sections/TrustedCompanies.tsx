"use client";

import React from "react";
import Container from "../common/Container";

const COMPANIES = [
  "Google",
  "Meta",
  "Amazon",
  "Vercel",
  "Stripe",
  "Linear",
  "GitHub",
  "Microsoft",
  "Uber",
  "Airbnb",
];

export default function TrustedCompanies() {
  return (
    <section className="py-8 bg-muted/20 border-y border-border overflow-hidden select-none">
      <Container className="flex flex-col gap-4 text-center">
        <h3 className="text-xxs font-bold uppercase tracking-widest text-muted-foreground">
          Trusted by developers from the world's leading brands
        </h3>
        
        {/* Infinite Marquee Container */}
        <div className="relative w-full flex items-center overflow-hidden py-2">
          {/* Faders */}
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background to-transparent z-10" />

          {/* Scrolling items */}
          <div className="flex gap-16 whitespace-nowrap animate-marquee">
            {[...COMPANIES, ...COMPANIES].map((comp, idx) => (
              <span
                key={idx}
                className="font-heading font-black text-xl tracking-tight text-muted-foreground/40 hover:text-muted-foreground/80 transition-colors"
              >
                {comp}
              </span>
            ))}
          </div>
        </div>
      </Container>
      
      {/* Dynamic inline style inject for marquee animation */}
      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          display: flex;
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </section>
  );
}
