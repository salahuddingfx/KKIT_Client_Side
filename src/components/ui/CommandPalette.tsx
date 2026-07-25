"use client";

import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Book, Briefcase, FileText, User, Phone, Home, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/redux/store";
import { setCommandPaletteOpen } from "@/redux/slices/uiSlice";
import { cn } from "@/lib/utils";

interface CommandItem {
  title: string;
  category: string;
  href: string;
  icon: React.ReactNode;
}

const COMMANDS: CommandItem[] = [
  { title: "Home Page", category: "Navigation", href: "/", icon: <Home className="h-4 w-4" /> },
  { title: "Courses Catalog", category: "Learning", href: "/courses", icon: <Book className="h-4 w-4" /> },
  { title: "Services & Consultancy", category: "Services", href: "/services", icon: <Briefcase className="h-4 w-4" /> },
  { title: "Portfolio Projects", category: "Work", href: "/portfolio", icon: <Briefcase className="h-4 w-4" /> },
  { title: "Latest Blogs & News", category: "Media", href: "/blog", icon: <FileText className="h-4 w-4" /> },
  { title: "Careers / Join Team", category: "Company", href: "/careers", icon: <User className="h-4 w-4" /> },
  { title: "Contact Us", category: "Support", href: "/contact", icon: <Phone className="h-4 w-4" /> },
  { title: "Instructor Profiles", category: "Learning", href: "/team", icon: <User className="h-4 w-4" /> },
];

export default function CommandPalette() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.commandPaletteOpen);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        dispatch(setCommandPaletteOpen(!isOpen));
      }
      if (e.key === "Escape" && isOpen) {
        dispatch(setCommandPaletteOpen(false));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, dispatch]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      setQuery("");
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  const filteredCommands = COMMANDS.filter((cmd) =>
    cmd.title.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (href: string) => {
    router.push(href);
    dispatch(setCommandPaletteOpen(false));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch(setCommandPaletteOpen(false))}
            className="fixed inset-0 bg-background/80 backdrop-blur-md cursor-pointer"
          />

          {/* Dialog Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-lg rounded-xl border border-border bg-card shadow-2xl z-10 overflow-hidden flex flex-col"
          >
            {/* Input Header */}
            <div className="flex items-center border-b border-border px-4 py-3 gap-3">
              <Search className="h-5 w-5 text-muted-foreground shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search..."
                className="w-full bg-transparent border-0 outline-none text-foreground placeholder:text-muted-foreground text-sm"
              />
              <button
                onClick={() => dispatch(setCommandPaletteOpen(false))}
                className="p-1 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* List Results */}
            <div className="max-h-[300px] overflow-y-auto p-2 space-y-1">
              {filteredCommands.length > 0 ? (
                Object.entries(
                  filteredCommands.reduce((acc, curr) => {
                    if (!acc[curr.category]) acc[curr.category] = [];
                    acc[curr.category].push(curr);
                    return acc;
                  }, {} as Record<string, CommandItem[]>)
                ).map(([category, items]) => (
                  <div key={category}>
                    <div className="px-3 py-1.5 text-xxs font-bold tracking-wider text-muted-foreground uppercase select-none">
                      {category}
                    </div>
                    {items.map((item) => (
                      <button
                        key={item.title}
                        onClick={() => handleSelect(item.href)}
                        className="flex w-full items-center gap-3 px-3 py-2 rounded-lg text-sm text-foreground hover:bg-muted/80 text-left transition-colors duration-150 cursor-pointer"
                      >
                        <span className="text-muted-foreground shrink-0">{item.icon}</span>
                        <span className="flex-1 font-medium">{item.title}</span>
                        <kbd className="hidden sm:inline-flex h-5 select-none items-center gap-0.5 rounded border border-border bg-muted px-1.5 font-mono text-xxs text-muted-foreground font-bold shadow-xs">
                          Enter
                        </kbd>
                      </button>
                    ))}
                  </div>
                ))
              ) : (
                <div className="py-6 text-center text-sm text-muted-foreground">
                  No commands found matching "{query}"
                </div>
              )}
            </div>

            {/* Footer hints */}
            <div className="border-t border-border bg-muted/30 px-4 py-2 flex items-center justify-between text-xxs text-muted-foreground select-none">
              <div className="flex gap-4">
                <span>↑↓ to navigate</span>
                <span>↵ to select</span>
                <span>esc to close</span>
              </div>
              <div>
                <span>Ctrl + K</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
