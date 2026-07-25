import React from "react";
import { cn } from "@/lib/utils";

export default function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded bg-muted-foreground/15 w-full", className)}
      {...props}
    />
  );
}
