"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { usePortfolio } from "@/hooks/useApi";
import Container from "../common/Container";
import PortfolioCard from "../cards/PortfolioCard";
import Button from "../ui/Button";
import Skeleton from "../ui/Skeleton";
import ErrorState from "../common/ErrorState";

export default function PortfolioPreview() {
  const { data: items, isLoading, error, refetch } = usePortfolio();

  return (
    <section className="py-20 bg-background relative" id="portfolio">
      <Container className="flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border/60 pb-8">
          <div className="space-y-3 max-w-xl text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">Works Showcase</span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl tracking-tight text-foreground">
              Sleek interfaces, built with absolute precision.
            </h2>
          </div>
          <Link href="/portfolio">
            <Button variant="outline" className="gap-2">
              <span>View Case Studies</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Portfolio Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Skeleton className="h-80 rounded-xl" />
            <Skeleton className="h-80 rounded-xl" />
            <Skeleton className="h-80 rounded-xl" />
          </div>
        ) : error ? (
          <ErrorState onAction={refetch} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {items?.slice(0, 3).map((item) => (
              <PortfolioCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
