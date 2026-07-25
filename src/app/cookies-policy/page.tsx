import React from "react";
import Container from "@/components/common/Container";

export default function CookiesPolicyPage() {
  return (
    <div className="py-24 bg-background">
      <Container className="space-y-8 text-left max-w-3xl">
        <h1 className="font-heading font-black text-3xl text-foreground">Cookies Policy</h1>
        <p className="text-xs text-muted-foreground">Last updated: July 16, 2026</p>

        <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
          <p>
            We use browser cookies and local storage tokens to configure interface preferences, manage shopping carts, and cache server query responses.
          </p>
          <h2 className="font-heading font-bold text-base text-foreground mt-6">1. Essential Caching</h2>
          <p>
            We persist Dark Mode themes (`next-theme`) and shopping cart items (`cart-slice`) inside your browser local storage to preserve states between navigations.
          </p>
          <h2 className="font-heading font-bold text-base text-foreground mt-6">2. Third-Party Analytics</h2>
          <p>
            We run analytics logs to measure Lighthouse metrics, performance outcomes, and search engine parameters.
          </p>
        </div>
      </Container>
    </div>
  );
}
