"use client";

import React from "react";
import Container from "../common/Container";

const STATS = [
  { value: "10,000+", label: "Engineers Trained" },
  { value: "94%", label: "Placement Rate" },
  { value: "$85K+", label: "Average Salary Boost" },
  { value: "140+", label: "Hiring Partners" },
];

export default function StudentSuccess() {
  return (
    <section className="py-20 bg-muted/10 relative">
      <Container className="flex flex-col gap-12">
        <div className="space-y-3 max-w-xl text-left border-b border-border/60 pb-8 w-full">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Career Impact</span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl tracking-tight text-foreground">
            Student outcomes and employment statistics.
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="group p-6 rounded-2xl border border-border bg-card shadow-xs hover:border-accent/40 transition-all duration-300 text-center"
            >
              <div className="font-heading font-black text-3xl sm:text-4xl text-foreground group-hover:text-accent transition-colors duration-300">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground font-bold mt-2 uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
