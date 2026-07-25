"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import GlowingCard from "@/components/animations/GlowingCard";
import { PortfolioItem } from "@/services/mockData";

interface PortfolioCardProps {
  item: PortfolioItem;
}

export default function PortfolioCard({ item }: PortfolioCardProps) {
  return (
    <GlowingCard>
      {/* Media Image */}
      <div className="relative h-56 w-full overflow-hidden bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <Link
            href={`/portfolio/${item.id}`}
            className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg text-xs font-bold shadow-md hover:bg-muted"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Info Content */}
      <div className="p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground font-semibold">
          <span>{item.category}</span>
          <span>{item.date}</span>
        </div>

        <div className="space-y-1.5">
          <Link href={`/portfolio/${item.id}`}>
            <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-accent transition-colors">
              {item.title}
            </h3>
          </Link>
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {item.tags.map((t) => (
            <span
              key={t}
              className="text-[10px] font-bold px-2 py-0.5 rounded bg-muted text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </GlowingCard>
  );
}
