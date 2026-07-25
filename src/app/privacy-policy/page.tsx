import React from "react";
import Container from "@/components/common/Container";

export default function PrivacyPolicyPage() {
  return (
    <div className="py-24 bg-background">
      <Container className="space-y-8 text-left max-w-3xl">
        <h1 className="font-heading font-black text-3xl text-foreground">Privacy Policy</h1>
        <p className="text-xs text-muted-foreground">Last updated: July 16, 2026</p>

        <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
          <p>
            At KKIT, we respect your privacy and protect your data. This policy details how we handle user-submitted profiles, contact inquiries, and payment checkout logs.
          </p>
          <h2 className="font-heading font-bold text-base text-foreground mt-6">1. Data Collection</h2>
          <p>
            We collect information you explicitly submit during checkout, registration, and forms. This includes names, emails, billing locations, and credentials.
          </p>
          <h2 className="font-heading font-bold text-base text-foreground mt-6">2. Security Compliance</h2>
          <p>
            All network transactions run over encrypted layers (HTTPS / SSL certificates). We cache credentials using secure client storage patterns and handle payment tokens through audited gateways.
          </p>
        </div>
      </Container>
    </div>
  );
}
