"use client";

import React from "react";
import Link from "next/link";
import { Layout, Server, Cpu, Cloud, Database } from "lucide-react";
import { FigmaIcon } from "@/components/common/SocialIcons";
import Container from "../common/Container";

const CATEGORIES = [
  {
    name: "Frontend Development",
    description: "React 19, Next.js 15, State Management (Redux/Zustand), Framer Motion, and Web Performance optimization.",
    icon: <Layout className="h-6 w-6 text-accent" />,
    count: 12,
  },
  {
    name: "Backend Architecture",
    description: "Systems programming in Rust, Go microservices, database transactions (Postgres/Redis), and API design.",
    icon: <Server className="h-6 w-6 text-accent" />,
    count: 8,
  },
  {
    name: "DevOps Bootcamps",
    description: "Docker containers, Kubernetes orchestration, CI/CD automated test pipelines, and cloud networks.",
    icon: <Cpu className="h-6 w-6 text-accent" />,
    count: 6,
  },
  {
    name: "UI/UX Design Systems",
    description: "Figma variable configurations, accessibility, prototyping animations, design-to-code pipelines, and layouts.",
    icon: <FigmaIcon size={24} className="text-accent" />,
    count: 5,
  },
  {
    name: "Cloud Platforms",
    description: "AWS cloud, Google Cloud platform setup, infrastructure as code (Terraform), and secure scaling setups.",
    icon: <Cloud className="h-6 w-6 text-accent" />,
    count: 7,
  },
  {
    name: "Data & AI Science",
    description: "Machine learning workflows, LLM fine-tuning, Python scripting, and vector databases integration.",
    icon: <Database className="h-6 w-6 text-accent" />,
    count: 4,
  },
];

export default function Categories() {
  return (
    <section className="py-20 bg-background relative">
      <Container className="flex flex-col gap-12">
        {/* Title */}
        <div className="space-y-3 max-w-xl text-left border-b border-border/60 pb-8 w-full">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Knowledge Domains</span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl tracking-tight text-foreground">
            Explore diverse engineering categories.
          </h2>
        </div>

        {/* Grids */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={`/courses?category=${encodeURIComponent(cat.name)}`}
              className="group p-6 rounded-2xl border border-border bg-card hover:border-accent/40 hover:shadow-md transition-all duration-300 flex flex-col justify-between text-left gap-6"
            >
              <div className="space-y-4">
                <div className="h-10 w-10 rounded-lg bg-accent/5 flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                  {cat.icon}
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-foreground group-hover:text-accent transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </div>
              <span className="text-xxs font-bold text-muted-foreground group-hover:text-accent transition-colors">
                {cat.count} syllabus templates →
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
