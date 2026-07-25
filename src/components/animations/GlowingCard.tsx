"use client";

import React from "react";
import { motion, useMotionValue, useMotionTemplate, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlowingCardProps extends Omit<HTMLMotionProps<"div">, "ref"> {
  children: React.ReactNode;
}

export default function GlowingCard({ children, className, ...props }: GlowingCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "group relative rounded-2xl border border-border bg-card/65 dark:bg-card/25 backdrop-blur-md overflow-hidden shadow-xs hover:shadow-md transition-all duration-300",
        className
      )}
      {...props}
    >
      {/* Dynamic Hover Radial Light Glow Overlay */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 z-0"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              300px circle at ${mouseX}px ${mouseY}px,
              rgba(220, 38, 38, 0.12),
              transparent 80%
            )
          `,
        }}
      />
      <div className="relative z-10 h-full w-full">{children}</div>
    </motion.div>
  );
}
