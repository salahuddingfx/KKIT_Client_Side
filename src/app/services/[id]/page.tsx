"use client";

import React, { use } from "react";
import Link from "next/link";
import { Globe, Smartphone, Cloud, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useService } from "@/hooks/useApi";
import Container from "@/components/common/Container";
import Skeleton from "@/components/ui/Skeleton";
import ErrorState from "@/components/common/ErrorState";
import Button from "@/components/ui/Button";

const ICON_MAP: Record<string, React.ReactNode> = {
  Globe: <Globe className="h-10 w-10 text-accent" />,
  Smartphone: <Smartphone className="h-10 w-10 text-accent" />,
  Cloud: <Cloud className="h-10 w-10 text-accent" />,
};

export default function ServiceDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { data: service, isLoading, error, refetch } = useService(resolvedParams.id);

  if (isLoading) {
    return (
      <div className="py-24 bg-background">
        <Container className="space-y-6">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-12 w-96 animate-pulse" />
          <Skeleton className="h-40 rounded-xl" />
        </Container>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="py-24 bg-background">
        <Container>
          <ErrorState
            title="Service Not Found"
            description="The requested service does not exist or could not be loaded."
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
        <Link href="/services" className="inline-flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors group">
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Services</span>
        </Link>

        {/* Title Block */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 border-b border-border/80 pb-8">
          <div className="space-y-4">
            <div className="h-16 w-16 rounded-2xl bg-accent/10 flex items-center justify-center">
              {ICON_MAP[service.iconName] || <Globe className="h-10 w-10 text-accent" />}
            </div>
            <div className="space-y-2">
              <h1 className="font-heading font-black text-3xl sm:text-4xl tracking-tight text-foreground">
                {service.title}
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
                {service.description}
              </p>
            </div>
          </div>

          <div className="p-6 border border-border bg-card rounded-2xl shrink-0 space-y-4 w-full lg:w-80">
            <div>
              <div className="text-xxs font-bold uppercase text-muted-foreground tracking-wide">Development Service Quote</div>
              <div className="text-3xl font-black text-foreground mt-1">${service.price}</div>
            </div>
            <Link href="/contact" className="block">
              <Button className="w-full">Consult with an Architect</Button>
            </Link>
          </div>
        </div>

        {/* Details Scope */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="font-heading font-bold text-xl text-foreground border-b border-border/60 pb-2">Scope of Delivery</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.details.map((det) => (
                <div key={det} className="flex gap-3 p-4 rounded-xl border border-border bg-card">
                  <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-foreground">{det}</h4>
                    <p className="text-xxs text-muted-foreground leading-relaxed">Included in baseline delivery setup.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="font-heading font-bold text-xl text-foreground border-b border-border/60 pb-2">Frequently Audited Tech</h2>
            <div className="bg-muted/20 border border-border p-6 rounded-2xl space-y-4 text-xs leading-relaxed text-muted-foreground">
              <p>All software architectures leverage modern standards: React 19 / Next.js 15 rendering servers, strict typescript typing configurations, and edge CDN routers.</p>
              <p>Microservices are decoupled and packaged into Docker virtual nodes managed by CI/CD GitOps pipelines.</p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
