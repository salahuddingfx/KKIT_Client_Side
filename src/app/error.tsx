"use client";

import React, { useEffect } from "react";
import Container from "@/components/common/Container";
import Button from "@/components/ui/Button";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("ErrorBoundary caught error:", error);
  }, [error]);

  return (
    <div className="py-32 bg-background flex items-center justify-center min-h-[70vh]">
      <Container className="text-center space-y-6 max-w-md">
        <h1 className="font-heading font-black text-6xl text-accent">500</h1>
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-foreground">Server Error</h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            An unexpected error occurred during rendering. We have logged this event and are investigating.
          </p>
        </div>
        <div className="flex justify-center gap-4 pt-2">
          <Button variant="primary" onClick={() => reset()}>
            Retry Render
          </Button>
          <Button variant="outline" onClick={() => window.location.href = "/"}>
            Return Home
          </Button>
        </div>
      </Container>
    </div>
  );
}
