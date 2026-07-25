"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Globe, Smartphone, Cloud, ArrowUpRight } from "lucide-react";
import { useServices } from "@/hooks/useApi";
import Container from "../common/Container";
import Button from "../ui/Button";
import Skeleton from "../ui/Skeleton";
import ErrorState from "../common/ErrorState";

const ICON_MAP: Record<string, React.ReactNode> = {
  Globe: <Globe className="h-6 w-6 text-accent" />,
  Smartphone: <Smartphone className="h-6 w-6 text-accent" />,
  Cloud: <Cloud className="h-6 w-6 text-accent" />,
};

export default function FeaturedServices() {
  const { data: services, isLoading, error, refetch } = useServices();

  return (
    <section className="py-20 bg-background relative" id="services">
      <Container className="flex flex-col gap-12">
        {/* Title Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border/60 pb-8">
          <div className="space-y-3 max-w-xl text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">Solutions & Agency</span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl tracking-tight text-foreground">
              Software engineering tailored for performance.
            </h2>
          </div>
          <Link href="/services">
            <Button variant="outline" className="gap-2">
              <span>All Services</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Services Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Skeleton className="h-72 rounded-2xl" />
            <Skeleton className="h-72 rounded-2xl" />
            <Skeleton className="h-72 rounded-2xl" />
          </div>
        ) : error ? (
          <ErrorState onAction={refetch} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services?.slice(0, 3).map((svc) => (
              <div
                key={svc.id}
                className="group relative flex flex-col justify-between p-6 rounded-2xl border border-border bg-card hover:shadow-lg transition-all duration-300"
              >
                <div className="space-y-6 text-left">
                  <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center">
                    {ICON_MAP[svc.iconName] || <Globe className="h-6 w-6 text-accent" />}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {svc.description}
                    </p>
                  </div>
                </div>

                <div className="border-t border-border/50 pt-6 mt-8 flex items-center justify-between">
                  <span className="text-xs font-bold text-muted-foreground">From ${svc.price}</span>
                  <Link
                    href={`/services/${svc.id}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:underline underline-offset-4 cursor-pointer"
                  >
                    <span>Analyze</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
