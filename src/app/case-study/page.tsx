"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Check, Terminal, ExternalLink } from "lucide-react";
import Container from "@/components/common/Container";
import Button from "@/components/ui/Button";

export default function CaseStudyPage() {
  return (
    <div className="py-24 bg-background">
      <Container className="space-y-12 text-left max-w-4xl">
        {/* Back Link */}
        <Link href="/portfolio" className="inline-flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors group">
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Projects</span>
        </Link>

        {/* Header */}
        <div className="space-y-4 border-b border-border pb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Flagship Build Case Study</span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl tracking-tight text-foreground leading-tight">
            Linear-inspired SaaS Dashboard optimization.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            How we refactored a legacy cloud analytics client panel into Next.js 15, reducing network query times by 60% and bundle weight by 45%.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 border border-border bg-card rounded-2xl text-center space-y-1">
            <div className="text-3xl font-black text-accent">100/100</div>
            <div className="text-xxs font-bold text-muted-foreground uppercase tracking-wider">Lighthouse Performance</div>
          </div>
          <div className="p-6 border border-border bg-card rounded-2xl text-center space-y-1">
            <div className="text-3xl font-black text-accent">-60%</div>
            <div className="text-xxs font-bold text-muted-foreground uppercase tracking-wider">API Caching Latency</div>
          </div>
          <div className="p-6 border border-border bg-card rounded-2xl text-center space-y-1">
            <div className="text-3xl font-black text-accent">250ms</div>
            <div className="text-xxs font-bold text-muted-foreground uppercase tracking-wider">Fully Interactive Time</div>
          </div>
        </div>

        {/* Narrative */}
        <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
          <h2 className="font-heading font-bold text-xl text-foreground">The Challenge</h2>
          <p>
            The original analytics panel relied on redundant client-side fetching loops that blocked DOM threads and rendered thousands of mock elements. The payload was heavy and loading indicators was sluggish.
          </p>
          
          <h2 className="font-heading font-bold text-xl text-foreground">The Solution</h2>
          <p>
            We migrated to Next.js 15 App Router to compile rendering structures on edge servers. We configured TanStack Query caching nodes to bypass recurring endpoints queries and structured Redux Toolkit slices to manage cursor glow states and mobile overlays.
          </p>

          {/* Code highlight block mock */}
          <div className="p-5 bg-card border border-border rounded-xl font-mono text-xs text-foreground overflow-x-auto space-y-1 select-all">
            <div><span className="text-accent">export</span> <span className="text-blue-500">const</span> queryClient = <span className="text-accent">new</span> <span className="text-yellow-600">QueryClient</span>(&#123;</div>
            <div className="pl-4">defaultOptions: &#123;</div>
            <div className="pl-8">queries: &#123; staleTime: 5 * 60 * 1000 &#125;</div>
            <div className="pl-4">&#125;</div>
            <div>&#125;);</div>
          </div>

          <h2 className="font-heading font-bold text-xl text-foreground">The Results</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-foreground font-semibold">
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-accent" />
              <span>Reduced database load by 40%</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-accent" />
              <span>Optimized Core Web Vitals to 100%</span>
            </li>
          </ul>
        </div>
      </Container>
    </div>
  );
}
