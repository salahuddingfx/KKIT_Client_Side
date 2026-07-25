"use client";

import React from "react";
import { Briefcase, MapPin, Clock } from "lucide-react";
import { toast } from "sonner";
import Container from "@/components/common/Container";
import Button from "@/components/ui/Button";

const JOBS = [
  { id: "j1", title: "Senior React / Next.js Instructor", department: "Education", location: "Remote (USA/Europe)", type: "Part-time" },
  { id: "j2", title: "Rust Core Systems Engineer", department: "Agency Solutions", location: "San Francisco, CA / Hybrid", type: "Full-time" },
  { id: "j3", title: "Kubernetes & DevOps Architect", department: "Agency Solutions", location: "Remote (Global)", type: "Full-time" },
];

export default function CareersPage() {
  const handleApply = (title: string) => {
    toast.success(`Application initialized for ${title}`, {
      description: "Please email your profile PDF and code repository to careers@kkit.com.",
    });
  };

  return (
    <div className="py-24 bg-background">
      <Container className="space-y-16 text-left">
        {/* Header */}
        <div className="space-y-4 max-w-3xl border-b border-border pb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">Join KKIT</span>
          <h1 className="font-heading font-black text-4xl sm:text-5xl tracking-tight text-foreground leading-tight">
            Build the next learning platform.
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            We are hiring practicing software leads, open source creators, and cloud architects to write production code and mentor developers.
          </p>
        </div>

        {/* Job Listings */}
        <div className="space-y-8">
          <div className="space-y-2 border-b border-border/60 pb-4">
            <h2 className="font-heading font-bold text-xl text-foreground">Active Roles</h2>
            <p className="text-xs text-muted-foreground">Select a role to learn how to apply.</p>
          </div>

          <div className="space-y-4">
            {JOBS.map((job) => (
              <div
                key={job.id}
                className="group p-6 rounded-2xl border border-border bg-card flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:shadow-md transition-all duration-300"
              >
                <div className="space-y-3">
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-accent/5 text-accent">
                    {job.department}
                  </span>
                  <h3 className="text-base font-bold text-foreground group-hover:text-accent transition-colors">
                    {job.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground font-semibold">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{job.type}</span>
                    </div>
                  </div>
                </div>

                <Button size="sm" variant="glow" onClick={() => handleApply(job.title)} className="shrink-0 flex items-center gap-1">
                  <Briefcase className="h-4 w-4" />
                  <span>Apply Now</span>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
