import React from "react";
import Link from "next/link";
import Container from "@/components/common/Container";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="py-32 bg-background flex items-center justify-center min-h-[70vh]">
      <Container className="text-center space-y-6 max-w-md">
        <h1 className="font-heading font-black text-6xl text-accent">404</h1>
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-foreground">Page Not Found</h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            The page you are looking for does not exist, has been removed, or has had its name changed.
          </p>
        </div>
        <Link href="/" className="inline-block pt-2">
          <Button variant="primary">Return Home</Button>
        </Link>
      </Container>
    </div>
  );
}
