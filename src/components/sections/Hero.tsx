"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Star } from "lucide-react";
import Container from "../common/Container";
import Button from "../ui/Button";
import HeroScene from "../three/HeroScene";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-background">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-accent/5 blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 h-[450px] w-[450px] rounded-full bg-accent/5 blur-3xl" />

      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 relative">
        {/* Left text content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left gap-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/20 bg-accent/5 text-xs font-bold text-accent select-none"
          >
            <Star className="h-3.5 w-3.5 fill-accent" />
            <span>Scale your engineering team & career</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-foreground leading-[1.1]"
          >
            Build software like <span className="text-accent">unicorns</span>.<br />
            Learn from <span className="text-accent">architects</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed"
          >
            KKIT provides professional technology services, cloud architectures, and hands-on systems development bootcamps designed by senior tech leads.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <Link href="/courses">
              <Button size="lg" className="gap-2">
                <span>Browse Courses</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline" className="gap-2">
                <Play className="h-4 w-4 fill-foreground" />
                <span>Our Services</span>
              </Button>
            </Link>
          </motion.div>

          {/* Social Proof Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex items-center gap-8 border-t border-border pt-8 mt-4 w-full"
          >
            <div>
              <div className="text-2xl font-black text-foreground">95%</div>
              <div className="text-xs text-muted-foreground mt-0.5">Lighthouse Score</div>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <div className="text-2xl font-black text-foreground">4.9★</div>
              <div className="text-xs text-muted-foreground mt-0.5">Student Rating</div>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <div className="text-2xl font-black text-foreground">10K+</div>
              <div className="text-xs text-muted-foreground mt-0.5">Students Trained</div>
            </div>
          </motion.div>
        </div>

        {/* Right 3D Interactive Scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 h-[400px] sm:h-[450px] lg:h-[500px] w-full relative flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
        >
          <HeroScene />
        </motion.div>
      </Container>
    </section>
  );
}

// Inline helper for classname utilities since import is absolute
function cn(...inputs: any[]) {
  const { twMerge } = require("tailwind-merge");
  const { clsx } = require("clsx");
  return twMerge(clsx(inputs));
}
