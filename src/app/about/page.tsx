"use client";

import React from "react";
import Container from "@/components/common/Container";

const VALUES = [
  { title: "Engineering Excellence", description: "We believe in writing clean, well-tested, highly performant code and using standard architectural patterns." },
  { title: "Customer Success", description: "We collaborate closely with our corporate partners to solve actual technical hurdles and deliver scalable services." },
  { title: "Practical Education", description: "Our curricula avoid simple concepts and focus on production setups, infrastructure configurations, and design systems." },
];

export default function AboutPage() {
  return (
    <div className="py-24 bg-background">
      <Container className="space-y-16 text-left">
        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-border pb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">About KKIT</span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl tracking-tight text-foreground">
            Enterprise software development and rigorous technology bootcamps.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            KKIT was founded by senior software architects to bridge the gap between academic theory and real-world tech delivery. We serve both corporate clients seeking cloud solutions and students seeking career placement.
          </p>
        </div>

        {/* Corporate Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <h2 className="font-heading font-bold text-2xl text-foreground">Our Core Mission</h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              We aim to accelerate engineering growth globally. For business clients, we build high-performance web backends, responsive mobile applications, and solid cloud pipelines. For developers, we deliver hands-on, rigorous, project-focused training to turn junior developers into senior leaders.
            </p>
          </div>
          <div className="bg-muted/30 border border-border p-8 rounded-2xl space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="text-3xl font-black text-accent">5+ Years</div>
                <div className="text-xxs font-semibold uppercase text-muted-foreground mt-1">Platform Service</div>
              </div>
              <div>
                <div className="text-3xl font-black text-accent">50+ Projects</div>
                <div className="text-xxs font-semibold uppercase text-muted-foreground mt-1">Successfully Delivered</div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="space-y-8">
          <div className="space-y-2 border-b border-border/60 pb-4">
            <h2 className="font-heading font-bold text-xl text-foreground">What Governs Our Actions</h2>
            <p className="text-xs text-muted-foreground">The structural guidelines that steer our software services and training bootcamps.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VALUES.map((val) => (
              <div key={val.title} className="p-6 border border-border bg-card rounded-2xl space-y-3 hover:shadow-xs transition-shadow">
                <h3 className="text-sm font-bold text-foreground">{val.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
