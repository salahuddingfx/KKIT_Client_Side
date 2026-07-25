"use client";

import React, { useState } from "react";
import { usePortfolio } from "@/hooks/useApi";
import Container from "@/components/common/Container";
import PortfolioCard from "@/components/cards/PortfolioCard";
import Skeleton from "@/components/ui/Skeleton";
import ErrorState from "@/components/common/ErrorState";

const FILTERS = ["All", "Web Applications", "Mobile Apps", "Cloud & Devops"];

export default function PortfolioPage() {
  const { data: items, isLoading, error, refetch } = usePortfolio();
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filteredItems = items?.filter((item) => {
    return selectedFilter === "All" || item.category === selectedFilter;
  });

  return (
    <div className="py-24 bg-background">
      <Container className="space-y-10 text-left">
        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-border pb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Our Projects</span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl tracking-tight text-foreground">
            Case studies of software architecture.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Take a look at how we design system workflows, optimize memory layouts, and deliver beautiful interfaces for startups and enterprises.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-2 border-b border-border/60 pb-6">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setSelectedFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer select-none border ${
                selectedFilter === f
                  ? "bg-accent border-accent text-white"
                  : "bg-muted/40 border-border text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid List */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Skeleton className="h-80 rounded-xl" />
            <Skeleton className="h-80 rounded-xl" />
          </div>
        ) : error ? (
          <ErrorState onAction={refetch} />
        ) : filteredItems && filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <PortfolioCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center text-sm text-muted-foreground border border-dashed border-border rounded-2xl">
            No projects found in this category.
          </div>
        )}
      </Container>
    </div>
  );
}
