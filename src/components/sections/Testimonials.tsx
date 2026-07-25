"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Container from "../common/Container";
import Button from "../ui/Button";

const REVIEWS = [
  {
    text: "The Next.js 15 bootcamp at KKIT completely changed my engineering perspective. We didn't waste time on hello-world files, we went straight to caching optimization, multi-node deployments, and strict TypeScript types. I landed a senior role within 2 months.",
    author: "Liam Chen",
    role: "Senior UI Engineer at Vercel",
  },
  {
    text: "KKIT's cloud consulting team audited our entire AWS infrastructure. They set up Terraform architectures, reduced microservice database latency, and streamlined container auto-scaling. Our cloud bills dropped by 35% within the first month.",
    author: "Marcella Vance",
    role: "Director of Technology at Stripe",
  },
  {
    text: "The Rust curriculum was extremely robust. Managing memory constraints, writing custom network protocols, and building async web microservices felt incredibly rewarding. Instructors provided feedback within hours on all our code PRs.",
    author: "Sarah Jenkins",
    role: "Systems Developer at Cloudflare",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[350px] w-[350px] rounded-full bg-accent/5 blur-3xl select-none pointer-events-none" />

      <Container className="flex flex-col gap-12 max-w-4xl">
        <div className="space-y-3 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Testimonials</span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl tracking-tight text-foreground">
            Trusted by the global tech community.
          </h2>
        </div>

        {/* Carousel slide container */}
        <div className="relative border border-border bg-card/45 backdrop-blur-md p-8 md:p-12 rounded-3xl min-h-[250px] flex flex-col justify-between items-center text-center gap-6">
          <Quote className="h-10 w-10 text-accent/20 absolute top-6 left-6 rotate-180" />

          <div className="flex-1 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="text-base sm:text-lg text-foreground italic leading-relaxed max-w-2xl"
              >
                "{REVIEWS[index].text}"
              </motion.p>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-1"
            >
              <h4 className="font-bold text-sm text-foreground">{REVIEWS[index].author}</h4>
              <p className="text-xs text-muted-foreground font-semibold">{REVIEWS[index].role}</p>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center gap-4 mt-2">
            <Button variant="outline" size="sm" onClick={handlePrev} className="h-9 w-9 p-0 rounded-full">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex gap-1.5 select-none">
              {REVIEWS.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === index ? "w-6 bg-accent" : "w-1.5 bg-border"
                  }`}
                />
              ))}
            </div>
            <Button variant="outline" size="sm" onClick={handleNext} className="h-9 w-9 p-0 rounded-full">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
