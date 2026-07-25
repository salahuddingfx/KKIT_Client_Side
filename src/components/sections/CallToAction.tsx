"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, MessageSquare } from "lucide-react";
import Container from "../common/Container";
import Button from "../ui/Button";

export default function CallToAction() {
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Decorative large blur accent background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[500px] rounded-full bg-accent/10 blur-3xl select-none pointer-events-none" />

      <Container className="relative z-10 text-center max-w-4xl">
        <div className="border border-border bg-card/45 backdrop-blur-md px-8 py-12 sm:p-16 rounded-3xl space-y-8 shadow-2xl relative overflow-hidden">
          {/* Inner Glow Border */}
          <div className="absolute inset-0 border border-white/5 dark:border-white/5 rounded-3xl pointer-events-none" />

          <div className="space-y-4 max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">Ready to Start?</span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground leading-tight">
              Empower your developers.<br />
              Launch your project.
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Join thousands of developers leveling up their systems engineering skills, or hire our dedicated agency team to scale your tech stack.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/courses">
              <Button size="lg" className="gap-2">
                <BookOpen className="h-5 w-5" />
                <span>Explore Curriculums</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="gap-2">
                <MessageSquare className="h-5 w-5" />
                <span>Consult Agency</span>
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
