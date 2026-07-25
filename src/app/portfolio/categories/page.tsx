"use client";

import React from "react";
import Link from "next/link";
import { Layout, Smartphone, Cloud } from "lucide-react";
import Container from "@/components/common/Container";

const CATEGORIES = [
  { name: "Web Applications", icon: <Layout className="h-6 w-6 text-accent" />, count: 18, description: "Highly interactive React 19 dashboards, SaaS layouts, and ecommerce platforms." },
  { name: "Mobile Apps", icon: <Smartphone className="h-6 w-6 text-accent" />, count: 9, description: "Native Swift and cross-platform React Native crypto, fintech, and social clients." },
  { name: "Cloud & Devops", icon: <Cloud className="h-6 w-6 text-accent" />, count: 14, description: "AWS servers orchestrations, serverless pipeline optimizations, and Docker nodes." },
];

export default function PortfolioCategoriesPage() {
  return (
    <div className="py-24 bg-background">
      <Container className="space-y-12 text-left">
        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-border pb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Projects Folders</span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl tracking-tight text-foreground">
            Case studies directories.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Filter our architectural work history by clicking a directory.
          </p>
        </div>

        {/* Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={`/portfolio?category=${encodeURIComponent(cat.name)}`}
              className="group p-6 border border-border bg-card rounded-2xl flex flex-col justify-between hover:border-accent/40 hover:shadow-md transition-all duration-300 gap-6"
            >
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-accent/5 flex items-center justify-center shrink-0">
                  {cat.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-foreground group-hover:text-accent transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </div>
              <div className="text-xxs font-bold text-accent uppercase tracking-wide">
                {cat.count} works completed →
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
