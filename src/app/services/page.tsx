"use client";

import React from "react";
import Link from "next/link";
import { Check, Globe, Smartphone, Cloud, ArrowRight } from "lucide-react";
import { useServices } from "@/hooks/useApi";
import Container from "@/components/common/Container";
import Skeleton from "@/components/ui/Skeleton";
import ErrorState from "@/components/common/ErrorState";
import Button from "@/components/ui/Button";

const ICON_MAP: Record<string, React.ReactNode> = {
  Globe: <Globe className="h-6 w-6 text-accent" />,
  Smartphone: <Smartphone className="h-6 w-6 text-accent" />,
  Cloud: <Cloud className="h-6 w-6 text-accent" />,
};

export default function ServicesPage() {
  const { data: services, isLoading, error, refetch } = useServices();

  return (
    <div className="py-24 bg-background">
      <Container className="space-y-16 text-left">
        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-border pb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Our Solutions</span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl tracking-tight text-foreground">
            Enterprise software development services.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            We architect and develop secure, high-performance systems for growth startups and corporate teams. Browse our service tiers or consult with an architect.
          </p>
        </div>

        {/* Services List */}
        {isLoading ? (
          <div className="space-y-6">
            <Skeleton className="h-48 rounded-2xl animate-pulse" />
            <Skeleton className="h-48 rounded-2xl animate-pulse" />
          </div>
        ) : error ? (
          <ErrorState onAction={refetch} />
        ) : (
          <div className="space-y-8">
            {services?.map((svc) => (
              <div
                key={svc.id}
                className="group p-6 md:p-8 rounded-2xl border border-border bg-card flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 hover:shadow-lg transition-all duration-300"
              >
                <div className="space-y-4 flex-1">
                  <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center">
                    {ICON_MAP[svc.iconName] || <Globe className="h-6 w-6 text-accent" />}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">
                      {svc.description}
                    </p>
                  </div>
                  {/* Bullet features */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                    {svc.details.map((det) => (
                      <div key={det} className="flex items-center gap-2 text-xs text-foreground font-semibold">
                        <Check className="h-4 w-4 text-accent shrink-0" />
                        <span>{det}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-start lg:items-end gap-4 shrink-0 border-t lg:border-t-0 border-border/60 pt-6 lg:pt-0 w-full lg:w-auto">
                  <div className="space-y-0.5">
                    <div className="text-xxs font-bold text-muted-foreground uppercase tracking-wide">Starting from</div>
                    <div className="text-2xl font-black text-foreground">${svc.price}</div>
                  </div>
                  <Link href={`/services/${svc.id}`}>
                    <Button variant="primary" className="gap-2 w-full lg:w-auto">
                      <span>Analyze Service</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
