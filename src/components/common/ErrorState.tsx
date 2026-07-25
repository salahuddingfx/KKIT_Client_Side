import React from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import Button from "../ui/Button";

interface ErrorStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export default function ErrorState({
  title = "Something went wrong",
  description = "An error occurred while loading this section. Please try again or contact support if the issue persists.",
  actionLabel = "Retry",
  onAction,
  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center p-8 rounded-xl border border-border bg-accent/5 max-w-md mx-auto my-6",
        className
      )}
    >
      <div className="rounded-full bg-accent/10 p-4 mb-4 flex items-center justify-center">
        <AlertCircle className="h-10 w-10 text-accent" />
      </div>
      <h3 className="text-base font-semibold text-foreground mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground mb-5 px-4 leading-relaxed">{description}</p>
      {onAction && (
        <Button variant="glow" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
