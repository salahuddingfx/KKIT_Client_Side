import React from "react";
import { Search as SearchIcon, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  className?: string;
}

export default function Search({ value, onChange, placeholder = "Search...", className }: SearchProps) {
  return (
    <div className={cn("relative w-full max-w-sm flex items-center", className)}>
      <SearchIcon className="absolute left-3 h-4 w-4 text-muted-foreground select-none pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-8 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-3 rounded-lg hover:bg-muted p-0.5 text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </div>
  );
}
