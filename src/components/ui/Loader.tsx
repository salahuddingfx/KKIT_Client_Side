import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoaderProps {
  className?: string;
  size?: number;
  fullscreen?: boolean;
}

export default function Loader({ className, size = 24, fullscreen = false }: LoaderProps) {
  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-xs">
        <Loader2 className={cn("animate-spin text-accent", className)} size={40} />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center p-4">
      <Loader2 className={cn("animate-spin text-accent", className)} size={size} />
    </div>
  );
}
