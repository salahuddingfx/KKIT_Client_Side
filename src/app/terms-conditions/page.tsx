import React from "react";
import Container from "@/components/common/Container";

export default function TermsConditionsPage() {
  return (
    <div className="py-24 bg-background">
      <Container className="space-y-8 text-left max-w-3xl">
        <h1 className="font-heading font-black text-3xl text-foreground">Terms & Conditions</h1>
        <p className="text-xs text-muted-foreground">Last updated: July 16, 2026</p>

        <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
          <p>
            By accessing our software services or training bootcamps, you agree to comply with our academic guidelines and intellectual property agreements.
          </p>
          <h2 className="font-heading font-bold text-base text-foreground mt-6">1. Academic Enrollment</h2>
          <p>
            Courses and syllabus files are licensed exclusively to the enrolled student. Sharing workspace keys, sandboxes, or instructor feedback logs is strictly prohibited.
          </p>
          <h2 className="font-heading font-bold text-base text-foreground mt-6">2. Consultancy Deliverables</h2>
          <p>
            Agency software source codes and assets ownership transfers to the client upon final checkout clearance and sprint handovers as detailed in separate project contracts.
          </p>
        </div>
      </Container>
    </div>
  );
}
