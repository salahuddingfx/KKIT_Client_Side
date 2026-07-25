"use client";

import React from "react";
import Link from "next/link";
import { Layout, Server, Cpu, Cloud, Database } from "lucide-react";
import { FigmaIcon } from "@/components/common/SocialIcons";
import Container from "@/components/common/Container";

const CATEGORIES = [
  { name: "Frontend Development", icon: <Layout className="h-6 w-6 text-accent" />, count: 12, description: "Focuses on React 19, Next.js 15, state management, and design systems." },
  { name: "Backend Architecture", icon: <Server className="h-6 w-6 text-accent" />, count: 8, description: "Covers Rust systems, Go microservices, postgres caching, and REST/gRPC." },
  { name: "DevOps Bootcamps", icon: <Cpu className="h-6 w-6 text-accent" />, count: 6, description: "Includes Docker orchestration, Kubernetes pipelines, and AWS Terraform setups." },
  { name: "UI/UX Design Systems", icon: <FigmaIcon size={24} className="text-accent" />, count: 5, description: "Deep dives on Figma variables, responsive grids, and design constraints." },
  { name: "Cloud Platforms", icon: <Cloud className="h-6 w-6 text-accent" />, count: 7, description: "Server scaling strategies, serverless lambda nodes, and Cloudflare workers." },
  { name: "Data & AI Science", icon: <Database className="h-6 w-6 text-accent" />, count: 4, description: "Python scripting, machine learning models, and vector database structures." },
];

export default function CourseCategoriesPage() {
  return (
    <div className="py-24 bg-background">
      <Container className="space-y-12 text-left">
        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-border pb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Academic Folders</span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl tracking-tight text-foreground">
            Course curriculum directories.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Click on any domain to filter active courses in our catalog.
          </p>
        </div>

        {/* Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={`/courses?category=${encodeURIComponent(cat.name)}`}
              className="group p-6 border border-border bg-card rounded-2xl flex items-start gap-4 hover:border-accent/40 hover:shadow-md transition-all duration-300"
            >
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
                <div className="text-xxs font-bold text-accent mt-2 uppercase tracking-wide">
                  {cat.count} curricula active →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
