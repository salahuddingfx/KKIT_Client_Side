"use client";

import React, { use } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Calendar, User, Settings } from "lucide-react";
import { usePortfolioItem } from "@/hooks/useApi";
import Container from "@/components/common/Container";
import Skeleton from "@/components/ui/Skeleton";
import ErrorState from "@/components/common/ErrorState";
import Button from "@/components/ui/Button";

export default function PortfolioItemDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { data: item, isLoading, error, refetch } = usePortfolioItem(resolvedParams.id);

  if (isLoading) {
    return (
      <div className="py-24 bg-background">
        <Container className="space-y-6">
          <Skeleton className="h-8 w-40 animate-pulse" />
          <Skeleton className="h-12 w-96 animate-pulse" />
          <Skeleton className="h-48 rounded-xl animate-pulse" />
        </Container>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="py-24 bg-background">
        <Container>
          <ErrorState
            title="Project Not Found"
            description="The requested case study could not be loaded."
            onAction={refetch}
          />
        </Container>
      </div>
    );
  }

  return (
    <div className="py-24 bg-background">
      <Container className="space-y-12 text-left">
        {/* Back Link */}
        <Link href="/portfolio" className="inline-flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors group">
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Projects</span>
        </Link>

        {/* Hero details */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 border-b border-border/80 pb-8">
          <div className="space-y-6 flex-1">
            <span className="inline-block px-3 py-1 rounded-full text-xxs font-bold uppercase tracking-wider bg-accent/15 text-accent">
              {item.category}
            </span>
            <h1 className="font-heading font-black text-3xl sm:text-4xl tracking-tight text-foreground leading-tight">
              {item.title}
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
              {item.description}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((t) => (
                <span key={t} className="text-xxs font-bold px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground border border-border/40">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Project Details Sidebar Card */}
          <div className="p-6 border border-border bg-card rounded-2xl shrink-0 space-y-4 w-full lg:w-80 shadow-md">
            <h3 className="font-heading font-bold text-sm text-foreground uppercase tracking-wide border-b border-border pb-2">Project Metrics</h3>
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-1.5"><User className="h-4 w-4" /> Client</span>
                <span className="font-semibold text-foreground">{item.client}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-1.5"><Calendar className="h-4 w-4" /> Date</span>
                <span className="font-semibold text-foreground">{item.date}</span>
              </div>
            </div>
            <a href={item.link} className="block pt-2">
              <Button className="w-full gap-2 justify-center">
                <span>Launch App</span>
                <ExternalLink className="h-4 w-4" />
              </Button>
            </a>
          </div>
        </div>

        {/* Detailed Case Study Description */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="font-heading font-bold text-xl text-foreground border-b border-border/60 pb-2">Technical Implementation</h2>
            <div className="p-6 border border-border bg-card rounded-2xl text-sm leading-relaxed text-muted-foreground space-y-4">
              <p>{item.details}</p>
              <p>We designed custom animations and micro-states using framer-motion. Core Web Vitals profiling showed outstanding metrics, achieving Lighthouse score of 95+ and satisfying search indexing guidelines.</p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="font-heading font-bold text-xl text-foreground border-b border-border/60 pb-2">Architecture Used</h2>
            <div className="bg-muted/20 border border-border p-6 rounded-2xl space-y-4 text-xs leading-relaxed text-muted-foreground">
              <div className="flex gap-2">
                <Settings className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-foreground mb-1">State & Caching</h4>
                  <p>Client states handled through Redux slices, while database network caching runs via TanStack Query client providers.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
