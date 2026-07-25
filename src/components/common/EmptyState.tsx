import React from "react";
import { Inbox } from "lucide-react";
import { cn } from "@/lib/utils";
import Button from "../ui/Button";

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export default function EmptyState({
  title = "No results found",
  description = "We couldn't find what you were looking for. Please try adjusting your parameters.",
  icon = <Inbox className="h-10 w-10 text-muted-foreground/60" />,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center p-8 rounded-xl border border-dashed border-border bg-muted/10 max-w-md mx-auto my-6",
        className
      )}
    >
      <div className="rounded-full bg-muted p-4 mb-4 flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-base font-semibold text-foreground mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground mb-5 px-4 leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <Button variant="outline" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
