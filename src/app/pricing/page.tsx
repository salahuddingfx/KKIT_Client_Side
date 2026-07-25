"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { usePricingPlans } from "@/hooks/useApi";
import Container from "@/components/common/Container";
import Button from "@/components/ui/Button";
import Skeleton from "@/components/ui/Skeleton";
import ErrorState from "@/components/common/ErrorState";

const TIERS = [
  {
    name: "Self-Paced Learning",
    price: "49",
    billing: "per month",
    description: "Access to all self-study syllabus files, sandboxes, and community forums.",
    features: ["Access to 10+ core courses", "Verifiable developer certificates", "Active student Slack channel", "Downloadable source code labs"],
    action: "Start Learning",
    href: "/courses",
    popular: false,
  },
  {
    name: "Developer Pro Bootcamps",
    price: "199",
    billing: "per bootcamp",
    description: "Rigorous 12-week program guided by senior leads with continuous review.",
    features: ["1-on-1 instructor reviews", "Git pull request reviews", "Resume optimization sessions", "Verified hiring partners match", "Mock tech interview audits"],
    action: "Enroll in Bootcamp",
    href: "/courses",
    popular: true,
  },
  {
    name: "Dedicated Engineering Agency",
    price: "4,999",
    billing: "starting rate",
    description: "Hire our staff architects to build your SaaS, cloud setups, and mobile apps.",
    features: ["Next.js & Rust architectures", "Terraform & AWS orchestration", "Agile weekly sprints", "Complete code ownership transfer", "30-days maintenance support"],
    action: "Consult an Architect",
    href: "/contact",
    popular: false,
  },
];

export default function PricingPage() {
  const { data: plans, isLoading, error, refetch } = usePricingPlans();

  const displayPlans = plans && plans.length > 0
    ? plans.map((p) => ({
        name: p.name,
        price: p.price.toString(),
        billing: p.period === "monthly" ? "month" : p.period,
        description: p.description || "",
        features: p.features.map((f) => f.text),
        action: p.badge || "Get Started",
        href: `/courses`,
        popular: p.isPopular,
      }))
    : TIERS;

  return (
    <div className="py-24 bg-background">
      <Container className="space-y-16 text-left">
        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-border pb-8 mx-auto text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Transparent Cost</span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl tracking-tight text-foreground leading-tight">
            Plans tailored for career growth and scaling startups.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Select a plan to start learning or schedule a technical call to analyze your business development scope.
          </p>
        </div>

        {/* Pricing Grids */}
        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
            <Skeleton className="h-96 rounded-3xl animate-pulse" />
            <Skeleton className="h-96 rounded-3xl animate-pulse" />
            <Skeleton className="h-96 rounded-3xl animate-pulse" />
          </div>
        ) : error ? (
          <ErrorState onAction={refetch} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
            {displayPlans.map((tier) => (
              <div
                key={tier.name}
                className={`relative flex flex-col justify-between p-8 rounded-3xl border bg-card text-left transition-all duration-300 ${
                  tier.popular
                    ? "border-accent shadow-xl scale-105 z-10"
                    : "border-border/80 hover:border-accent/40 shadow-xs"
                }`}
              >
                {tier.popular && (
                  <span className="absolute top-0 right-8 -translate-y-1/2 px-3 py-1 rounded-full text-[10px] font-black uppercase bg-accent text-white tracking-widest shadow-md">
                    Most Popular
                  </span>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="font-heading font-black text-xl text-foreground">{tier.name}</h3>
                    <p className="text-xxs text-muted-foreground mt-1.5 leading-relaxed">{tier.description}</p>
                  </div>

                  <div className="flex items-baseline gap-1 text-foreground border-b border-border/60 pb-6">
                    <span className="text-4xl font-black">${tier.price}</span>
                    <span className="text-xs text-muted-foreground font-semibold">/ {tier.billing}</span>
                  </div>

                  <ul className="space-y-3.5 text-xs text-muted-foreground">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <Link href={tier.href}>
                    <Button variant={tier.popular ? "primary" : "outline"} className="w-full">
                      {tier.action}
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
